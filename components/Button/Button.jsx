import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "react-modal";

// Set the root element for accessibility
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
    <div className="flex flex-col md:flex-row  gap-6 justify-center items-center mt-10">
      <button
        onClick={() => handleNavigation("user")}
        className="bg-cyan-600 hover:bg-cyan-700 text-white px-9 py-6 rounded-xl text-lg transition-all duration-200"
      >
        Join as a User
      </button>

      <button
        onClick={() => handleNavigation("volunteer")}
        className="bg-orange-600 hover:bg-orange-700 text-white px-9 py-6 rounded-xl text-lg transition-all duration-200"
      >
        Join as a Volunteer
      </button>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        contentLabel="Account Confirmation"
        className="bg-white rounded-xl p-8 max-w-md mx-auto mt-40 shadow-lg outline-none"
        overlayClassName="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
      >
        <h2 className="text-xl font-semibold mb-4">
          Do you already have an account?
        </h2>
        <div className="flex justify-end gap-4">
          <button
            onClick={handleConfirm}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded transition-all"
          >
            Yes
          </button>
          <button
            onClick={handleCancel}
            className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded transition-all"
          >
            No
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Button;
