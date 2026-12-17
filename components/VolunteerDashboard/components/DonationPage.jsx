import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";
import { Card } from "../../ui/Card";
import Badge from "../../ui/Badge";
import UIButton from "../../ui/UIButton";
import { FormField, Input } from "../../ui/FormFields";
import { Alert } from "../../ui/Feedback";

const DonationPage = () => {
  const { account } = useAuth();
  const [formData, setFormData] = useState({
    name: account?.fullName || "",
    email: account?.email || "",
    amount: "",
    paymentMethod: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [donations, setDonations] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [historyLoading, setHistoryLoading] = useState(true);

  useEffect(() => {
    if (account) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || account.fullName || "",
        email: prev.email || account.email || "",
      }));
    }
  }, [account]);

  const fetchDonations = useCallback(async () => {
    setHistoryLoading(true);
    try {
      const res = await api.get("/donations/my");
      setDonations(res.data.donations || []);
      setTotalAmount(res.data.totalAmount || 0);
    } catch {
      // History stays empty if unavailable
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDonations();
  }, [fetchDonations]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const amount = Number(formData.amount);
    const paymentMethod = formData.paymentMethod;

    if (!name) {
      toast.error("Please enter your full name.");
      return;
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!Number.isFinite(amount) || amount < 1) {
      toast.error("Please enter a valid donation amount (minimum ₹1).");
      return;
    }
    if (!paymentMethod) {
      toast.error("Please select a payment method.");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/donations", {
        name,
        email,
        amount,
        paymentMethod,
      });
      toast.success("Donation pledge recorded! (No live payment was processed.)");
      setSubmitted(true);
      setFormData((prev) => ({ ...prev, amount: "", paymentMethod: "" }));
      await fetchDonations();
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Failed to record donation. Please try again.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sahayak-container max-w-4xl py-8 space-y-8">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <Badge variant="accent">Community Pledges</Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
          Support Sahayak — Make a Difference Today
        </h1>
        <p className="text-sm sm:text-base text-brand-muted">
          Record a donation pledge to support assistive devices, volunteer
          outreach, and accessible community initiatives.
        </p>
      </div>

      <Card className="p-6 sm:p-8">
        {!submitted ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Full Name" id="name" required>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  type="text"
                />
              </FormField>

              <FormField label="Email Address" id="email" required>
                <Input
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  type="email"
                />
              </FormField>
            </div>

            <FormField label="Donation Amount (₹)" id="amount" required>
              <Input
                id="amount"
                name="amount"
                min="1"
                placeholder="Enter amount in INR"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                required
                type="number"
              />
            </FormField>

            <div className="space-y-2">
              <p className="text-sm font-medium text-brand-text">
                Choose Preferred Pledge Method{" "}
                <span className="text-red-600">*</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    value: "upi",
                    title: "UPI / QR Code",
                    subtitle: "Scan or pledge via UPI",
                    required: true,
                  },
                  {
                    value: "credit-card",
                    title: "Credit / Debit Card",
                    subtitle: "Visa, MasterCard, RuPay",
                  },
                  {
                    value: "netbanking",
                    title: "Net Banking",
                    subtitle: "All major Indian banks",
                  },
                ].map((opt) => {
                  const selected = formData.paymentMethod === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-start gap-3 cursor-pointer rounded-xl border p-4 transition ${
                        selected
                          ? "border-brand-primary bg-brand-accent/35"
                          : "border-brand-border bg-brand-bg hover:border-slate-300"
                      }`}
                    >
                      <input
                        className="mt-1 accent-emerald-700"
                        name="payment-method"
                        type="radio"
                        value={opt.value}
                        checked={selected}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentMethod: e.target.value,
                          })
                        }
                        required={opt.required}
                      />
                      <div>
                        <p className="text-sm font-semibold text-brand-text">
                          {opt.title}
                        </p>
                        <p className="text-xs text-brand-muted mt-0.5">
                          {opt.subtitle}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <UIButton
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              className="w-full"
            >
              {submitting ? "Recording Pledge..." : "Record Donation Pledge"}
            </UIButton>

            <p className="text-xs text-center text-brand-muted">
              Note: This records your donation pledge in our system. No live
              payment gateway is currently connected.
            </p>
          </form>
        ) : (
          <div className="space-y-4">
            <Alert
              variant="success"
              title="Thank you! Your donation pledge has been recorded."
            >
              No online payment was charged (payment gateway not connected).
            </Alert>
            <div className="text-center pt-2">
              <UIButton
                variant="outline"
                size="md"
                onClick={() => setSubmitted(false)}
              >
                Make Another Donation
              </UIButton>
            </div>
          </div>
        )}
      </Card>

      {!historyLoading && donations.length > 0 && (
        <Card className="p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h2 className="text-lg font-bold text-brand-text">
              Your Recorded Donations
            </h2>
            <Badge variant="success" className="text-sm px-3 py-1">
              Total: ₹{totalAmount}
            </Badge>
          </div>
          <div className="divide-y divide-brand-border">
            {donations.map((d) => (
              <div
                key={d._id}
                className="flex justify-between items-center py-3 text-sm"
              >
                <span className="font-medium text-brand-text">
                  ₹{d.amount} via {d.paymentMethod.toUpperCase()}
                </span>
                <span className="text-brand-muted">
                  {new Date(d.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default DonationPage;
