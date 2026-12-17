import React, { useState } from "react";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../services/api";
import { Card } from "./ui/Card";
import Badge from "./ui/Badge";
import UIButton from "./ui/UIButton";
import { FormField, Input, Textarea } from "./ui/FormFields";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    phone: "",
    query: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post("/contact", formData);
      toast.success(res.data.message || "Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        location: "",
        phone: "",
        query: "",
      });
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Something went wrong. Please try again.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-brand-bg py-12 sm:py-16">
      <div className="sahayak-container max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <Badge variant="accent">Support & Inquiries</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-text">
            Get in Touch with Sahayak
          </h1>
          <p className="text-sm sm:text-base text-brand-muted">
            Have a question about requesting assistance or volunteering? Send us
            a message and our team will respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <Card className="lg:col-span-2 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-brand-text">
                Community Helpdesk
              </h2>
              <p className="mt-1 text-sm text-brand-muted leading-relaxed">
                Reach out for onboarding support, college/NGO partnerships, or
                accessibility feedback.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="rounded-xl bg-brand-bg p-3.5 border border-brand-border">
                <p className="text-xs font-medium text-brand-muted">Email</p>
                <p className="font-semibold text-brand-text">
                  contact@sahayak.org
                </p>
              </div>
              <div className="rounded-xl bg-brand-bg p-3.5 border border-brand-border">
                <p className="text-xs font-medium text-brand-muted">Phone</p>
                <p className="font-semibold text-brand-text">+1-212-456-3456</p>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-3 p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField label="Your Name" id="contact-name" required>
                  <Input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </FormField>

                <FormField label="Email Address" id="contact-email" required>
                  <Input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </FormField>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Location (City / Area)"
                  id="contact-location"
                  required
                >
                  <Input
                    id="contact-location"
                    type="text"
                    name="location"
                    placeholder="Your Location (City / Area)"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </FormField>

                <FormField label="Phone Number" id="contact-phone">
                  <Input
                    id="contact-phone"
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </FormField>
              </div>

              <FormField label="Message" id="contact-query" required>
                <Textarea
                  id="contact-query"
                  name="query"
                  placeholder="How can we help you? Write your query or message."
                  value={formData.query}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </FormField>

              <UIButton
                type="submit"
                variant="primary"
                size="lg"
                loading={submitting}
                className="w-full"
              >
                {submitting ? "Submitting..." : "Submit"}
              </UIButton>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
