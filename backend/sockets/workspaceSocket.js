import { randomUUID } from "crypto";
import logger from "../config/logger.js";
import User from "../model/User.js";

const activities = [];
const messages = [];

export const publishActivity = (io, name, action) => {
    const activity = {
        id: randomUUID(),
        name,
        action,
        time: new Date().toISOString()
    };

    activities.unshift(activity);

    if (activities.length > 50) {
        activities.pop();
    }

    logger.info("Workspace activity", activity);

    io.to("workspace").emit("activity", activity);
};

const workspaceSocket = (io) => {

    io.on("connection", (socket) => {

        const user = socket.user;
        const userId = user._id.toString();

        socket.join("workspace");
        socket.join(`user:${userId}`);

        console.log("User connected:", user.name);

        socket.emit("activityHistory", activities);
        socket.emit("chatHistory", messages);

        publishActivity(
            io,
            user.name,
            "joined the workspace"
        );

        const expiryTimer = setTimeout(() => {
            socket.disconnect(true);
        }, Math.max(0, socket.tokenExpires - Date.now()));

        let lastMessage = 0;

        socket.on("sendMessage", async (text, reply) => {

            const respond = typeof reply === "function"
                ? reply
                : () => {};

            try {
                if (Date.now() >= socket.tokenExpires) {
                    socket.disconnect(true);
                    return;
                }

                const currentUser = await User.findById(userId)
                    .select("name role");

                if (!currentUser ||
                    !["admin", "member"].includes(currentUser.role)) {
                    socket.disconnect(true);
                    return;
                }

                if (
                    typeof text !== "string" ||
                    !text.trim() ||
                    text.length > 500
                ) {
                    return respond({
                        success: false,
                        message: "Enter a valid message"
                    });
                }

                if (Date.now() - lastMessage < 1000) {
                    return respond({
                        success: false,
                        message: "Please wait before sending"
                    });
                }

                lastMessage = Date.now();

                const message = {
                    id: randomUUID(),
                    userId,
                    name: currentUser.name,
                    role: currentUser.role,
                    text: text.trim(),
                    time: new Date().toISOString()
                };

                messages.push(message);

                if (messages.length > 50) {
                    messages.shift();
                }

                logger.info("Chat message sent", {
                    userId,
                    messageId: message.id
                });

                io.to("workspace").emit("receiveMessage", message);

                socket.broadcast.to("workspace").emit("notification", {
                    message: `${currentUser.name} sent a message`
                });

                respond({ success: true });

            } catch (error) {
                logger.error("Chat failed", {
                    reason: error.name
                });

                respond({
                    success: false,
                    message: "Unable to send message"
                });
            }
        });

        socket.on("disconnect", () => {

            clearTimeout(expiryTimer);

            console.log("User disconnected:", user.name);

            publishActivity(
                io,
                user.name,
                "left the workspace"
            );
        });
    });
};

export default workspaceSocket;