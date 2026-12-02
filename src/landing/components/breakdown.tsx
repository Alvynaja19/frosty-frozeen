"use client";

import { MapPin, Star } from "lucide-react";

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

function getInitials(rawName: unknown): string {
  const words = String(rawName ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

const STAR_SLOTS = [0, 1, 2, 3, 4];

export function Breakdown({ block }: { section?: any; block?: any }) {
  const items = [...(block?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const testimonials = items.map((entry: any, idx: number) => ({
    item: entry,
    initials: getInitials(entry?.title),
    hasCategory: Boolean(entry?.icon),
    key: entry?.id ?? entry?.order ?? idx,
  }));
  const ctaHref = String(block?.extra?.cta_url ?? "").trim();

  return (
    <section
      id="breakdown"
      data-surface-dark={true}
      className="relative bg-[#247BC1] text-white overflow-hidden"
    >
      <div className="relative w-full h-[46px] sm:h-[62px] lg:h-[76px] overflow-hidden bg-white -mt-px">
        <div className="w-[144%] -ml-[22%] h-[280px] sm:h-[360px] rounded-[50%] bg-[#247BC1]" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-[63px] py-14 sm:py-20 lg:py-28">
        <div data-scroll-reveal className="text-center max-w-3xl mx-auto">
          <p className="font-manrope text-[18px] font-extrabold tracking-[0.08em] uppercase text-[#DDF3FF]">
            {bind(block, "subtitle")}
          </p>
          <h2 className="font-anton mt-2.5 sm:mt-3 text-[36px] sm:text-[68px] lg:text-[88px] leading-[0.98] tracking-[-0.025em] uppercase text-white">
            {bind(block, "title")}
          </h2>
          <p className="mt-3 sm:mt-4 text-[19px] sm:text-[22px] lg:text-[25px] font-medium leading-[1.42] text-white">
            {bind(block, "description")}
          </p>
        </div>

        {testimonials.length > 0 && (
          <div className="mt-10 sm:mt-12 lg:mt-14 -mx-4 px-4 sm:mx-0 sm:px-0 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 no-scrollbar md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 max-w-6xl md:mx-auto">
            {testimonials.map(({ item, initials, hasCategory, key }) => (
              <article
                key={key}
                data-scroll-reveal
                className="min-w-[85%] sm:min-w-[68%] md:min-w-0 snap-center shrink-0 md:shrink bg-white rounded-3xl p-5 sm:p-6 md:p-8 shadow-sm flex flex-col justify-between text-[#123C70]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {STAR_SLOTS.map((starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-[#F59E0B] text-[#F59E0B]"
                        />
                      ))}
                    </div>
                    {hasCategory ? (
                      <span className="font-manrope inline-flex items-center rounded-full bg-[#DDF3FF] text-[#123C70] px-3 py-1 text-[11px] font-extrabold tracking-[0.04em] uppercase">
                        {bind(item, "icon")}
                      </span>
                    ) : null}
                  </div>

                  <p className="font-manrope text-sm md:text-base font-medium leading-relaxed text-[#123C70] my-5 line-clamp-4">
                    {bind(item, "description")}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#123C70]/10 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-[#123C70] text-white font-manrope text-[14px] font-extrabold flex items-center justify-center shrink-0"
                  >
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-manrope text-[16px] font-extrabold leading-tight text-[#123C70] truncate">
                      {bind(item, "title")}
                    </h3>
                    <p className="font-manrope text-[13px] font-semibold leading-snug text-[#33537D] mt-0.5">
                      {bind(block, "extra.verified_label")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {ctaHref ? (
          <div className="mt-10 sm:mt-12 flex justify-center">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-manrope inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[52px] px-7 py-3 rounded-full bg-white text-[#123C70] text-[15.5px] sm:text-[17px] font-black uppercase tracking-[0.02em] hover:bg-[#DDF3FF] transition-colors shadow-sm"
            >
              <MapPin
                className="w-5 h-5 shrink-0"
                strokeWidth={2.3}
                aria-hidden="true"
              />
              <span>{bind(block, "extra.cta_label")}</span>
            </a>
          </div>
        ) : null}
      </div>

      <div className="relative w-full h-[46px] sm:h-[62px] lg:h-[76px] overflow-hidden -mb-px">
        <div className="w-[144%] -ml-[22%] h-[280px] sm:h-[360px] rounded-[50%] bg-white" />
      </div>
    </section>
  );
}

export default Breakdown;
