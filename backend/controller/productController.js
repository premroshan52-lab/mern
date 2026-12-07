import Product from "../model/Product.js";

export const getProducts = async (req, res, next) => {
    try {
        const products = await Product.find()
            .populate("createdBy", "name");

        res.json(products);

    } catch (error) {
        next(error);
    }
};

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
            message: "Product added successfully",
            product
        });

    } catch (error) {
        next(error);
    }
};

export const updateProduct = async (req, res, next) => {
    try {
        const filter = { _id: req.params.id };

        if (req.user.role !== "admin") {
            filter.createdBy = req.user._id;
        }

        const { name, description, price, category } = req.body;

        const product = await Product.findOneAndUpdate(
            filter,
            { name, description, price, category },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found or access denied"
            });
        }

        res.json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const filter = { _id: req.params.id };

        if (req.user.role !== "admin") {
            filter.createdBy = req.user._id;
        }

        const product = await Product.findOneAndDelete(filter);

        if (!product) {
            return res.status(404).json({
                message: "Product not found or access denied"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};