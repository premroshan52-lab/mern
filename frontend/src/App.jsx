import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster, toast } from "sonner";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Products = lazy(() => import("./pages/Products"));
const SellProduct = lazy(() => import("./pages/SellProduct"));
const Cart = lazy(() => import("./pages/Cart"));
const Orders = lazy(() => import("./pages/Orders"));
const Tasks = lazy(() => import("./pages/Tasks"));
const Profile = lazy(() => import("./pages/Profile"));
const Users = lazy(() => import("./pages/Users"));
const Admin = lazy(() => import("./pages/Admin"));
const Test = lazy(() => import("./pages/Test"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Activity = lazy(() => import("./pages/Activity"));
const Chat = lazy(() => import("./pages/Chat"));

import { getProfile } from "./services/UserApi";
import socket from "./services/socket";

import "./App.css";

function App() {
    const location = useLocation();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activities, setActivities] = useState([]);
    const [messages, setMessages] = useState([]);
    const [connected, setConnected] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("campus-theme") || "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        getProfile()
            .then((data) => setUser(data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem("campus-theme", theme);
        } catch {
            toast.error("Your theme preference could not be saved.");
        }
    }, [theme]);

    const userId = user?._id || user?.id;
    const handleUserChange = (nextUser) => {
        setUser(nextUser);
        if (!nextUser) {
            setConnected(false);
            setMessages([]);
            setActivities([]);
        }
    };

    useEffect(() => {
        if (!userId) {
            socket.disconnect();
            return undefined;
        }

        const onConnect = () => setConnected(true);
        const onDisconnect = () => setConnected(false);
        const onActivity = (data) => setActivities((current) => [data, ...current].slice(0, 50));
        const onMessage = (data) => setMessages((current) => [...current, data].slice(-50));
        const onNotification = (data) => {
            if (data?.message) toast(data.message);
        };
        const onActivityHistory = (data) => setActivities(Array.isArray(data) ? data : []);
        const onChatHistory = (data) => setMessages(Array.isArray(data) ? data : []);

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

    if (loading) {
        return (
            <div className={`app-shell boot-screen${theme === "dark" ? " dark" : ""}`} data-theme={theme}>
                <div className="boot-mark">C</div>
                <div className="boot-loading">Making room for your campus...</div>
            </div>
        );
    }

    const isAuthPage = ["/login", "/register"].includes(location.pathname);
    const showSidebar = Boolean(user) && !isAuthPage;

    return (
        <div className={`app-shell${theme === "dark" ? " dark" : ""}`} data-theme={theme}>
            <Toaster
                position="top-right"
                richColors
                closeButton
                toastOptions={{ className: "campus-toast" }}
            />
            <Navbar
                user={user}
                theme={theme}
                onToggleTheme={() => setTheme((current) => current === "light" ? "dark" : "light")}
                onToggleSidebar={() => setMobileNavOpen((current) => !current)}
            />
            {showSidebar && (
                <button
                    className={`mobile-scrim ${mobileNavOpen ? "visible" : ""}`}
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setMobileNavOpen(false)}
                />
            )}
            <div className={showSidebar ? "workspace-layout" : "public-layout"}>
                {showSidebar && (
                    <Sidebar
                        user={user}
                        setUser={handleUserChange}
                        mobileOpen={mobileNavOpen}
                        onNavigate={() => setMobileNavOpen(false)}
                    />
                )}
                <main className={showSidebar ? "workspace-main" : "public-main"}>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                            <Suspense fallback={<div className="page-loading"><span className="skeleton page-loading-bar" /><span className="skeleton page-loading-panel" /></div>}>
                            <Routes location={location}>
                                <Route path="/" element={<Home user={user} />} />
                                <Route path="/login" element={<Login setUser={handleUserChange} />} />
                                <Route path="/register" element={<Register />} />
                                <Route path="/dashboard" element={
                                    <ProtectedRoute user={user}><Dashboard user={user} /></ProtectedRoute>
                                } />
                                <Route path="/products" element={
                                    <ProtectedRoute user={user}><Products user={user} /></ProtectedRoute>
                                } />
                                <Route path="/sell-product" element={
                                    <ProtectedRoute user={user}><SellProduct /></ProtectedRoute>
                                } />
                                <Route path="/cart" element={
                                    <ProtectedRoute user={user}><Cart /></ProtectedRoute>
                                } />
                                <Route path="/orders" element={
                                    <ProtectedRoute user={user}><Orders /></ProtectedRoute>
                                } />
                                <Route path="/tasks" element={
                                    <ProtectedRoute user={user}><Tasks /></ProtectedRoute>
                                } />
                                <Route path="/profile" element={
                                    <ProtectedRoute user={user}><Profile user={user} setUser={handleUserChange} /></ProtectedRoute>
                                } />
                                <Route path="/activity" element={
                                    <ProtectedRoute user={user}>
                                        <Activity activities={activities} connected={connected} />
                                    </ProtectedRoute>
                                } />
                                <Route path="/chat" element={
                                    <ProtectedRoute user={user}>
                                        <Chat user={user} messages={messages} connected={connected} />
                                    </ProtectedRoute>
                                } />
                                <Route path="/users" element={
                                    <ProtectedRoute user={user} roles={["admin"]}><Users /></ProtectedRoute>
                                } />
                                <Route path="/admin" element={
                                    <ProtectedRoute user={user} roles={["admin"]}><Admin /></ProtectedRoute>
                                } />
                                <Route path="/test" element={
                                    <ProtectedRoute user={user} roles={["admin"]}><Test /></ProtectedRoute>
                                } />
                                <Route path="*" element={
                                    <section className="not-found surface-card">
                                        <span className="page-eyebrow">Lost on campus?</span>
                                        <h1 className="page-title">This page isn’t on the map.</h1>
                                        <p className="page-description">Try heading back to the marketplace.</p>
                                    </section>
                                } />
                            </Routes>
                            </Suspense>
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
            <Footer />
        </div>
    );
}

export default App;
