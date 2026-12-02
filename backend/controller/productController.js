import Product from "../model/Product.js";

// GET all products
export const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        next(error);
    }
};

// ADD product
export const addProduct = async (req, res, next) => {
    try {
        const { id, name, price } = req.body;

        const product = await Product.create({
            id,
            name,
            price
        });

        res.status(201).json(product);
    } catch (error) {
        next(error);
    }
};

// UPDATE product
export const updateProduct = async (req, res, next) => {
    try {
        const { name, price } = req.body;

        const product = await Product.findOneAndUpdate(
            { id: req.params.id },
            { name, price },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
};

// DELETE product
export const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findOneAndDelete({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};