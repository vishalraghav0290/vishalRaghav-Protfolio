"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

function subscribeToFragment(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
  };
}

export function HeaderNav() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribeToFragment, () => window.location.hash, () => "");

  const navLinks = [
    { name: "Overview", href: "/" },
    { name: "Architecture & Systems", href: "/#architecture" },
    { name: "Platform Work", href: "/platform-work" },
    { name: "Projects", href: "/#projects" },
    { name: "Learning & Notes", href: "/learning" },
  ];

  return (
    <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-slate-600 dark:text-gray-700">
      {navLinks.map((link) => {
        // Native in-page anchors also notify the nav when visitors use Back.
        const Item = pathname === "/" && link.href.startsWith("/#") ? "a" : Link;
        const isActive = link.href === pathname + hash ||
          (link.href === "/#projects" && pathname === "/" && hash === "#experiments");

        return (
          <Item
            key={link.name}
            href={link.href}
            aria-current={isActive ? "location" : undefined}
            className={`transition-colors flex items-center gap-1.5 ${
              isActive
                ? "text-slate-950 dark:text-gray-950 font-semibold"
                : "hover:text-slate-950 dark:hover:text-gray-950"
            }`}
          >
            <span>{link.name}</span>
            {isActive && <span className="w-1 h-1 rounded-full bg-[#e11d48]"></span>}
          </Item>
        );
      })}
      
      <a className="hover:text-slate-950 dark:hover:text-gray-950 transition-colors" href="https://www.linkedin.com/in/vishal-raghav-dev/" target="_blank" rel="noopener noreferrer">Linkedin</a>
      <a className="hover:text-slate-950 dark:hover:text-gray-950 transition-colors font-mono" href="https://github.com/vishalraghav0290" rel="noopener noreferrer" target="_blank">GitHub</a>
      <ThemeToggle />
    </nav>
  );
}
