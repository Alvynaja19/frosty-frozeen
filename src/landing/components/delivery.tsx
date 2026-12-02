"use client";

import { MapPin, MessageCircle, ShoppingBag } from "lucide-react";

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

export function Delivery({ block }: { section?: any; block?: any }) {
  const items = [...(block?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const channels = items.map((entry: any, idx: number) => {
    const iconRaw = String(entry?.icon ?? "");
    const href = String(entry?.description ?? "#footer");
    const isWhatsapp = /^whatsapp$/i.test(iconRaw) || (!iconRaw && idx % 2 === 0);
    const isMaps = /^maps$/i.test(iconRaw);
    const hasCustomMapPrefix = isMaps && Boolean(block?.extra?.map_badge_prefix);
    return {
      item: entry,
      href,
      isExternal: /^https?:\/\//i.test(href),
      isWhatsapp,
      isMaps,
      hasCustomMapPrefix,
      key: entry?.id ?? entry?.order ?? idx,
    };
  });

  return (
    <section
      id="delivery"
      className="bg-white py-14 sm:py-[72px] lg:py-[115px] px-4 sm:px-6 lg:px-[63px]"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-12 lg:gap-16">
        <div data-scroll-reveal className="lg:col-span-5 flex justify-center">
          <div className="w-[248px] sm:w-[301px] rounded-[40px] sm:rounded-[46px] bg-[#123C70] p-[10px] sm:p-[12px] shadow-[0_40px_70px_-20px_rgba(18,60,112,0.42),0_18px_30px_-12px_rgba(18,60,112,0.28)] sm:-rotate-2">
            <div className="rounded-[32px] sm:rounded-[36px] bg-[#F3F6FA] overflow-hidden border border-white/20">
              <div className="bg-[#247BC1] pt-3 pb-4 sm:pb-5 px-4 sm:px-5 text-white text-center">
                <div className="w-16 sm:w-20 h-3.5 sm:h-4 rounded-full bg-[#123C70] mx-auto mb-2.5 sm:mb-3" />
                <p className="font-anton text-[23px] sm:text-[26px] tracking-[-0.01em] uppercase">
                  {bind(block, "extra.phone_brand")}
                </p>
                <p className="font-manrope text-[13px] sm:text-[14px] font-bold text-[#DDF3FF] mt-0.5">
                  {bind(block, "extra.phone_caption")}
                </p>
              </div>

              <div className="p-3.5 sm:p-4 space-y-2.5 sm:space-y-3">
                <div className="rounded-[18px] sm:rounded-[20px] bg-white p-2.5 sm:p-3 border border-[#123C70]/10">
                  <div className="aspect-[412/280] rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#DDF3FF]">
                    <img
                      src={bind(block, "image_url")}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="rounded-[16px] sm:rounded-[18px] bg-[#123C70] text-white px-3.5 sm:px-4 py-2.5 sm:py-3 text-center">
                  <span className="font-manrope text-[12px] sm:text-[13px] font-extrabold tracking-[0.08em] uppercase text-[#DDF3FF]">
                    {bind(block, "extra.phone_tag")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-scroll-reveal className="lg:col-span-7">
          <p className="font-manrope text-[14px] sm:text-[15px] font-extrabold tracking-[0.1em] uppercase text-[#123C70]">
            {bind(block, "subtitle")}
          </p>
          <h2 className="font-anton mt-2.5 sm:mt-3 text-[36px] sm:text-[58px] lg:text-[72px] leading-[0.98] tracking-[-0.025em] uppercase text-[#123C70]">
            {bind(block, "title")}
          </h2>
          <p className="mt-3 sm:mt-4 text-[16px] sm:text-[22px] leading-[1.48] text-[#123C70] max-w-xl">
            {bind(block, "description")}
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap w-full sm:w-auto gap-3 sm:gap-4">
            {channels.map(
              ({
                item,
                href,
                isExternal,
                isWhatsapp,
                isMaps,
                hasCustomMapPrefix,
                key,
              }) => {
                const badgeBody = (
                  <>
                    <span
                      data-primary={isWhatsapp}
                      className="w-11 h-11 rounded-full bg-[#123C70] data-[primary=true]:bg-[#247BC1] text-white flex items-center justify-center shrink-0"
                    >
                      {isWhatsapp ? (
                        <MessageCircle
                          className="w-5 h-5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      ) : isMaps ? (
                        <MapPin
                          className="w-5 h-5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      ) : (
                        <ShoppingBag
                          className="w-5 h-5"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="flex flex-col text-left pr-2">
                      <span className="text-[13px] font-medium text-[#123C70] leading-tight">
                        {hasCustomMapPrefix ? (
                          <span>{bind(block, "extra.map_badge_prefix")}</span>
                        ) : (
                          <span>{bind(block, "extra.badge_prefix")}</span>
                        )}
                      </span>
                      <span className="font-manrope text-[20px] font-bold text-[#123C70] leading-tight">
                        {bind(item, "title")}
                      </span>
                    </span>
                  </>
                );

                return isExternal ? (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center gap-3.5 sm:gap-4 min-h-[64px] sm:min-h-[71px] px-4 sm:px-5 py-3 rounded-[19px] bg-white border border-[#123C70]/20 hover:border-[#247BC1] hover:bg-[#DDF3FF]/40 transition-colors"
                  >
                    {badgeBody}
                  </a>
                ) : (
                  <a
                    key={key}
                    href={href}
                    className="w-full sm:w-auto inline-flex items-center gap-3.5 sm:gap-4 min-h-[64px] sm:min-h-[71px] px-4 sm:px-5 py-3 rounded-[19px] bg-white border border-[#123C70]/20 hover:border-[#247BC1] hover:bg-[#DDF3FF]/40 transition-colors"
                  >
                    {badgeBody}
                  </a>
                );
              }
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Delivery;
