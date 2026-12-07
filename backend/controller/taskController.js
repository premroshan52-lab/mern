import Task from "../model/Task.js";

export const getTasks = async (req, res, next) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : { createdBy: req.user._id };

        const tasks = await Task.find(filter);

        res.json(tasks);

    } catch (error) {
        next(error);
    }
};

export const createTask = async (req, res, next) => {
    try {
        const { title, description, summary } = req.body;

        const task = await Task.create({
            title,
            description,
            summary,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const filter = { _id: req.params.id };

        if (req.user.role !== "admin") {
            filter.createdBy = req.user._id;
        }

        const { title, description, summary, status } = req.body;

        const task = await Task.findOneAndUpdate(
            filter,
            { title, description, summary, status },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found or access denied"
            });
        }

        res.json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const filter = { _id: req.params.id };

        if (req.user.role !== "admin") {
            filter.createdBy = req.user._id;
        }

        const task = await Task.findOneAndDelete(filter);

        if (!task) {
            return res.status(404).json({
                message: "Task not found or access denied"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};