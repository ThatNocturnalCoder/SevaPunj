import { Link, useLocation } from "react-router-dom";

const sidebarStyle = {
  width: "240px",
  minHeight: "100vh",
  background: "#1f3b73",
  color: "#ffffff",
  padding: "24px 18px",
  display: "flex",
  flexDirection: "column",
  gap: "22px",
};

const linkStyle = (active) => ({
  padding: "10px 14px",
  borderRadius: "8px",
  display: "block",
  textDecoration: "none",
  color: active ? "#1f3b73" : "#ffffff",
  background: active ? "#ffffff" : "transparent",
  fontWeight: 500,
  transition: "0.2s all",
});

export default function Sidebar() {
  const location = useLocation();

  return (
    <div style={sidebarStyle}>
      <div style={{ fontSize: "24px", fontWeight: 700, marginBottom: "20px" }}>
        SevaPunj
      </div>

      <Link to="/dashboard" style={linkStyle(location.pathname === "/dashboard")}>
        Home
      </Link>

      <Link
        to="/file-complaint"
        style={linkStyle(location.pathname === "/file-complaint")}
      >
        File Complaint
      </Link>

      <Link
        to="/my-complaints"
        style={linkStyle(location.pathname === "/my-complaints")}
      >
        My Complaints
      </Link>

      <Link
        to="/profile"
        style={linkStyle(location.pathname === "/profile")}
      >
        Profile
      </Link>

      <Link to="/login" style={{ marginTop: "auto", color: "#fff" }}>
        Logout
      </Link>
    </div>
  );
}
