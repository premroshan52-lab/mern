import { useState, useEffect } from "react";

import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from "../services/ProductApi";

function Products({ user }) {

    const [products, setProducts] = useState([]);
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    const emptyForm = {
        name: "",
        description: "",
        price: "",
        category: ""
    };

    const [form, setForm] = useState(emptyForm);

    const fetchProducts = async () => {
        try {
            setProducts(await getProducts());
        } catch (error) {
            setMessage("Unable to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = editId
                ? await updateProduct(editId, form)
                : await createProduct(form);

            setMessage(data.message);
            setForm(emptyForm);
            setEditId(null);
            fetchProducts();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Operation failed"
            );
        }
    };

    const handleEdit = (product) => {
        setEditId(product._id);

        setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category
        });
    };

    const handleDelete = async (id) => {
        try {
            const data = await deleteProduct(id);
            setMessage(data.message);
            fetchProducts();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">
                Campus Marketplace
            </h2>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-4 rounded shadow space-y-3"
            >
                {Object.keys(emptyForm).map((field) => (
                    <input
                        key={field}
                        name={field}
                        placeholder={field}
                        type={field === "price" ? "number" : "text"}
                        min={field === "price" ? 0 : undefined}
                        value={form[field]}
                        onChange={handleChange}
                        className="border p-2 w-full rounded"
                        required
                    />
                ))}

                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                    {editId ? "Update Product" : "Add Product"}
                </button>
            </form>

            <p className="my-4">{message}</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="bg-white p-4 rounded shadow"
                    >
                        <h3 className="font-bold">{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Category: {product.category}</p>
                        <p>Price: ₹{product.price}</p>
                        <p>Seller: {product.createdBy?.name}</p>

                        {(user.role === "admin" ||
                            product.createdBy?._id ===
                            (user.id || user._id)) && (

                            <div className="flex gap-2 mt-3">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="bg-blue-500 text-white px-3 py-1 rounded"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(product._id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;