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

import Activity from "./pages/Activity";
import Chat from "./pages/Chat";

import { getProfile } from "./services/UserApi";
import socket from "./services/socket";

import "./App.css";

function App() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [activities, setActivities] = useState([]);
    const [messages, setMessages] = useState([]);
    const [notification, setNotification] = useState("");
    const [connected, setConnected] = useState(false);

    useEffect(() => {

        getProfile()
            .then(data => setUser(data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));

    }, []);

    const userId = user?._id || user?.id;

    useEffect(() => {

        if (!userId) {
            socket.disconnect();
            setConnected(false);
            setMessages([]);
            setActivities([]);
            setNotification("");
            return;
        }

        const onConnect = () => {
            setConnected(true);
        };

        const onDisconnect = () => {
            setConnected(false);
        };

        const onActivity = (data) => {
            setActivities(prev => [data, ...prev].slice(0, 50));
        };

        const onMessage = (data) => {
            setMessages(prev => [...prev, data].slice(-50));
        };

        const onNotification = (data) => {
            setNotification(data.message);
        };

        const onActivityHistory = (data) => {
            setActivities(data);
        };

        const onChatHistory = (data) => {
            setMessages(data);
        };

        socket.on("connect", onConnect);
        socket.on("disconnect", onDisconnect);

        socket.on("activity", onActivity);
        socket.on("receiveMessage", onMessage);
        socket.on("notification", onNotification);

        socket.on("activityHistory", onActivityHistory);
        socket.on("chatHistory", onChatHistory);

        socket.connect();

        return () => {

            socket.off("connect", onConnect);
            socket.off("disconnect", onDisconnect);

            socket.off("activity", onActivity);
            socket.off("receiveMessage", onMessage);
            socket.off("notification", onNotification);

            socket.off("activityHistory", onActivityHistory);
            socket.off("chatHistory", onChatHistory);

            socket.disconnect();
        };

    }, [userId]);

    useEffect(() => {

        if (!notification) return;

        const timer = setTimeout(() => {
            setNotification("");
        }, 4000);

        return () => clearTimeout(timer);

    }, [notification]);

    if (loading) {
        return <p className="p-5">Loading...</p>;
    }

    return (
        <div className="min-h-screen flex flex-col">

            <Navbar user={user} setUser={setUser} />

            {notification && user && (
                <div className="fixed top-20 right-5 z-50 bg-gray-900 text-white p-4 rounded-lg shadow-lg">

                    <p className="font-semibold">
                        New Notification
                    </p>

                    <p className="text-sm">
                        {notification}
                    </p>

                </div>
            )}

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
                            path="/activity"
                            element={
                                <ProtectedRoute user={user}>
                                    <Activity
                                        activities={activities}
                                        connected={connected}
                                    />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/chat"
                            element={
                                <ProtectedRoute user={user}>
                                    <Chat
                                        user={user}
                                        messages={messages}
                                        connected={connected}
                                    />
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