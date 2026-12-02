import React, { useState, useEffect } from "react";

import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/ProductApi";

function Products() {

    const [products, setProducts] = useState([]);
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [message, setMessage] = useState("");

    // GET products from MongoDB
    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            setMessage("Unable to fetch products");
            console.log(error);
        }
    };

    // Automatically fetch products
    useEffect(() => {
        fetchProducts();
    }, []);

    // Clear input fields
    const clearForm = () => {
        setId("");
        setName("");
        setPrice("");
    };

    // ADD product
    const handleAdd = async () => {
        try {
            await addProduct({
                id: Number(id),
                name: name.trim(),
                price: Number(price)
            });

            await fetchProducts();
            clearForm();
            setMessage("Product added successfully");

        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    // UPDATE product
    const handleUpdate = async () => {
        try {
            await updateProduct(id, {
                name: name.trim(),
                price: Number(price)
            });

            await fetchProducts();
            clearForm();
            setMessage("Product updated successfully");

        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    // DELETE product
    const handleDelete = async (productId) => {
        try {
            await deleteProduct(productId);
            await fetchProducts();
            setMessage("Product deleted successfully");

        } catch (error) {
            setMessage(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="p-6 text-black">

            <h1 className="text-2xl font-bold mb-4">
                Products Data
            </h1>

            <button
                onClick={fetchProducts}
                className="bg-blue-600 text-white p-2 rounded mb-4"
            >
                Get Products
            </button>

            <div className="flex flex-wrap gap-3 mb-5">

                <input
                    type="number"
                    placeholder="Enter product ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    className="border p-2 rounded bg-white"
                />

                <input
                    type="text"
                    placeholder="Enter product name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 rounded bg-white"
                />

                <input
                    type="number"
                    placeholder="Enter price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="border p-2 rounded bg-white"
                />

                <button
                    onClick={handleAdd}
                    disabled={!id || !name.trim() || price === ""}
                    className="bg-green-600 text-white p-2 rounded"
                >
                    Add Product
                </button>

                <button
                    onClick={handleUpdate}
                    disabled={!id || !name.trim() || price === ""}
                    className="bg-yellow-500 text-white p-2 rounded"
                >
                    Update Product
                </button>

            </div>

            <p className="mb-4">{message}</p>

            <table className="w-full bg-white border">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {products.map((product) => (
                        <tr
                            key={product._id}
                            className="border-b text-center"
                        >
                            <td className="p-3">{product.id}</td>
                            <td className="p-3">{product.name}</td>
                            <td className="p-3">₹{product.price}</td>

                            <td className="p-3">

                                <button
                                    onClick={() => {
                                        setId(product.id);
                                        setName(product.name);
                                        setPrice(product.price);
                                    }}
                                    className="bg-blue-500 text-white p-2 rounded mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(product.id)}
                                    className="bg-red-600 text-white p-2 rounded"
                                >
                                    Delete
                                </button>

                            </td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Products;