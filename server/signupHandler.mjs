import crypto from 'crypto';
import pg from 'pg';
import bcrypt from 'bcryptjs';

const { Pool } = pg;

let pool = null;

function getPool() {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not configured in .env');
    }
    pool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false },
      max: 5,
    });
  }
  return pool;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object') return Promise.resolve(req.body);
    if (typeof req.body === 'string') {
      try {
        return Promise.resolve(req.body ? JSON.parse(req.body) : {});
      } catch {
        return Promise.reject(new Error('Invalid JSON body'));
      }
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 16_384) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

/**
 * Strictly write-only user signup handler.
 * Inserts new user details into core.users, core.user_profiles, core.user_identities,
 * and stores the hashed credential in neon_auth.user / neon_auth.account.
 */
export async function handleSignupRequest(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return sendJson(res, 400, { error: 'Please enter your full name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(res, 400, { error: 'Please enter a valid email address.' });
  }
  if (password.length < 6 || password.length > 128) {
    return sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
  }

  const client = await getPool().connect();
  try {
    await client.query('BEGIN');

    // Prevent duplicate registrations without exposing other user records
    const existing = await client.query(
      'SELECT 1 FROM core.user_identities WHERE LOWER(email) = $1 LIMIT 1',
      [email],
    );
    if (existing.rowCount > 0) {
      await client.query('ROLLBACK');
      return sendJson(res, 409, {
        error: 'An account with this email already exists. Open the HUBA app to sign in.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const externalUid = `ext_${crypto.randomBytes(12).toString('hex')}`;

    // 1. Insert into core.users (trigger automatically provisions nominal ledgers)
    const userRes = await client.query(
      `INSERT INTO core.users (full_name, date_of_birth, status)
       VALUES ($1, $2, 'active')
       RETURNING id, full_name, created_at`,
      [fullName, '2000-01-01'],
    );
    const userId = userRes.rows[0].id;

    // Set transaction-local app.current_user_id for RLS-aware tables
    await client.query(`SELECT set_config('app.current_user_id', $1, true)`, [userId]);

    // 2. Insert into core.user_identities
    await client.query(
      `INSERT INTO core.user_identities (user_id, provider, external_uid, email, email_verified)
       VALUES ($1, 'email', $2, $3, false)`,
      [userId, externalUid, email],
    );

    // 3. Insert hashed credential into neon_auth.user & neon_auth.account
    await client.query(
      `INSERT INTO neon_auth."user" (id, name, email, "emailVerified", "createdAt", "updatedAt")
       VALUES ($1, $2, $3, false, NOW(), NOW())
       ON CONFLICT (id) DO NOTHING`,
      [userId, fullName, email],
    );

    await client.query(
      `INSERT INTO neon_auth.account ("accountId", "providerId", "userId", password, "createdAt", "updatedAt")
       VALUES ($1, 'credential', $2, $3, NOW(), NOW())`,
      [email, userId, passwordHash],
    );

    await client.query('COMMIT');

    return sendJson(res, 201, {
      ok: true,
      user: {
        id: userId,
        name: fullName,
        email,
      },
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[api/signup] Database error:', err.message);
    return sendJson(res, 500, {
      error: 'Unable to complete sign up right now. Please try again.',
    });
  } finally {
    client.release();
  }
}
