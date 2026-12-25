import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import MainLayout from "../components/layout/MainLayout";
import useScrollReveal from "../hooks/useScrollReveal";
import useCountUp from "../hooks/useCountUp";

import CareersPage from "../pages/CareersPage";
import ContactPage from "../pages/ContactPage";
import ServiceDetailPage from "../pages/ServiceDetailPage";

import ServicesPage from "../pages/ServicesPage";

export default function AppRoutes() {
  useScrollReveal();
  useCountUp();

  return (
    <Routes><Route path="/" element={<HomePage />} />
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
    </Routes>
  );
}