import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String,
        enum: ["Available", "Sold"],
        default: "Available"
    }
}, {
    timestamps: true
});

const Task = mongoose.model("Task", taskSchema);

export default Task;