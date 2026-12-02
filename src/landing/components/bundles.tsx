"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";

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

function normalizeWaDigits(rawPhone: unknown): string {
  const digits = typeof rawPhone === "string" ? rawPhone.replace(/\D/g, "") : "";
  if (!digits) return "";
  return digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
}

function buildWhatsappBookingUrl(rawPhone: unknown, rawMessage: unknown): string {
  const digits = normalizeWaDigits(rawPhone);
  const message = typeof rawMessage === "string" ? rawMessage.trim() : "";
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return digits ? `https://wa.me/${digits}${query}` : `https://wa.me/${query}`;
}

export function Bundles({ block }: { section?: any; block?: any }) {
  const extra = block?.extra ?? {};
  const highlights: string[] = Array.isArray(extra.highlights)
    ? extra.highlights.map((tag: unknown) => String(tag ?? "").trim()).filter(Boolean)
    : [];
  const terms: string[] = Array.isArray(extra.terms)
    ? extra.terms.map((item: unknown) => String(item ?? "").trim()).filter(Boolean)
    : [];

  const waHref = buildWhatsappBookingUrl(extra.whatsapp_number, extra.wa_message);
  const isExternalWa = /^https?:\/\//i.test(waHref);

  return (
    <section
      id="sewa-kompor"
      className="bg-white py-14 sm:py-[72px] lg:py-[115px] px-4 sm:px-6 lg:px-[63px]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div data-scroll-reveal className="text-center max-w-3xl mx-auto">
          <p className="font-manrope text-[14px] sm:text-[15px] font-extrabold tracking-[0.1em] uppercase text-[#123C70]">
            {bind(block, "subtitle")}
          </p>
          <h2 className="font-anton mt-2.5 sm:mt-3 text-[36px] sm:text-[60px] lg:text-[79px] leading-[0.98] tracking-[-0.025em] uppercase text-[#123C70]">
            {bind(block, "title")}
          </h2>
          <p className="mt-3 sm:mt-4 text-[16px] sm:text-[21px] lg:text-[24px] leading-[1.45] text-[#123C70]">
            {bind(block, "description")}
          </p>
        </div>

        <article
          data-surface-dark={true}
          data-scroll-reveal
          className="mt-8 sm:mt-12 rounded-3xl lg:rounded-[32px] bg-[#123C70] text-white p-5 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6 sm:gap-7 lg:gap-10 overflow-hidden"
        >
          <div className="md:col-span-5">
            <div className="rounded-2xl bg-white p-4 sm:p-6 shadow-[0_18px_36px_rgba(7,22,45,0.28)] overflow-hidden">
              <div className="aspect-[420/340] w-full flex items-center justify-center">
                <img
                  src={bind(block, "image_url")}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col gap-4 sm:gap-5">
            <h3 className="font-anton text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.02] tracking-[-0.01em] uppercase text-white">
              {bind(block, "extra.card_title")}
            </h3>

            <p className="font-manrope text-[15px] sm:text-[18px] font-medium leading-[1.55] text-white/95">
              {bind(block, "extra.card_description")}
            </p>

            {highlights.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {highlights.map((tag, idx) => (
                  <span
                    key={`${idx}-${tag}`}
                    className="font-manrope inline-flex items-center rounded-full bg-[#DDF3FF] text-[#123C70] px-3 sm:px-3.5 py-1.5 text-[12px] sm:text-[13px] font-extrabold leading-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {terms.length > 0 && (
              <ul className="rounded-2xl bg-[#184B8A] border border-white/15 p-4 sm:p-5 space-y-2.5">
                {terms.map((term, idx) => (
                  <li
                    key={`${idx}-${term}`}
                    className="flex items-start gap-2.5 sm:gap-3 font-manrope text-[14px] sm:text-[15.5px] font-semibold leading-[1.45] text-white"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#DDF3FF] shrink-0 mt-0.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="pt-1">
              <a
                href={waHref}
                target={isExternalWa ? "_blank" : undefined}
                rel={isExternalWa ? "noopener noreferrer" : undefined}
                className="font-manrope inline-flex items-center justify-center gap-2 sm:gap-2.5 w-full sm:w-auto min-h-[48px] sm:min-h-[52px] px-5 sm:px-7 py-3 rounded-full bg-white text-[#123C70] text-[14px] sm:text-[17px] font-black uppercase tracking-[0.02em] hover:bg-[#DDF3FF] transition-colors text-center"
              >
                <MessageCircle
                  className="w-5 h-5 shrink-0"
                  strokeWidth={2.3}
                  aria-hidden="true"
                />
                <span>{bind(block, "extra.cta_label")}</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Bundles;
