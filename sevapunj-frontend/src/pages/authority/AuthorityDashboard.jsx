import AuthorityLayout from "../../components/AuthorityLayout/AuthorityLayout";
import { useState } from "react";
import MapOverview from "../../components/MapOverview";

export default function AuthorityDashboard() {
  const [stats] = useState({
    total: 152,
    pending: 28,
    inProgress: 40,
    resolved: 84,
    highPriority: 9,
  });

  const recent = [
    { text: "New pothole complaint assigned to Roads Department", time: "10 min ago" },
    { text: "Garbage overflow complaint marked as resolved", time: "1 hour ago" },
    { text: "Streetlight repair request escalated", time: "3 hours ago" },
  ];

  return (
    <AuthorityLayout>
      <div style={styles.container}>
        <h2 style={styles.title}>Authority Dashboard</h2>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          <StatCard label="Total Complaints" value={stats.total} color="#2563eb" />
          <StatCard label="Pending Review" value={stats.pending} color="#f43f5e" />
          <StatCard label="In Progress" value={stats.inProgress} color="#f59e0b" />
          <StatCard label="Resolved" value={stats.resolved} color="#10b981" />
        </div>

        <div style={styles.mainGrid}>
          {/* High Priority Card */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>High Priority Complaints</h3>
            {stats.highPriority === 0 ? (
              <p style={{ fontSize: "14px", color: "#6b7280" }}>
                No high-priority complaints at the moment.
              </p>
            ) : (
              <p style={{ fontSize: "14px", fontWeight: 600 }}>
                {stats.highPriority} high-severity complaints require attention.
              </p>
            )}
          </div>

          {/* Map */}
          <div style={styles.mapCard}>
            <h3 style={styles.cardTitle}>City Complaints Map</h3>
            <MapOverview />
          </div>

          {/* Recent Updates */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Recent Updates</h3>
            <ul style={styles.timeline}>
              {recent.map((item, i) => (
                <li key={i} style={styles.timelineItem}>
                  <div style={styles.dot}></div>
                  <div>
                    <div style={styles.activityText}>{item.text}</div>
                    <div style={styles.activityTime}>{item.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AuthorityLayout>
  );
}

/* ---- STAT CARD COMPONENT ---- */
function StatCard({ label, value, color }) {
  return (
    <div style={styles.statCard}>
      <div style={{ fontSize: "14px", color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: "28px", fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

/* ---- STYLES ---- */
const styles = {
  /* Centers the whole content */
  container: {
    maxWidth: "100%",
    margin: "0 auto",
    padding: "20px",
  },

  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "22px",
    color: "#1f3b73",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },

  statCard: {
    background: "#fff",
    padding: "24px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
  },

  mainGrid: {
    marginTop: "28px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "22px",
  },

  card: {
    background: "#fff",
    padding: "22px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "14px",
  },

  mapCard: {
    gridColumn: "1 / -1",
    background: "#ffffff",
    padding: "22px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
    marginTop: "25px",
  },

  timeline: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },

  timelineItem: {
    display: "flex",
    gap: "12px",
    marginBottom: "14px",
  },

  dot: {
    width: "10px",
    height: "10px",
    background: "#2563eb",
    borderRadius: "50%",
    marginTop: "6px",
  },

  activityText: {
    fontSize: "14px",
    fontWeight: 500,
  },

  activityTime: {
    fontSize: "12px",
    color: "#6b7280",
    marginTop: "2px",
  },
};
