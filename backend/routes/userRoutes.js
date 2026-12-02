import express from "express";

import {
    getUsers,
    addUser,
    getUserById,
    updateUser,
    deleteUser
} from "../controller/userController.js";

import { validateUser } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", validateUser, addUser);
router.get("/:id", getUserById);
router.put("/:id", validateUser, updateUser);
router.delete("/:id", deleteUser);

export default router;