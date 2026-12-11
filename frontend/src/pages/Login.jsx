import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Leaf, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { loginUser } from "../services/UserApi";

function Login({ setUser }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setMessage("");
        try {
            const result = await loginUser({ email, password });
            setUser(result.user);
            toast.success(result.message || "Welcome back.");
            navigate(result.user?.role === "admin" ? "/admin" : "/dashboard");
        } catch (error) {
            const errorMessage = error.response?.data?.message || "We couldn’t sign you in. Check your details and try again.";
            setMessage(errorMessage);
            toast.error(errorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="auth-layout">
            <div className="auth-story">
                <span className="auth-story-mark"><Leaf size={19} /></span>
                <span className="page-eyebrow">Campus Commons</span>
                <h1>Good to see<br />you again.</h1>
                <p>Your people, your finds, your corner of campus — right where you left them.</p>
                <div className="auth-story-signature"><span /> Good finds. Good company.</div>
            </div>
            <form className="auth-form surface-card" onSubmit={handleLogin}>
                <div className="auth-form-heading">
                    <span className="page-eyebrow">Welcome back</span>
                    <h2>Sign in to your space</h2>
                    <p>Pick up where campus left off.</p>
                </div>
                <label className="form-field">
                    <span className="form-label">Campus email</span>
                    <span className="auth-input-wrap"><Mail size={15} /><input type="email" autoComplete="email" placeholder="you@campus.edu" value={email} onChange={(event) => setEmail(event.target.value)} required /></span>
                </label>
                <label className="form-field">
                    <span className="form-label">Password</span>
                    <span className="auth-input-wrap"><LockKeyhole size={15} /><input type="password" autoComplete="current-password" placeholder="Your password" value={password} onChange={(event) => setPassword(event.target.value)} required /></span>
                </label>
                {message && <p className="auth-error" role="alert">{message}</p>}
                <button className="button-primary auth-submit" type="submit" disabled={submitting}>{submitting ? "Signing you in…" : "Sign in"} <ArrowRight size={15} /></button>
                <p className="auth-switch">New to campus? <Link to="/register">Make yourself at home</Link></p>
            </form>
        </section>
    );
}

export default Login;
