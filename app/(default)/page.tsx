export const metadata = {
  title: "FlowPilot AI | Autonomous Agents for B2B Sales & IT Ops",
  description:
    "Autonomous AI agents that automate B2B sales outreach and IT operations workflows with human-in-the-loop guardrails.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Workflows />
      <Features />
      <Pricing />
      <Testimonials />
      <Cta />
    </>
  );
}
