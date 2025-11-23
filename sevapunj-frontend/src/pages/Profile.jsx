import DashboardLayout from "../components/DashboardLayout/DashboardLayout";
import { useState } from "react";

export default function Profile() {
  // Dummy initial profile (replace with API later)
  const [profile, setProfile] = useState({
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "9876543210",
    preferredLanguage: "en",
  });

  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);

    // API call here later
    setTimeout(() => {
      setSaving(false);
      alert("Profile updated successfully!");
    }, 700);
  };

  return (
    <DashboardLayout>
      <h2 style={styles.title}>My Profile</h2>

      <div style={styles.container}>
        {/* LEFT: Profile Picture */}
        <div style={styles.leftCard}>
          <div style={styles.avatarWrapper}>
            <div style={styles.avatar}>AS</div>
          </div>
          <p style={{ fontSize: "13px", color: "#6b7280", textAlign: "center" }}>
            Profile photo feature coming soon
          </p>
        </div>

        {/* RIGHT: Profile Form */}
        <form onSubmit={handleSave} style={styles.rightCard}>
          <h3 style={styles.sectionTitle}>Account Information</h3>

          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              style={styles.input}
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Mobile Number</label>
            <input
              style={styles.input}
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Preferred Language</label>
            <select
              style={styles.select}
              value={profile.preferredLanguage}
              onChange={(e) =>
                setProfile({ ...profile, preferredLanguage: e.target.value })
              }
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
              <option value="pa">Punjabi</option>
              <option value="bn">Bengali</option>
              <option value="ta">Tamil</option>
            </select>
          </div>

          <button style={styles.saveBtn} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}

const styles = {
  title: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "26px",
    color: "#1f3b73",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "26px",
  },

  leftCard: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    textAlign: "center",
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
  },

  avatarWrapper: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "12px",
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    background: "#e5edff",
    color: "#1f3b73",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    fontWeight: 700,
  },

  rightCard: {
    background: "#ffffff",
    padding: "26px",
    borderRadius: "14px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
  },

  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "18px",
  },

  field: {
    marginBottom: "16px",
  },

  label: {
    fontSize: "14px",
    color: "#6b7280",
    display: "block",
    marginBottom: "6px",
  },

  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
  },

  select: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
  },

  saveBtn: {
    marginTop: "10px",
    padding: "10px 16px",
    borderRadius: "999px",
    border: "none",
    background: "#1f3b73",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
    width: "140px",
  },
};
