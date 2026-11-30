import React, { useState } from 'react';
import axios from 'axios';

const allowedDomains = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: allowedDomains
});

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error("Domain not allowed");
  }

  return config;
});

function Products() {

  const [products, setProducts] = useState([]);
  const [id, setid] = useState("");
  const [name, setname] = useState("");
  const [price, setprice] = useState("");

  const getproducts = async () => {
    try {
      const response = await api.get('/posts?_limit=5');

      setProducts(response.data.map(p => ({
        id: p.id,
        name: p.title,
        price: 100
      })));

    } catch (error) {
      alert("Unable to get products");
    }
  };

  const addproduct = async () => {
    try {
      const response = await api.post('/posts', {
        name: name,
        price: Number(price)
      });

      setProducts([...products, {
        ...response.data,
        id: Math.max(100, ...products.map(p => p.id)) + 1
      }]);

      setname("");
      setprice("");

    } catch (error) {
      alert("Unable to add product");
    }
  };

  const updateproduct = async () => {
    try {
      if (Number(id) <= 100) {
        await api.put(`/posts/${id}`, {
          name: name,
          price: Number(price)
        });
      }

      setProducts(products.map(p =>
        p.id === Number(id)
          ? { ...p, name: name, price: Number(price) }
          : p
      ));

      setid("");
      setname("");
      setprice("");

    } catch (error) {
      alert("Unable to update product");
    }
  };

  const deleteproduct = async (id) => {
    try {
      await api.delete(`/posts/${id}`);

      setProducts(products.filter(p => p.id !== id));

    } catch (error) {
      alert("Unable to delete product");
    }
  };

  return (
    <div className="p-6 text-black">

      <h2>Products data</h2>

      <button onClick={getproducts}>
        Get Products
      </button>

      <div className="flex flex-wrap gap-4 mt-3">

        <input
          placeholder="Enter product ID"
          value={id}
          onChange={e => setid(e.target.value)}
        />

        <input
          placeholder="Enter product name"
          value={name}
          onChange={e => setname(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={e => setprice(e.target.value)}
        />

        <button onClick={addproduct}>
          Add Product
        </button>

        <button onClick={updateproduct}>
          Update Product
        </button>

      </div>

      {products.map(p => (
        <div key={p.id} className="flex gap-5 mt-4">

          <p>{p.id}</p>
          <p>{p.name}</p>
          <p>₹{p.price}</p>

          <button onClick={() => deleteproduct(p.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default Products;