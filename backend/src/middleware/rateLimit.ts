import rateLimit from 'express-rate-limit';

export const rateLimit = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { error: 'rate_limited', message: 'Too many requests. Please wait and try again.' },
});