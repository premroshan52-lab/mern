import Task from "../model/Task.js";

// Get all tasks
export const getTasks = async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
};

// Add task
export const addTask = async (req, res) => {
    const newTask = await Task.create(req.body);
    res.status(201).json(newTask);
};

// Get one task
export const getTaskById = async (req, res) => {
    const result = await Task.findById(req.params.id);
    res.json(result);
};

// Update task
export const updateTask = async (req, res) => {
    const result = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    res.json(result);
};

// Delete task
export const deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted successfully" });
};