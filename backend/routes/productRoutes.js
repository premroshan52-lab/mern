import express from "express";

import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controller/productController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
    "/",
    authMiddleware,
    getAllProducts
);

router.get(
    "/:id",
    authMiddleware,
    getProductById
);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin", "member"),
    createProduct
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateProduct
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteProduct
);

export default router;