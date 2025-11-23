import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";

export default function UserSignup() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    setLoading(true);

    // TODO: replace with real API call
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 800);
  };

  return (
    <AuthLayout variant="citizen">
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "6px" }}>
        Create Citizen Account
      </h2>
      <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
        Register once to file and track grievances across departments.
      </p>

      <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <div>
          <label style={labelStyle}>Full Name</label>
          <input
            style={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your name"
          />
        </div>
        <div>
          <label style={labelStyle}>Mobile Number</label>
          <input
            style={inputStyle}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            placeholder="10-digit number"
          />
        </div>
        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            style={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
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
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>

      <div style={{ marginTop: "16px", fontSize: "12px", color: "#6b7280" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#1f3b73", fontWeight: 500 }}>
          Login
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

const labelStyle = {
  fontSize: "13px",
  color: "#374151",
};
