import DashboardLayout from "../components/DashboardLayout/DashboardLayout";
import { useState } from "react";

export default function CitizenDashboard() {
  // ---- temporary dummy data ----
  const [stats] = useState({
    active: 2,
    inProgress: 4,
    resolved: 12,
    total: 18,
  });

  const activeComplaints = [
    {
      id: "CMP-0012",
      issue: "Pothole",
      location: "MG Road",
      status: "in_progress",
      date: "22 Nov 2025",
    },
    {
      id: "CMP-0013",
      issue: "Garbage Dump",
      location: "Koramangala 5th Block",
      status: "open",
      date: "21 Nov 2025",
    },
  ];

  const activities = [
    { text: "Your complaint CMP-0011 was marked as resolved.", time: "2 hours ago" },
    { text: "You filed a complaint for streetlight failure.", time: "1 day ago" },
    { text: "Your account was successfully created.", time: "3 days ago" },
  ];

  const recentComplaints = [
    { issue: "Pothole on MG Road", status: "in_progress", date: "20 Nov 2025" },
    { issue: "Streetlight Failure", status: "resolved", date: "18 Nov 2025" },
  ];

  return (
    <DashboardLayout>
      <h2 style={styles.title}>Citizen Dashboard</h2>

      {/* ========== TOP STATS ========== */}
      <div style={styles.statsGrid}>
        <StatCard label="Active Complaints" value={stats.active} color="#2563eb" />
        <StatCard label="In Progress" value={stats.inProgress} color="#f59e0b" />
        <StatCard label="Resolved" value={stats.resolved} color="#10b981" />
        <StatCard label="Total Filed" value={stats.total} color="#6b7280" />
      </div>

      {/* ========== MAIN GRID ========== */}
      <div style={styles.mainGrid}>
        
        {/* LEFT SIDE → Active Complaints + Recent Complaints Table */}
        <div>
          {/* Active Complaints */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Active Complaints</h3>

            {activeComplaints.map((c) => (
              <div key={c.id} style={styles.complaintItem}>
                <div>
                  <div style={styles.complaintIssue}>{c.issue}</div>
                  <div style={styles.complaintMeta}>
                    {c.location} • {c.date}
                  </div>
                </div>

                <div
                  style={{
                    ...styles.statusBadge,
                    background:
                      c.status === "in_progress" ? "#fef3c7" : "#e0edff",
                    color:
                      c.status === "in_progress" ? "#b45309" : "#1d4ed8",
                  }}
                >
                  {c.status.replace("_", " ")}
                </div>
              </div>
            ))}
          </div>

          {/* Recent Complaints Table */}
          <div style={{ ...styles.card, marginTop: "24px" }}>
            <h3 style={styles.cardTitle}>Recent Complaints</h3>

            <div style={styles.tableHeader}>
              <span>Issue</span>
              <span>Status</span>
              <span>Date</span>
            </div>

            {recentComplaints.map((c, i) => (
              <div key={i} style={styles.tableRow}>
                <span>{c.issue}</span>
                <span style={styles.statusChip(c.status)}>
                  {c.status.replace("_", " ")}
                </span>
                <span>{c.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE → Recent Activity */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Recent Activity</h3>

          <ul style={styles.timeline}>
            {activities.map((item, index) => (
              <li key={index} style={styles.timelineItem}>
                <div style={styles.timelineDot}></div>
                <div>
                  <div style={styles.activityText}>{item.text}</div>
                  <div style={styles.activityTime}>{item.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}

/* ------------------------
   Reusable Stat Card
-------------------------*/
function StatCard({ label, value, color }) {
  return (
    <div style={styles.statCard}>
      <div style={{ fontSize: "13px", color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: "26px", fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

/* ------------------------
   STYLES
-------------------------*/
const styles = {
  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "26px",
    color: "#1f3b73",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
    marginBottom: "30px",
  },

  statCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },

  mainGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1.1fr",
    gap: "24px",
  },

  card: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "16px",
  },

  complaintItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid #f1f5f9",
  },

  complaintIssue: {
    fontSize: "15px",
    fontWeight: 600,
  },

  complaintMeta: {
    fontSize: "12px",
    color: "#6b7280",
  },

  statusBadge: {
    padding: "4px 10px",
    borderRadius: "10px",
    fontSize: "12px",
    fontWeight: 600,
    textTransform: "capitalize",
  },

  timeline: {
    padding: 0,
    margin: 0,
    listStyle: "none",
  },

  timelineItem: {
    display: "flex",
    gap: "12px",
    marginBottom: "14px",
  },

  timelineDot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: "#2563eb",
    marginTop: "6px",
  },

  activityText: {
    fontSize: "14px",
    fontWeight: 500,
  },

  activityTime: {
    fontSize: "12px",
    color: "#6b7280",
  },

  tableHeader: {
    display: "grid",
    gridTemplateColumns: "1fr 120px 120px",
    padding: "12px 16px",
    background: "#f5f7fb",
    fontWeight: 600,
    borderBottom: "1px solid #e5e7eb",
  },

  tableRow: {
    display: "grid",
    gridTemplateColumns: "1fr 120px 120px",
    padding: "12px 16px",
    borderBottom: "1px solid #f0f2f5",
    fontSize: "14px",
  },

  statusChip: (status) => ({
    padding: "4px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#fff",
    background:
      status === "resolved"
        ? "#22c55e"
        : status === "in_progress"
        ? "#f97316"
        : "#1f3b73",
    textTransform: "capitalize",
  }),
};
