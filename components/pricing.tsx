"use client";

import { useState } from "react";

const PLANS = [
  {
    name: "Starter",
    tagline: "For early-stage startups launching their first AI agents.",
    monthlyPrice: 99,
    yearlyPrice: 79,
    badge: null,
    ctaLabel: "Start Free Trial",
    features: [
      "Up to 3 active sales or IT ops agents",
      "2,500 autonomous task runs / month",
      "CRM, team chat, and email integrations",
      "One-click approval escalations",
      "7-day execution trace retention",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    tagline: "For scaling B2B revenue and IT operations teams.",
    monthlyPrice: 299,
    yearlyPrice: 239,
    badge: "Most Popular",
    ctaLabel: "Request Growth Demo",
    features: [
      "Unlimited sales & IT ops agents",
      "20,000 autonomous task runs / month",
      "Full CRM, ticketing & SSO directory sync",
      "Custom approval rules & RBAC roles",
      "90-day observable trace retention",
      "Priority engineering support channel",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    tagline: "Dedicated VPC deployment and custom security governance.",
    monthlyPrice: null,
    yearlyPrice: null,
    badge: null,
    ctaLabel: "Contact Sales",
    features: [
      "Unlimited task runs & custom SLAs",
      "Private VPC or single-tenant hosting",
      "Zero data retention LLM agreements",
      "SCIM provisioning & SSO (SAML 2.0)",
      "Custom agent connectors & playbooks",
      "Dedicated Forward Deployed Engineer",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <div className="mx-auto max-w-3xl pb-10 text-center">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-emerald-400/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-emerald-400/50">
              <span className="inline-flex bg-linear-to-r from-indigo-400 to-emerald-400 bg-clip-text text-sm font-medium text-transparent">
                Simple Pricing
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-200),var(--color-emerald-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Scale headcount output, not SaaS bills
            </h2>
            <p className="text-lg text-indigo-200/70">
              Transparent monthly or annual plans designed for fast-moving
              teams. Switch or cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-gray-800 bg-gray-900/80 p-1.5">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  !annual
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  annual
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Yearly
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => {
              const price = annual ? plan.yearlyPrice : plan.monthlyPrice;
              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border p-7 backdrop-blur-xs ${
                    plan.highlight
                      ? "border-emerald-500/50 bg-linear-to-b from-gray-900 via-gray-900/95 to-indigo-950/40 shadow-xl shadow-indigo-950/40"
                      : "border-gray-800 bg-gray-900/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-nacelle text-xl font-semibold text-white">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-indigo-200/70">
                    {plan.tagline}
                  </p>

                  <div className="my-6 border-y border-gray-800 py-5">
                    {price !== null ? (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-nacelle text-4xl font-semibold text-white">
                          ${price}
                        </span>
                        <span className="text-sm text-gray-400">
                          / month {annual ? "· billed annually" : ""}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-nacelle text-4xl font-semibold text-white">
                          Custom
                        </span>
                        <span className="text-sm text-gray-400">
                          annual agreement
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="mb-8 flex-1 space-y-3 text-sm text-gray-300">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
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
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#demo"
                    className={`btn w-full text-center ${
                      plan.highlight
                        ? "bg-linear-to-t from-indigo-600 to-indigo-500 text-white hover:from-indigo-500 hover:to-emerald-500"
                        : "border border-gray-700 bg-gray-800/80 text-gray-100 hover:border-indigo-500 hover:text-white"
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
