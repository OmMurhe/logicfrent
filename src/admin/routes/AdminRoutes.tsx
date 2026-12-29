import { Routes, Route, Navigate } from "react-router-dom";

import { AdminAuthProvider } from "../context/AdminAuthContext";

import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminPublicRoute from "./AdminPublicRoute";

import AdminLayout from "../layouts/AdminLayout";

import AdminLoginPage from "../pages/AdminLoginPage";
import AdminForgotPasswordPage from "../pages/AdminForgotPasswordPage";
import AdminResetPasswordPage from "../pages/AdminResetPasswordPage";
import AdminDashboardPage from "../pages/AdminDashboardPage";
import AdminEnquiriesPage from "../pages/AdminEnquiriesPage";
import AdminApplicationsPage from "../pages/AdminApplicationsPage";
import AdminAuditLogsPage from "../pages/AdminAuditLogsPage";
import AdminStoragePage from "../pages/AdminStoragePage";
import AdminProfilePage from "../pages/AdminProfilePage";

import { ADMIN_ROUTES } from "../admin.constants";

export default function AdminRoutes() {
  return (
    <AdminAuthProvider>
      <Routes>
        {/* Public Admin Routes */}
        <Route element={<AdminPublicRoute />}>
          <Route
            path="login"
            element={<AdminLoginPage />}
          />
          <Route
            path="forgot-password"
            element={<AdminForgotPasswordPage />}
          />
          <Route
            path="reset-password"
            element={<AdminResetPasswordPage />}
          />
        </Route>

        {/* Protected Admin Routes */}
        <Route element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route
              index
              element={
                <Navigate
                  to={ADMIN_ROUTES.DASHBOARD}
                  replace
                />
              }
            />

            <Route
              path="dashboard"
              element={<AdminDashboardPage />}
            />

            <Route
              path="enquiries"
              element={<AdminEnquiriesPage />}
            />

            <Route
              path="applications"
              element={<AdminApplicationsPage />}
            />

            <Route
              path="audit-logs"
              element={<AdminAuditLogsPage />}
            />

            <Route
              path="storage"
              element={<AdminStoragePage />}
            />

            <Route
              path="profile"
              element={<AdminProfilePage />}
            />
          </Route>
        </Route>

        {/* Invalid Admin Routes */}
        <Route
          path="*"
          element={
            <Navigate
              to={ADMIN_ROUTES.DASHBOARD}
              replace
            />
          }
        />
      </Routes>
    </AdminAuthProvider>
  );
}
