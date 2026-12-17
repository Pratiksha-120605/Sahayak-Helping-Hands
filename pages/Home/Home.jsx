import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import { Card, StatCard } from "../../components/ui/Card";
import UIButton from "../../components/ui/UIButton";
import Badge from "../../components/ui/Badge";
import api from "../../services/api";

const STEPS = [
  {
    step: "01",
    title: "Create Your Profile",
    description:
      "Register as a beneficiary seeking support or as a volunteer ready to help in your local area.",
  },
  {
    step: "02",
    title: "Submit or Browse Requests",
    description:
      "Beneficiaries describe the help they need; available volunteers review open requests in real time.",
  },
  {
    step: "03",
    title: "Connect & Complete",
    description:
      "A volunteer accepts the request, coordinates safely, and marks support complete to earn recognition.",
  },
];

const BENEFITS = [
  {
    title: "Role-Based Dashboards",
    description:
      "Dedicated portals tailored for beneficiaries and volunteers with clear actions and zero clutter.",
  },
  {
    title: "Live Request Tracking",
    description:
      "Track every request from pending to accepted and completed, with assigned volunteer contact details.",
  },
  {
    title: "Verified Impact & Certificates",
    description:
      "Volunteers earn dynamic Certificates of Appreciation tied directly to real completed requests.",
  },
  {
    title: "Accessible Government Schemes",
    description:
      "Curated directory of Indian disability support, scholarship, and assistive device programs.",
  },
];

const Home = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get("/stats")
      .then((res) => {
        if (isMounted) setStats(res.data);
      })
      .catch(() => { });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="bg-brand-bg">
      <Header />

      {/* Live Impact Statistics */}
      <section className="sahayak-container py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="accent">Live Platform Impact</Badge>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-text">
              Real community numbers, updated live
            </h2>
          </div>
          <p className="text-sm text-brand-muted max-w-md">
            Every number below reflects active records stored in our database.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            label="Registered Users"
            value={stats ? stats.usersCount : "—"}
            helper="Beneficiaries onboarded"
          />
          <StatCard
            label="Registered Volunteers"
            value={stats ? stats.volunteersCount : "—"}
            helper="Ready to assist"
          />
          <StatCard
            label="Help Requests"
            value={stats ? stats.requestsCount : "—"}
            helper="Submitted on platform"
          />
          <StatCard
            label="Requests Completed"
            value={stats ? stats.completedCount : "—"}
            helper="Verified support delivered"
          />
        </div>
      </section>

      {/* How Sahayak Works */}
      <section className="bg-brand-surface border-y border-brand-border py-14 sm:py-16">
        <div className="sahayak-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="info">Simple 3-Step Workflow</Badge>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-text">
              How Sahayak works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              Designed to be intuitive and accessible for first-time users and
              busy volunteers alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <Card key={item.step} className="p-6 flex flex-col gap-3">
                <span className="inline-flex w-fit items-center rounded-lg bg-brand-accent px-3 py-1 text-xs font-bold text-brand-accent-text">
                  Step {item.step}
                </span>
                <h3 className="text-lg font-bold text-brand-text">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="sahayak-container py-14 sm:py-16">
        <div className="max-w-2xl mb-10">
          <Badge variant="accent">Built for Trust</Badge>
          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-text">
            Features & benefits
          </h2>
          <p className="mt-2 text-sm sm:text-base text-brand-muted">
            Everything needed to coordinate help requests safely and transparently.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BENEFITS.map((feature) => (
            <Card key={feature.title} className="p-6">
              <h3 className="text-lg font-bold text-brand-text mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="sahayak-container pb-6">
        <div className="rounded-2xl bg-brand-primary text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to lend a hand or request support?
            </h2>
            <p className="text-sm sm:text-base text-emerald-100">
              Join Sahayak today and become part of an inclusive, caring
              community network.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <Link to="/signup-user" className="w-full sm:w-auto">
              <UIButton
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto  text-brand-primary hover:bg-brand-accent"
              >
                Register as User
              </UIButton>
            </Link>
            <Link to="/signup-volunteer" className="w-full sm:w-auto">
              <UIButton
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-emerald-200/70 bg-transparent text-white hover:bg-emerald-800 hover:text-white"
              >
                Register as Volunteer
              </UIButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
