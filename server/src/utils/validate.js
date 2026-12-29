import HttpError from './httpError.js';

export function requiredFields(body, fields) {
  const missing = fields.filter(
    (field) => body[field] === undefined || String(body[field]).trim() === ''
  );
  if (missing.length) {
    throw new HttpError(400, `Required fields: ${missing.join(', ')}`);
  }
}

export function validateEmail(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) {
    throw new HttpError(400, 'A valid email address is required.');
  }
}

export function validatePassword(password) {
  if (typeof password !== 'string' || password.length < 8) {
    throw new HttpError(400, 'Password must be at least 8 characters long.');
  }
}

export function publicUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}
