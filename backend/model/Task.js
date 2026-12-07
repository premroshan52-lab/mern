import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 200
    },

    description: {
        type: String,
        required: true,
        maxlength: 5000
    },

    summary: {
        type: String,
        default: "",
        maxlength: 2000
    },

    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);