import jwt from 'jsonwebtoken';
import HttpError from '../utils/httpError.js';

export function authenticate(req, _res, next) {
  const authorization = req.get('authorization') || '';
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return next(new HttpError(401, 'Authentication required.'));

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role, email: payload.email };
    return next();
  } catch {
    return next(new HttpError(401, 'Invalid or expired token.'));
  }
}

export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(new HttpError(401, 'Authentication required.'));
    if (!roles.includes(req.user.role)) {
      return next(new HttpError(403, 'You do not have permission to access this resource.'));
    }
    return next();
  };
}
