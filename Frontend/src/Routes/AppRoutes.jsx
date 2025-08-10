import { Routes, Route } from "react-router-dom";
import HomePage from "../Pages/HomePage";
import LoginPage from "../Pages/LoginPage"
import ProfilePage from "../Pages/ProfilePage"
import ForgetPassword from "../components/GeneralComponents/ForgetPassword";
import ResetPassword from "../Pages/ResetPassword";
import UserDetailsPage from "../Pages/userDetailsPage";
import DashboardPage from '../Pages/DashboardPage.jsx';
import ClassroomPage from '../Pages/ClassroomPage.jsx';
import SettingsPage from "../Pages/SettingsPage";
import ChatsPage from "../Pages/ChatsPage";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/user/:id" element={<UserDetailsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/forget-password" element={<ForgetPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/class/dashboard" element={<DashboardPage />} />
      <Route path="/classrooms/:classroomId/*" element={<ClassroomPage />} />
      <Route path="/chats" element={<ChatsPage />} />
      <Route path="*" element={<div>404 - Page Not Found</div>} />
    </Routes>
  );
}
