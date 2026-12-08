import express from "express";

import {
    registerUser,
    loginUser,
    logoutUser,
    getProfile,
    getAllUsers,
    deleteUser
} from "../controller/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", authMiddleware, logoutUser);

router.get("/profile", authMiddleware, getProfile);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    getAllUsers
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteUser
);

export default router;