const layoutStyles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background: "linear-gradient(135deg, #eef3ff, #ffffff)", // One single clean background
  },

  left: {
    flex: 1.2,
    padding: "60px 80px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  right: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
  },

  logo: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#1f3b73",
    letterSpacing: "0.03em",
  },

  badge: {
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    color: "#6c7a96",
    marginBottom: "8px",
  },

  title: {
    fontSize: "32px",
    fontWeight: 600,
    color: "#1c2b48",
    marginBottom: "12px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#5b6477",
    maxWidth: "420px",
    lineHeight: 1.6,
  },

  footer: {
    fontSize: "12px",
    color: "#8b94a8",
    marginTop: "40px",
  },

  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    padding: "32px 28px",
    borderRadius: "16px",
    boxShadow: "0 18px 45px rgba(15, 23, 42, 0.08)",
    border: "1px solid #e3e8f5",
  },
};

export default function AuthLayout({ children, variant = "citizen" }) {
  const isCitizen = variant === "citizen";

  return (
    <div style={layoutStyles.page}>
      
      <div style={layoutStyles.left}>
        <div>
          <div style={layoutStyles.logo}>SevaPunj</div>
        </div>

        <div>
          <div style={layoutStyles.badge}>
            {isCitizen ? "CITIZEN PORTAL" : "AUTHORITY PORTAL"}
          </div>

          <h1 style={layoutStyles.title}>
            {isCitizen
              ? "Report civic issues in minutes."
              : "Monitor and resolve civic issues efficiently."}
          </h1>

          <p style={layoutStyles.subtitle}>
            {isCitizen
              ? "File location-tagged complaints with evidence and let SevaPunj route them to the right department."
              : "View high-priority complaints, track progress, and improve public service delivery."}
          </p>
        </div>

        <div style={layoutStyles.footer}>
          SevaPunj · Public Grievance Redressal · India
        </div>
      </div>

      <div style={layoutStyles.right}>
        <div style={layoutStyles.card}>{children}</div>
      </div>

    </div>
  );
}
