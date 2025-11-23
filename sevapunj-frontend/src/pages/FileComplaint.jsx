import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";

export default function FileComplaint() {
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);

  const recorderRef = useRef(null);
const chunksRef = useRef([]);

  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Image Upload
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    setImageFile(file);
  };

  // Auto Location
  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      setLocation(`${latitude}, ${longitude}`);
    });
  };

  // Voice Recording
const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    recorderRef.current = new MediaRecorder(stream);
    chunksRef.current = []; // reset

    recorderRef.current.ondataavailable = (e) => {
      chunksRef.current.push(e.data);
    };

    recorderRef.current.onstop = () => {
      const audioBlob = new Blob(chunksRef.current, { type: "audio/wav" });
      setAudioBlob(audioBlob);
    };

    recorderRef.current.start();
    setRecording(true);
  } catch (error) {
    console.error("Mic access denied", error);
    alert("Microphone permission blocked");
  }
};

const stopRecording = () => {
  setRecording(false);
  recorderRef.current.stop();
};

  // Submit complaint
  const handleSubmit = async () => {
    if (!imageFile) return alert("Please upload an image!");

    setLoading(true);

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("description", description);
    formData.append("location", location);
    if (audioBlob) formData.append("audio", audioBlob);

    try {
      const res = await fetch("http://127.0.0.1:8000/complaints", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log(data);

      alert("Complaint filed successfully!");
      navigate("/dashboard/my-complaints");
    } catch (err) {
      console.error(err);
      alert("Error filing complaint.");
    }

    setLoading(false);
  };

  return (
    <DashboardLayout>
      <h2 style={styles.title}>File a New Complaint</h2>

      <div style={styles.wrapper}>
        {/* Image Upload */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Upload Photo</h3>

          <label style={styles.uploadBox}>
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="preview"
                style={{ width: "100%", borderRadius: "10px" }}
              />
            ) : (
              <span style={{ color: "#6b7280" }}>Click to upload photo</span>
            )}

            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImage}
            />
          </label>
        </div>

        {/* Voice Input */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Add Voice Note (Optional)</h3>

          <button
            onClick={recording ? stopRecording : startRecording}
            style={{
              ...styles.micBtn,
              background: recording ? "#ef4444" : "#2563eb",
            }}
          >
            {recording ? "Stop Recording" : "Start Recording"}
          </button>

          {audioBlob && (
            <audio
              controls
              src={URL.createObjectURL(audioBlob)}
              style={{ marginTop: "10px", width: "100%" }}
            />
          )}
        </div>

        {/* Auto Location */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Your Location</h3>
          <button onClick={fetchLocation} style={styles.locBtn}>
            📍 Get Current Location
          </button>
          {location && <p style={{ marginTop: "10px" }}>{location}</p>}
        </div>

        {/* Description */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Description</h3>
          <textarea
            placeholder="Describe the issue..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.textarea}
          />
        </div>

        {/* Submit */}
        <button style={styles.submitBtn} onClick={handleSubmit}>
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>
      </div>
    </DashboardLayout>
  );
}

// Styles
const styles = {
  title: {
    fontSize: "24px",
    fontWeight: 700,
    marginBottom: "20px",
    color: "#1f3b73",
  },

  wrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "16px",
    border: "1px solid #e3e8f5",
    boxShadow: "0 4px 18px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
  },

  cardTitle: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "12px",
    color: "#374151",
  },

  uploadBox: {
    border: "2px dashed #cbd5e1",
    padding: "40px",
    textAlign: "center",
    borderRadius: "14px",
    cursor: "pointer",
  },

  micBtn: {
    padding: "12px",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },

  locBtn: {
    background: "#1f3b73",
    padding: "10px 14px",
    borderRadius: "8px",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 500,
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "14px",
  },

  submitBtn: {
    gridColumn: "1 / -1",
    marginTop: "10px",
    padding: "12px",
    borderRadius: "12px",
    background: "#2563eb",
    border: "none",
    color: "white",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
  },
};
