"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

/* ─── image paths ──────────────────────────────────────────── */
const LAYER_IMAGES = [
  "/images/layers/5.png",
  "/images/layers/6.png",
  "/images/layers/7.png",
  "/images/layers/8.png",
  "/images/layers/9.png",
  "/images/layers/10.png",
];

const GRID_IMAGES = [
  { src: "/images/layers/5.png", className: "hero-grid__item--a" },
  { src: "/images/layers/6.png", className: "hero-grid__item--b" },
  { src: "/images/layers/7.png", className: "hero-grid__item--c" },
  { src: "/images/layers/8.png", className: "hero-grid__item--d" },
  { src: "/images/layers/9.png", className: "hero-grid__item--e" },
  { src: "/images/layers/10.png", className: "hero-grid__item--f" },
];

/* ─── helpers ──────────────────────────────────────────────── */
function randomFloat(min: number, max: number) {
  return parseFloat(Math.min(min + Math.random() * (max - min), max).toFixed(2));
}

function preloadImages(srcs: string[]): Promise<void> {
  return Promise.all(
    srcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve(); // don't block on broken images
          img.src = src;
        })
    )
  ).then(() => undefined);
}

/* ─── component ────────────────────────────────────────────── */
export default function RapidLayersEntrance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLDivElement>(null);
  const gridItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const menuRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);

  /* preload + animate */
  const runEntrance = useCallback(() => {
    if (!layersRef.current || !containerRef.current) return;

    const layerEls = layersRef.current.querySelectorAll<HTMLDivElement>(".layers__item");
    const layerImgs = layersRef.current.querySelectorAll<HTMLDivElement>(".layers__item-img");
    const gridItems = gridItemsRef.current.filter(Boolean) as HTMLDivElement[];
    const mainEl = containerRef.current;

    const opts = { duration: 1, panelDelay: 0.15 };
    const total = layerEls.length;

    const tl = gsap.timeline();

    /* 1 ─ slide each layer + its inner image to y:0 */
    for (let i = 0; i < total; i++) {
      tl.to(
        [layerEls[i], layerImgs[i]],
        { duration: opts.duration, ease: "power2.inOut", y: 0 },
        opts.panelDelay * i
      );
    }

    /* 2 ─ halfway: hide all except last, remove intro state */
    const halfwayTime = opts.panelDelay * (total - 1) + opts.duration;
    tl.addLabel("halfway", halfwayTime).call(
      () => {
        layerEls.forEach((el, idx) => {
          if (idx !== total - 1) gsap.set(el, { opacity: 0 });
        });
        mainEl.classList.remove("hero-intro");
        mainEl.classList.add("hero-revealed");
      },
      [],
      "halfway"
    );

    /* 3 ─ split the last layer open */
    tl.to(
      [layerEls[total - 1], layerImgs[total - 1]],
      {
        duration: opts.duration,
        ease: "expo.inOut",
        y: (_index: number) => (_index ? "101%" : "-101%"),
      },
      "halfway"
    );

    /* 4 ─ fly grid items in */
    tl.fromTo(
      gridItems,
      { y: () => randomFloat(100, 500), opacity: 0 },
      {
        duration: opts.duration * 2,
        ease: "expo.out",
        y: 0,
        opacity: 1,
        stagger: 0.06,
      },
      "halfway"
    );

    /* 5 ─ fade in the hero text & CTA */
    if (heroContentRef.current) {
      tl.fromTo(
        heroContentRef.current,
        { y: 60, opacity: 0 },
        { duration: 1.2, ease: "expo.out", y: 0, opacity: 1 },
        "halfway+=0.3"
      );
    }

    /* 6 ─ fade in menu / nav text overlay */
    if (menuRef.current) {
      tl.fromTo(
        menuRef.current,
        { y: 30, opacity: 0 },
        { duration: 1, ease: "expo.out", y: 0, opacity: 1 },
        "halfway+=0.5"
      );
    }


  }, []);

  useEffect(() => {
    /* preload all layer images, then start */
    preloadImages(LAYER_IMAGES).then(() => {
      setLoading(false);
      /* small delay so React renders the layers before GSAP queries them */
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          runEntrance();
        });
      });
    });
  }, [runEntrance]);

  /* ─── ENTRANCE: animated version ────────────────────────── */
  return (
    <section ref={containerRef} className="entrance-section hero-intro">
      {/* Loading indicator */}
      {loading && (
        <div className="entrance-loader">
          <div className="entrance-loader__dot" />
        </div>
      )}

      {/* Hero content underneath the layers (revealed after animation) */}
      <div className="entrance-content">
        <div className="hero-grid">
          {GRID_IMAGES.map((img, i) => (
            <div
              key={i}
              ref={(el) => { gridItemsRef.current[i] = el; }}
              className={`hero-grid__item ${img.className}`}
              style={{ backgroundImage: `url(${img.src})` }}
            />
          ))}
        </div>

        {/* Centered headline over the grid */}
        <div ref={heroContentRef} className="hero-center-content" style={{ opacity: 0 }}>
          <h1 className="hero-headline">
            Build Your<br />Strongest<br />Version
          </h1>
          <p className="hero-subtitle">
            Personalized training and custom nutrition. No templates. No guesswork. Just discipline and results.
          </p>
          <div className="hero-cta-row">
            <a href="#apply" className="button-primary">
              START NOW
            </a>
          </div>
        </div>

        {/* Optional flanking menu text */}
        <nav ref={menuRef} className="hero-menu" style={{ opacity: 0 }}>
          <span className="hero-menu__item">DISCIPLINE</span>
          <span className="hero-menu__item hero-menu__item--active">TRANSFORM</span>
          <span className="hero-menu__item">RESULTS</span>
        </nav>
      </div>

      {/* Image layers (fullscreen overlay) */}
      <div ref={layersRef} className="layers">
        {LAYER_IMAGES.map((src, i) => (
          <div key={i} className="layers__item">
            <div
              className="layers__item-img"
              style={{ backgroundImage: `url(${src})` }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
