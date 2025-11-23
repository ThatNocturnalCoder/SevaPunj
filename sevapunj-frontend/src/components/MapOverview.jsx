import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

const icon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30, 30],
});

export default function MapOverview() {
  // Dummy complaints (replace later with backend API)
  const complaints = [
    { id: "CMP-0012", issue: "Pothole", lat: 12.9716, lng: 77.5946, severity: "high" },
    { id: "CMP-0015", issue: "Garbage Dump", lat: 12.9352, lng: 77.6245, severity: "medium" },
    { id: "CMP-0019", issue: "Streetlight Failure", lat: 12.998, lng: 77.555, severity: "low" },
  ];

  return (
    <div style={{ height: "320px", width: "100%", borderRadius: "14px", overflow: "hidden" }}>
      <MapContainer 
        center={[12.9716, 77.5946]} 
        zoom={12} 
        scrollWheelZoom={true} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {complaints.map((c, index) => (
          <Marker 
            key={index} 
            position={[c.lat, c.lng]} 
            icon={icon}
          >
            <Popup>
              <b>{c.issue}</b><br />
              Complaint ID: {c.id}<br />
              Severity: {c.severity}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
