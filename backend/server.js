import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(process.env.PORT || 8080, () => {
            console.log("Server running on port 8080");
        });
    })
    .catch((error) => {
        console.log(error.message);
    });