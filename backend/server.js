import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        const server = app.listen(PORT, () => {
            console.log("Campus Marketplace Backend Started");
            console.log("Server running on port " + PORT);
        });

        server.on("error", (error) => {
            console.log(error.message);
            process.exit(1);
        });

    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

startServer();