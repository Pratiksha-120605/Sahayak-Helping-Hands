import React from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Heroslider from "./components/Heroslider";
import DonationPage from "./components/DonationPage";
import CertificatePage from "./components/CertificatePage";
import HelpRequestPage from "./components/HelpRequestPage";
import LearnPage from "./components/LearnPage";
import Chatbot from "./components/Chatbox";
import UIButton from "../ui/UIButton";

const Home = () => (
  <div>
    <Heroslider />
  </div>
);

const VolunteerDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isVolunteerHome =
    location.pathname === "/volunteer-dashboard" ||
    location.pathname === "/volunteer-dashboard/";

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      {!isVolunteerHome && (
        <div className="sahayak-container pt-6">
          <UIButton
            variant="outline"
            size="sm"
            onClick={() => navigate("/volunteer-dashboard")}
          >
            ⬅ Back to Home
          </UIButton>
        </div>
      )}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/donate" element={<DonationPage />} />
          <Route path="/certificates" element={<CertificatePage />} />
          <Route path="/help" element={<HelpRequestPage />} />
          <Route path="/learn" element={<LearnPage />} />
        </Routes>
      </div>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default VolunteerDashboard;
