import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

app.set("trust proxy", 1);

// Enforce HTTPS in production
app.use((req, res, next) => {

    if (process.env.NODE_ENV === "production" && !req.secure) {
        return res.status(403).json({
            message: "HTTPS connection required"
        });
    }

    next();
});

// Security headers
app.use(helmet());

// Allowed frontend domains
const allowedOrigins = process.env.NODE_ENV === "production"
    ? [process.env.FRONTEND_URL].filter(Boolean)
    : [
        "http://localhost:5173",
        "http://localhost:5174",
        process.env.FRONTEND_URL
    ].filter(Boolean);

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {

        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        const error = new Error("Not allowed by CORS");
        error.status = 403;

        callback(error);
    },

    credentials: true,

    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]
}));

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(cookieParser());

// Home route
app.get("/", (req, res) => {
    res.send("Campus Marketplace Backend");
});

// Health check
app.get("/test", (req, res) => {
    res.status(200).json({
        message: "Campus Marketplace Backend Working",
        https: req.secure
    });
});

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global error handler
app.use(errorHandler);

export default app;