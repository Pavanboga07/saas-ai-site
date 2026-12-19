"use client";

import Image from "next/image";
import HeroWorkflowImg from "@/public/images/hero-workflow.jpg";
import SecondaryIllustration from "@/public/images/secondary-illustration.svg";

export default function HeroPreview() {
  return (
    <div className="relative" data-aos="fade-up" data-aos-delay={200}>
      <div
        className="pointer-events-none absolute bottom-8 left-1/2 -z-10 -ml-28 -translate-x-1/2 translate-y-1/2"
        aria-hidden="true"
      >
        <Image
          className="md:max-w-none"
          src={SecondaryIllustration}
          width={1165}
          height={1012}
          alt=""
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-800/80 bg-gray-950/90 shadow-2xl shadow-indigo-950/50">
        <div className="flex items-center justify-between border-b border-gray-800/80 bg-gray-900/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
          </div>
          <span className="font-mono text-[11px] text-indigo-200/70">
            FlowPilot Orchestrator · Live Sandbox
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            12 Agents Active
          </span>
        </div>

        <Image
          src={HeroWorkflowImg}
          width={1408}
          height={768}
          priority
          alt="FlowPilot AI autonomous agent orchestration architecture"
          className="w-full object-cover"
        />

        <div className="grid grid-cols-1 divide-y divide-gray-800/80 border-t border-gray-800/80 bg-gray-900/50 text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-5 py-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
              Outbound Agent
            </p>
            <p className="mt-1 text-xs text-gray-300">
              48 verified accounts enriched &amp; queued for approval
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              IT Ops Agent
            </p>
            <p className="mt-1 text-xs text-gray-300">
              19 access &amp; reset tickets auto-resolved in 1m 42s
            </p>
          </div>
          <div className="px-5 py-3.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
              Policy Guardrail
            </p>
            <p className="mt-1 text-xs text-gray-300">
              0 unauthorized writes · 100% audit-logged runs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
