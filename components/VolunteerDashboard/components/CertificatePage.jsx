import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getApiErrorMessage } from "../../../services/api";
import { Card } from "../../ui/Card";
import Badge from "../../ui/Badge";
import UIButton from "../../ui/UIButton";
import { Alert, EmptyState, LoadingState } from "../../ui/Feedback";

const CertificatePage = () => {
  const [volunteer, setVolunteer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const loadProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/volunteers/me");
        if (isMounted) {
          setVolunteer(res.data.volunteer || null);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            getApiErrorMessage(err, "Failed to verify certificate status.")
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    loadProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  const hasCertificate = (volunteer?.helpedCount || 0) > 0;

  return (
    <div className="sahayak-container max-w-3xl py-8 space-y-6">
      <div className="text-center space-y-2">
        <Badge variant="accent">Recognition</Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
          Volunteer Certificate
        </h1>
        <p className="text-sm text-brand-muted">
          Certificates unlock automatically once you accept or complete a
          beneficiary help request.
        </p>
      </div>

      {loading ? (
        <Card className="p-8">
          <LoadingState label="Checking your volunteer impact..." />
        </Card>
      ) : error ? (
        <Alert variant="error" title="Could not load certificate status">
          {error}
        </Alert>
      ) : hasCertificate ? (
        <Card className="p-6 sm:p-10 text-center">
          <div className="border-2 border-brand-primary rounded-2xl p-6 sm:p-10 bg-gradient-to-b from-white to-emerald-50/60 space-y-4">
            <p className="text-xs uppercase tracking-widest text-brand-primary font-bold">
              Sahayak — Helping Hands
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
              Certificate of Appreciation
            </h2>
            <p className="text-sm text-brand-muted">
              This certificate is proudly presented to
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-brand-primary">
              {volunteer.fullName}
            </p>
            <p className="text-sm sm:text-base text-brand-text max-w-lg mx-auto leading-relaxed">
              for dedicated community service in{" "}
              <span className="font-semibold capitalize">
                {volunteer.helpType || "volunteer support"}
              </span>
              , assisting{" "}
              <span className="font-bold text-brand-primary">
                {volunteer.helpedCount}
              </span>{" "}
              {volunteer.helpedCount === 1 ? "person" : "people"} (
              {volunteer.completedCount || 0} completed).
            </p>
            <p className="text-xs text-brand-muted pt-2">
              Issued on {new Date().toLocaleDateString()}
            </p>
            <div className="pt-4">
              <UIButton
                variant="primary"
                size="md"
                onClick={() => window.print()}
              >
                Print Certificate
              </UIButton>
            </div>
          </div>
        </Card>
      ) : (
        <EmptyState
          title="You haven't helped any user yet."
          description="Accept and complete a help request from a community member to earn your Volunteer Certificate."
          action={
            <UIButton
              variant="primary"
              onClick={() => navigate("/volunteer-dashboard/help")}
            >
              Go to Help Page
            </UIButton>
          }
        />
      )}
    </div>
  );
};

export default CertificatePage;
