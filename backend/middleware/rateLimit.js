const rateLimitStore = new Map();

const rateLimit = (req, res, next) => {
    if (process.env.NODE_ENV === 'development') {
        return next();
    }

    const ip = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 minutes
    const maxRequests = 10;

    if (!rateLimitStore.has(ip)) {
        rateLimitStore.set(ip, { count: 0, resetTime: now + windowMs });
    }

    const ipInfo = rateLimitStore.get(ip);

    if (now > ipInfo.resetTime) {
        rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
        return next();
    }

    if (ipInfo.count >= maxRequests) {
        return res.status(429).json({
            success: false,
            message: 'Too many attempts. Please try again later.'
        });
    }

    ipInfo.count += 1;
    rateLimitStore.set(ip, ipInfo);
    next();
};

module.exports = rateLimit;
