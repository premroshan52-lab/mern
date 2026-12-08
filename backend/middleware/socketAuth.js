import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import User from "../model/User.js";
import logger from "../config/logger.js";

const socketAuth = (socket, next) => {

    console.log("Socket authentication started");

    cookieParser()(socket.request, {}, async (err) => {

        if (err) {
            return next(new Error("Authentication failed"));
        }

        try {

            const token = socket.request.cookies?.token;

            if (!token) {

                console.log("Authentication required");

                logger.warn("Socket authentication required");

                return next(new Error("Authentication required"));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET,
                { algorithms: ["HS256"] }
            );

            const user = await User.findById(decoded.id)
                .select("name role");

            if (!user) {
                return next(new Error("User not found"));
            }

            if (!["admin", "member"].includes(user.role)) {
                return next(new Error("Access Denied"));
            }

            socket.user = user;
            socket.tokenExpires = decoded.exp * 1000;

            console.log("Authentication successful");
            console.log("Authenticated user:", user.name);

            next();

        } catch (error) {

            console.error("Socket authentication failed:", error.message);

            logger.warn("Socket authentication failed", {
                reason: error.name
            });

            next(new Error("Authentication failed"));
        }
    });
};

export default socketAuth;