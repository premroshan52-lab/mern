import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, roles, children }) {

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (roles && !roles.includes(user.role)) {
        return (
            <div className="text-center p-10">
                <h1 className="text-4xl font-bold text-red-600">
                    403
                </h1>

                <p className="mt-3">
                    Access Denied
                </p>
            </div>
        );
    }

    return children;
}

export default ProtectedRoute;