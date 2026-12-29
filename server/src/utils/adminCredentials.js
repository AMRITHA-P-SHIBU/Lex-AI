import bcrypt from 'bcryptjs';
import HttpError from './httpError.js';

let adminPasswordHash;

export async function initializeAdminCredentials() {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || !process.env.JWT_SECRET) {
    throw new Error('ADMIN_EMAIL, ADMIN_PASSWORD, and JWT_SECRET must be set in server/.env.');
  }
  adminPasswordHash = await bcrypt.hash(password, 12);
}

export async function verifyAdminCredentials(email, password) {
  if (!adminPasswordHash) {
    throw new Error('Admin credentials have not been initialized.');
  }
  const matchesPassword = await bcrypt.compare(password, adminPasswordHash);
  const matchesEmail =
    String(email).trim().toLowerCase() ===
    String(process.env.ADMIN_EMAIL).trim().toLowerCase();
  return matchesEmail && matchesPassword;
}

export function getAdminUser() {
  if (!process.env.ADMIN_EMAIL) {
    throw new HttpError(500, 'Admin credentials are not configured.');
  }
  return {
    id: 'admin',
    name: 'Administrator',
    email: process.env.ADMIN_EMAIL.trim(),
    role: 'admin',
  };
}
