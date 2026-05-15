import rateLimit from 'express-rate-limit';

export const rateLimit = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: { status: 'error', message: 'Too many requests, please try again later.' }
});