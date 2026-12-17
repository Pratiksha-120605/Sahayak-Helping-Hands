import React from "react";
import introVideo from "../../assets/video.mp4";
import Button from "../Button/Button";
import Badge from "../ui/Badge";

const Header = () => {
  return (
    <header className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-40"
          src={introVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-emerald-950/75 to-slate-900/60" />
      </div>

      <div className="relative z-10 sahayak-container py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl space-y-6">
          <Badge variant="accent" className="bg-emerald-950/80 text-emerald-200 border-emerald-700/60">
            Community Support Network
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Dignified assistance, connected through caring volunteers.
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Sahayak bridges differently-abled individuals with verified community
            volunteers for mobility aid, exam scribing, navigation, and everyday
            help — safely and reliably.
          </p>
          <div className="pt-2">
            <Button />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
