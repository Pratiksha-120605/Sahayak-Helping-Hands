import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { Card } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import UIButton from "../../components/ui/UIButton";
import { FormField, Input } from "../../components/ui/FormFields";

const LoginVolunteer = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, role, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  if (!loading && isAuthenticated) {
    return (
      <Navigate
        to={role === "volunteer" ? "/volunteer-dashboard" : "/user-dashboard"}
        replace
      />
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post("/volunteers/login", formData);
      const { token, volunteer } = res.data;

      if (!token || !volunteer) {
        toast.error("Invalid authentication response from server.");
        return;
      }

      login(token, volunteer);
      toast.success("Welcome back, Volunteer!");
      navigate("/volunteer-dashboard", { replace: true });
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Login failed. Please check your credentials.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-brand-bg flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md p-6 sm:p-8">
        <div className="text-center mb-6 space-y-2">
          <Badge variant="info">Volunteer Portal</Badge>
          <h1 className="text-2xl font-bold text-brand-text">
            Volunteer Login
          </h1>
          <p className="text-sm text-brand-muted">
            Sign in to view open help requests and manage your impact.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Email Address" id="vol-login-email" required>
            <Input
              id="vol-login-email"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </FormField>

          <FormField label="Password" id="vol-login-password" required>
            <Input
              id="vol-login-password"
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </FormField>

          <UIButton
            type="submit"
            variant="secondary"
            size="lg"
            loading={submitting}
            className="w-full mt-2"
          >
            {submitting ? "Logging in..." : "Login"}
          </UIButton>
        </form>

        <p className="mt-6 text-sm text-center text-brand-muted">
          Don&apos;t have an account?{" "}
          <Link
            className="font-semibold text-brand-primary hover:underline"
            to="/signup-volunteer"
          >
            Sign up
          </Link>
        </p>
      </Card>
    </div>
  );
};

export default LoginVolunteer;
