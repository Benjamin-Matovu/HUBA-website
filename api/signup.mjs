import { handleSignupRequest } from '../server/signupHandler.mjs';

export default async function handler(req, res) {
  return handleSignupRequest(req, res);
}
