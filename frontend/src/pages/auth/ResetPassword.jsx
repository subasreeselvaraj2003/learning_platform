import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [status, setStatus] = useState({ type: "", message: "" });
    const [loading, setLoading] = useState(false);

    if (!token) {
        return (
            <div className="auth-container">
                <div className="glass-card auth-card">
                    <h2>Invalid Request</h2>
                    <p>No security token provided. Please request a new link.</p>
                    <Link to="/forgot-password" style={{ color: 'var(--primary)', fontWeight: 600 }}>Request Link</Link>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setStatus({ type: "error", message: "Passwords do not match" });
        }

        setLoading(true);
        try {
            await axiosClient.post("/api/auth/reset-password", {
                token,
                newPassword: password
            });
            setStatus({ type: "success", message: "Password reset successfully! Redirecting..." });
            setTimeout(() => navigate("/login"), 3000);
        } catch (err) {
            setStatus({ type: "error", message: err.response?.data || "Failed to reset password. Link may be expired." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container animate-in">
            <div className="glass-card auth-card card-3d">
                <div style={{ marginBottom: '2.5rem' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>🛡️</div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Set New Password</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Security is our priority. Choose a strong password.</p>
                </div>

                <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label className="premium-label">New Password</label>
                        <input
                            type="password"
                            className="premium-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label className="premium-label">Confirm New Password</label>
                        <input
                            type="password"
                            className="premium-input"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    {status.message && (
                        <div className={`glass-card ${status.type === 'success' ? 'success-card' : 'error-card'}`} style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                            {status.message}
                        </div>
                    )}

                    <button type="submit" className="premium-btn" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                        {loading ? "Updating..." : "Update Password"}
                    </button>
                </form>
            </div>
        </div>
    );
}
