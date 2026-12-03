import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Pending"
    },

    attachment: {
        type: String,
        default: ""
    }

}, { timestamps: true });

export default mongoose.model("Task", taskSchema);