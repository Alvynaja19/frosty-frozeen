"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function bind(target: any, field: string): any {
  if (!target || !field) return "";
  if (!field.includes(".")) return target[field] ?? "";
  let cur: any = target;
  for (const key of field.split(".")) {
    if (cur == null) return "";
    cur = cur[key];
  }
  return cur ?? "";
}

export function Navbar({ block }: { section?: any; block?: any }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const items = [...(block?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const navEntries = items.map((entry: any, idx: number) => ({
    item: entry,
    href: entry?.description || "#top",
    isLeft: idx < 3,
    key: entry?.id ?? entry?.order ?? idx,
  }));

  const leftLinks = navEntries.filter((entry) => entry.isLeft);
  const rightLinks = navEntries.filter((entry) => !entry.isLeft);
  const ctaHref = block?.extra?.cta_href || "#delivery";

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-surface-dark={true}
      className="sticky top-0 z-40 w-full bg-[#18A0FB]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] md:h-[78px] lg:h-[116px] grid grid-cols-2 md:grid-cols-3 items-center gap-3 md:gap-4">
        <div className="flex items-center">
          <a
            href="#top"
            className="md:hidden font-anton text-[30px] leading-none tracking-[-0.02em] uppercase text-white inline-flex items-center min-h-[44px]"
          >
            <span>{bind(block, "title")}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {leftLinks.map(({ item, href, key }) => (
              <a
                key={key}
                href={href}
                className="font-manrope inline-flex items-center min-h-[44px] text-[19px] font-extrabold tracking-[0.02em] uppercase text-white hover:text-white/75 transition-colors whitespace-nowrap"
              >
                <span>{bind(item, "title")}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Slot kosong tengah untuk parkir animasi MotionBrandLogo (>= 768px) */}
        <div
          aria-hidden="true"
          className="hidden md:block h-full pointer-events-none"
        />

        <div className="flex items-center justify-end gap-2.5 sm:gap-3 lg:gap-6">
          <nav className="hidden lg:flex items-center gap-6">
            {rightLinks.map(({ item, href, key }) => (
              <a
                key={key}
                href={href}
                className="font-manrope inline-flex items-center min-h-[44px] text-[19px] font-extrabold tracking-[0.02em] uppercase text-white hover:text-white/75 transition-colors whitespace-nowrap"
              >
                <span>{bind(item, "title")}</span>
              </a>
            ))}
            <a
              href={ctaHref}
              className="font-manrope inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#123C70] text-[17.6px] font-black uppercase tracking-[0.02em] hover:bg-[#DDF3FF] transition-colors whitespace-nowrap"
            >
              <span>{bind(block, "extra.cta_label")}</span>
            </a>
          </nav>

          <a
            href={ctaHref}
            className="font-manrope lg:hidden inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 py-2 rounded-full bg-white text-[#123C70] text-[14px] sm:text-[15px] font-black uppercase tracking-[0.02em] hover:bg-[#DDF3FF] transition-colors whitespace-nowrap"
          >
            <span>{bind(block, "extra.cta_label")}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            className="lg:hidden cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded-full border-2 border-white text-white hover:bg-white/15 transition-colors shrink-0"
          >
            <span className="sr-only">{bind(block, "extra.menu_toggle_aria")}</span>
            {menuOpen ? (
              <X className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        data-open={menuOpen}
        className="hidden data-[open=true]:block lg:hidden border-t border-white/25 bg-[#18A0FB] px-4 sm:px-6 pt-3 pb-6"
      >
        <div className="max-w-lg mx-auto flex flex-col gap-1.5">
          {navEntries.map(({ item, href, key }) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="font-manrope flex items-center min-h-[48px] px-3 text-[18px] sm:text-[20px] font-extrabold uppercase tracking-[0.03em] text-white rounded-xl hover:bg-white/10 transition-colors"
            >
              <span>{bind(item, "title")}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
