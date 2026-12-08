import "dotenv/config";

import { createServer } from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";

import app from "./app.js";
import socketAuth from "./middleware/socketAuth.js";
import workspaceSocket from "./sockets/workspaceSocket.js";
import logger from "./config/logger.js";

const PORT = process.env.PORT || 5001;

const server = createServer(app);

const origins = [
    "http://localhost:5173",
    "http://localhost:5174"
];

const io = new Server(server, {
    cors: {
        origin: origins,
        methods: ["GET", "POST"],
        credentials: true
    },

    allowRequest: (req, callback) => {
        const origin = req.headers.origin;

        callback(null, !origin || origins.includes(origin));
    },

    maxHttpBufferSize: 10000
});

app.set("io", io);

io.use(socketAuth);

workspaceSocket(io);

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);

            logger.info("Server started", { port: PORT });
        });

    } catch (error) {
        logger.error("Server startup failed", {
            reason: error.name
        });

        process.exit(1);
    }
}

startServer();