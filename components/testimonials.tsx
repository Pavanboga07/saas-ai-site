"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import useMasonry from "@/utils/useMasonry";
import TestimonialImg01 from "@/public/images/testimonial-01.jpg";
import TestimonialImg02 from "@/public/images/testimonial-02.jpg";
import TestimonialImg03 from "@/public/images/testimonial-03.jpg";
import TestimonialImg04 from "@/public/images/testimonial-04.jpg";
import TestimonialImg05 from "@/public/images/testimonial-05.jpg";
import TestimonialImg06 from "@/public/images/testimonial-06.jpg";

const FILTERS = [
  { id: 1, label: "All Teams" },
  { id: 2, label: "Sales & RevOps" },
  { id: 3, label: "IT & SecOps" },
  { id: 4, label: "Founders" },
];

const TESTIMONIALS = [
  {
    img: TestimonialImg01,
    brand: "MetricGrid",
    name: "Neha Kulkarni",
    company: "Founder, MetricGrid",
    content:
      "FlowPilot replaced two outbound research tools in our first week. Our reps wake up to verified accounts and drafted sequences ready for one-click approval.",
    categories: [1, 2, 4],
  },
  {
    img: TestimonialImg02,
    brand: "RelayStack",
    name: "Daniel Cho",
    company: "VP IT, RelayStack",
    content:
      "Over 70% of our internal access requests and device provisioning tickets close automatically now — with full audit trails our security team actually loves.",
    categories: [1, 3],
  },
  {
    img: TestimonialImg03,
    brand: "Northstar Labs",
    name: "Rachel Meyers",
    company: "Head of RevOps, Northstar Labs",
    content:
      "Every agent run leaves a clean trace back to our CRM. It cut our lead handoff lag from four hours down to under ninety seconds.",
    categories: [1, 2],
  },
  {
    img: TestimonialImg04,
    brand: "LedgerFlow",
    name: "Arjun Rao",
    company: "CTO, LedgerFlow",
    content:
      "We wanted AI automation with strict RBAC and zero mystery actions. FlowPilot's chat approval gates gave engineering full confidence to deploy it company-wide.",
    categories: [1, 3, 4],
  },
  {
    img: TestimonialImg05,
    brand: "HarborCloud",
    name: "Claire Benton",
    company: "COO, HarborCloud",
    content:
      "Onboarding a new hire used to touch six internal dashboards and half a day of ops work. One HR event now handles everything in under three minutes.",
    categories: [1, 3, 4],
  },
  {
    img: TestimonialImg06,
    brand: "VectorOps",
    name: "Tomasz Nowak",
    company: "Growth Lead, VectorOps",
    content:
      "Our cold outreach reply rate jumped from 1.9% to 6.4% because FlowPilot agents read actual product release notes before writing a single line.",
    categories: [1, 2],
  },
];

export default function Testimonials() {
  const masonryContainer = useMasonry();
  const [category, setCategory] = useState<number>(1);

  return (
    <section id="testimonials" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <div className="mx-auto max-w-3xl pb-10 text-center">
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-200),var(--color-emerald-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Trusted by lean teams moving fast
            </h2>
            <p className="text-lg text-indigo-200/70">
              See how startup founders, RevOps leaders, and IT teams reclaim
              hours every day with FlowPilot AI.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pb-10">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={category === filter.id}
                onClick={() => setCategory(filter.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  category === filter.id
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                    : "border-gray-800 bg-gray-900/60 text-gray-400 hover:text-gray-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div
            className="mx-auto grid max-w-sm items-start gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3"
            ref={masonryContainer}
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="group">
                <TestimonialCard
                  testimonial={item}
                  active={item.categories.includes(category)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  active,
}: {
  testimonial: {
    img: StaticImageData;
    brand: string;
    name: string;
    company: string;
    content: string;
  };
  active: boolean;
}) {
  return (
    <article
      className={`relative rounded-2xl border border-gray-800 bg-linear-to-br from-gray-900/60 via-gray-800/25 to-gray-900/60 p-6 backdrop-blur-xs transition-opacity ${
        active ? "opacity-100" : "opacity-30"
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-linear-to-br from-indigo-400 to-emerald-400" />
          <span className="font-nacelle text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200/80">
            {testimonial.brand}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-indigo-100/80 before:content-['“'] after:content-['”']">
          {testimonial.content}
        </p>
        <div className="flex items-center gap-3 pt-1">
          <Image
            className="inline-flex h-9 w-9 shrink-0 rounded-full object-cover"
            src={testimonial.img}
            width={36}
            height={36}
            alt={testimonial.name}
          />
          <div className="text-sm">
            <p className="font-medium text-gray-100">{testimonial.name}</p>
            <p className="text-xs text-emerald-400/90">{testimonial.company}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
