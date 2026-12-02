"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, Search, X } from "lucide-react";

type PriceTier = {
  label: string;
  price: string;
};

type ProductMeta = {
  hasTiers: boolean;
  variantLabel: string;
  tiers: PriceTier[];
  body: string;
};

type CatalogProduct = {
  uid: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  categoryKey: string;
  categoryOrder: number;
  itemOrder: number;
  meta: ProductMeta;
  searchText: string;
};

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_STEP = 9;
const DEFAULT_CATEGORY_ORDER = [
  "Ikan",
  "Nugget",
  "Sosis",
  "Kentang",
  "Daging",
  "Olahan & Bakso",
];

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

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseProductMeta(description: unknown): ProductMeta {
  const raw = typeof description === "string" ? description : "";
  const parts = raw.split("|").map((part) => part.trim());
  if (parts.length === 2) {
    return {
      hasTiers: false,
      variantLabel: parts[0],
      tiers: [],
      body: parts[1],
    };
  }
  if (parts.length < 3 || !parts[1]) {
    return { hasTiers: false, variantLabel: "", tiers: [], body: raw };
  }

  const tiers = parts[1]
    .split("•")
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const spaceIdx = chunk.indexOf(" ");
      if (spaceIdx > 0) {
        return {
          label: chunk.slice(0, spaceIdx).trim(),
          price: chunk.slice(spaceIdx + 1).trim(),
        };
      }
      return { label: "", price: chunk };
    });

  return {
    hasTiers: tiers.length > 0,
    variantLabel: parts[0],
    tiers,
    body: parts.slice(2).join(" ").trim(),
  };
}

function normalizeWaDigits(rawPhone: unknown): string {
  const digits = typeof rawPhone === "string" ? rawPhone.replace(/\D/g, "") : "";
  if (!digits) return "";
  return digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
}

function buildWhatsappUrl(
  rawPhone: unknown,
  productTitle: string,
  variantLabel: string
): string {
  const digits = normalizeWaDigits(rawPhone);
  const suffix = variantLabel ? ` (${variantLabel})` : "";
  const text = `Halo admin Frosty Frozen, saya ingin tanya harga harian / pesan produk: ${productTitle}${suffix}`;
  const query = `text=${encodeURIComponent(text)}`;
  return digits ? `https://wa.me/${digits}?${query}` : `https://wa.me/?${query}`;
}

function CategoryPill({ label }: { label: string }) {
  return (
    <span className="font-manrope inline-block rounded-full bg-[#DDF3FF] text-[#123C70] px-3 py-1 text-[11px] font-extrabold tracking-[0.06em] uppercase">
      {label}
    </span>
  );
}

export function Catalog({ section, block }: { section?: any; block?: any }) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const blocks = useMemo(
    () =>
      [...(section?.blocks ?? [])].sort(
        (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
      ),
    [section?.blocks]
  );

  const headBlock = block ?? blocks[0];
  const fallbackImg = headBlock?.image_url ? String(headBlock.image_url) : "";
  const allLabel = String(headBlock?.extra?.all_label || "Semua");
  const cardCtaLabel = String(headBlock?.extra?.card_cta || "Pesan / Tanya WA");
  const loadMoreLabel = String(
    headBlock?.extra?.load_more_label || "Lihat Lebih Banyak"
  );
  const searchPlaceholder = String(
    headBlock?.extra?.search_placeholder || "Cari nama produk atau merek..."
  );
  const whatsappNumber = headBlock?.extra?.whatsapp_number ?? "";

  // Gabungkan seluruh item dari satu sumber section.blocks ke dalam satu array products datar
  const { products, categories } = useMemo(() => {
    const unified: CatalogProduct[] = [];
    const seenTitleCategory = new Set<string>();
    const seenUids = new Set<string>();
    const categoryOrderMap = new Map<string, { label: string; order: number }>();

    DEFAULT_CATEGORY_ORDER.forEach((name, idx) => {
      categoryOrderMap.set(name.toLowerCase(), { label: name, order: idx });
    });

    blocks.forEach((blk: any, blkIdx: number) => {
      const blockCategory = String(blk?.title ?? "").trim();
      const blkItems = [...(blk?.items ?? [])].sort(
        (a: any, b: any) => (a?.order ?? 0) - (b?.order ?? 0)
      );

      if (blockCategory) {
        const key = blockCategory.toLowerCase();
        if (!categoryOrderMap.has(key)) {
          categoryOrderMap.set(key, {
            label: blockCategory,
            order: blk?.order ?? categoryOrderMap.size,
          });
        }
      }

      blkItems.forEach((item: any, itemIdx: number) => {
        const title = String(item?.title ?? "").trim();
        if (!title) return;

        const category = String(item?.category ?? blockCategory).trim() || "Lainnya";
        const categoryKey = category.toLowerCase();
        const dedupKey = `${categoryKey}::${title.toLowerCase()}`;
        if (seenTitleCategory.has(dedupKey)) return;
        seenTitleCategory.add(dedupKey);

        const baseUid = item?.id
          ? String(item.id)
          : `${slugify(category) || `cat-${blkIdx}`}-${item?.order ?? itemIdx}-${
              slugify(title) || `item-${itemIdx}`
            }`;
        let uid = baseUid;
        let suffix = 1;
        while (seenUids.has(uid)) {
          uid = `${baseUid}-${suffix++}`;
        }
        seenUids.add(uid);

        const description = String(item?.description ?? "");
        const meta = parseProductMeta(description);
        const searchText = `${title} ${meta.variantLabel} ${meta.body} ${category}`.toLowerCase();

        unified.push({
          uid,
          title,
          description,
          icon: String(item?.icon ?? ""),
          category,
          categoryKey,
          categoryOrder: blk?.order ?? blkIdx,
          itemOrder: item?.order ?? itemIdx,
          meta,
          searchText,
        });
      });
    });

    // Hitung jumlah produk per kategori dari satu sumber array yang sama
    const countsByCat = new Map<string, number>();
    unified.forEach((p) => {
      countsByCat.set(p.categoryKey, (countsByCat.get(p.categoryKey) ?? 0) + 1);
    });

    const orderedCategories = Array.from(categoryOrderMap.entries())
      .map(([key, info]) => ({
        key,
        label: info.label,
        order: info.order,
        count: countsByCat.get(key) ?? 0,
      }))
      .filter((cat) => cat.count > 0)
      .sort((a, b) => a.order - b.order);

    return { products: unified, categories: orderedCategories };
  }, [blocks]);

  const activeCategoryKey =
    activeCategory === allLabel || activeCategory === "Semua"
      ? "semua"
      : activeCategory.toLowerCase();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategoryKey === "semua" || product.categoryKey === activeCategoryKey;
      const matchesSearch = !q || product.searchText.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategoryKey, searchQuery]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - displayedProducts.length);
  const isShowingAllMenu =
    activeCategoryKey === "semua" &&
    !searchQuery.trim() &&
    visibleCount >= products.length &&
    products.length > INITIAL_VISIBLE_COUNT;

  const modalProduct = useMemo(
    () => (selectedUid ? products.find((p) => p.uid === selectedUid) ?? null : null),
    [products, selectedUid]
  );

  useEffect(() => {
    if (!selectedUid) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedUid(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedUid]);

  const scrollToCatalogControls = () => {
    const el = controlsRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleSelectCategory = (categoryLabel: string) => {
    setActiveCategory(categoryLabel);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setSelectedUid(null);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setSelectedUid(null);
  };

  const handleResetFilters = () => {
    setActiveCategory("Semua");
    setSearchQuery("");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setSelectedUid(null);
  };

  const handleShowAllMenu = () => {
    if (isShowingAllMenu) {
      setVisibleCount(INITIAL_VISIBLE_COUNT);
      setSelectedUid(null);
      scrollToCatalogControls();
      return;
    }
    setActiveCategory("Semua");
    setSearchQuery("");
    setVisibleCount(Math.max(products.length, INITIAL_VISIBLE_COUNT));
    setSelectedUid(null);
    scrollToCatalogControls();
  };

  return (
    <section
      id="favorites"
      className="bg-white py-14 sm:py-[72px] lg:py-[115px] px-4 sm:px-6 lg:px-[63px]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div
          data-scroll-reveal
          className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between lg:gap-8"
        >
          <div className="max-w-[760px]">
            <p className="font-manrope text-[14px] sm:text-[15px] font-extrabold tracking-[0.1em] uppercase text-[#123C70]">
              {bind(headBlock, "subtitle")}
            </p>
            <h2 className="font-anton mt-2.5 sm:mt-3 text-[38px] sm:text-[58px] lg:text-[79px] leading-[0.98] tracking-[-0.025em] uppercase text-[#123C70]">
              {bind(headBlock, "extra.heading")}
            </h2>
            <p className="mt-3 sm:mt-4 text-[16px] sm:text-[22px] lg:text-[28px] leading-[1.42] text-[#123C70]">
              {bind(headBlock, "description")}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleShowAllMenu}
              aria-pressed={isShowingAllMenu}
              data-expanded={isShowingAllMenu}
              className="font-manrope cursor-pointer inline-flex items-center justify-center min-h-[46px] sm:min-h-[51px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#123C70] text-white text-[15px] sm:text-[17.6px] font-black uppercase tracking-[0.02em] hover:bg-[#247BC1] data-[expanded=true]:bg-[#DDF3FF] data-[expanded=true]:text-[#123C70] data-[expanded=true]:border-2 data-[expanded=true]:border-[#123C70] data-[expanded=true]:hover:bg-white transition-colors"
            >
              {isShowingAllMenu ? (
                <span>{bind(headBlock, "extra.cta_collapse_label")}</span>
              ) : (
                <span>{bind(headBlock, "extra.cta_label")}</span>
              )}
            </button>
          </div>
        </div>

        <div
          ref={controlsRef}
          className="mt-7 sm:mt-10 scroll-mt-[84px] lg:scroll-mt-[132px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 lg:gap-4"
        >
          <div className="relative w-full md:w-72 lg:w-[300px] shrink-0 order-1 lg:order-2">
            <label htmlFor="catalog-search-input" className="sr-only">
              Cari produk berdasarkan nama atau merek
            </label>
            <Search
              className="w-4 h-4 text-[#123C70]/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="font-manrope w-full min-h-[44px] pl-10 pr-11 py-2 rounded-full border border-[#123C70]/20 bg-[#F3F6FA] text-[14px] font-semibold text-[#123C70] placeholder:text-[#123C70]/55 focus:outline-none focus:bg-white focus:border-[#247BC1] transition-colors"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Hapus kata pencarian"
                className="cursor-pointer absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full text-[#123C70]/70 hover:text-[#123C70] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div
            role="tablist"
            aria-label={String(headBlock?.extra?.tablist_aria || "Filter Kategori Produk")}
            className="order-2 lg:order-1 min-w-0 w-full lg:w-auto flex flex-nowrap md:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto whitespace-nowrap no-scrollbar pb-2 md:pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategoryKey === "semua"}
              data-active={activeCategoryKey === "semua"}
              onClick={() => handleSelectCategory("Semua")}
              className="font-manrope cursor-pointer shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 py-2 rounded-full border border-[#123C70]/20 bg-[#F3F6FA] text-[#123C70] text-[12.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.04em] transition-colors hover:bg-[#DDF3FF] data-[active=true]:bg-[#123C70] data-[active=true]:text-white data-[active=true]:border-[#123C70]"
            >
              <span>{`${allLabel} (${products.length})`}</span>
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategoryKey === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-active={isSelected}
                  onClick={() => handleSelectCategory(cat.label)}
                  className="font-manrope cursor-pointer shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 sm:px-5 py-2 rounded-full border border-[#123C70]/20 bg-[#F3F6FA] text-[#123C70] text-[12.5px] sm:text-[14px] font-extrabold uppercase tracking-[0.04em] transition-colors hover:bg-[#DDF3FF] data-[active=true]:bg-[#123C70] data-[active=true]:text-white data-[active=true]:border-[#123C70]"
                >
                  <span>{`${cat.label} (${cat.count})`}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 sm:mt-10 rounded-[24px] bg-[#F3F6FA] border border-[#123C70]/15 p-6 sm:p-10 text-center">
            <p className="text-[16px] sm:text-[18px] text-[#123C70]">
              {bind(headBlock, "extra.empty_text")}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-manrope cursor-pointer mt-5 inline-flex items-center justify-center min-h-[44px] px-6 rounded-full bg-[#123C70] text-white text-[15px] font-bold uppercase hover:bg-[#247BC1] transition-colors"
            >
              <span>{bind(headBlock, "extra.empty_reset")}</span>
            </button>
          </div>
        ) : (
          <>
            <div className="mt-7 sm:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
              {displayedProducts.map((product) => (
                <article
                  key={product.uid}
                  className="flex flex-col h-full min-w-0 rounded-[20px] sm:rounded-[26px] bg-white border border-[#123C70]/12 p-3 sm:p-5 text-left group hover:shadow-md hover:-translate-y-1 transition duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedUid(product.uid)}
                    className="cursor-pointer block w-full text-left rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#F3F6FA] aspect-[412/347] p-1.5 sm:p-2 focus-visible:outline-offset-4"
                  >
                    <img
                      src={product.icon}
                      alt={product.title}
                      onError={(e) => {
                        if (fallbackImg && !e.currentTarget.dataset.fb) {
                          e.currentTarget.dataset.fb = "1";
                          e.currentTarget.src = fallbackImg;
                        }
                      }}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="pt-3 sm:pt-4 flex flex-col flex-1 items-start w-full min-w-0">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      <span className="font-manrope inline-block rounded-full bg-[#DDF3FF] text-[#123C70] px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold tracking-[0.04em] sm:tracking-[0.06em] uppercase">
                        {product.category}
                      </span>
                      {product.meta.variantLabel ? (
                        <span className="font-manrope inline-block rounded-full bg-[#F3F6FA] border border-[#123C70]/15 text-[#123C70] px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold tracking-[0.02em] sm:tracking-[0.04em] uppercase">
                          {product.meta.variantLabel}
                        </span>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedUid(product.uid)}
                      className="cursor-pointer mt-2 sm:mt-3 text-left min-h-[36px] sm:min-h-[44px] w-full flex items-start"
                    >
                      <h3 className="font-manrope text-[13.5px] sm:text-[20px] lg:text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] uppercase text-[#123C70] group-hover:text-[#247BC1] transition-colors line-clamp-2 min-h-[34px] sm:min-h-[58px]">
                        {product.title}
                      </h3>
                    </button>

                    {product.meta.hasTiers ? (
                      <>
                        <div className="hidden sm:grid sm:mt-2.5 w-full grid-cols-3 gap-2">
                          {product.meta.tiers.map((tier, tIdx) => (
                            <div
                              key={tIdx}
                              className="rounded-[12px] bg-[#F3F6FA] border border-[#123C70]/15 px-2.5 py-1.5 flex flex-col"
                            >
                              {tier.label ? (
                                <span className="font-manrope text-[10px] font-bold tracking-[0.06em] uppercase text-[#123C70] leading-tight">
                                  {tier.label}
                                </span>
                              ) : null}
                              <span className="font-manrope text-[13px] font-black text-[#123C70] leading-snug mt-0.5 whitespace-nowrap">
                                {tier.price}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="hidden sm:line-clamp-2 mt-2.5 text-[15px] leading-[1.5] text-[#123C70]/90">
                          {product.meta.body}
                        </p>
                      </>
                    ) : product.meta.variantLabel ? (
                      <p className="hidden sm:line-clamp-2 mt-2 text-[15px] leading-[1.5] text-[#123C70]/90">
                        {product.meta.body}
                      </p>
                    ) : (
                      <p className="hidden sm:line-clamp-2 mt-2 text-[15px] leading-[1.5] text-[#123C70]/90">
                        {product.description}
                      </p>
                    )}

                    <div className="mt-auto pt-3 sm:pt-4 w-full">
                      <a
                        href={buildWhatsappUrl(
                          whatsappNumber,
                          product.title,
                          product.meta.variantLabel
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-manrope w-full inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[42px] sm:min-h-[44px] px-2.5 sm:px-4 py-2 rounded-full bg-[#123C70] text-white text-[11px] sm:text-[14px] font-extrabold uppercase tracking-[0.01em] sm:tracking-[0.03em] hover:bg-[#247BC1] transition-colors text-center leading-tight"
                      >
                        <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                        <span>{cardCtaLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {remainingCount > 0 ? (
              <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3 text-center">
                <p className="font-manrope text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.06em] text-[#123C70]/80">
                  {`Menampilkan ${displayedProducts.length} dari ${filteredProducts.length} produk`}
                </p>
                <div className="flex flex-wrap justify-center gap-2 max-w-full">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                    className="font-manrope cursor-pointer inline-flex items-center justify-center min-h-[44px] sm:min-h-[48px] px-5 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-[#123C70] bg-white text-[#123C70] text-[13.5px] sm:text-[15px] font-black uppercase tracking-[0.03em] hover:bg-[#123C70] hover:text-white transition-colors"
                  >
                    <span>{`${loadMoreLabel} (+${Math.min(LOAD_MORE_STEP, remainingCount)})`}</span>
                  </button>
                </div>
              </div>
            ) : isShowingAllMenu ? (
              <div className="mt-8 sm:mt-10 flex flex-col items-center gap-3 text-center">
                <p className="font-manrope text-[12.5px] sm:text-[13px] font-bold uppercase tracking-[0.06em] text-[#123C70]/80">
                  {`Menampilkan semua ${filteredProducts.length} produk`}
                </p>
                <div className="flex flex-wrap justify-center gap-2 max-w-full">
                  <button
                    type="button"
                    onClick={handleShowAllMenu}
                    className="font-manrope cursor-pointer inline-flex items-center justify-center min-h-[44px] sm:min-h-[48px] px-5 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-[#123C70] bg-[#DDF3FF] text-[#123C70] text-[13.5px] sm:text-[15px] font-black uppercase tracking-[0.03em] hover:bg-[#123C70] hover:text-white transition-colors"
                  >
                    <span>{bind(headBlock, "extra.cta_collapse_label")}</span>
                  </button>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>

      {modalProduct ? (
        <div
          role="dialog"
          aria-modal={true}
          tabIndex={-1}
          onClick={() => setSelectedUid(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#123C70]/65"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[28px] bg-white border border-[#123C70]/15 shadow-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedUid(null)}
              className="cursor-pointer absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F3F6FA] hover:bg-[#DDF3FF] text-[#123C70] transition-colors"
            >
              <span className="sr-only">{bind(headBlock, "extra.modal_close")}</span>
              <X className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div className="aspect-[412/347] w-full rounded-[20px] overflow-hidden bg-[#F3F6FA] p-3">
              <img
                src={modalProduct.icon}
                alt={modalProduct.title}
                onError={(e) => {
                  if (fallbackImg && !e.currentTarget.dataset.fb) {
                    e.currentTarget.dataset.fb = "1";
                    e.currentTarget.src = fallbackImg;
                  }
                }}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryPill label={modalProduct.category} />
                {modalProduct.meta.variantLabel ? (
                  <span className="font-manrope inline-block rounded-full bg-[#F3F6FA] border border-[#123C70]/15 text-[#123C70] px-3 py-1 text-[12px] font-bold tracking-[0.04em] uppercase">
                    {modalProduct.meta.variantLabel}
                  </span>
                ) : null}
              </div>

              <h3 className="font-manrope text-[26px] sm:text-[28px] font-extrabold uppercase tracking-[-0.01em] text-[#123C70] leading-tight">
                {modalProduct.title}
              </h3>

              {modalProduct.meta.hasTiers ? (
                <>
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {modalProduct.meta.tiers.map((tier, tIdx) => (
                      <div
                        key={tIdx}
                        className="rounded-[16px] bg-[#F3F6FA] border border-[#123C70]/15 px-3 py-2.5 flex flex-col"
                      >
                        {tier.label ? (
                          <span className="font-manrope text-[11px] font-bold tracking-[0.06em] uppercase text-[#123C70] leading-tight">
                            {tier.label}
                          </span>
                        ) : null}
                        <span className="font-manrope text-[16px] sm:text-[18px] font-black text-[#123C70] leading-snug mt-1">
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[17px] leading-[1.5] text-[#123C70]">
                    {modalProduct.meta.body}
                  </p>
                </>
              ) : modalProduct.meta.variantLabel ? (
                <p className="text-[17px] leading-[1.5] text-[#123C70]">
                  {modalProduct.meta.body}
                </p>
              ) : (
                <p className="text-[17px] leading-[1.5] text-[#123C70]">
                  {modalProduct.description}
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsappUrl(
                  whatsappNumber,
                  modalProduct.title,
                  modalProduct.meta.variantLabel
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-manrope flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#123C70] text-white text-[16px] font-black uppercase tracking-[0.02em] hover:bg-[#247BC1] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{cardCtaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default Catalog;
