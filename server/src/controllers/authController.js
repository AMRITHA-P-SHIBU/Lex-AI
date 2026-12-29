import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userRepository from '../repositories/userRepository.js';
import HttpError from '../utils/httpError.js';
import { getAdminUser, verifyAdminCredentials } from '../utils/adminCredentials.js';
import { publicUser, requiredFields, validateEmail, validatePassword } from '../utils/validate.js';

const ADMIN_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const ADMIN_MAX_FAILURES = 5;
const adminFailures = new Map();

function createToken(user) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET must be configured.');
  return jwt.sign(
    { id: user.id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

function adminRateLimitState(ip) {
  const now = Date.now();
  const state = adminFailures.get(ip);
  if (!state || now - state.startedAt >= ADMIN_LIMIT_WINDOW_MS) {
    return { startedAt: now, failures: 0 };
  }
  return state;
}

export async function register(req, res) {
  const body = req.body || {};
  requiredFields(body, ['role', 'name', 'email', 'phone', 'password', 'language']);
  validateEmail(body.email);
  validatePassword(body.password);

  if (!['lawyer', 'citizen'].includes(body.role)) {
    throw new HttpError(400, 'Role must be lawyer or citizen.');
  }
  if (
    body.email.trim().toLowerCase() ===
    String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
  ) {
    throw new HttpError(400, 'This email cannot be registered.');
  }
  if (await userRepository.findByEmail(body.email)) {
    throw new HttpError(409, 'An account with this email already exists.');
  }

  const lawyerProfile =
    body.role === 'lawyer'
      ? {
          barCouncilNumber: String(body.barCouncilNumber || '').trim(),
          stateBarCouncil: String(body.stateBarCouncil || '').trim(),
          practiceAreas: String(body.practiceAreas || '').trim(),
          yearsOfExperience: Number(body.yearsOfExperience),
          verificationNote: '',
          reviewedAt: null,
          reviewedBy: null,
        }
      : undefined;

  if (
    body.role === 'lawyer' &&
    (!lawyerProfile.barCouncilNumber ||
      !lawyerProfile.stateBarCouncil ||
      !lawyerProfile.practiceAreas ||
      !Number.isFinite(lawyerProfile.yearsOfExperience) ||
      lawyerProfile.yearsOfExperience < 0 ||
      lawyerProfile.yearsOfExperience > 70)
  ) {
    throw new HttpError(400, 'Complete all valid lawyer verification fields.');
  }

  const user = await userRepository.create({
    name: String(body.name).trim(),
    email: String(body.email).trim().toLowerCase(),
    phone: String(body.phone).trim(),
    passwordHash: await bcrypt.hash(body.password, 12),
    role: body.role,
    language: String(body.language).trim(),
    status: body.role === 'lawyer' ? 'pending' : 'active',
    createdAt: new Date().toISOString(),
    ...(lawyerProfile ? { lawyerProfile } : {}),
  });

  res.status(201).json({
    message:
      user.role === 'lawyer'
        ? 'Registration successful. Your account is pending verification by the administrator.'
        : 'Registration successful.',
    user: publicUser(user),
  });
}

export async function login(req, res) {
  const body = req.body || {};
  requiredFields(body, ['email', 'password', 'role']);
  validateEmail(body.email);
  if (!['lawyer', 'citizen'].includes(body.role)) {
    throw new HttpError(400, 'Role must be lawyer or citizen.');
  }

  const user = await userRepository.findByEmail(body.email);
  if (
    !user ||
    user.role !== body.role ||
    !user.passwordHash ||
    !(await bcrypt.compare(String(body.password), user.passwordHash))
  ) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  res.json({ token: createToken(user), user: publicUser(user) });
}

export async function adminLogin(req, res) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const state = adminRateLimitState(ip);
  if (state.failures >= ADMIN_MAX_FAILURES) {
    throw new HttpError(429, 'Too many failed attempts. Try again later.');
  }

  const body = req.body || {};
  const valid =
    typeof body.email === 'string' &&
    typeof body.password === 'string' &&
    (await verifyAdminCredentials(body.email, body.password));

  if (!valid) {
    state.failures += 1;
    adminFailures.set(ip, state);
    throw new HttpError(401, 'Invalid admin credentials');
  }

  adminFailures.delete(ip);
  const user = getAdminUser();
  res.json({ token: createToken(user), user });
}

export async function syncUser(req, res) {
  const body = req.body || {};
  requiredFields(body, ['id', 'role', 'name', 'email', 'phone', 'language']);
  validateEmail(body.email);

  if (!['lawyer', 'citizen'].includes(body.role)) {
    throw new HttpError(400, 'Role must be lawyer or citizen.');
  }

  const normalizedEmail = String(body.email).trim().toLowerCase();
  const existing =
    (await userRepository.findById(body.id)) ||
    (await userRepository.findByEmail(normalizedEmail));

  const lawyerProfile =
    body.role === 'lawyer'
      ? {
          barCouncilNumber: String(body.barCouncilNumber || '').trim(),
          stateBarCouncil: String(body.stateBarCouncil || '').trim(),
          practiceAreas: String(body.practiceAreas || '').trim(),
          yearsOfExperience: Number(body.yearsOfExperience) || 0,
          verificationNote: existing?.lawyerProfile?.verificationNote || '',
          reviewedAt: existing?.lawyerProfile?.reviewedAt || null,
          reviewedBy: existing?.lawyerProfile?.reviewedBy || null,
        }
      : undefined;

  if (existing) {
    const updated = await userRepository.update(existing.id, {
      name: String(body.name).trim(),
      phone: String(body.phone).trim(),
      language: String(body.language).trim(),
      ...(lawyerProfile ? { lawyerProfile } : {}),
    });
    return res.json({ user: publicUser(updated) });
  }

  const created = await userRepository.create({
    id: String(body.id),
    name: String(body.name).trim(),
    email: normalizedEmail,
    phone: String(body.phone).trim(),
    role: body.role,
    language: String(body.language).trim(),
    status: body.role === 'lawyer' ? 'pending' : 'active',
    createdAt: new Date().toISOString(),
    ...(lawyerProfile ? { lawyerProfile } : {}),
  });

  return res.status(201).json({ user: publicUser(created) });
}

export async function getUserStatus(req, res) {
  const user = await userRepository.findById(req.params.id);
  if (!user) {
    return res.json({ status: null, verificationNote: '', reviewedAt: null });
  }
  return res.json({
    status: user.status || null,
    verificationNote: user.lawyerProfile?.verificationNote || '',
    reviewedAt: user.lawyerProfile?.reviewedAt || null,
  });
}

export async function me(req, res) {
  if (req.user.role === 'admin') {
    return res.json({ user: getAdminUser() });
  }
  const user = await userRepository.findById(req.user.id);
  if (!user || user.email !== req.user.email || user.role !== req.user.role) {
    throw new HttpError(401, 'Account no longer exists.');
  }
  return res.json({ user: publicUser(user) });
}
