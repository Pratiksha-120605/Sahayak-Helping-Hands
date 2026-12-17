import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-brand-surface border-t border-brand-border text-brand-text mt-12">
      <div className="sahayak-container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-brand-muted text-center sm:text-left">
          Copyright © {new Date().getFullYear()} — Sahayak (Helping Hands). All
          rights reserved.
        </p>
        <nav className="flex flex-wrap justify-center gap-4 text-sm font-medium text-brand-muted">
          <Link
            to="/volunteer-dashboard/learn"
            className="hover:text-brand-primary transition"
          >
            Learn
          </Link>
          <Link
            to="/volunteer-dashboard/help"
            className="hover:text-brand-primary transition"
          >
            Help Requests
          </Link>
          <Link
            to="/volunteer-dashboard/donate"
            className="hover:text-brand-primary transition"
          >
            Donations
          </Link>
          <Link
            to="/volunteer-dashboard/certificates"
            className="hover:text-brand-primary transition"
          >
            Certificates
          </Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
