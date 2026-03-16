import { useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState({ type: "", message: "" });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            await axiosClient.post("/api/auth/forgot-password", { email });
            setStatus({
                type: "success",
                message: "If an account exists for this email, we've logged a reset link to the system. (Check your backend terminal!)"
            });
        } catch (err) {
            setStatus({ type: "error", message: "Something went wrong. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container animate-in">
            <div className="glass-card auth-card card-3d">
                <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>📧</div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Forgot Password?</h2>
                    <p style={{ color: 'var(--text-muted)' }}>No worries! Enter your email and we'll send you a recovery link.</p>
                </div>

                {status.message ? (
                    <div className={`glass-card ${status.type === 'success' ? 'success-card' : 'error-card'}`} style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                        <p style={{ margin: 0, fontSize: '0.95rem' }}>{status.message}</p>
                        {status.type === 'success' && (
                            <Link to="/login" className="premium-btn" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
                                Back to Login
                            </Link>
                        )}
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <label className="premium-label">Registered Email</label>
                            <input
                                type="email"
                                className="premium-input"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="premium-btn" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                            {loading ? "Sending link..." : "Send Reset Link"}
                        </button>
                    </form>
                )}

                <div style={{ marginTop: '2rem', fontSize: '0.9rem' }}>
                    Remembered your password? <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)' }}>Sign In</Link>
                </div>
            </div>
        </div>
    );
}
