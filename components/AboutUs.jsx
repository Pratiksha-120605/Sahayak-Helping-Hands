import React from "react";
import { Link } from "react-router-dom";
import { Card } from "./ui/Card";
import Badge from "./ui/Badge";
import UIButton from "./ui/UIButton";

const PILLARS = [
  {
    title: "Accessibility First",
    description:
      "Every interaction is kept clear, readable, and straightforward so anyone can ask for help without technical friction.",
  },
  {
    title: "Community-Powered",
    description:
      "Student volunteers, NSS members, and neighbors step forward to support mobility, reading, and essential errands.",
  },
  {
    title: "Transparent Coordination",
    description:
      "Each request is tracked from submission to completion so beneficiaries always know who is assisting them.",
  },
];

const AboutUs = () => {
  return (
    <div className="min-h-[calc(100vh-12rem)] bg-brand-bg py-12 sm:py-16">
      <div className="sahayak-container max-w-4xl space-y-8">
        <div className="text-center space-y-3">
          <Badge variant="accent">Our Mission</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-text">
            About Us
          </h1>
          <p className="text-base sm:text-lg text-brand-muted max-w-2xl mx-auto">
            Building an inclusive ecosystem where help is always within reach.
          </p>
        </div>

        <Card className="p-6 sm:p-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-text">
            Who We Are?
          </h2>
          <p className="text-brand-muted leading-relaxed">
            We are a group of passionate individuals dedicated to making the
            world more inclusive for people with disabilities. Many times, help
            is available — volunteers are ready — but due to lack of awareness
            or connection, help never reaches those in need.
          </p>
          <p className="text-brand-muted leading-relaxed">
            That’s why we created{" "}
            <span className="font-semibold text-brand-primary">Sahayak</span> —
            a platform that bridges this gap. It connects volunteers to people
            with disabilities, provides guidance on how to assist them
            respectfully, and builds a supportive, empowered community.
          </p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((item) => (
            <Card key={item.title} className="p-6 space-y-2">
              <h3 className="text-base font-bold text-brand-text">
                {item.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/signup-user">
            <UIButton variant="primary">Join as a User</UIButton>
          </Link>
          <Link to="/contact">
            <UIButton variant="outline">Contact Our Team</UIButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
