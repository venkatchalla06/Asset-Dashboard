const buckets = new Map();

const keyFor = (req) => `${req.ip}:${req.path}`;

const loginRateLimit = (req, res, next) => {
  const windowMs = Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000);
  const maxAttempts = Number(process.env.LOGIN_RATE_LIMIT_MAX || 10);
  const key = keyFor(req);
  const now = Date.now();

  const current = buckets.get(key);
  if (!current || now > current.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return next();
  }

  if (current.count >= maxAttempts) {
    const retryAfter = Math.ceil((current.resetAt - now) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      success: false,
      message: 'Too many login attempts. Try again later.'
    });
  }

  current.count += 1;
  buckets.set(key, current);
  return next();
};

const scanInitiationRateLimit = (req, res, next) => {
  const windowMs = Number(process.env.SCAN_RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000);
  const maxAttempts = Number(process.env.SCAN_RATE_LIMIT_MAX || 5);
  const key = `${req.user?.id || req.ip}:scan-initiate`;
  const now = Date.now();

  const current = buckets.get(key);
  if (!current || now > current.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return next();
  }

  if (current.count >= maxAttempts) {
    const retryAfter = Math.ceil((current.resetAt - now) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    return res.status(429).json({
      success: false,
      message: 'Too many scan initiation attempts. Try again later.'
    });
  }

  current.count += 1;
  buckets.set(key, current);
  return next();
};

module.exports = { loginRateLimit, scanInitiationRateLimit };
