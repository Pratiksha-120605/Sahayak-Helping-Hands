import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar/Navbar";
import { Footer } from "./components/Footer/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home/Home";
import SignupUser from "./pages/SignUp/SignUpUser";
import SignupVolunteer from "./pages/SignUp/SignUpVolunteer";
import LoginVolunteer from "./pages/Login/LoginVolunteer";
import LoginUser from "./pages/Login/LoginUser";
import UserDashboard from "./pages/UserDashboard/UserDashboard";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import VolunteerDashboard from "./components/VolunteerDashboard/VolunteerDashboard";

const App = () => {
  const location = useLocation();
  const hideNavbarFooter =
    location.pathname.startsWith("/volunteer-dashboard") ||
    location.pathname.startsWith("/user-dashboard");

  return (
    <div>
      {!hideNavbarFooter && <Navbar />}

      <ToastContainer position="top-center" autoClose={3000} theme="colored" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup-user" element={<SignupUser />} />
        <Route path="/login-user" element={<LoginUser />} />
        <Route path="/signup-volunteer" element={<SignupVolunteer />} />
        <Route path="/login-volunteer" element={<LoginVolunteer />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/user-dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/volunteer-dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["volunteer"]}>
              <VolunteerDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!hideNavbarFooter && <Footer />}
    </div>
  );
};

export default App;
