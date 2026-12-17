import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import img1 from "../../../assets/1.png";
import img2 from "../../../assets/2.png";
import img3 from "../../../assets/3.png";
import img4 from "../../../assets/4.png";
import img5 from "../../../assets/5.png";
import img6 from "../../../assets/6.png";
import img7 from "../../../assets/7.png";
import api from "../../../services/api";
import { Card, StatCard } from "../../ui/Card";
import Badge from "../../ui/Badge";
import UIButton from "../../ui/UIButton";

const images = [img1, img2, img3, img4, img5, img6, img7];

export default function Heroslider() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api
      .get("/stats")
      .then((res) => {
        if (isMounted) setStats(res.data);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="bg-brand-bg">
      {/* Hero Slider */}
      <section className="sahayak-container pt-6">
        <div className="relative h-[420px] sm:h-[480px] rounded-2xl overflow-hidden border border-brand-border shadow-sm bg-slate-900">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000 }}
            loop
            className="w-full h-full"
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div className="relative w-full h-full">
                  <img
                    src={img}
                    alt={`Volunteer community slide ${idx + 1}`}
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-emerald-950/55 to-slate-900/40" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
                    <Badge
                      variant="accent"
                      className="mb-4 bg-emerald-950/80 text-emerald-200 border-emerald-700/60"
                    >
                      Volunteer Hub
                    </Badge>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl">
                      Sahayak - A Helping Hand
                    </h1>
                    <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl">
                      Review open beneficiary requests, update your
                      availability, and track the lives you impact.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <Link to="/volunteer-dashboard/help">
                        <UIButton variant="primary" size="lg">
                          View Help Requests
                        </UIButton>
                      </Link>
                      <Link to="/volunteer-dashboard/learn">
                        <UIButton
                          variant="outline"
                          size="lg"
                          className="bg-white/95 text-brand-text border-white hover:bg-brand-accent"
                        >
                          Learn How to Help
                        </UIButton>
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Impact & Milestones */}
      <section className="sahayak-container py-12">
        <div className="mb-8 space-y-2">
          <Badge variant="accent">Live Community Metrics</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-text">
            Our Impact
          </h2>
          <p className="text-sm sm:text-base text-brand-muted max-w-2xl">
            Sahayak connects passionate volunteers, student chapters, and partner
            NGOs to support differently-abled individuals with dignity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            label="Registered Users"
            value={stats ? stats.usersCount : "—"}
            helper="Active beneficiary profiles"
          />
          <StatCard
            label="Volunteers Registered"
            value={stats ? stats.volunteersCount : "—"}
            helper="Community helpers"
          />
          <StatCard
            label="Help Requests Submitted"
            value={stats ? stats.requestsCount : "—"}
            helper="Total requests logged"
          />
          <StatCard
            label="Completed Requests"
            value={stats ? stats.completedCount : "—"}
            helper="Verified support sessions"
          />
        </div>
      </section>

      {/* Stories of Change */}
      <section className="bg-brand-surface border-y border-brand-border py-12">
        <div className="sahayak-container">
          <div className="mb-8 space-y-2">
            <Badge variant="info">Community Stories</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-brand-text">
              Stories of Change
            </h2>
            <p className="text-sm sm:text-base text-brand-muted max-w-2xl">
              Real-world examples of how timely volunteer support creates
              lasting independence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-2">
              <h3 className="text-lg font-bold text-brand-text">
                Ravi&apos;s Journey
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Ravi, who lost both arms in an accident, now works at a tech
                firm after receiving exam-scribing support and mentoring through
                Sahayak volunteers.
              </p>
            </Card>
            <Card className="p-6 space-y-2">
              <h3 className="text-lg font-bold text-brand-text">
                Meena&apos;s New Life
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                With mobility assistance and local navigation support, Meena
                launched her own tailoring business with help from volunteers in
                her neighborhood.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials & Supporters */}
      <section className="sahayak-container py-12 space-y-12">
        <div>
          <h2 className="text-2xl font-bold text-brand-text mb-6">
            What Our Volunteers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-3">
              <p className="text-sm sm:text-base text-brand-text italic leading-relaxed">
                “Volunteering with Sahayak changed my perspective. I feel more
                connected to my community and learned how to assist
                respectfully.”
              </p>
              <p className="text-sm font-semibold text-brand-primary">
                — Anjali, NSS Volunteer
              </p>
            </Card>
            <Card className="p-6 space-y-3">
              <p className="text-sm sm:text-base text-brand-text italic leading-relaxed">
                “Helping others brings genuine purpose. Sahayak makes it easy to
                find nearby requests that match my schedule.”
              </p>
              <p className="text-sm font-semibold text-brand-primary">
                — Ramesh, Student Volunteer
              </p>
            </Card>
          </div>
        </div>

        <Card className="p-6 sm:p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-brand-text">Our Supporters</h2>
          <p className="text-sm text-brand-muted max-w-2xl mx-auto">
            Supported by student chapters, NGOs, and civic organizations
            committed to accessibility.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {["NSS India", "Samarth NGO", "VIT College", "Rotaract Club"].map(
              (org) => (
                <div
                  key={org}
                  className="rounded-xl border border-brand-border bg-brand-bg py-3 px-4 text-sm font-semibold text-brand-secondary"
                >
                  {org}
                </div>
              )
            )}
          </div>
        </Card>
      </section>
    </div>
  );
}
