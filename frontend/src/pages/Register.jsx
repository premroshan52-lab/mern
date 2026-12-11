import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";
import { registerUser } from "../services/UserApi";

function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [registered, setRegistered] = useState(false);

    const handleChange = (event) => {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
        setMessage("");
    };

    const handleRegister = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setMessage("");
        try {
            const result = await registerUser(form);
            setMessage(result.message || "Your account is ready. Sign in to get started.");
            setRegistered(true);
            setForm({ name: "", email: "", password: "" });
            toast.success(result.message || "Welcome to the campus community.");
        } catch (error) {
            const errorMessage = error.response?.data?.message || "We couldn’t create your account. Please try again.";
            setMessage(errorMessage);
            toast.error(errorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="auth-layout">
            <div className="auth-story register-story">
                <span className="auth-story-mark"><Leaf size={19} /></span>
                <span className="page-eyebrow">Campus Commons</span>
                <h1>Make a little<br />room for good.</h1>
                <p>Find useful things, pass them on, and meet the people who make campus feel like yours.</p>
                <div className="auth-story-signature"><span /> Good finds. Good company.</div>
            </div>
            <form className="auth-form surface-card" onSubmit={handleRegister}>
                <div className="auth-form-heading">
                    <span className="page-eyebrow">Pull up a chair</span>
                    <h2>Join your campus</h2>
                    <p>A few details and you’re in.</p>
                </div>
                <label className="form-field">
                    <span className="form-label">Your name</span>
                    <span className="auth-input-wrap"><UserRound size={15} /><input name="name" autoComplete="name" placeholder="How should we call you?" value={form.name} onChange={handleChange} required /></span>
                </label>
                <label className="form-field">
                    <span className="form-label">Campus email</span>
                    <span className="auth-input-wrap"><Mail size={15} /><input name="email" type="email" autoComplete="email" placeholder="you@campus.edu" value={form.email} onChange={handleChange} required /></span>
                </label>
                <label className="form-field">
                    <span className="form-label">Password</span>
                    <span className="auth-input-wrap"><LockKeyhole size={15} /><input name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={handleChange} minLength={8} required /></span>
                </label>
                {message && <p className={registered ? "auth-success" : "auth-error"} role="status">{message}</p>}
                <button className="button-primary auth-submit" type="submit" disabled={submitting}>{submitting ? "Creating your account…" : registered ? "Create another account" : "Create account"} <ArrowRight size={15} /></button>
                <p className="auth-switch">Already one of us? <Link to="/login">Sign in</Link></p>
            </form>
        </section>
    );
}

export default Register;
