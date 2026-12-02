"use client";

import { useState } from "react";
import { Clock, MapPin, MessageCircle, Phone, Share2, X } from "lucide-react";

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

function buildWaHref(baseRaw: unknown, phoneRaw: unknown): string {
  const base = String(baseRaw ?? "").replace(/\/+$/, "");
  const digitsRaw = String(phoneRaw ?? "").replace(/\D/g, "");
  if (!base || !digitsRaw) return "";
  const normalized = digitsRaw.startsWith("0")
    ? `62${digitsRaw.slice(1)}`
    : digitsRaw;
  return `${base}/${normalized}`;
}

export function Footer({ block }: { section?: any; block?: any }) {
  const [infoMode, setInfoMode] = useState(0);

  const items = [...(block?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const waBase = block?.extra?.wa_base_url;
  const fallbackMaps = String(block?.extra?.maps_url ?? "").trim();

  const outlets = items.map((entry: any, idx: number) => {
    const rawParts = String(entry?.description ?? "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const address = rawParts[0] || "";
    const phone = rawParts[1] || "";
    const restParts = rawParts.slice(2);
    const tail = restParts[restParts.length - 1] || "";
    const hasInlineMaps = /^https?:\/\//i.test(tail);
    const mapsHref = hasInlineMaps ? tail : fallbackMaps;
    const hoursParts = hasInlineMaps ? restParts.slice(0, -1) : restParts;
    const waHref = buildWaHref(waBase, phone);

    return {
      item: entry,
      address,
      phone,
      hoursParts,
      mapsHref,
      isExternalMaps: /^https?:\/\//i.test(mapsHref),
      waHref,
      key: entry?.id ?? entry?.order ?? idx,
    };
  });

  const navLinks = Array.isArray(block?.extra?.nav_links)
    ? block.extra.nav_links
    : [];
  const socialLinks = Array.isArray(block?.extra?.social_links)
    ? block.extra.social_links
    : [];
  const stickerImg = block?.image_url ? String(block.image_url) : "";
  const stickerRight = outlets[0]?.item?.icon
    ? String(outlets[0].item.icon)
    : stickerImg;
  const stickerMid = outlets[1]?.item?.icon
    ? String(outlets[1].item.icon)
    : String(block?.extra?.sticker_mid ?? stickerImg);

  return (
    <footer
      id="footer"
      data-surface-dark={true}
      className="relative bg-[#123C70] text-white overflow-hidden"
    >
      <div className="relative w-full h-[46px] sm:h-[62px] lg:h-[76px] overflow-hidden bg-white -mt-px">
        <div className="w-[144%] -ml-[22%] h-[280px] sm:h-[360px] rounded-[50%] bg-[#123C70]" />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-[63px] pt-12 sm:pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
          <div className="sm:col-span-2 md:col-span-5">
            <h2 className="font-anton text-[26px] sm:text-[32px] uppercase tracking-[0.01em] text-[#DDF3FF]">
              {bind(block, "subtitle")}
            </h2>

            <div className="mt-5 sm:mt-6 space-y-6">
              {outlets.map(
                ({
                  item,
                  address,
                  phone,
                  hoursParts,
                  mapsHref,
                  isExternalMaps,
                  waHref,
                  key,
                }) => (
                  <div key={key} className="space-y-4">
                    <h3 className="font-manrope text-[16px] sm:text-[17px] font-black tracking-[0.08em] uppercase text-[#DDF3FF]">
                      {bind(item, "title")}
                    </h3>

                    <ul className="space-y-3.5">
                      <li className="flex items-start gap-3 sm:gap-3.5">
                        <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#247BC1] text-white flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        {mapsHref ? (
                          isExternalMaps ? (
                            <a
                              href={mapsHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center text-[14.5px] sm:text-[15px] leading-snug text-white hover:text-[#DDF3FF] hover:underline underline-offset-4 transition-colors"
                            >
                              {address}
                            </a>
                          ) : (
                            <a
                              href={mapsHref}
                              className="min-h-[44px] inline-flex items-center text-[14.5px] sm:text-[15px] leading-snug text-white hover:text-[#DDF3FF] hover:underline underline-offset-4 transition-colors"
                            >
                              {address}
                            </a>
                          )
                        ) : (
                          <span className="min-h-[44px] inline-flex items-center text-[14.5px] sm:text-[15px] leading-snug text-white">
                            {address}
                          </span>
                        )}
                      </li>
                      <li className="flex items-center gap-3 sm:gap-3.5">
                        <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#247BC1] text-white flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        {waHref ? (
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center text-[14.5px] sm:text-[15px] font-semibold leading-snug text-white hover:text-[#DDF3FF] hover:underline underline-offset-4 transition-colors"
                          >
                            {phone}
                          </a>
                        ) : (
                          <span className="text-[14.5px] sm:text-[15px] leading-snug text-white">
                            {phone}
                          </span>
                        )}
                      </li>
                      <li className="flex items-start gap-3 sm:gap-3.5">
                        <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#247BC1] text-white flex items-center justify-center shrink-0">
                          <Clock className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <div className="min-h-[44px] flex flex-col justify-center text-[14.5px] sm:text-[15px] leading-snug text-white space-y-0.5">
                          {hoursParts.map((line: string, hIdx: number) => (
                            <span key={hIdx} className="block">
                              {line}
                            </span>
                          ))}
                        </div>
                      </li>
                    </ul>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-manrope text-[15px] font-extrabold tracking-[0.08em] uppercase text-[#DDF3FF]">
              {bind(block, "extra.links_heading")}
            </h3>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1">
              {navLinks.map((lnk: any, lIdx: number) => (
                <li key={lIdx}>
                  <a
                    href={lnk?.href || "#top"}
                    className="font-manrope inline-flex items-center min-h-[44px] text-[16px] font-bold uppercase tracking-[0.04em] text-white hover:text-[#DDF3FF] transition-colors"
                  >
                    <span>{lnk?.label ?? ""}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-manrope text-[15px] font-extrabold tracking-[0.08em] uppercase text-[#DDF3FF]">
                {bind(block, "extra.info_heading")}
              </h3>
              <div className="mt-4 flex flex-col items-start gap-1">
                <button
                  type="button"
                  onClick={() => setInfoMode(1)}
                  className="font-manrope inline-flex items-center min-h-[44px] text-[16px] font-bold uppercase tracking-[0.04em] text-white hover:text-[#DDF3FF] transition-colors text-left"
                >
                  <span>{bind(block, "extra.terms_label")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInfoMode(2)}
                  className="font-manrope inline-flex items-center min-h-[44px] text-[16px] font-bold uppercase tracking-[0.04em] text-white hover:text-[#DDF3FF] transition-colors text-left"
                >
                  <span>{bind(block, "extra.privacy_label")}</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-manrope text-[15px] font-extrabold tracking-[0.08em] uppercase text-[#DDF3FF]">
                {bind(block, "extra.social_heading")}
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((soc: any, sIdx: number) => {
                  const href = String(soc?.href || "#footer");
                  const isExternal = /^https?:\/\//i.test(href);
                  const platformHint = String(soc?.platform ?? soc?.label ?? "");
                  const isTikTok = /tiktok/i.test(platformHint);
                  const isWhatsapp = /whatsapp/i.test(platformHint);

                  const pillContent = (
                    <>
                      {isTikTok ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="w-5 h-5 shrink-0"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.81a4.84 4.84 0 0 1-1-.12Z" />
                        </svg>
                      ) : isWhatsapp ? (
                        <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        <Share2 className="w-5 h-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                      )}
                      <span className="truncate">{soc?.label ?? ""}</span>
                    </>
                  );

                  return isExternal ? (
                    <a
                      key={sIdx}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc?.label ?? ""}
                      className="font-manrope inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[#123C70] hover:bg-[#DDF3FF] text-[15px] font-bold transition-colors max-w-full"
                    >
                      {pillContent}
                    </a>
                  ) : (
                    <a
                      key={sIdx}
                      href={href}
                      aria-label={soc?.label ?? ""}
                      className="font-manrope inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[#123C70] hover:bg-[#DDF3FF] text-[15px] font-bold transition-colors max-w-full"
                    >
                      {pillContent}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-[14px] text-[#DDF3FF]">
          <p>{bind(block, "description")}</p>
        </div>
      </div>

      {/* Wordmark Raksasa Edge-to-Edge di Bawah Footer ala Benny's */}
      <div className="relative max-w-[1440px] mx-auto px-4 pt-3 sm:pt-4 pb-6 md:pb-8 overflow-hidden select-none">
        <div className="max-w-[920px] mx-auto flex justify-between items-end px-4 sm:px-16 lg:px-20 -mb-2 sm:-mb-5 relative z-10 pointer-events-none">
          {stickerImg ? (
            <img
              src={stickerImg}
              alt=""
              aria-hidden="true"
              className="w-11 h-11 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
            />
          ) : null}
          {stickerMid ? (
            <img
              src={stickerMid}
              alt=""
              aria-hidden="true"
              className="w-11 h-11 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
            />
          ) : null}
          {stickerRight ? (
            <img
              src={stickerRight}
              alt=""
              aria-hidden="true"
              className="w-11 h-11 sm:w-16 sm:h-16 lg:w-20 lg:h-20 object-contain"
            />
          ) : null}
        </div>
        <p className="font-anton text-[20vw] md:text-[clamp(140px,24vw,380px)] leading-none tracking-[-0.03em] text-center uppercase text-[#DDF3FF] overflow-hidden">
          {bind(block, "title")}
        </p>
      </div>

      {infoMode > 0 && (
        <div
          role="dialog"
          aria-modal={true}
          tabIndex={-1}
          onClick={() => setInfoMode(0)}
          onKeyDown={(e) => {
            if (e.keyCode === 27) setInfoMode(0);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123C70]/75"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[28px] bg-white text-[#123C70] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setInfoMode(0)}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#F3F6FA] hover:bg-[#DDF3FF] text-[#123C70] inline-flex items-center justify-center transition-colors"
            >
              <span className="sr-only">{bind(block, "extra.modal_close")}</span>
              <X className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
            <h3 className="font-anton text-[28px] uppercase text-[#123C70] pr-10">
              {infoMode === 1 && <span>{bind(block, "extra.terms_label")}</span>}
              {infoMode === 2 && <span>{bind(block, "extra.privacy_label")}</span>}
            </h3>
            {infoMode === 1 && (
              <p className="mt-3 text-[16px] leading-relaxed text-[#123C70]">
                {bind(block, "extra.terms_body")}
              </p>
            )}
            {infoMode === 2 && (
              <p className="mt-3 text-[16px] leading-relaxed text-[#123C70]">
                {bind(block, "extra.privacy_body")}
              </p>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}

export default Footer;
