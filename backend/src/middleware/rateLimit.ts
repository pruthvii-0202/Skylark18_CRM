import rateLimit from 'express-rate-limit';
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: { success: false, error_code: 'rate_limited', message: 'too many requests' }
});
export default limiter;