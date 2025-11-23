import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";

export default function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // TODO: replace with real API call
    setTimeout(() => {
      setLoading(false);
      // simulate login success
      navigate("/dashboard");
    }, 800);
  };

  return (
    <AuthLayout variant="citizen">
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "6px" }}>
        Citizen Login
      </h2>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
        Use your registered mobile/email to access your complaint dashboard.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div>
          <label style={{ fontSize: "13px", color: "#374151" }}>Email</label>
          <input
            type="email"
            required
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label style={{ fontSize: "13px", color: "#374151" }}>Password</label>
          <input
            type="password"
            required
            style={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "6px",
            padding: "10px 14px",
            borderRadius: "999px",
            border: "none",
            fontSize: "14px",
            fontWeight: 500,
            background: "#1f3b73",
            color: "#ffffff",
            cursor: "pointer",
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div
        style={{
          marginTop: "16px",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "12px",
          color: "#6b7280",
        }}
      >
        <span>
          New to SevaPunj?{" "}
          <Link to="/signup" style={{ color: "#1f3b73", fontWeight: 500 }}>
            Create account
          </Link>
        </span>
        <Link to="/authority/login" style={{ color: "#6b7280" }}>
          Authority login
        </Link>
      </div>
    </AuthLayout>
  );
}

const inputStyle = {
  marginTop: "4px",
  width: "100%",
  padding: "9px 11px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  outline: "none",
};
