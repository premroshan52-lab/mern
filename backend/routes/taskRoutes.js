import express from "express";

import {
    getTasks,
    addTask,
    getTaskById,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

import { validateTask } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getTasks);
router.post("/", validateTask, addTask);
router.get("/:id", getTaskById);
router.put("/:id", validateTask, updateTask);
router.delete("/:id", deleteTask);

export default router;