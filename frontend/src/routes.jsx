// src/routes.jsx
import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";

import HomePage from "./pages/public/HomePage.jsx";
import CampaignListPage from "./pages/public/CampaignListPage.jsx";
import CampaignDetailPage from "./pages/public/CampaignDetailPage.jsx";
import AboutPage from "./pages/public/AboutPage.jsx";

import LoginPage from "./pages/auth/LoginPage.jsx";

import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import StudentApplicationsPage from "./pages/student/StudentApplicationsPage.jsx";
import NewApplicationPage from "./pages/student/NewApplicationPage.jsx";
import StudentProfilePage from "./pages/student/StudentProfilePage.jsx";

import DonorDashboard from "./pages/donor/DonorDashboard.jsx";
import DonorDonationsPage from "./pages/donor/DonorDonationsPage.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminCampaignsPage from "./pages/admin/AdminCampaignsPage.jsx";
import AdminApplicationsPage from "./pages/admin/AdminApplicationsPage.jsx";
import AdminPayoutsPage from "./pages/admin/AdminPayoutsPage.jsx";
import AdminUsersPage from "./pages/admin/AdminUsersPage.jsx";

import { RequireAuth, RequireAdmin } from "./utils/guardRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* ==== Public ==== */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/campaigns" element={<CampaignListPage />} />
        <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* ==== Student (user thường) ==== */}
      <Route
        path="/student"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        {/* /student */}
        <Route index element={<StudentDashboard />} />
        {/* /student/applications */}
        <Route path="applications" element={<StudentApplicationsPage />} />
        {/* /student/applications/new */}
        <Route path="applications/new" element={<NewApplicationPage />} />
        {/* /student/profile */}
        <Route path="profile" element={<StudentProfilePage />} />
      </Route>

      {/* ==== Donor ==== */}
      <Route
        path="/donor"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        {/* /donor */}
        <Route index element={<DonorDashboard />} />
        {/* /donor/donations */}
        <Route path="donations" element={<DonorDonationsPage />} />
      </Route>

      {/* ==== Admin ==== */}
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <DashboardLayout />
          </RequireAdmin>
        }
      >
        {/* /admin */}
        <Route index element={<AdminDashboard />} />
        {/* /admin/campaigns */}
        <Route path="campaigns" element={<AdminCampaignsPage />} />
        {/* /admin/applications */}
        <Route path="applications" element={<AdminApplicationsPage />} />
        {/* /admin/payouts */}
        <Route path="payouts" element={<AdminPayoutsPage />} />
        {/* /admin/users */}
        <Route path="users" element={<AdminUsersPage />} />
      </Route>
    </Routes>
  );
}
