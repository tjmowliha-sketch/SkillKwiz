"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Skills that speak for themselves",
    title: "Verified skills. Confident hiring.",
    description:
      "Make better talent decisions with secure, role-relevant assessments and clear, actionable insights.",
    background: "/images/homepage/1.png",
    image: "/images/homepage/home_globe.gif",
    imageAlt: "Animated globe representing SkillKwiz's global assessment platform",
    imageClass: "max-w-[390px] rounded-full mix-blend-screen",
    imageWidth: 500,
    imageHeight: 500,
    button: "Explore assessments",
  },
  {
    eyebrow: "Reliable, secure, human",
    title: "Assessments you can trust.",
    description:
      "A secure testing experience helps employers see what candidates can actually do.",
    background: "/images/homepage/4.png",
    image: "/images/homepage/3.png",
    imageAlt: "People taking part in a secure assessment",
    imageClass: "max-w-[430px] rounded-3xl shadow-2xl",
    imageWidth: 1280,
    imageHeight: 1014,
    button: "How it works",
  },
  {
    eyebrow: "Built around real-world ability",
    title: "Put potential into perspective.",
    description:
      "Give candidates a fair chance to demonstrate their strengths and help teams find the right fit.",
    background: "/images/homepage/1.png",
    image: "/images/homepage/skills_5.png",
    imageAlt: "Professional using a laptop in a modern workspace",
    imageClass: "max-w-[320px] rounded-[2rem] shadow-2xl",
    imageWidth: 348,
    imageHeight: 518,
    button: "Discover SkillKwiz",
  },
  {
    eyebrow: "From assessment to insight",
    title: "Turn skills data into your next step.",
    description:
      "Clear reports bring verified results into focus, so your next hiring decision feels simpler.",
    background: "/images/homepage/4.png",
    image: "/images/homepage/skills_6.png",
    imageAlt: "Professional using a laptop in a bright, modern workspace",
    imageClass: "max-w-[320px] rounded-[2rem] shadow-2xl",
    imageWidth: 348,
    imageHeight: 518,
    button: "View our services",
  },
];

export default function HomepageHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  return (
    <section
      aria-label="SkillKwiz highlights"
      className="relative isolate min-h-[610px] overflow-hidden bg-[#082c55] text-white sm:min-h-[650px]"
    >
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <div
            key={slide.title}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
              isActive
                ? "visible translate-x-0 opacity-100"
                : "invisible translate-x-5 opacity-0"
            }`}
          >
            <Image
              src={slide.background}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div
              className={`absolute inset-0 ${
                index % 2 === 0
                  ? "bg-gradient-to-r from-[#062a53]/95 via-[#0b3e73]/85 to-[#0b3e73]/30"
                  : "bg-gradient-to-r from-[#082e58]/90 via-[#12528a]/75 to-[#f3f8ff]/20"
              }`}
            />
            <div className="relative mx-auto grid min-h-[610px] max-w-7xl items-center gap-8 px-5 pb-24 pt-16 sm:min-h-[650px] sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-10 lg:px-12">
              <div className="max-w-2xl self-center">
                <p className="mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-50 backdrop-blur-sm sm:text-sm">
                  {slide.eyebrow}
                </p>
                <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-blue-50/90 sm:text-lg sm:leading-8">
                  {slide.description}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/services"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f14e68] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#e74862]/25 transition hover:-translate-y-0.5 hover:bg-[#dc3652]"
                  >
                    {slide.button} <ChevronRight size={18} />
                  </Link>
                  <Link
                    href="#signup"
                    tabIndex={isActive ? 0 : -1}
                    className="font-semibold text-white/90 underline decoration-white/40 underline-offset-4 transition hover:text-white"
                  >
                    Create an account
                  </Link>
                </div>
              </div>
              <div className="pointer-events-none relative z-0 mt-2 flex h-[155px] items-center justify-end sm:h-[210px] lg:absolute lg:bottom-auto lg:right-10 lg:top-1/2 lg:mt-0 lg:h-auto lg:-translate-y-1/2">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  width={slide.imageWidth}
                  height={slide.imageHeight}
                  priority={index === 0}
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 42vw"
                  className={`h-auto max-h-[150px] w-auto object-contain sm:max-h-[200px] lg:max-h-[440px] ${slide.imageClass}`}
                />
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute bottom-7 left-0 right-0 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === currentSlide}
              onClick={() => showSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide
                  ? "w-9 bg-[#f6c648]"
                  : "w-2.5 bg-white/55 hover:bg-white"
              }`}
            />
          ))}
          <span className="ml-3 text-sm font-medium text-white/75">
            0{currentSlide + 1} <span className="text-white/45">/ 04</span>
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => showSlide(currentSlide - 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => showSlide(currentSlide + 1)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
