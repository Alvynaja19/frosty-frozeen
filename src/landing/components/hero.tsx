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

export function Hero({ block }: { section?: any; block?: any }) {
  const ctaHref = block?.extra?.cta_href || "#favorites";

  return (
    <section
      id="hero"
      data-surface-dark={true}
      className="relative bg-[#18A0FB] min-h-[78vh] md:min-h-[85vh] flex flex-col justify-between pt-4 pb-0 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 text-center w-full">
        {/* Tampilan judul Hero khusus mobile (< 768px) agar sticky navbar tetap ramping */}
        <div className="md:hidden pt-3 pb-1 flex flex-col items-center">
          <h1 className="font-anton text-[clamp(74px,23vw,122px)] leading-[0.86] tracking-[-0.025em] uppercase text-white select-none">
            {bind(block, "title")}
          </h1>
          <p className="font-manrope mt-3 max-w-[330px] flex flex-wrap justify-center text-[12.5px] sm:text-[14px] font-black tracking-[0.04em] uppercase text-white leading-snug">
            {bind(block, "subtitle")}
          </p>
        </div>

        {/* Ruang penyangga untuk posisi awal MotionBrandLogo fixed pada md & lg */}
        <div
          aria-hidden="true"
          className="hidden md:block h-[206px] lg:h-[272px] w-full pointer-events-none"
        />

        <div data-hero-reveal className="mt-4 sm:mt-5 max-w-2xl mx-auto">
          <p className="text-[16px] sm:text-[21px] font-semibold leading-relaxed text-white">
            {bind(block, "description")}
          </p>
          <div className="mt-5 sm:mt-6 flex justify-center">
            <a
              href={ctaHref}
              className="font-manrope inline-flex items-center justify-center min-h-[48px] sm:min-h-[50px] px-7 sm:px-8 py-3 rounded-full bg-white text-[#123C70] text-[15.5px] sm:text-[17.6px] font-black uppercase tracking-[0.02em] hover:bg-[#DDF3FF] transition-colors"
            >
              <span>{bind(block, "extra.cta_label")}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Ilustrasi crowd PNG transparan duduk menempel di atas garis lengkung navy-putih */}
      <div className="relative mt-6 sm:mt-12 pt-2 overflow-hidden">
        <div
          data-hero-reveal
          className="relative z-20 -mb-[24px] sm:-mb-[82px] lg:-mb-[114px] px-2 sm:px-6 overflow-hidden pointer-events-none select-none"
        >
          <img
            src={bind(block, "image_url")}
            alt=""
            className="w-[128%] -ml-[14%] max-w-none sm:ml-auto sm:w-full sm:max-w-6xl sm:mx-auto block object-contain pointer-events-none select-none"
          />
        </div>

        <div className="relative z-10 w-full h-[46px] sm:h-[78px] lg:h-[102px] overflow-hidden -mb-px">
          <div className="w-[144%] -ml-[22%] h-[220px] sm:h-[460px] lg:h-[710px] rounded-[50%] bg-white border-t-[3px] sm:border-t-[4px] lg:border-t-[5px] border-[#123C70]" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
