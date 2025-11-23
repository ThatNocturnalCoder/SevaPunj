export default function Topbar() {
  return (
    <div
      style={{
        height: "70px",
        width: "100%",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <h3 style={{ margin: 0, fontWeight: 600, color: "#1f3b73" }}>Welcome back</h3>

      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div style={{ fontSize: "20px", cursor: "pointer" }}>🔔</div>
        <div
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "#1f3b73",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          U
        </div>
      </div>
    </div>
  );
}
