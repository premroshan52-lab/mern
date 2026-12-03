import express from "express";
import upload from "../middleware/upload.js";

import {
    getTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

const router = express.Router();

router.get("/", getTasks);

router.post(
    "/",
    upload.single("attachment"),
    createTask
);

router.get("/:id", getTaskById);

router.put(
    "/:id",
    upload.single("attachment"),
    updateTask
);

router.delete("/:id", deleteTask);

export default router;