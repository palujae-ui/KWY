"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "홈" },
  { href: "/profile", label: "약력" },
  { href: "/research", label: "연구" },
  { href: "/insights", label: "정책·기고" },
  { href: "/#books-in-progress", label: "책·견본" },
  { href: "/cv", label: "CV" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-slate-200 bg-[#faf8f4]/90 backdrop-blur-md">
      <div className="container-kwy flex items-center justify-between h-16 md:h-[72px]">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-[1.2rem] font-semibold text-slate-900 tracking-tight">유경원</span>
          <span className="hidden sm:inline text-[0.7rem] font-medium tracking-[0.18em] uppercase text-slate-500">
            Kyeongwon Yoo
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="주 메뉴">
          {NAV.map((item) => {
            const active = isActive(item.href);
            const NavLink = item.href.includes("#") ? "a" : Link;
            return (
              <NavLink
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[0.92rem] transition-colors ${
                  active
                    ? "text-slate-900 font-semibold after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[2px] after:bg-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          className="md:hidden w-11 h-11 -mr-2 flex flex-col items-center justify-center gap-[6px] text-slate-800"
        >
          <span
            className={`block w-5 h-px bg-slate-800 transition-transform duration-200 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-slate-800 transition-transform duration-200 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* mobile sheet */}
      {open && (
        <nav className="md:hidden border-t border-slate-200 bg-[#faf8f4]" aria-label="주 메뉴">
          <ul className="container-kwy py-2 ruled">
            {NAV.map((item) => {
              const active = isActive(item.href);
              const NavLink = item.href.includes("#") ? "a" : Link;
              return (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-base ${
                      active ? "text-slate-900 font-semibold" : "text-slate-600"
                    }`}
                  >
                    {item.label}
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
