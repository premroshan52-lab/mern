import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="bg-white p-8 rounded-lg shadow text-black">

            <h1 className="text-3xl font-bold mb-4">
                Campus Marketplace
            </h1>

            <p className="mb-5">
                Buy and sell products within your campus.
            </p>

            <div className="flex gap-4">

                <Link to="/products"
                    className="bg-blue-600 text-white px-4 py-2 rounded">
                    View Products
                </Link>

                <Link to="/sellproduct"
                    className="bg-green-600 text-white px-4 py-2 rounded">
                    Sell Product
                </Link>

            </div>
        </div>
    );
}

export default Home;