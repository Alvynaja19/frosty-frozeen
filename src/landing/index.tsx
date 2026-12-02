"use client";

import "@fontsource/anton/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./styles.css";

import { useRef, type ComponentType } from "react";
import site from "./content/site";
import { usePageMotion } from "./gsap/use-page-motion";
import { MotionBrandLogo } from "./components/motion-brand-logo";
import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { Catalog } from "./components/catalog";
import { Bento } from "./components/bento";
import { Bundles } from "./components/bundles";
import { Breakdown } from "./components/breakdown";
import { Highlights } from "./components/highlights";
import { Delivery } from "./components/delivery";
import { Footer } from "./components/footer";

const SECTION_VIEWS: Record<string, ComponentType<{ section?: any; block?: any }>> = {
  navbar: Navbar,
  hero: Hero,
  catalog: Catalog,
  bento: Bento,
  bundles: Bundles,
  breakdown: Breakdown,
  highlights: Highlights,
  delivery: Delivery,
  footer: Footer,
};

export function Landing({ templatePayload }: { templatePayload?: any }) {
  const rootRef = useRef<HTMLDivElement>(null);
  usePageMotion(rootRef);

  const payload =
    templatePayload && Array.isArray(templatePayload?.pages) ? templatePayload : site;
  const pages = [...(payload?.pages ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  );
  const activePage = pages.find((p: any) => p?.is_home) ?? pages[0];
  const sections = [...(activePage?.sections ?? [])]
    .filter((section: any) => section?.is_active !== false)
    .sort((a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0));

  const heroSection = sections.find((section: any) => section?.type === "hero");
  const heroBlock = [...(heroSection?.blocks ?? [])].sort(
    (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
  )[0];

  return (
    <div
      ref={rootRef}
      id="top"
      className="frosty-root min-h-screen max-w-[100vw] flex flex-col overflow-x-clip bg-white text-[#123C70]"
    >
      <MotionBrandLogo block={heroBlock} />

      {sections.map((section: any, secIdx: number) => {
        const View = SECTION_VIEWS[section?.type ?? ""];
        if (!View) return null;
        const orderedBlocks = [...(section?.blocks ?? [])].sort(
          (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
        );
        return (
          <View
            key={section?.id ?? section?.order ?? secIdx}
            section={section}
            block={orderedBlocks[0]}
          />
        );
      })}
    </div>
  );
}

export default Landing;
