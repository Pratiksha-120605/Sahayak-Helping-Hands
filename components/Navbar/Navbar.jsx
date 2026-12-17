import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../../assets/logo3.jpg";
import { useAuth } from "../../context/AuthContext";
import UIButton from "../ui/UIButton";

const Navbar = () => {
  const { isAuthenticated, role, account, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    toast.info("Logged out successfully.");
    navigate("/", { replace: true });
  };

  const dashboardPath =
    role === "volunteer" ? "/volunteer-dashboard" : "/user-dashboard";

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact Us" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-brand-surface/95 backdrop-blur border-b border-brand-border sticky top-0 z-50">
      <div className="sahayak-container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              className="h-10 w-10 rounded-xl object-cover border border-brand-border"
              src={logo}
              alt="Sahayak logo"
            />
            <div>
              <span className="font-display text-xl font-bold text-brand-primary tracking-tight">
                Sahayak
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-brand-muted -mt-1">
                Helping Hands
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.to)
                    ? "bg-brand-accent text-brand-accent-text font-semibold"
                    : "text-brand-muted hover:text-brand-text hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-brand-muted">
                  {account?.fullName}
                </span>
                <Link to={dashboardPath}>
                  <UIButton variant="soft" size="sm">
                    Dashboard
                  </UIButton>
                </Link>
                <UIButton variant="primary" size="sm" onClick={handleLogout}>
                  Logout
                </UIButton>
              </>
            ) : (
              <>
                <Link to="/login-user">
                  <UIButton variant="outline" size="sm">
                    User Login
                  </UIButton>
                </Link>
                <Link to="/login-volunteer">
                  <UIButton variant="primary" size="sm">
                    Volunteer Login
                  </UIButton>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-brand-border text-brand-text hover:bg-slate-100"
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

        {menuOpen && (
          <div className="md:hidden border-t border-brand-border py-4 space-y-2">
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
            <div className="pt-2 border-t border-brand-border flex flex-wrap gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={() => setMenuOpen(false)}
                    className="flex-1"
                  >
                    <UIButton variant="soft" size="sm" className="w-full">
                      Dashboard
                    </UIButton>
                  </Link>
                  <UIButton
                    variant="primary"
                    size="sm"
                    onClick={handleLogout}
                    className="flex-1"
                  >
                    Logout
                  </UIButton>
                </>
              ) : (
                <>
                  <Link
                    to="/login-user"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1"
                  >
                    <UIButton variant="outline" size="sm" className="w-full">
                      User Login
                    </UIButton>
                  </Link>
                  <Link
                    to="/login-volunteer"
                    onClick={() => setMenuOpen(false)}
                    className="flex-1"
                  >
                    <UIButton variant="primary" size="sm" className="w-full">
                      Volunteer Login
                    </UIButton>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
