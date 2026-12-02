"use client";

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

export function Highlights({ block }: { section?: any; block?: any }) {
  const items = [...(block?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );

  return (
    <section
      id="highlights"
      className="bg-white py-14 sm:py-[72px] lg:py-[115px] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-[63px]">
        <div data-scroll-reveal className="max-w-3xl">
          <p className="font-manrope text-[14px] sm:text-[15px] font-extrabold tracking-[0.1em] uppercase text-[#123C70]">
            {bind(block, "subtitle")}
          </p>
          <h2 className="font-anton mt-2.5 sm:mt-3 text-[36px] sm:text-[62px] lg:text-[79px] leading-[0.98] tracking-[-0.025em] uppercase text-[#123C70]">
            {bind(block, "title")}
          </h2>
          <p className="mt-3 sm:mt-4 text-[16px] sm:text-[22px] leading-[1.45] text-[#123C70]">
            {bind(block, "description")}
          </p>
        </div>
      </div>

      <div className="frosty-marquee-wrap mt-8 sm:mt-12 px-4 md:px-0 overflow-x-auto snap-x snap-mandatory pb-4 md:pb-0 md:overflow-visible no-scrollbar">
        <div className="frosty-marquee-track">
          {items.map((item: any, idx: number) => (
            <article
              key={item?.id ?? item?.order ?? idx}
              className="min-w-[85%] max-w-[85%] sm:min-w-[68%] sm:max-w-[68%] md:min-w-0 md:max-w-none md:w-[416px] snap-center shrink-0 rounded-[24px] sm:rounded-[32px] bg-white border border-[#123C70]/15 p-5 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#DDF3FF] p-1.5 flex items-center justify-center">
                  <img
                    src={bind(item, "icon")}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="font-anton mt-4 sm:mt-5 text-[19px] sm:text-[23px] leading-[1.18] uppercase text-[#123C70]">
                  {bind(item, "title")}
                </p>
              </div>
              <p className="font-manrope mt-5 sm:mt-6 pt-4 border-t border-[#123C70]/10 text-[12.5px] sm:text-[14px] font-extrabold tracking-[0.05em] sm:tracking-[0.06em] uppercase text-[#123C70]">
                {bind(item, "description")}
              </p>
            </article>
          ))}

          {items.map((item: any, idx: number) => (
            <article
              key={idx + items.length + 100}
              data-marquee-clone="true"
              aria-hidden="true"
              className="hidden md:flex w-[300px] sm:w-[416px] shrink-0 rounded-[32px] bg-white border border-[#123C70]/15 p-6 sm:p-8 flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#DDF3FF] p-1.5 flex items-center justify-center">
                  <img
                    src={bind(item, "icon")}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="font-anton mt-5 text-[22px] sm:text-[23px] leading-[1.15] uppercase text-[#123C70]">
                  {bind(item, "title")}
                </p>
              </div>
              <p className="font-manrope mt-6 pt-4 border-t border-[#123C70]/10 text-[14px] font-extrabold tracking-[0.06em] uppercase text-[#123C70]">
                {bind(item, "description")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
