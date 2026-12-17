import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";
import UIButton from "../ui/UIButton";

Modal.setAppElement("#root");

const Button = () => {
  const navigate = useNavigate();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const handleNavigation = (role) => {
    setSelectedRole(role);
    setModalIsOpen(true);
  };

  const handleConfirm = () => {
    setModalIsOpen(false);
    if (selectedRole === "user") navigate("/login-user");
    else if (selectedRole === "volunteer") navigate("/login-volunteer");
  };

  const handleCancel = () => {
    setModalIsOpen(false);
    if (selectedRole === "user") navigate("/signup-user");
    else if (selectedRole === "volunteer") navigate("/signup-volunteer");
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center">
      <UIButton
        variant="primary"
        size="lg"
        onClick={() => handleNavigation("user")}
        className="w-full sm:w-auto"
      >
        Join as a User
      </UIButton>

      <UIButton
        variant="secondary"
        size="lg"
        onClick={() => handleNavigation("volunteer")}
        className="w-full sm:w-auto  text-brand-primary hover:bg-brand-accent border border-emerald-200"
      >
        Join as a Volunteer
      </UIButton>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        contentLabel="Account Confirmation"
        className="bg-brand-surface border border-brand-border rounded-2xl p-6 sm:p-8 max-w-md w-full mx-4 shadow-xl outline-none"
        overlayClassName="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex justify-center items-center z-50"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary mb-2">
          {selectedRole === "volunteer" ? "Volunteer Portal" : "Beneficiary Portal"}
        </p>
        <h2 className="text-xl font-bold text-brand-text mb-2">
          Do you already have an account?
        </h2>
        <p className="text-sm text-brand-muted mb-6">
          Sign in to access your dashboard, or create a new Sahayak account in under a minute.
        </p>
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <UIButton variant="outline" onClick={handleCancel}>
            No, Create Account
          </UIButton>
          <UIButton variant="primary" onClick={handleConfirm}>
            Yes, Log In
          </UIButton>
        </div>
      </Modal>
    </div>
  );
};

export default Button;
