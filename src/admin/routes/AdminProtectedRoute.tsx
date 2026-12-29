import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAdminAuth } from "../context/AdminAuthContext";
import { adminSession } from "../services/adminSession";
import { ADMIN_ROUTES } from "../admin.constants";

export default function AdminProtectedRoute() {
  const { isAuthenticated } = useAdminAuth();

  const location = useLocation();

  if (
    !isAuthenticated ||
    !adminSession.isAuthenticated()
  ) {
    return (
      <Navigate
        to={ADMIN_ROUTES.LOGIN}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
}