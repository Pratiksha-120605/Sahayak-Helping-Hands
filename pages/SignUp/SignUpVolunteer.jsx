import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../../services/api";
import { Card } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import UIButton from "../../components/ui/UIButton";
import { FormField, Input, Select } from "../../components/ui/FormFields";

const SignupVolunteer = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    location: "",
    helpType: "",
    availability: "",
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

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/volunteers/signup", formData);
      toast.success("You have registered successfully!");

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        location: "",
        helpType: "",
        availability: "",
      });

      navigate("/login-volunteer");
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
          <Badge variant="info">Volunteer Registration</Badge>
          <h1 className="text-2xl font-bold text-brand-text">
            Create Account as a Volunteer
          </h1>
          <p className="text-sm text-brand-muted">
            Join our community network and make a meaningful local impact.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Full Name" id="signup-vol-name" required>
            <Input
              id="signup-vol-name"
              name="fullName"
              type="text"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField label="Email Address" id="signup-vol-email" required>
            <Input
              id="signup-vol-email"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Password"
              id="signup-vol-password"
              required
              helper="Minimum 6 characters"
            >
              <Input
                id="signup-vol-password"
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </FormField>

            <FormField
              label="Confirm Password"
              id="signup-vol-confirm"
              required
            >
              <Input
                id="signup-vol-confirm"
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </FormField>
          </div>

          <FormField label="Location" id="signup-vol-location" required>
            <Input
              id="signup-vol-location"
              name="location"
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Help Type" id="signup-vol-helptype" required>
              <Select
                id="signup-vol-helptype"
                name="helpType"
                value={formData.helpType}
                onChange={handleChange}
                required
              >
                <option value="">Select Help Type</option>
                <option value="mobility">Mobility Assistance</option>
                <option value="reading">Reading Help</option>
                <option value="guidance">Guidance & Navigation</option>
                <option value="digital">Digital Assistance</option>
                <option value="other">Other</option>
              </Select>
            </FormField>

            <FormField
              label="Preferred Availability"
              id="signup-vol-availability"
              required
            >
              <Select
                id="signup-vol-availability"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                required
              >
                <option value="">Preferred Availability</option>
                <option value="morning">Morning (8am - 12pm)</option>
                <option value="afternoon">Afternoon (12pm - 4pm)</option>
                <option value="evening">Evening (4pm - 8pm)</option>
              </Select>
            </FormField>
          </div>

          <UIButton
            type="submit"
            variant="secondary"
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
            to="/login-volunteer"
          >
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default SignupVolunteer;
