import Task from "../model/Task.js";
import cloudinary from "../config/cloudinary.js";

// Upload image to Cloudinary
const uploadImage = (file) => {
    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload_stream(
            {
                folder: "campus_marketplace/tasks",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result.secure_url);
                }
            }
        ).end(file.buffer);

    });
};

// GET all tasks
export const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

// CREATE task
export const createTask = async (req, res, next) => {
    try {
        let attachment = "";

        if (req.file) {
            attachment = await uploadImage(req.file);
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            attachment: attachment
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }
};

// GET task by ID
export const getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(task);

    } catch (error) {
        next(error);
    }
};

// UPDATE task
export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        task.title = req.body.title ?? task.title;
        task.description =
            req.body.description ?? task.description;
        task.status = req.body.status ?? task.status;

        if (req.file) {
            task.attachment = await uploadImage(req.file);
        }

        await task.save();

        res.json(task);

    } catch (error) {
        next(error);
    }
};

// DELETE task
export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};