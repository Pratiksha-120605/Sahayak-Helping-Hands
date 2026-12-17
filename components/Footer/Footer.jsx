import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo3.jpg";

export const Footer = () => {
  return (
    <footer className="bg-brand-surface border-t border-brand-border text-brand-text mt-16">
      <div className="sahayak-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Sahayak logo"
                className="h-10 w-10 rounded-xl object-cover border border-brand-border"
              />
              <div>
                <p className="font-display text-lg font-bold text-brand-primary">
                  Sahayak
                </p>
                <p className="text-xs text-brand-muted">
                  Helping Hands Community Platform
                </p>
              </div>
            </div>
            <p className="text-sm text-brand-muted max-w-md leading-relaxed">
              Connecting differently-abled individuals with verified community
              volunteers for dignified, timely, and compassionate everyday
              assistance.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-text mb-3">
              Platform
            </h2>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>
                <Link to="/" className="hover:text-brand-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-primary transition"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-brand-primary transition"
                >
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-brand-text mb-3">
              Get in Touch
            </h2>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>+1-212-456-3456</li>
              <li className="break-all">contact@sahayak.org</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-muted">
          <p>
            Copyright {new Date().getFullYear()} © Sahayak (Helping Hands) — All
            Rights Reserved.
          </p>
          <p>Built for inclusive community support.</p>
        </div>
      </div>
    </footer>
  );
};
