import { Routes, Route, useLocation } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ServicesPage from "../pages/ServicesPage";
import ServiceDetailPage from "../pages/ServiceDetailPage";
import LogicHrmsPage from "../pages/LogicHrmsPage";
import ContactPage from "../pages/ContactPage";
import CareersPage from "../pages/CareersPage";

import MainLayout from "../components/layout/MainLayout";

import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

import AdminRoutes from "../admin/routes/AdminRoutes";
import NotFoundPage from "../pages/NotFoundPage";
import usePageMeta from "../hooks/usePageMeta";
import { getSeoMeta } from "../constants/seo";

export default function AppRoutes() {
  const { pathname } = useLocation();
  usePageMeta(getSeoMeta(pathname));
  useScrollReveal();
  useCountUp();

  return (
    <Routes>
      {/* Public Website Routes */}

      <Route path="/" element={<HomePage />} />

      <Route
        path="/services"
        element={
          <MainLayout>
            <ServicesPage />
          </MainLayout>
        }
      />

      <Route
        path="/services/:slug"
        element={
          <MainLayout>
            <ServiceDetailPage />
          </MainLayout>
        }
      />

      <Route
        path="/products"
        element={
          <MainLayout>
            <LogicHrmsPage />
          </MainLayout>
        }
      />

      <Route
        path="/products/logichrms"
        element={
          <MainLayout>
            <LogicHrmsPage />
          </MainLayout>
        }
      />

      <Route
        path="/contact"
        element={
          <MainLayout>
            <ContactPage />
          </MainLayout>
        }
      />

      <Route
        path="/careers"
        element={
          <MainLayout>
            <CareersPage />
          </MainLayout>
        }
      />

      {/* Admin Dashboard Routes */}

      <Route
        path="/admin/*"
        element={<AdminRoutes />}
      />

      {/* Public 404 Route */}

      <Route
        path="*"
        element={
          <MainLayout>
            <NotFoundPage />
          </MainLayout>
        }
      />
    </Routes>
  );
}