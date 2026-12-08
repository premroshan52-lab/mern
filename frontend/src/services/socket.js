import { io } from "socket.io-client";

const socket = io("http://localhost:5001", {
    withCredentials: true,
    autoConnect: false
});

socket.on("connect", () => {
    console.log("Socket connected:", socket.id);
});

socket.on("connect_error", (error) => {
    console.log("Socket error:", error.message);
});

socket.on("disconnect", () => {
    console.log("Socket disconnected");
});

export default socket;