import React, { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import api, { getApiErrorMessage } from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";
import { Card, StatCard } from "../../ui/Card";
import Badge from "../../ui/Badge";
import UIButton from "../../ui/UIButton";
import { Select } from "../../ui/FormFields";
import { Alert, EmptyState, LoadingState } from "../../ui/Feedback";

const STATUS_BADGE = {
  pending: "warning",
  accepted: "info",
  completed: "success",
};

const HelpRequestPage = () => {
  const { account, updateAccount } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState(null);
  const [availability, setAvailability] = useState(account?.availability || "");
  const [savingAvailability, setSavingAvailability] = useState(false);

  useEffect(() => {
    setAvailability(account?.availability || "");
  }, [account]);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/requests");
      setRequests(res.data.requests || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load help requests."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAccept = async (id) => {
    setActionId(id);
    try {
      const res = await api.patch(`/requests/${id}/accept`);
      const updatedReq = res.data.request;
      setRequests((prev) =>
        prev.map((req) => (req._id === id ? updatedReq : req))
      );
      toast.success(res.data.message || "Help request accepted!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to accept help request."));
      await fetchRequests();
    } finally {
      setActionId(null);
    }
  };

  const handleComplete = async (id) => {
    setActionId(id);
    try {
      const res = await api.patch(`/requests/${id}/complete`);
      const updatedReq = res.data.request;
      setRequests((prev) =>
        prev.map((req) => (req._id === id ? updatedReq : req))
      );
      toast.success(res.data.message || "Help request marked as completed!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to complete help request."));
    } finally {
      setActionId(null);
    }
  };

  const handleAvailabilitySave = async (e) => {
    e.preventDefault();
    if (!account?.fullName) return;
    setSavingAvailability(true);
    try {
      const res = await api.put("/volunteers/me", {
        fullName: account.fullName,
        location: account.location,
        helpType: account.helpType,
        availability,
      });
      if (res.data.volunteer) {
        updateAccount(res.data.volunteer);
      }
      toast.success("Availability updated successfully!");
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update availability."));
    } finally {
      setSavingAvailability(false);
    }
  };

  const openCount = requests.filter((r) => r.status === "pending").length;
  const acceptedCount = requests.filter((r) => r.status === "accepted").length;
  const completedCount = requests.filter((r) => r.status === "completed").length;

  return (
    <div className="sahayak-container py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="accent">Volunteer Queue</Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
            Volunteer Help Requests
          </h1>
          <p className="text-sm text-brand-muted max-w-2xl">
            Accept pending requests that match your schedule and mark them
            completed once assistance has been delivered.
          </p>
        </div>
        <UIButton variant="outline" size="sm" onClick={fetchRequests}>
          Refresh Requests
        </UIButton>
      </div>

      {/* Volunteer Profile & Availability Bar */}
      <Card className="p-5 sm:p-6">
        <form
          onSubmit={handleAvailabilitySave}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
              Volunteer Profile & Availability
            </p>
            <p className="text-base font-bold text-brand-text">
              {account?.fullName}{" "}
              <span className="font-normal text-sm text-brand-muted">
                • {account?.helpType || "General Support"} •{" "}
                {account?.location || "Location not set"}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Select
              aria-label="Preferred Availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-auto min-w-[200px] max-w-full"
            >
              <option value="">Select Availability</option>
              <option value="morning">Morning (8am - 12pm)</option>
              <option value="afternoon">Afternoon (12pm - 4pm)</option>
              <option value="evening">Evening (4pm - 8pm)</option>
            </Select>
            <UIButton
              type="submit"
              variant="secondary"
              size="md"
              loading={savingAvailability}
            >
              {savingAvailability ? "Saving..." : "Update"}
            </UIButton>
          </div>
        </form>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard label="Open Requests" value={loading ? "—" : openCount} />
        <StatCard
          label="Accepted by You"
          value={loading ? "—" : acceptedCount}
        />
        <StatCard
          label="Completed by You"
          value={loading ? "—" : completedCount}
        />
      </div>

      {/* Requests List */}
      {loading ? (
        <Card className="p-6">
          <LoadingState label="Loading help requests..." />
        </Card>
      ) : error ? (
        <Alert variant="error" title="Unable to load requests">
          <p className="mb-3">{error}</p>
          <UIButton variant="danger" size="sm" onClick={fetchRequests}>
            Retry
          </UIButton>
        </Alert>
      ) : requests.length === 0 ? (
        <EmptyState
          title="No help requests at the moment"
          description="Check back soon — new requests from beneficiaries appear here automatically."
        />
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <Card key={req._id} className="p-6 break-words space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-brand-text">
                    {req.fullName}{" "}
                    <span className="font-normal text-brand-muted">
                      — {req.address}
                    </span>
                  </h3>
                  <p className="text-xs text-brand-muted mt-0.5">
                    Submitted {new Date(req.createdAt).toLocaleDateString()} •
                    Preferred contact: {req.contactMethod}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{req.disabilityType}</Badge>
                  <Badge variant={STATUS_BADGE[req.status] || "neutral"}>
                    {req.status}
                  </Badge>
                </div>
              </div>

              <p className="text-sm text-brand-text leading-relaxed bg-brand-bg rounded-xl p-4 border border-brand-border">
                {req.helpDescription}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="text-sm text-brand-muted space-y-0.5">
                  <p>
                    <span className="font-medium text-brand-text">Phone:</span>{" "}
                    {req.phone}
                  </p>
                  <p>
                    <span className="font-medium text-brand-text">Email:</span>{" "}
                    {req.email}
                  </p>
                </div>

                <div>
                  {req.status === "completed" ? (
                    <Badge variant="success" className="px-3 py-1 text-sm">
                      Completed ✅
                    </Badge>
                  ) : req.status === "accepted" ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant="info" className="px-3 py-1">
                        You have accepted this request
                      </Badge>
                      <UIButton
                        variant="primary"
                        size="md"
                        loading={actionId === req._id}
                        onClick={() => handleComplete(req._id)}
                      >
                        {actionId === req._id
                          ? "Updating..."
                          : "Mark Completed"}
                      </UIButton>
                    </div>
                  ) : (
                    <UIButton
                      variant="primary"
                      size="md"
                      loading={actionId === req._id}
                      onClick={() => handleAccept(req._id)}
                    >
                      {actionId === req._id ? "Accepting..." : "Accept Request"}
                    </UIButton>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HelpRequestPage;
