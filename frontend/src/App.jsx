import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import SellProduct from "./pages/SellProduct";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";
import Users from "./pages/Users";
import Test from "./pages/Test";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { getProfile } from "./services/UserApi";

import "./App.css";

function App() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkUser = async () => {
            try {
                const data = await getProfile();
                setUser(data);

            } catch (error) {
                console.log(
                    "Profile request:",
                    error.response?.data?.message || error.message
                );

                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkUser();

    }, []);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p>Loading Campus Marketplace...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar user={user} setUser={setUser} />

            <div className="flex flex-col md:flex-row flex-1 bg-gray-100">

                {user && (
                    <Sidebar user={user} setUser={setUser} />
                )}

                <main className="flex-1 p-6 text-black min-w-0">

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route
                            path="/login"
                            element={<Login setUser={setUser} />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute user={user}>
                                    <Dashboard user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/products"
                            element={
                                <ProtectedRoute user={user}>
                                    <Products user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/sell-product"
                            element={
                                <ProtectedRoute user={user}>
                                    <SellProduct user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/cart"
                            element={
                                <ProtectedRoute user={user}>
                                    <Cart user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/orders"
                            element={
                                <ProtectedRoute user={user}>
                                    <Orders user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/tasks"
                            element={
                                <ProtectedRoute user={user}>
                                    <Tasks />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute user={user}>
                                    <Profile user={user} />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/users"
                            element={
                                <ProtectedRoute
                                    user={user}
                                    roles={["admin"]}
                                >
                                    <Users />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute
                                    user={user}
                                    roles={["admin"]}
                                >
                                    <Users />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/test"
                            element={
                                <ProtectedRoute
                                    user={user}
                                    roles={["admin"]}
                                >
                                    <Test />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="*"
                            element={<p>Page not found</p>}
                        />

                    </Routes>

                </main>

            </div>

            <Footer />

        </div>
    );
}

export default App;