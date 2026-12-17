import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import api, { getApiErrorMessage } from "../../services/api";
import logo from "../../assets/logo3.jpg";
import { Card, StatCard } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import UIButton from "../../components/ui/UIButton";
import { FormField, Input, Select, Textarea } from "../../components/ui/FormFields";
import { Alert, EmptyState, LoadingState } from "../../components/ui/Feedback";

const featuresData = [
  {
    name: "Accessible Education Scheme",
    category: "Education",
    description:
      "Government scheme providing free education resources and scholarships for disabled students.",
    url: "https://dsel.education.gov.in/inclusive-education",
  },
  {
    name: "Disability Pension Scheme",
    category: "Financial Aid",
    description:
      "Monthly pension for persons with disabilities to support their livelihood.",
    url: "https://sjsa.maharashtra.gov.in/scheme/indira-gandhi-national-disability-pension-scheme/",
  },
  {
    name: "Assistive Devices Program",
    category: "Mobility & Aids",
    description:
      "Provision of assistive devices like wheelchairs, hearing aids, and prosthetics.",
    url: "https://www.assistivedevices.gov.in",
  },
  {
    name: "Skill Development for Disabled",
    category: "Employment",
    description:
      "Training and skill development programs to enhance employability.",
    url: "https://www.skilldevelopment.gov.in/disabled",
  },
  {
    name: "Accessible Public Transport",
    category: "Transport",
    description:
      "Subsidized and accessible public transport facilities for disabled individuals.",
    url: "https://www.transport.gov.in/accessible-transport",
  },
  {
    name: "Healthcare Support Scheme",
    category: "Healthcare",
    description:
      "Free or subsidized healthcare services for persons with disabilities.",
    url: "https://www.health.gov.in/disability-support",
  },
];

const STATUS_BADGE = {
  pending: "warning",
  accepted: "info",
  completed: "success",
};

const TABS = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "request", label: "Request Form" },
  { id: "status", label: "Status" },
  { id: "profile", label: "My Profile" },
];

const UserDashboard = () => {
  const { account, updateAccount, logout } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("home");

  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [requestsError, setRequestsError] = useState("");
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  const [requestForm, setRequestForm] = useState({
    fullName: account?.fullName || "",
    email: account?.email || "",
    phone: account?.phone || "",
    address: account?.location || "",
    disabilityType: account?.disabilityType || "",
    helpDescription: "",
    emergencyContact: "",
    contactMethod: "Email",
  });

  const [profileForm, setProfileForm] = useState({
    fullName: account?.fullName || "",
    email: account?.email || "",
    phone: account?.phone || "",
    location: account?.location || "",
    disabilityType: account?.disabilityType || "",
    preferredTime: account?.preferredTime || "",
  });

  useEffect(() => {
    if (account) {
      setProfileForm({
        fullName: account.fullName || "",
        email: account.email || "",
        phone: account.phone || "",
        location: account.location || "",
        disabilityType: account.disabilityType || "",
        preferredTime: account.preferredTime || "",
      });
      setRequestForm((prev) => ({
        ...prev,
        fullName: prev.fullName || account.fullName || "",
        email: prev.email || account.email || "",
        phone: prev.phone || account.phone || "",
        address: prev.address || account.location || "",
        disabilityType: prev.disabilityType || account.disabilityType || "",
      }));
    }
  }, [account]);

  const fetchMyRequests = useCallback(async () => {
    setRequestsLoading(true);
    setRequestsError("");
    try {
      const res = await api.get("/requests/my");
      setRequests(res.data.requests || []);
    } catch (err) {
      setRequestsError(
        getApiErrorMessage(err, "Failed to load your help requests.")
      );
    } finally {
      setRequestsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyRequests();
  }, [fetchMyRequests]);

  const handleLogout = () => {
    logout();
    toast.info("Logged out successfully.");
    navigate("/login-user", { replace: true });
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setSubmittingRequest(true);
    try {
      const res = await api.post("/requests", requestForm);
      if (res.data.request) {
        setRequests((prev) => [res.data.request, ...prev]);
      } else {
        await fetchMyRequests();
      }
      toast.success(
        res.data.message || "Your help request has been submitted!"
      );
      setRequestForm((prev) => ({
        ...prev,
        helpDescription: "",
        emergencyContact: "",
      }));
      setActivePage("status");
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Failed to submit help request. Try again.")
      );
    } finally {
      setSubmittingRequest(false);
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.put("/users/me", {
        fullName: profileForm.fullName,
        phone: profileForm.phone,
        location: profileForm.location,
        disabilityType: profileForm.disabilityType,
        preferredTime: profileForm.preferredTime,
      });
      if (res.data.user) {
        updateAccount(res.data.user);
      }
      toast.success(res.data.message || "Profile updated successfully!");
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Failed to update profile. Try again.")
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const acceptedCount = requests.filter((r) => r.status === "accepted").length;
  const completedCount = requests.filter((r) => r.status === "completed").length;

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      {/* Header */}
      <nav className="bg-brand-surface/95 backdrop-blur border-b border-brand-border sticky top-0 z-50">
        <div className="sahayak-container py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Sahayak logo"
              className="w-9 h-9 rounded-xl object-cover border border-brand-border"
            />
            <div>
              <span className="font-display text-lg font-bold text-brand-primary">
                Sahayak
              </span>
              <span className="block text-[11px] font-medium text-brand-muted -mt-1">
                User Portal
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 order-3 lg:order-2 w-full lg:w-auto justify-start lg:justify-center pt-2 lg:pt-0 border-t lg:border-t-0 border-brand-border">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePage(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activePage === tab.id
                    ? "bg-brand-accent text-brand-accent-text font-semibold"
                    : "text-brand-muted hover:text-brand-text hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 order-2 lg:order-3">
            <span className="hidden sm:inline text-sm font-medium text-brand-muted">
              {account?.fullName || "User"}
            </span>
            <UIButton variant="primary" size="sm" onClick={handleLogout}>
              Logout
            </UIButton>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-10">
        <div className="sahayak-container space-y-8">
          {activePage === "home" && (
            <>
              <Card className="p-6 sm:p-10 bg-gradient-to-br from-white to-emerald-50/50">
                <div className="max-w-2xl space-y-4">
                  <Badge variant="accent">Beneficiary Dashboard</Badge>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-brand-text">
                    Welcome to Sahayak, {account?.fullName || "User"}
                  </h1>
                  <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                    Submit a help request whenever you need assistance, monitor
                    volunteer assignments, and explore helpful government
                    support schemes.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <UIButton
                      variant="primary"
                      size="lg"
                      onClick={() => setActivePage("request")}
                    >
                      Submit Help Request
                    </UIButton>
                    <UIButton
                      variant="outline"
                      size="lg"
                      onClick={() => setActivePage("features")}
                    >
                      Explore Schemes
                    </UIButton>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard
                  label="Total Requests"
                  value={requestsLoading ? "—" : requests.length}
                  helper="Submitted by you"
                />
                <StatCard
                  label="Pending"
                  value={requestsLoading ? "—" : pendingCount}
                  helper="Awaiting a volunteer"
                />
                <StatCard
                  label="Accepted"
                  value={requestsLoading ? "—" : acceptedCount}
                  helper="Volunteer assigned"
                />
                <StatCard
                  label="Completed"
                  value={requestsLoading ? "—" : completedCount}
                  helper="Support delivered"
                />
              </div>

              <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-brand-text">
                    Profile Summary
                  </h2>
                  <p className="text-sm text-brand-muted mt-0.5">
                    {account?.email} • {account?.location || "Location not set"}{" "}
                    • {account?.disabilityType || "Disability type not set"}
                  </p>
                </div>
                <UIButton
                  variant="soft"
                  size="sm"
                  onClick={() => setActivePage("profile")}
                >
                  Edit Profile
                </UIButton>
              </Card>
            </>
          )}

          {activePage === "features" && (
            <div className="space-y-6">
              <div>
                <Badge variant="accent">Government Resources</Badge>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-text">
                  Schemes for Disabled People
                </h2>
                <p className="mt-1 text-sm text-brand-muted">
                  Official programs offering scholarships, pensions, assistive
                  devices, and healthcare support.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuresData.map((scheme) => (
                  <Card
                    key={scheme.name}
                    className="p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <Badge variant="info">{scheme.category}</Badge>
                      <h3 className="text-lg font-bold text-brand-text">
                        {scheme.name}
                      </h3>
                      <p className="text-sm text-brand-muted leading-relaxed">
                        {scheme.description}
                      </p>
                    </div>
                    <a
                      href={scheme.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-brand-primary hover:underline"
                    >
                      Learn More →
                    </a>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activePage === "request" && (
            <Card className="max-w-3xl mx-auto p-6 sm:p-8">
              <div className="mb-6 space-y-1">
                <Badge variant="accent">New Request</Badge>
                <h2 className="text-2xl font-bold text-brand-text">
                  Volunteer Request Form
                </h2>
                <p className="text-sm text-brand-muted">
                  Tell volunteers where you are and how they can support you.
                </p>
              </div>

              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Full Name" id="req-name" required>
                    <Input
                      id="req-name"
                      type="text"
                      placeholder="Full Name"
                      value={requestForm.fullName}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </FormField>

                  <FormField label="Email Address" id="req-email" required>
                    <Input
                      id="req-email"
                      type="email"
                      placeholder="Email Address"
                      value={requestForm.email}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Phone Number" id="req-phone" required>
                    <Input
                      id="req-phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={requestForm.phone}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          phone: e.target.value,
                        })
                      }
                      required
                    />
                  </FormField>

                  <FormField
                    label="Address / Location"
                    id="req-address"
                    required
                  >
                    <Input
                      id="req-address"
                      type="text"
                      placeholder="Address / Location"
                      value={requestForm.address}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          address: e.target.value,
                        })
                      }
                      required
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    label="Type of Disability"
                    id="req-disability"
                    required
                  >
                    <Input
                      id="req-disability"
                      type="text"
                      placeholder="Type of Disability"
                      value={requestForm.disabilityType}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          disabilityType: e.target.value,
                        })
                      }
                      required
                    />
                  </FormField>

                  <FormField
                    label="Preferred Contact Method"
                    id="req-contact-method"
                  >
                    <Select
                      id="req-contact-method"
                      value={requestForm.contactMethod}
                      onChange={(e) =>
                        setRequestForm({
                          ...requestForm,
                          contactMethod: e.target.value,
                        })
                      }
                    >
                      <option value="Email">Email</option>
                      <option value="Phone">Phone</option>
                      <option value="Either">Either</option>
                    </Select>
                  </FormField>
                </div>

                <FormField
                  label="Description of Help Needed"
                  id="req-desc"
                  required
                >
                  <Textarea
                    id="req-desc"
                    rows={4}
                    placeholder="Describe the help you need"
                    value={requestForm.helpDescription}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        helpDescription: e.target.value,
                      })
                    }
                    required
                  />
                </FormField>

                <FormField
                  label="Emergency Contact Number"
                  id="req-emergency"
                  helper="Optional backup contact"
                >
                  <Input
                    id="req-emergency"
                    type="tel"
                    placeholder="Emergency Contact Number (optional)"
                    value={requestForm.emergencyContact}
                    onChange={(e) =>
                      setRequestForm({
                        ...requestForm,
                        emergencyContact: e.target.value,
                      })
                    }
                  />
                </FormField>

                <UIButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submittingRequest}
                  className="w-full"
                >
                  {submittingRequest
                    ? "Submitting Request..."
                    : "Submit Request"}
                </UIButton>
              </form>
            </Card>
          )}

          {activePage === "status" && (
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Badge variant="info">Live Tracking</Badge>
                  <h2 className="mt-1 text-2xl font-bold text-brand-text">
                    Your Requests Status
                  </h2>
                </div>
                <UIButton
                  variant="outline"
                  size="sm"
                  onClick={fetchMyRequests}
                >
                  Refresh
                </UIButton>
              </div>

              {requestsLoading ? (
                <LoadingState label="Loading your requests..." />
              ) : requestsError ? (
                <Alert variant="error" title="Could not load requests">
                  <p className="mb-3">{requestsError}</p>
                  <UIButton
                    variant="danger"
                    size="sm"
                    onClick={fetchMyRequests}
                  >
                    Retry
                  </UIButton>
                </Alert>
              ) : requests.length === 0 ? (
                <EmptyState
                  title="No requests submitted yet"
                  description="When you submit a help request, you can track volunteer acceptance and completion status here."
                  action={
                    <UIButton
                      variant="primary"
                      onClick={() => setActivePage("request")}
                    >
                      Submit Your First Request
                    </UIButton>
                  }
                />
              ) : (
                <div className="overflow-x-auto rounded-xl border border-brand-border">
                  <table className="min-w-full text-sm">
                    <thead className="bg-brand-bg border-b border-brand-border text-left text-xs font-semibold uppercase tracking-wider text-brand-muted">
                      <tr>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3">Location</th>
                        <th className="px-4 py-3">Assigned Volunteer</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-border bg-brand-surface">
                      {requests.map((req) => (
                        <tr key={req._id} className="hover:bg-slate-50/60">
                          <td className="px-4 py-3.5 font-medium text-brand-text">
                            {req.helpDescription}
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted">
                            {req.address}
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted">
                            {req.volunteer
                              ? `${req.volunteer.fullName} (${req.volunteer.email})`
                              : "Awaiting volunteer"}
                          </td>
                          <td className="px-4 py-3.5">
                            <Badge variant={STATUS_BADGE[req.status] || "neutral"}>
                              {req.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted whitespace-nowrap">
                            {new Date(req.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          )}

          {activePage === "profile" && (
            <Card className="max-w-3xl mx-auto p-6 sm:p-8">
              <div className="mb-6 space-y-1">
                <Badge variant="accent">Account Settings</Badge>
                <h2 className="text-2xl font-bold text-brand-text">
                  My Profile
                </h2>
                <p className="text-sm text-brand-muted">
                  Keep your contact and accessibility preferences up to date.
                </p>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-4">
                <FormField label="Full Name" id="prof-name" required>
                  <Input
                    id="prof-name"
                    type="text"
                    placeholder="Full Name"
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        fullName: e.target.value,
                      })
                    }
                    required
                  />
                </FormField>

                <FormField
                  label="Email Address"
                  id="prof-email"
                  helper="Email cannot be changed"
                >
                  <Input
                    id="prof-email"
                    type="email"
                    placeholder="Email Address"
                    value={profileForm.email}
                    readOnly
                    disabled
                  />
                </FormField>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Phone Number" id="prof-phone">
                    <Input
                      id="prof-phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={profileForm.phone}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          phone: e.target.value,
                        })
                      }
                    />
                  </FormField>

                  <FormField label="Location" id="prof-location">
                    <Input
                      id="prof-location"
                      type="text"
                      placeholder="Location"
                      value={profileForm.location}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          location: e.target.value,
                        })
                      }
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Disability Type" id="prof-disability">
                    <Select
                      id="prof-disability"
                      value={profileForm.disabilityType}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          disabilityType: e.target.value,
                        })
                      }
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

                  <FormField label="Preferred Help Time" id="prof-time">
                    <Select
                      id="prof-time"
                      value={profileForm.preferredTime}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          preferredTime: e.target.value,
                        })
                      }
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
                  loading={savingProfile}
                  className="w-full mt-2"
                >
                  {savingProfile ? "Saving Profile..." : "Update Profile"}
                </UIButton>
              </form>
            </Card>
          )}
        </div>
      </main>

      <footer className="bg-brand-surface border-t border-brand-border text-brand-muted text-center py-5 text-xs">
        <p>© {new Date().getFullYear()} Sahayak (Helping Hands). All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UserDashboard;
