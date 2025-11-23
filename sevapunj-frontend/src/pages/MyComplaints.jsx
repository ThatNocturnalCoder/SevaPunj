import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/complaints/all")
      .then((res) => res.json())
      .then((data) => setComplaints(data))
      .catch((err) => console.error("Error loading complaints:", err));
  }, []);

  return (
    <DashboardLayout>
      <h2 style={styles.title}>My Complaints</h2>

      <div style={styles.list}>
        {complaints.length === 0 ? (
          <p>No complaints filed yet.</p>
        ) : (
          complaints.map((c) => (
            <div key={c.id} style={styles.card}>
              <img src={c.image_url} alt="" style={styles.image} />

              <div style={styles.info}>
                <h3 style={styles.issue}>{c.issue_class}</h3>
                <p style={styles.desc}>{c.description}</p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span style={styles.status(c.status)}>{c.status}</span>
                </p>

                <Link to={`/dashboard/complaints/${c.id}`} style={styles.viewBtn}>
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}

const styles = {
  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "22px",
    color: "#1f3b73",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  card: {
    display: "flex",
    background: "#fff",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    padding: "14px",
    gap: "18px",
  },
  image: { width: "120px", borderRadius: "10px", objectFit: "cover" },
  info: { flex: 1 },
  issue: { fontSize: "18px", marginBottom: "6px" },
  desc: { fontSize: "14px", color: "#555", marginBottom: "8px" },
  status: (status) => ({
    color:
      status === "resolved"
        ? "green"
        : status === "in_progress"
        ? "orange"
        : "red",
    fontWeight: 600,
    textTransform: "capitalize",
  }),
  viewBtn: {
    display: "inline-block",
    marginTop: "10px",
    padding: "8px 14px",
    background: "#2563eb",
    color: "#fff",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "14px",
  },
};
