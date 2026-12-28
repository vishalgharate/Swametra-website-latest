import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ServiceModal from "./components/ServiceModal";
import ProjectModal from "./components/ProjectModal";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import PortfolioPage from "./pages/PortfolioPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import CareersPage from "./pages/CareersPage";
import TeamPage from "./pages/TeamPage";

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
}

export default function App() {
  const [enquiry, setEnquiry] = useState(null);
  const [activeService, setActiveService] = useState(null);

  const openEnquiry = (type = "talk", service = "") => setEnquiry({ type, service });

  const startFromService = (title) => {
    setActiveService(null);
    openEnquiry("start", title);
  };

  return (
    <>
      <ScrollManager />
      <Navbar onOpenEnquiry={openEnquiry} onOpenService={setActiveService} />
      <Routes>
        <Route path="/" element={<HomePage onOpenEnquiry={openEnquiry} onOpenService={setActiveService} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/portfolio" element={<PortfolioPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/portfolio/:projectId" element={<ProjectDetailsPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/minds-behind-swametra" element={<TeamPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer onOpenService={setActiveService} />

      {activeService && (
        <ServiceModal service={activeService} onClose={() => setActiveService(null)} onGetStarted={startFromService} />
      )}
      {enquiry && <ProjectModal {...enquiry} onClose={() => setEnquiry(null)} />}
    </>
  );
}