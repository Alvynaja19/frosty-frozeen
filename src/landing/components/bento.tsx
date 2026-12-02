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

export function Bento({ section, block }: { section?: any; block?: any }) {
  const blocks = [...(section?.blocks ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const leftBlk = blocks[0] ?? block;
  const rightBlk = blocks[1];

  const leftItems = [...(leftBlk?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const rightItems = [...(rightBlk?.items ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );

  return (
    <section
      id="why-frosty"
      className="bg-white py-14 sm:py-[72px] lg:py-[115px] px-4 sm:px-6 lg:px-[63px]"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
        <div className="flex flex-col gap-3 sm:gap-6">
          {leftBlk && (
            <div
              data-surface-dark={true}
              data-scroll-reveal
              className="rounded-[24px] sm:rounded-[32px] bg-[#123C70] text-white p-5 sm:p-8 lg:min-h-[424px] grid grid-cols-1 sm:grid-cols-12 items-center gap-5 sm:gap-6 overflow-hidden"
            >
              <div className="sm:col-span-7 flex flex-col justify-center">
                <p className="font-anton text-[58px] sm:text-[98px] lg:text-[118px] leading-[0.94] uppercase text-white">
                  {bind(leftBlk, "title")}
                </p>
                <p className="font-manrope mt-2.5 sm:mt-3 text-[15px] sm:text-[21px] font-black tracking-[0.04em] leading-[1.25] uppercase text-[#DDF3FF]">
                  {bind(leftBlk, "subtitle")}
                </p>
              </div>
              <div className="sm:col-span-5 flex justify-center">
                <div className="w-full max-w-[172px] sm:max-w-[230px] aspect-square rounded-[20px] sm:rounded-[24px] border-4 sm:border-[6px] border-white bg-[#DDF3FF] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] -rotate-[4deg] sm:-rotate-[5deg]">
                  <img
                    src={bind(leftBlk, "image_url")}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {leftItems.map((item: any, idx: number) => {
              const isBlue = idx % 2 === 1;
              return (
                <div
                  key={item?.id ?? item?.order ?? idx}
                  data-surface-dark={isBlue}
                  data-blue={isBlue}
                  data-scroll-reveal
                  className="rounded-[20px] sm:rounded-[32px] border border-[#123C70]/15 bg-white text-[#123C70] data-[blue=true]:border-transparent data-[blue=true]:bg-[#247BC1] data-[blue=true]:text-white p-4 sm:p-7 min-h-[146px] sm:min-h-[200px] flex flex-col justify-between min-w-0"
                >
                  <p className="font-anton text-[30px] sm:text-[58px] leading-[0.95] uppercase">
                    {bind(item, "title")}
                  </p>
                  <p
                    data-blue={isBlue}
                    className="font-manrope mt-2.5 sm:mt-3 text-[12px] sm:text-[18px] font-extrabold leading-[1.3] sm:leading-[1.22] tracking-[0.02em] sm:tracking-[0.03em] uppercase sm:data-[blue=true]:text-[18px] break-words"
                  >
                    {bind(item, "description")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:gap-6">
          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {rightItems.map((item: any, idx: number) => {
              const isBlue = idx % 2 === 0;
              return (
                <div
                  key={item?.id ?? item?.order ?? idx}
                  data-surface-dark={isBlue}
                  data-blue={isBlue}
                  data-scroll-reveal
                  className="rounded-[20px] sm:rounded-[32px] border border-[#123C70]/15 bg-white text-[#123C70] data-[blue=true]:border-transparent data-[blue=true]:bg-[#247BC1] data-[blue=true]:text-white p-4 sm:p-7 min-h-[146px] sm:min-h-[200px] flex flex-col justify-between min-w-0"
                >
                  <p className="font-anton text-[30px] sm:text-[58px] leading-[0.95] uppercase">
                    {bind(item, "title")}
                  </p>
                  <p
                    data-blue={isBlue}
                    className="font-manrope mt-2.5 sm:mt-3 text-[12px] sm:text-[18px] font-extrabold leading-[1.3] sm:leading-[1.22] tracking-[0.02em] sm:tracking-[0.03em] uppercase sm:data-[blue=true]:text-[18px] break-words"
                  >
                    {bind(item, "description")}
                  </p>
                </div>
              );
            })}
          </div>

          {rightBlk && (
            <div
              data-surface-dark={true}
              data-scroll-reveal
              className="rounded-[24px] sm:rounded-[32px] bg-[#123C70] text-white p-5 sm:p-8 lg:min-h-[424px] grid grid-cols-1 sm:grid-cols-12 items-center gap-5 sm:gap-6 overflow-hidden"
            >
              <div className="sm:col-span-5 flex justify-center order-2 sm:order-1">
                <div className="w-full max-w-[172px] sm:max-w-[230px] aspect-square rounded-[20px] sm:rounded-[24px] border-4 sm:border-[6px] border-white bg-[#F3F6FA] overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] -rotate-[4deg] sm:-rotate-[5deg]">
                  <img
                    src={bind(rightBlk, "image_url")}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-7 flex flex-col justify-center order-1 sm:order-2">
                <p className="font-anton text-[58px] sm:text-[98px] lg:text-[118px] leading-[0.94] uppercase text-white">
                  {bind(rightBlk, "title")}
                </p>
                <p className="font-manrope mt-2.5 sm:mt-3 text-[15px] sm:text-[21px] font-black tracking-[0.04em] leading-[1.25] uppercase text-[#DDF3FF]">
                  {bind(rightBlk, "subtitle")}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Bento;
