import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout/DashboardLayout";

export default function AllComplaints() {
  // Dummy data (replace with backend)
  const [complaints, setComplaints] = useState([
    {
      id: "CMP-0011",
      issue: "Pothole",
      severity: "High",
      citizen: "Rahul Verma",
      department: "Roads",
      status: "Open",
      date: "2025-01-10",
    },
    {
      id: "CMP-0012",
      issue: "Garbage Dump",
      severity: "Medium",
      citizen: "Priya Sharma",
      department: "Sanitation",
      status: "In Progress",
      date: "2025-01-09",
    },
    {
      id: "CMP-0013",
      issue: "Streetlight Failure",
      severity: "Low",
      citizen: "Amit Kumar",
      department: "Electrical",
      status: "Resolved",
      date: "2025-01-08",
    },
  ]);

  const [filters, setFilters] = useState({
    status: "",
    severity: "",
    department: "",
    from: "",
    to: "",
  });

  const handleStatusChange = (id, newStatus) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  const filteredData = complaints.filter((c) => {
    return (
      (!filters.status || c.status === filters.status) &&
      (!filters.severity || c.severity === filters.severity) &&
      (!filters.department || c.department === filters.department) &&
      (!filters.from || new Date(c.date) >= new Date(filters.from)) &&
      (!filters.to || new Date(c.date) <= new Date(filters.to))
    );
  });

  return (
    <DashboardLayout>

      <h2 style={styles.title}>All Complaints</h2>

      {/* Filters Section */}
      <div style={styles.filters}>
        <select
          style={styles.select}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <select
          style={styles.select}
          onChange={(e) =>
            setFilters({ ...filters, severity: e.target.value })
          }
        >
          <option value="">Severity</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          style={styles.select}
          onChange={(e) =>
            setFilters({ ...filters, department: e.target.value })
          }
        >
          <option value="">Department</option>
          <option>Roads</option>
          <option>Sanitation</option>
          <option>Electrical</option>
        </select>

        <input
          type="date"
          style={styles.date}
          onChange={(e) =>
            setFilters({ ...filters, from: e.target.value })
          }
        />

        <input
          type="date"
          style={styles.date}
          onChange={(e) =>
            setFilters({ ...filters, to: e.target.value })
          }
        />
      </div>

      {/* Table */}
      <div style={styles.table}>
        <div style={styles.header}>
          <span>Complaint ID</span>
          <span>Issue</span>
          <span>Severity</span>
          <span>Citizen</span>
          <span>Department</span>
          <span>Status</span>
          <span>Date</span>
        </div>

        {filteredData.map((c) => (
          <div key={c.id} style={styles.row}>
            <span>{c.id}</span>
            <span>{c.issue}</span>
            <span>{c.severity}</span>
            <span>{c.citizen}</span>
            <span>{c.department}</span>

            <select
              style={styles.statusDropdown}
              value={c.status}
              onChange={(e) =>
                handleStatusChange(c.id, e.target.value)
              }
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <span>{c.date}</span>
          </div>
        ))}
      </div>

    </DashboardLayout>
  );
}

// ✨ STYLES ✨
const styles = {
  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "20px",
  },
  filters: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  date: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
  },
  table: {
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    overflow: "hidden",
  },
  header: {
    display: "grid",
    gridTemplateColumns:
      "140px 150px 120px 150px 150px 150px 150px",
    padding: "16px 20px",
    background: "#f5f7fb",
    fontWeight: 600,
    fontSize: "14px",
  },
  row: {
    display: "grid",
    gridTemplateColumns:
      "140px 150px 120px 150px 150px 150px 150px",
    padding: "14px 20px",
    fontSize: "14px",
    borderBottom: "1px solid #eef1f7",
  },
  statusDropdown: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    background: "#fff",
  },
};
