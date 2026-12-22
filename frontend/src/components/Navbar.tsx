"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Seeker", href: "/seeker" },
  { label: "Recruiter", href: "/recruiter" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-900 px-4 sm:px-8 h-[52px] flex items-center justify-between">
      <Link
        href="/"
        className="flex items-center gap-2 font-display text-lg font-bold text-white tracking-tight"
      >
        <img src="/logo.svg" alt="" width={26} height={26} />
        HireLoop
      </Link>

      <div className="flex gap-0.5 bg-white/10 rounded-md p-[3px]">
        {tabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={`text-xs font-medium px-4 py-[6px] rounded-sm transition-colors ${
                isActive
                  ? "bg-white text-brand-900"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

    </nav>
  );
}
