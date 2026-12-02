import React, { useState } from "react";
import api from "../services/api";

function Test() {

    const [message, setMessage] = useState("");

    const checkConnection = async () => {
        try {
            const res = await api.get("/");

            setMessage(res.data);
            console.log(res.data);

        } catch (error) {
            setMessage(error.message);
            console.log(error);
        }
    };

    return (
        <div className="p-6 text-black">

            <h1 className="text-2xl font-bold">
                Backend Connection Test
            </h1>

            <button
                onClick={checkConnection}
                className="bg-blue-600 text-white p-3 rounded mt-4"
            >
                Check Connection
            </button>

            <p className="mt-4">{message}</p>

        </div>
    );
}

export default Test;