import User from "../model/User.js";

// Get all users
export const getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

// Add user
export const addUser = async (req, res) => {
    const newUser = await User.create(req.body);
    res.status(201).json(newUser);
};

// Get one user
export const getUserById = async (req, res) => {
    const result = await User.findById(req.params.id);
    res.json(result);
};

// Update user
export const updateUser = async (req, res) => {
    const result = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    res.json(result);
};

// Delete user
export const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
};