"use client";

import Image from "next/image";
import { Check, X } from "lucide-react";
import { FormEvent, useState } from "react";

type FormMode = "sign-in" | "sign-up";

export default function LoginSection() {
  const [mode, setMode] = useState<FormMode>("sign-up");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowThankYou(true);
  };

  return (
    <section id="signup" className="scroll-mt-24 bg-[#f4f8fd] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_90px_-50px_rgba(16,60,112,0.5)] lg:grid-cols-[1fr_0.95fr]">
          <div className="relative min-h-[360px] overflow-hidden bg-gradient-to-br from-[#dcecff] via-[#f2f8ff] to-[#e6f4fb] p-7 sm:p-10 lg:min-h-[590px]">
            <div className="relative z-10 max-w-md">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#ed4764]">
                Make skills visible
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#103c70] sm:text-4xl">
                Find the right fit with confidence.
              </h2>
              <p className="mt-4 max-w-sm leading-7 text-slate-600">
                Create a SkillKwiz account to explore verified assessments and
                clearer candidate insights.
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-[70%] max-w-[340px] translate-x-5 translate-y-8 sm:right-6 sm:w-[60%]">
              <Image
                src="/images/homepage/skills_5.png"
                alt="Professional focused on a laptop in a modern workspace"
                width={348}
                height={518}
                className="h-auto w-full rounded-t-[8rem] object-cover object-top shadow-2xl"
                sizes="(max-width: 640px) 65vw, 340px"
              />
            </div>
            <div className="absolute bottom-6 left-6 z-10 max-w-[175px] rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur sm:bottom-8 sm:left-10">
              <div className="mb-2 flex -space-x-2">
                {["S", "K", "W"].map((initial, index) => (
                  <span
                    key={initial}
                    className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${
                      index === 0
                        ? "bg-[#0752a0]"
                        : index === 1
                          ? "bg-[#f14e68]"
                          : "bg-[#19a8bf]"
                    }`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <p className="text-sm font-bold text-[#103c70]">
                Skills first. People always.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-12">
            <div className="flex rounded-full bg-slate-100 p-1">
              {(["sign-up", "sign-in"] as const).map((formMode) => (
                <button
                  key={formMode}
                  type="button"
                  onClick={() => setMode(formMode)}
                  aria-pressed={mode === formMode}
                  className={`flex-1 rounded-full px-4 py-2.5 text-sm font-bold capitalize transition ${
                    mode === formMode
                      ? "bg-white text-[#0752a0] shadow-sm"
                      : "text-slate-500 hover:text-[#0752a0]"
                  }`}
                >
                  {formMode === "sign-up" ? "Create account" : "Sign in"}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-extrabold text-[#103c70]">
                {mode === "sign-up" ? "Join SkillKwiz" : "Welcome back"}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {mode === "sign-up"
                  ? "Start exploring a smarter way to assess skills."
                  : "Sign in to continue to your SkillKwiz account."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {mode === "sign-up" && (
                <div>
                  <label
                    htmlFor="signup-name"
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                  >
                    Full name
                  </label>
                  <input
                    id="signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0752a0] focus:ring-4 focus:ring-blue-100"
                  />
                </div>
              )}
              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Work email
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0752a0] focus:ring-4 focus:ring-blue-100"
                />
              </div>
              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  autoComplete={
                    mode === "sign-up" ? "new-password" : "current-password"
                  }
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#0752a0] focus:ring-4 focus:ring-blue-100"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f14e68] px-5 py-3.5 font-bold text-white shadow-lg shadow-[#e74862]/20 transition hover:-translate-y-0.5 hover:bg-[#dc3652] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dc3652]"
              >
                {mode === "sign-up" ? "Create your account" : "Sign in"}
              </button>
              <p className="text-center text-xs leading-5 text-slate-500">
                Demo form only. No account or password information is stored.
              </p>
            </form>

            <div className="mt-7 border-t border-slate-100 pt-5 text-center">
              <a
                href="/downloads/skillkwiz-sample-report.txt"
                download
                className="text-sm font-semibold text-[#0752a0] underline decoration-blue-200 underline-offset-4 hover:text-[#063e7a]"
              >
                Download a sample assessment report
              </a>
            </div>
          </div>
        </div>
      </div>

      {showThankYou && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/55 p-5 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowThankYou(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="thank-you-title"
            className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              aria-label="Close thank-you message"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X size={18} />
            </button>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Check size={30} strokeWidth={3} />
            </span>
            <h2
              id="thank-you-title"
              className="mt-5 text-2xl font-extrabold text-[#103c70]"
            >
              {mode === "sign-up" ? "Thanks for joining us!" : "Welcome back!"}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              {mode === "sign-up"
                ? "Thanks for your interest in SkillKwiz. This demo form does not create or store an account."
                : "Thanks for trying SkillKwiz. This demo form does not authenticate or store account details."}
            </p>
            <button
              type="button"
              onClick={() => setShowThankYou(false)}
              className="mt-7 rounded-full bg-[#0752a0] px-7 py-3 font-bold text-white transition hover:bg-[#063e7a]"
            >
              Continue exploring
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
