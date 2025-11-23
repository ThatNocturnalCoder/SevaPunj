import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout/DashboardLayout";

export default function ComplaintDetails() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/complaints/${id}`)
      .then((res) => res.json())
      .then((data) => setComplaint(data))
      .catch((err) =>
        console.error("Error loading complaint details:", err)
      );
  }, [id]);

  if (!complaint) return <DashboardLayout>Loading...</DashboardLayout>;

  return (
    <DashboardLayout>
      <h2 style={styles.title}>Complaint Details</h2>

      <div style={styles.mainGrid}>
        {/* LEFT */}
        <div style={styles.leftCard}>
          <img
            src={complaint.image_url}
            alt="Complaint"
            style={styles.image}
          />

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>AI Classification</h3>

            <DetailItem label="Issue" value={complaint.issue_class} />
            <DetailItem
              label="Confidence"
              value={(complaint.confidence * 100).toFixed(1) + "%"}
            />
            <DetailItem
              label="Severity"
              value={
                <span style={styles.severityBadge(complaint.severity)}>
                  {complaint.severity}
                </span>
              }
            />
          </div>
        </div>

        {/* RIGHT */}
        <div style={styles.rightCard}>
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Complaint Information</h3>
            <DetailItem label="Complaint ID" value={complaint.id} />
            <DetailItem label="Location" value={complaint.location} />
            <DetailItem label="Description" value={complaint.description} />
            <DetailItem label="Department" value={complaint.department} />
            <DetailItem label="Status" value={complaint.status} />
          </div>

          {/* Timeline */}
          <div style={{ ...styles.section, marginTop: "30px" }}>
            <h3 style={styles.sectionTitle}>Progress Timeline</h3>

            <ul style={styles.timeline}>
              {complaint.timeline?.map((item, i) => (
                <li key={i} style={styles.timelineItem}>
                  <div style={styles.timelineDot}></div>
                  <div>
                    <div style={styles.timelineText}>{item.text}</div>
                    <div style={styles.timelineTime}>{item.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function DetailItem({ label, value }) {
  return (
    <div style={styles.detailRow}>
      <span style={styles.detailLabel}>{label}</span>
      <span style={styles.detailValue}>{value}</span>
    </div>
  );
}

const styles = {
  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "26px",
    color: "#1f3b73",
  },

  mainGrid: {
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: "24px",
  },

  leftCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
  },

  rightCard: {
    background: "#fff",
    padding: "22px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
  },

  image: {
    width: "100%",
    borderRadius: "12px",
    marginBottom: "18px",
  },

  section: { marginTop: "10px" },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "14px",
  },

  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
  },

  detailLabel: { fontSize: "14px", color: "#6b7280" },
  detailValue: { fontSize: "14px", fontWeight: 600 },

  severityBadge: (severity) => ({
    padding: "4px 12px",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: 600,
    background:
      severity === "critical"
        ? "#ef4444"
        : severity === "high"
        ? "#f59e0b"
        : severity === "medium"
        ? "#3b82f6"
        : "#10b981",
    textTransform: "capitalize",
  }),

  timeline: { listStyle: "none", padding: 0, margin: 0 },

  timelineItem: {
    display: "flex",
    gap: "12px",
    marginBottom: "14px",
  },

  timelineDot: {
    width: "10px",
    height: "10px",
    background: "#2563eb",
    borderRadius: "50%",
    marginTop: "6px",
  },

  timelineText: { fontSize: "14px", fontWeight: 500 },
  timelineTime: { fontSize: "12px", color: "#6b7280" },
};
