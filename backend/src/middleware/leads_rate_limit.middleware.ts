import rateLimit from 'express-rate-limit';

export const rateLimitMiddleware = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { error: 'rate_limited', message: 'too_many_requests' }
});