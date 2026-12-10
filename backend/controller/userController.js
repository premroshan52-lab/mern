import User from "../model/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register
export const registerUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: "member"
        });

        res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        next(error);
    }
};

// Login
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

       res.cookie("token", token, {

    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite: process.env.NODE_ENV === "production"
        ? "none"
        : "lax",

    maxAge: 24 * 60 * 60 * 1000,

    path: "/"
});

        res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

// Get logged-in user
export const getProfile = (req, res) => {

    if (!req.user) {
        return res.status(401).json({
            message: "Please login first"
        });
    }

    res.status(200).json({
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
    });
};

// Get all users
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json(users);

    } catch (error) {
        next(error);
    }
};

// Delete user
export const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                message: "Admin account cannot be deleted"
            });
        }

        const deletedUser = await User.findOneAndDelete({
            _id: req.params.id,
            role: "member"
        });

        if (!deletedUser) {
            return res.status(409).json({
                message: "Unable to delete user"
            });
        }

        const io = req.app.get("io");

        if (io) {
            io.in(`user:${req.params.id}`)
                .disconnectSockets(true);
        }

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

// Logout
export const logoutUser = (req, res) => {

    const io = req.app.get("io");

    if (io && req.user) {
        io.in(`user:${req.user._id}`).disconnectSockets(true);
    }

    res.clearCookie("token", {

    httpOnly: true,

    secure: process.env.NODE_ENV === "production",

    sameSite: process.env.NODE_ENV === "production"
        ? "none"
        : "lax",

    path: "/"
});

    res.status(200).json({
        message: "Logout successful"
    });
    
};