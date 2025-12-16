import { Routes, Route, Navigate } from "react-router-dom";
import Dashbord from "./Pages/Dashbord/dashbord";
import SignIn from "./Pages/Auth/sigin";
import TaskManagePage from "./Pages/Taskmanagment/page";
import ProfileUpdate from "./Pages/EditProfile/page";
import LeaveSummary from "./Pages/Leavesummary/LeaveSummary";

export default function App() {
  return (
    <Routes>
      {/* Default route goes to Dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" />} />

      {/* Main Routes */}
      <Route path="/dashboard" element={<Dashbord />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/taskmangepage" element={<TaskManagePage />} />
      <Route path="/profileupdate" element={<ProfileUpdate />} />
      <Route path="/leavesummary" element={<LeaveSummary />} />

      {/* Catch all unknown routes */}
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}
