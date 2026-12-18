import Image from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";
import FeaturesImage from "@/public/images/features.png";

const FEATURES = [
  {
    title: "Deep Account Research",
    description:
      "Agents pull live funding data, leadership changes, and public news triggers to personalize every outbound touch automatically.",
    accent: "text-indigo-400",
  },
  {
    title: "Zero-Touch SaaS Provisioning",
    description:
      "Automate employee onboarding and offboarding across SSO, email, code repositories, issue trackers, and team chat from a single HR trigger.",
    accent: "text-emerald-400",
  },
  {
    title: "Policy-Aware Guardrails",
    description:
      "Define explicit spend limits, domain allowlists, and role-based approval gates before any agent writes to production systems.",
    accent: "text-indigo-400",
  },
  {
    title: "Live CRM & Ticketing Sync",
    description:
      "Bi-directional sync keeps your CRM, helpdesk, and ticketing boards spotless with structured summaries and next-step ownership.",
    accent: "text-emerald-400",
  },
  {
    title: "Observable Agent Traces",
    description:
      "Inspect every tool call, prompt decision, latency metric, and confidence score in real time — no black-box automation.",
    accent: "text-indigo-400",
  },
  {
    title: "SOC 2 Type II Ready",
    description:
      "Zero data retention on LLM inference, encrypted vault credentials, and full RBAC audit exports for enterprise security reviews.",
    accent: "text-emerald-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative scroll-mt-20">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt=""
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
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
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-400/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-400/50">
              <span className="inline-flex bg-linear-to-r from-indigo-400 to-emerald-400 bg-clip-text text-sm font-medium text-transparent">
                Platform Capabilities
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-200),var(--color-emerald-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Engineered for high-velocity founders and ops teams
            </h2>
            <p className="text-lg text-indigo-200/70">
              Replace brittle automation glue with reliable AI workers that
              reason over live company context, act securely, and report
              measurable ROI.
            </p>
          </div>

          <div className="flex justify-center pb-8 md:pb-12" data-aos="fade-up">
            <Image
              className="w-full max-w-5xl rounded-2xl border border-gray-800/80"
              src={FeaturesImage}
              width={1104}
              height={384}
              alt="FlowPilot AI operations control plane preview"
            />
          </div>

          <div className="mx-auto grid max-w-sm gap-10 sm:max-w-none sm:grid-cols-2 md:gap-x-12 md:gap-y-14 lg:grid-cols-3">
            {FEATURES.map((feat, idx) => (
              <article key={feat.title}>
                <span
                  className={`mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-800 bg-gray-900 font-mono text-xs font-semibold ${feat.accent}`}
                >
                  0{idx + 1}
                </span>
                <h3 className="mb-1.5 font-nacelle text-base font-semibold text-gray-100">
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-indigo-200/70">
                  {feat.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
