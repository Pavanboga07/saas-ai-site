"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import BlurredShape from "@/public/images/blurred-shape.svg";

export default function Cta() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState("B2B Sales Outreach");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name so we can personalize your walkthrough.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid work email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <section id="demo" className="relative scroll-mt-20 overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-24 ml-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt=""
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-gray-800 bg-linear-to-r from-gray-900/90 via-indigo-950/40 to-gray-900/90 px-6 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Request Demo · Join Waitlist
            </span>
            <h2
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-200),var(--color-emerald-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-3 pt-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl"
              data-aos="fade-up"
            >
              Put your next 100 workflows on autopilot
            </h2>
            <p className="text-sm text-indigo-200/75 md:text-base">
              Book a live 20-minute sandbox walkthrough or claim early access
              for your sales and IT operations team.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-xl">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="font-nacelle text-xl font-semibold text-white">
                  You&apos;re on the list, {name}!
                </h3>
                <p className="mt-1.5 text-sm text-emerald-200/80">
                  We sent a demo invite confirmation to{" "}
                  <span className="font-medium text-white">{email}</span>{" "}
                  focused on <span className="font-medium text-white">{focus}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                  }}
                  className="mt-5 rounded-xl border border-emerald-500/40 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 rounded-2xl border border-gray-800 bg-gray-950/70 p-5 sm:p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="mb-1.5 block text-xs font-medium text-gray-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="form-input w-full"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block text-xs font-medium text-gray-300"
                    >
                      Work Email
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="form-input w-full"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-focus"
                    className="mb-1.5 block text-xs font-medium text-gray-300"
                  >
                    Primary Workflow Focus
                  </label>
                  <select
                    id="demo-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="form-select w-full"
                  >
                    <option>B2B Sales Outreach</option>
                    <option>IT Operations &amp; Ticket Triage</option>
                    <option>Employee Onboarding / IAM</option>
                    <option>Both Sales &amp; IT Ops</option>
                  </select>
                </div>

                {error && (
                  <p className="text-xs font-medium text-rose-400">{error}</p>
                )}

                <button
                  type="submit"
                  className="btn w-full bg-linear-to-t from-indigo-600 to-indigo-500 text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:from-indigo-500 hover:to-emerald-500"
                >
                  Request Demo &amp; Join Waitlist →
                </button>
                <p className="text-center text-xs text-gray-500">
                  No spam · Instant sandbox credentials provided during your
                  walkthrough.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
