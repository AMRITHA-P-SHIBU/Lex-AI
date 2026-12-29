import HttpError from '../utils/httpError.js';

export function notFound(_req, _res, next) {
  next(new HttpError(404, 'Route not found.'));
}

export function errorHandler(error, _req, res, _next) {
  const status = Number(error.status) || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 ? 'Internal server error.' : error.message,
  });
}
