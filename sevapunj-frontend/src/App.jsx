import { Routes, Route, Navigate } from "react-router-dom";
import UserLogin from "./pages/user/UserLogin";
import UserSignup from "./pages/user/UserSignup";
import AuthorityLogin from "./pages/authority/AuthorityLogin";
import UserDashboard from "./pages/user/UserDashboard";
import AuthorityDashboard from "./pages/authority/AuthorityDashboard";
import DashboardHome from "./pages/DashboardHome.jsx";
import FileComplaint from "./pages/FileComplaint.jsx";
import MyComplaints from "./pages/MyComplaints.jsx";
import Profile from "./pages/Profile.jsx";
import AllComplaints from "./pages/authority/AuthorityComplaints.jsx";




function App() {
  return (
    <Routes>
      {/* Citizen Portal */}
      <Route path="/login" element={<UserLogin />} />
      <Route path="/signup" element={<UserSignup />} />
      <Route path="/dashboard" element={<DashboardHome />} />
      <Route path="/file-complaint" element={<FileComplaint />} />
      <Route path="/my-complaints" element={<MyComplaints />} />
      <Route path="/profile" element={<Profile />} />

      {/* Authority Portal */}
      <Route path="/authority/login" element={<AuthorityLogin />} />
      <Route path="/authority/dashboard" element={<AuthorityDashboard />} />
      <Route path="/authority/all-complaints" element={<AllComplaints />} />


      {/* Default route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
