import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";

export default function AuthorityLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // TODO: call backend /authority/login
    setTimeout(() => {
      setLoading(false);
      navigate("/authority/dashboard");
    }, 800);
  };

  return (
    <AuthLayout variant="authority">
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "6px" }}>
        Authority Login
      </h2>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
        Restricted access for designated officials to manage and resolve grievances.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div>
          <label style={{ fontSize: "13px", color: "#374151" }}>Official Email</label>
          <input
            type="email"
            required
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@mc.gov.in"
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
            background: "#2563eb",
            color: "#ffffff",
            cursor: "pointer",
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? "Signing in..." : "Sign in as Authority"}
        </button>
      </form>

      <div style={{ marginTop: "16px", fontSize: "12px", color: "#6b7280" }}>
        Back to{" "}
        <Link to="/login" style={{ color: "#1f3b73", fontWeight: 500 }}>
          Citizen Login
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
