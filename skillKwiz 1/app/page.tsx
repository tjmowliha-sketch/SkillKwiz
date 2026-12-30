import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import HomepageHero from "@/components/homepage-hero";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

const highlights = [
  { value: "100+", label: "Role-ready assessments" },
  { value: "Secure", label: "Verified testing" },
  { value: "Actionable", label: "Skills insights" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HomepageHero />

      <section
        aria-label="SkillKwiz advantages"
        className="relative z-10 mx-auto -mt-7 grid max-w-5xl gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_20px_60px_-36px_rgba(15,43,86,0.35)] sm:grid-cols-3 sm:p-7"
      >
        {highlights.map((highlight) => (
          <div
            key={highlight.value}
            className="flex items-center gap-4 sm:justify-center"
          >
            <span className="text-xl font-extrabold text-[#0752a0] sm:text-2xl">
              {highlight.value}
            </span>
            <span className="text-sm text-slate-600">{highlight.label}</span>
          </div>
        ))}
      </section>

      <AuthenticateSkillsSection />

      <section className="bg-[#f5f9ff] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#ed4764]">
              See SkillKwiz in action
            </p>
            <h2 className="text-balance text-3xl font-bold leading-tight text-[#103c70] sm:text-4xl">
              Better hiring starts with a clearer picture of skills.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Explore how secure assessments help teams validate capability,
              compare candidates and make confident decisions.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#0752a0] px-5 py-3 font-semibold text-white transition hover:bg-[#063e7a]"
              >
                Explore our services <ArrowRight size={17} />
              </Link>
              <a
                href="/downloads/skillkwiz-assessment-guide.txt"
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#0752a0]/20 bg-white px-5 py-3 font-semibold text-[#0752a0] transition hover:bg-blue-50"
              >
                Download assessment guide
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white bg-[#0c2e54] p-2 shadow-xl">
            <video
              className="aspect-video w-full rounded-2xl bg-slate-900 object-cover"
              controls
              playsInline
              preload="metadata"
              poster="/images/homepage/1.png"
              aria-label="SkillKwiz overview video"
            >
              <source
                src="/images/homepage/banner_video.mp4"
                type="video/mp4"
              />
              Your browser does not support HTML video.
            </video>
            <div className="flex items-center gap-3 px-4 py-4 text-white">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <Play size={17} fill="currentColor" />
              </span>
              <div>
                <p className="font-semibold">A secure way to verify skills</p>
                <p className="text-sm text-blue-100/75">
                  Watch the SkillKwiz platform overview
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
