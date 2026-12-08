import logger from "../config/logger.js";
import { publishActivity } from "../sockets/workspaceSocket.js";

const auditMiddleware = (req, res, next) => {

    res.on("finish", () => {

        const method = req.method;
        const path = req.path;
        const status = res.statusCode;

        if (!["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
            return;
        }

        logger.info("API activity", {
            method,
            path,
            status,
            userId: req.user?._id?.toString() || "anonymous"
        });

        if (status >= 400 || !req.user) {
            return;
        }

        const io = req.app.get("io");

        if (!io) {
            return;
        }

        const name = req.user.name || "User";

        let action = "";

        if (path.startsWith("/api/products")) {

            if (method === "POST") {
                action = "added a new product";
            }

            if (method === "PUT" || method === "PATCH") {
                action = "updated a product";
            }

            if (method === "DELETE") {
                action = "deleted a product";
            }
        }

        if (path.startsWith("/api/tasks")) {

            if (method === "POST") {
                action = "created a task";
            }

            if (method === "PUT" || method === "PATCH") {
                action = "updated a task";
            }

            if (method === "DELETE") {
                action = "deleted a task";
            }
        }

        if (path === "/api/ai/summarize") {
            action = "generated an AI summary";
        }

        if (path.startsWith("/api/users/") && method === "DELETE") {
            action = "removed a member";
        }

        if (action) {
            publishActivity(io, name, action);
        }
    });

    next();
};

export default auditMiddleware;