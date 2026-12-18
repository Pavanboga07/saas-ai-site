import Image from "next/image";
import WorflowImg01 from "@/public/images/workflow-01.png";
import WorflowImg02 from "@/public/images/workflow-02.png";
import WorflowImg03 from "@/public/images/workflow-03.png";
import Spotlight from "@/components/spotlight";

const WORKFLOW_STEPS = [
  {
    badge: "01 · Outbound Sales",
    title: "Signal-to-Sequence Outreach",
    image: WorflowImg01,
    description:
      "Agents monitor funding rounds, hiring spikes, and tech-stack changes, then draft tailored multi-channel emails synced straight to your CRM and inbox.",
    accent: "from-indigo-400 to-emerald-300",
  },
  {
    badge: "02 · IT Operations",
    title: "Autonomous Ticket Triage",
    image: WorflowImg02,
    description:
      "Resolve password resets, SaaS provisioning, VPN diagnostics, and access requests in seconds with full audit trails and identity policy checks.",
    accent: "from-emerald-400 to-indigo-300",
  },
  {
    badge: "03 · Human-in-the-Loop",
    title: "Guardrails & Escalations",
    image: WorflowImg03,
    description:
      "Set approval thresholds for enterprise accounts or sensitive IAM changes. Every agent pauses in team chat for a one-click founder or ops lead sign-off.",
    accent: "from-indigo-400 to-emerald-300",
  },
];

export default function Workflows() {
  return (
    <section id="workflows" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-emerald-400/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-emerald-400/50">
              <span className="inline-flex bg-linear-to-r from-indigo-400 to-emerald-400 bg-clip-text text-sm font-medium text-transparent">
                How It Works
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-100),var(--color-indigo-200),var(--color-emerald-200),var(--color-gray-100))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              From manual playbooks to autonomous execution
            </h2>
            <p className="text-lg text-indigo-200/70">
              Connect your CRM, team chat, issue tracker, and identity provider
              once. FlowPilot agents execute repeatable work with deterministic
              guardrails.
            </p>
          </div>

          <Spotlight className="group mx-auto grid max-w-sm items-stretch gap-6 lg:max-w-none lg:grid-cols-3">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.title}
                className="group/card relative h-full overflow-hidden rounded-2xl bg-gray-800 p-px before:pointer-events-none before:absolute before:-left-40 before:-top-40 before:z-10 before:h-80 before:w-80 before:translate-x-[var(--mouse-x)] before:translate-y-[var(--mouse-y)] before:rounded-full before:bg-indigo-500/80 before:opacity-0 before:blur-3xl before:transition-opacity before:duration-500 after:pointer-events-none after:absolute after:-left-48 after:-top-48 after:z-30 after:h-64 after:w-64 after:translate-x-[var(--mouse-x)] after:translate-y-[var(--mouse-y)] after:rounded-full after:bg-emerald-500 after:opacity-0 after:blur-3xl after:transition-opacity after:duration-500 hover:after:opacity-20 group-hover:before:opacity-100"
              >
                <div className="relative z-20 flex h-full flex-col overflow-hidden rounded-[inherit] bg-gray-950 after:absolute after:inset-0 after:bg-linear-to-br after:from-gray-900/50 after:via-gray-800/25 after:to-gray-900/50">
                  <Image
                    className="w-full object-cover"
                    src={step.image}
                    width={350}
                    height={288}
                    alt={step.title}
                  />
                  <div className="relative z-10 flex flex-1 flex-col p-6">
                    <div className="mb-3">
                      <span className="inline-flex rounded-full border border-gray-700/70 bg-gray-800/60 px-2.5 py-0.5 text-xs font-medium">
                        <span
                          className={`bg-linear-to-r ${step.accent} bg-clip-text text-transparent`}
                        >
                          {step.badge}
                        </span>
                      </span>
                    </div>
                    <h3 className="mb-2 font-nacelle text-lg font-semibold text-gray-100">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-indigo-200/70">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
