import {
  Navigate,
  Outlet,
} from "react-router-dom";

import { useAdminAuth } from "../context/AdminAuthContext";
import { adminSession } from "../services/adminSession";
import { ADMIN_ROUTES } from "../admin.constants";

export default function AdminPublicRoute() {
  const { isAuthenticated } = useAdminAuth();

  if (
    isAuthenticated &&
    adminSession.isAuthenticated()
  ) {
    return (
      <Navigate
        to={ADMIN_ROUTES.DASHBOARD}
        replace
      />
    );
  }

  return <Outlet />;
}