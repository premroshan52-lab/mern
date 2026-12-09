import Product from "../model/Product.js";

// GET - All Products

export const getAllProducts = async (req, res, next) => {
    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        next(error);
    }
};


// GET - Product By ID

export const getProductById = async (req, res, next) => {
    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
};


// POST - Create Product

export const createProduct = async (req, res, next) => {
    try {

        const { name, description, price, category } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            category,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        next(error);
    }
};


// PUT - Update Product

export const updateProduct = async (req, res, next) => {
    try {

        const { name, description, price, category } = req.body;

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { name, description, price, category },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        next(error);
    }
};


// DELETE - Delete Product

export const deleteProduct = async (req, res, next) => {
    try {

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};