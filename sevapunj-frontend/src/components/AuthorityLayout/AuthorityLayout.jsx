import { Link } from "react-router-dom";

const layoutStyle = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  background: "#f5f7fe",
};

const navbarStyle = {
  height: "70px",
  background: "#ffffff",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 30px",
  borderBottom: "1px solid #e5e7eb",
  boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  position: "sticky",
  top: 0,
  zIndex: 10,
};

const contentStyle = {
  padding: "40px 60px",   // full width clean layout
  width: "100%",
};

export default function AuthorityLayout({ children }) {
  return (
    <div style={layoutStyle}>

      {/* Top Bar */}
      <nav style={navbarStyle}>
        <h2 style={{ fontWeight: 600, color: "#1f3b73", margin: 0 }}>
          Authority Panel
        </h2>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <span style={{ fontSize: "22px" }}>🔔</span>
          <div
            style={{
              width: "42px",
              height: "42px",
              background: "#1f3b73",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 600,
            }}
          >
            A
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div style={contentStyle}>{children}</div>
    </div>
  );
}
