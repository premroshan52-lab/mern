import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import workspaceSocket from "./sockets/workspaceSocket.js";

dotenv.config();

const PORT = process.env.PORT || 5001;

const server = createServer(app);

const allowedOrigins = process.env.NODE_ENV === "production"
    ? [process.env.FRONTEND_URL].filter(Boolean)
    : [
        "http://localhost:5173",
        "http://localhost:5174",
        process.env.FRONTEND_URL
    ].filter(Boolean);

const io = new Server(server, {

    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    },

    allowRequest: (req, callback) => {

        const origin = req.headers.origin;

        const allowed =
            !origin || allowedOrigins.includes(origin);

        callback(null, allowed);
    }
});

app.set("io", io);

// Socket authentication
io.use(socketAuth);

// Workspace activity and chat
workspaceSocket(io);

const startServer = async () => {

    try {

        await connectDB();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
            console.log("Socket.IO server started");
        });

    } catch (error) {

        console.error("Server error:", error.message);
        process.exit(1);
    }
};

startServer();