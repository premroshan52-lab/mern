import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { getProfile } from "../services/UserApi";

function ProtectedRoute({ children }) {

    const [login, setLogin] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        getProfile()
            .then(() => setLogin(true))
            .catch((err) => {

                if (err.response?.status === 401 ||
                    err.response?.status === 404) {

                    setLogin(false);

                } else {

                    setError("Unable to verify login. Try again.");
                }
            });

    }, []);

    if (error) {
        return <p className="text-red-600">{error}</p>;
    }

    if (login === null) {
        return <p>Loading...</p>;
    }

    if (!login) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;