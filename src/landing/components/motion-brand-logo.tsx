"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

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

/**
 * Logo brand tunggal (FROSTY + subjudul) yang menyusut dan bergerak mulus secara real-time
 * dari bagian tengah Hero menuju area tengah kosong di Navbar sticky saat di-scroll.
 */
export function MotionBrandLogo({ block }: { block?: any }) {
  const [bp, setBp] = useState(2); // 0 = mobile (<640), 1 = tablet (640..1023), 2 = desktop (>=1024)
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    const sync = () => {
      const w = window.innerWidth;
      setBp(w >= 1024 ? 2 : w >= 640 ? 1 : 0);
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const yRange = bp === 2 ? [128, 24] : bp === 1 ? [94, 14] : [92, 15];
  const scaleRange = bp === 2 ? [1, 0.28] : bp === 1 ? [1, 0.32] : [1, 0.45];

  const rawY = useTransform(scrollY, [0, 260], yRange);
  const rawScale = useTransform(scrollY, [0, 260], scaleRange);

  const springConfig = prefersReduced
    ? { stiffness: 1000, damping: 100, mass: 0.1 }
    : { stiffness: 280, damping: 34, mass: 0.35 };

  const y = useSpring(rawY, springConfig);
  const scale = useSpring(rawScale, springConfig);

  return (
    <div
      data-surface-dark={true}
      className="hidden md:flex fixed top-0 inset-x-0 z-50 justify-center pointer-events-none"
    >
      <motion.div
        data-motion-brand-logo
        style={{ y, scale, transformOrigin: "top center" }}
        className="will-change-transform"
      >
        <a
          href="#top"
          className="pointer-events-auto inline-flex flex-col items-center text-center select-none rounded-2xl px-4 py-1"
        >
          <h1 className="font-anton text-[88px] sm:text-[136px] lg:text-[224px] leading-[0.82] tracking-[-0.025em] uppercase text-white">
            {bind(block, "title")}
          </h1>

          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3 sm:gap-5 px-2 whitespace-nowrap">
            <span
              className="hidden sm:inline-block h-[2px] w-8 sm:w-14 bg-white/95"
              aria-hidden="true"
            />
            <p className="font-manrope text-[17px] sm:text-[24px] lg:text-[32px] font-black tracking-[0.05em] uppercase text-white leading-tight">
              {bind(block, "subtitle")}
            </p>
            <span
              className="hidden sm:inline-block h-[2px] w-8 sm:w-14 bg-white/95"
              aria-hidden="true"
            />
          </div>
        </a>
      </motion.div>
    </div>
  );
}

export default MotionBrandLogo;
