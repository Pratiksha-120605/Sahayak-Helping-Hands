import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../../../assets/logo3.jpg";
import { useAuth } from "../../../context/AuthContext";
import UIButton from "../../ui/UIButton";

const Navbar = () => {
  const { isAuthenticated, account, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    toast.info("Logged out successfully.");
    navigate("/login-volunteer", { replace: true });
  };

  const navLinks = [
    { to: "/volunteer-dashboard", label: "Home" },
    { to: "/volunteer-dashboard/learn", label: "Learn" },
    { to: "/volunteer-dashboard/help", label: "Help Requests" },
    { to: "/volunteer-dashboard/donate", label: "Donation" },
    { to: "/volunteer-dashboard/certificates", label: "Certificates" },
  ];

  const isActive = (path) => {
    if (path === "/volunteer-dashboard") {
      return (
        location.pathname === "/volunteer-dashboard" ||
        location.pathname === "/volunteer-dashboard/"
      );
    }
    return location.pathname === path;
  };

  return (
    <nav className="bg-brand-surface/95 backdrop-blur border-b border-brand-border sticky top-0 z-50">
      <div className="sahayak-container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/volunteer-dashboard"
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src={logo}
              alt="Sahayak logo"
              className="h-9 w-9 rounded-xl object-cover border border-brand-border"
            />
            <div>
              <span className="font-display text-lg sm:text-xl font-bold text-brand-primary tracking-tight">
                Sahayak
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-brand-muted -mt-1">
                Volunteer Portal
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? "bg-brand-accent text-brand-accent-text font-semibold"
                    : "text-brand-muted hover:text-brand-text hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {isAuthenticated ? (
              <>
                <span className="hidden sm:inline text-sm font-medium text-brand-muted">
                  {account?.fullName}
                </span>
                <UIButton variant="primary" size="sm" onClick={handleLogout}>
                  Logout
                </UIButton>
              </>
            ) : (
              <Link to="/login-volunteer">
                <UIButton variant="primary" size="sm">
                  Login
                </UIButton>
              </Link>
            )}

            <button
              type="button"
              aria-label="Toggle volunteer navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-brand-border text-brand-text hover:bg-slate-100"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    menuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-brand-border py-3 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive(item.to)
                    ? "bg-brand-accent text-brand-accent-text font-semibold"
                    : "text-brand-text hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
