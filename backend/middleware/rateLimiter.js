import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,

    keyGenerator: (req) => req.user._id.toString(),

    standardHeaders: true,
    legacyHeaders: false,

    message: {
        message: "Too many AI requests. Try again after 1 minute."
    }
});

export default aiLimiter;