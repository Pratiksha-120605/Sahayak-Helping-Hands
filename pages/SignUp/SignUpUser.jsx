import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../../services/api";
import { Card } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import UIButton from "../../components/ui/UIButton";
import { FormField, Input, Select } from "../../components/ui/FormFields";

const SignupUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    location: "",
    phone: "",
    disabilityType: "",
    preferredTime: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/users/signup", formData);
      toast.success("You have registered successfully!");
      setFormData({
        fullName: "",
        email: "",
        password: "",
        location: "",
        phone: "",
        disabilityType: "",
        preferredTime: "",
      });
      navigate("/login-user");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Registration failed. Try again."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-brand-bg flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg p-6 sm:p-8">
        <div className="text-center mb-6 space-y-2">
          <Badge variant="accent">Beneficiary Registration</Badge>
          <h1 className="text-2xl font-bold text-brand-text">
            Create Account As a User
          </h1>
          <p className="text-sm text-brand-muted">
            Set up your profile to request assistance from verified volunteers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Full Name" id="signup-user-name" required>
            <Input
              id="signup-user-name"
              name="fullName"
              type="text"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Email Address" id="signup-user-email" required>
              <Input
                id="signup-user-email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormField>

            <FormField
              label="Password"
              id="signup-user-password"
              required
              helper="Minimum 6 characters"
            >
              <Input
                id="signup-user-password"
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Location" id="signup-user-location" required>
              <Input
                id="signup-user-location"
                name="location"
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </FormField>

            <FormField label="Phone Number" id="signup-user-phone" required>
              <Input
                id="signup-user-phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Disability Type"
              id="signup-user-disability"
              required
            >
              <Select
                id="signup-user-disability"
                name="disabilityType"
                value={formData.disabilityType}
                onChange={handleChange}
                required
              >
                <option value="">Select Disability Type</option>
                <option value="physical">Physical</option>
                <option value="visual">Visual</option>
                <option value="hearing">Hearing</option>
                <option value="speech">Speech</option>
                <option value="cognitive">Cognitive</option>
                <option value="other">Other</option>
              </Select>
            </FormField>

            <FormField
              label="Preferred Help Time"
              id="signup-user-time"
              required
            >
              <Select
                id="signup-user-time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                required
              >
                <option value="">Preferred Help Time</option>
                <option value="morning">Morning (8am - 12pm)</option>
                <option value="afternoon">Afternoon (12pm - 4pm)</option>
                <option value="evening">Evening (4pm - 8pm)</option>
                <option value="soon">Will Convey on Phone Call</option>
              </Select>
            </FormField>
          </div>

          <UIButton
            type="submit"
            variant="primary"
            size="lg"
            loading={submitting}
            className="w-full mt-2"
          >
            {submitting ? "Creating Account..." : "Create Account"}
          </UIButton>
        </form>

        <p className="mt-6 text-sm text-center text-brand-muted">
          Already have an account?{" "}
          <Link
            className="font-semibold text-brand-primary hover:underline"
            to="/login-user"
          >
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default SignupUser;
