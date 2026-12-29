import userRepository from '../repositories/userRepository.js';
import HttpError from '../utils/httpError.js';
import { publicUser } from '../utils/validate.js';

const LAWYER_STATUSES = ['pending', 'approved', 'rejected'];

export async function listLawyers(req, res) {
  const status = req.query.status || 'all';
  if (!['all', ...LAWYER_STATUSES].includes(status)) {
    throw new HttpError(400, 'Invalid lawyer status filter.');
  }
  const search = String(req.query.search || '').trim().toLowerCase();
  const lawyers = await userRepository.list({ role: 'lawyer', status });
  const results = lawyers
    .filter((user) => {
      if (!search) return true;
      const profile = user.lawyerProfile || {};
      return [
        user.name,
        user.email,
        profile.barCouncilNumber,
      ].some((value) => String(value || '').toLowerCase().includes(search));
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map(publicUser);
  res.json({ lawyers: results });
}

export async function getLawyer(req, res) {
  const user = await userRepository.findById(req.params.id);
  if (!user || user.role !== 'lawyer') {
    throw new HttpError(404, 'Lawyer not found.');
  }
  res.json({ lawyer: publicUser(user) });
}

export async function updateLawyerStatus(req, res) {
  const { status, note } = req.body || {};
  if (!LAWYER_STATUSES.includes(status)) {
    throw new HttpError(400, 'Status must be approved, rejected, or pending.');
  }
  if (status === 'rejected' && !String(note || '').trim()) {
    throw new HttpError(400, 'A reason is required when rejecting a lawyer.');
  }

  const existing = await userRepository.findById(req.params.id);
  if (!existing || existing.role !== 'lawyer') {
    throw new HttpError(404, 'Lawyer not found.');
  }
  const updated = await userRepository.update(existing.id, {
    status,
    lawyerProfile: {
      ...existing.lawyerProfile,
      verificationNote: String(note || '').trim(),
      reviewedAt: new Date().toISOString(),
      reviewedBy: req.user.email,
    },
  });
  res.json({ lawyer: publicUser(updated), message: `Lawyer status updated to ${status}.` });
}

export async function stats(_req, res) {
  const users = await userRepository.list();
  const lawyers = users.filter((user) => user.role === 'lawyer');
  res.json({
    totalLawyers: lawyers.length,
    pending: lawyers.filter((user) => user.status === 'pending').length,
    approved: lawyers.filter((user) => user.status === 'approved').length,
    rejected: lawyers.filter((user) => user.status === 'rejected').length,
    totalCitizens: users.filter((user) => user.role === 'citizen').length,
  });
}
