"use client";

import Link from "next/link";
import Logo from "./logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full pt-3 md:pt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-gray-900/90 px-4 backdrop-blur-md before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]">
          <div className="flex items-center">
            <Logo />
          </div>

          <nav className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
            <a href="#workflows" className="transition hover:text-emerald-400">
              How It Works
            </a>
            <a href="#features" className="transition hover:text-emerald-400">
              Features
            </a>
            <a href="#pricing" className="transition hover:text-emerald-400">
              Pricing
            </a>
            <a href="#testimonials" className="transition hover:text-emerald-400">
              Customers
            </a>
          </nav>

          <ul className="flex items-center justify-end gap-2.5">
            <li className="hidden sm:block">
              <Link
                href="/signin"
                className="btn-sm relative bg-linear-to-b from-gray-800 to-gray-800/60 py-[6px] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:text-white"
              >
                Sign In
              </Link>
            </li>
            <li>
              <a
                href="#demo"
                className="btn-sm bg-linear-to-t from-indigo-600 to-indigo-500 py-[6px] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:from-indigo-500 hover:to-emerald-500"
              >
                Request Demo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
