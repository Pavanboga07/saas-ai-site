import Image from "next/image";
import Logo from "./logo";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer className="mt-12 md:mt-20">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt=""
          />
        </div>

        <div className="grid grid-cols-2 justify-between gap-10 border-t border-gray-800/80 py-10 md:grid-cols-4 md:py-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Logo />
            <p className="mt-3 max-w-xs text-sm text-indigo-200/65">
              Autonomous AI agents engineered for B2B sales outreach and modern
              IT operations.
            </p>
            <p className="mt-4 text-xs text-gray-500">
              © {new Date().getFullYear()} FlowPilot AI, Inc. All rights
              reserved.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Platform</h3>
            <ul className="space-y-2 text-sm text-indigo-200/65">
              <li>
                <a className="transition hover:text-emerald-400" href="#workflows">
                  How It Works
                </a>
              </li>
              <li>
                <a className="transition hover:text-emerald-400" href="#features">
                  Features
                </a>
              </li>
              <li>
                <a className="transition hover:text-emerald-400" href="#pricing">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Solutions</h3>
            <ul className="space-y-2 text-sm text-indigo-200/65">
              <li>
                <a className="transition hover:text-emerald-400" href="#workflows">
                  Sales Outreach
                </a>
              </li>
              <li>
                <a className="transition hover:text-emerald-400" href="#workflows">
                  IT Ticket Triage
                </a>
              </li>
              <li>
                <a className="transition hover:text-emerald-400" href="#features">
                  IAM Guardrails
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-200">Company</h3>
            <ul className="space-y-2 text-sm text-indigo-200/65">
              <li>
                <a className="transition hover:text-emerald-400" href="#testimonials">
                  Customers
                </a>
              </li>
              <li>
                <a className="transition hover:text-emerald-400" href="#demo">
                  Request Demo
                </a>
              </li>
              <li>
                <span className="text-indigo-200/50">hello@flowpilot.ai</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
