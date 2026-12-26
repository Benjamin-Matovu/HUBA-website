import { Client } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function generateExternalUid() {
  const bytes = new Uint8Array(12);
  globalThis.crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `ext_${hex}`;
}

/**
 * Cloudflare Pages Function: POST /api/signup
 * Strictly write-only user signup handler writing to Neon PostgreSQL
 * (core.users, core.user_identities, neon_auth."user", neon_auth.account).
 */
export async function onRequestPost(context) {
  const { request, env } = context;

  const databaseUrl = env?.DATABASE_URL;
  if (!databaseUrl) {
    return jsonResponse(
      { error: 'DATABASE_URL is not configured in Cloudflare Pages environment variables.' },
      500,
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body.' }, 400);
  }

  const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return jsonResponse({ error: 'Please enter your full name.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }
  if (password.length < 6 || password.length > 128) {
    return jsonResponse({ error: 'Password must be at least 6 characters.' }, 400);
  }

  const client = new Client(databaseUrl);
  try {
    await client.connect();
    await client.query('BEGIN');

    // Prevent duplicate registrations without exposing other user records
    const existing = await client.query(
      'SELECT 1 FROM core.user_identities WHERE LOWER(email) = $1 LIMIT 1',
      [email],
    );
    if (existing.rowCount > 0) {
      await client.query('ROLLBACK');
      return jsonResponse(
        { error: 'An account with this email already exists. Open the HUBA app to sign in.' },
        409,
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const externalUid = generateExternalUid();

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

    // 3. Insert hashed credential into neon_auth."user" & neon_auth.account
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

    return jsonResponse(
      {
        ok: true,
        user: {
          id: userId,
          name: fullName,
          email,
        },
      },
      201,
    );
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[functions/api/signup] Database error:', err?.message || err);
    return jsonResponse(
      { error: 'Unable to complete sign up right now. Please try again.' },
      500,
    );
  } finally {
    await client.end().catch(() => {});
  }
}

export async function onRequest() {
  return jsonResponse({ error: 'Method not allowed' }, 405);
}
