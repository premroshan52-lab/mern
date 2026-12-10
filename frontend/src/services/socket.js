import { io } from "socket.io-client";

const socketURL = import.meta.env.VITE_SOCKET_URL
    || "http://localhost:5001";

if (
    import.meta.env.PROD &&
    !socketURL.startsWith("https://")
) {
    throw new Error("Secure socket connection required");
}

const socket = io(socketURL, {

    withCredentials: true,

    autoConnect: false,

    transports: ["polling", "websocket"]
});

socket.on("connect", () => {

    console.log("Connected to server:", socket.id);
});

socket.on("connect_error", (error) => {

    console.log(error.message);
});

socket.on("disconnect", () => {

    console.log("Disconnected from server");
});

export default socket;