"use client";

import { useEffect, useRef, useState } from "react";
import { Nav } from "@/components/Nav";
import { hero } from "@/lib/content";
import { srcSet } from "@/lib/images";

// The scene and the tower cutout are the same photo, so they must share position and motion exactly.
// The headline sits between them, which is what puts "Future" behind the building.
const camera =
  "pointer-events-none absolute inset-x-0 top-[15%] h-full origin-[50%_-7%] will-change-transform motion-safe:animate-pull-back lg:top-[11%]";

const photo = {
  sizes: "(min-aspect-ratio: 16/9) 125vw, 220vh",
  className: "absolute inset-0 size-full object-cover",
};
const widths = [1280, 1920, 2880, 3840];

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // Changing the key restarts the opening animation.
  const [take, setTake] = useState(0);

  // Hold the opening until both photos can be painted, so it never plays over an empty background.
  useEffect(() => {
    const photos = [...stage.current!.querySelectorAll("img")].map((image) => image.decode().catch(() => {}));
    void Promise.all(photos).then(() => setReady(true));
  }, []);

  return (
    <section id="home" className="relative h-svh min-h-[560px] overflow-hidden bg-white">
      <Nav />

      <div
        key={take}
        ref={stage}
        className={`transition-opacity duration-300 ${ready ? "" : "opacity-0 [&_*]:[animation-play-state:paused]"}`}
      >
        <div className={camera}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...photo}
            src="/images/hero-scene-1920.webp"
            srcSet={srcSet("hero-scene", widths)}
            alt="Tall residential tower above a green city at sunrise"
            fetchPriority="high"
            className={`${photo.className} mask-[linear-gradient(to_bottom,transparent,black_14%)]`}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-linear-to-l from-indigo-950/30 to-transparent to-55% mask-[linear-gradient(to_bottom,transparent_42%,black_75%)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[58%] left-[2%] size-[78vw] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,#fff_0%,#fff3c4_5%,rgb(255_190_80/0.8)_16%,rgb(255_150_40/0.42)_38%,rgb(255_140_30/0.14)_66%,transparent)] mix-blend-screen will-change-transform motion-safe:animate-sun-slide max-lg:size-[130vw]"
        />

        <h1 className="absolute inset-x-0 top-[max(21%,164px)] text-center font-display lg:top-[24.3%]">
          <span className="absolute -top-9 left-[calc(50%-min(31vw,34svh)*1.35)] z-10 text-2xl font-medium tracking-tight motion-safe:animate-fade-up [animation-delay:350ms] lg:-top-[1.2vw] lg:left-[26vw] lg:text-[2.8vw]">
            {hero.kicker}
          </span>{" "}
          <span className="block bg-linear-to-b from-[#7d7b7d] to-[#4f5150]/85 bg-clip-text text-[min(31vw,34svh)] leading-[0.74] font-semibold tracking-[-0.055em] text-transparent will-change-transform motion-safe:animate-title-rise lg:text-[28.6vw]">
            <span className="inline-block pr-[0.075em] pb-[0.08em]">{hero.title}</span>
          </span>
        </h1>

        <div className={camera}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...photo} src="/images/hero-tower-1920.webp" srcSet={srcSet("hero-tower", widths)} alt="" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-black/85 lg:h-[22%] lg:from-black/80 to-transparent" />

        <p className="absolute inset-x-5 bottom-5 max-w-md text-xs leading-normal text-white/85 lg:inset-x-auto lg:top-[20.5%] lg:bottom-auto lg:left-[65.4vw] lg:w-[24.2vw] lg:text-[clamp(0.75rem,0.98vw,1.1rem)] lg:leading-[1.35] lg:text-neutral-600 motion-safe:animate-fade-up [animation-delay:600ms]">
          {hero.text}
        </p>

        {/* On large screens this row hangs off the headline, so the two never overlap whatever the window shape. */}
        <dl className="absolute bottom-28 left-5 flex gap-6 font-display text-white text-shadow-[0_1px_8px_rgb(0_0_0/0.6)] motion-safe:animate-fade-up [animation-delay:750ms] lg:top-[calc(24.3svh+23.3vw)] lg:bottom-auto lg:left-[10.6vw] lg:gap-[3vw]">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="text-[11px] lg:text-[max(11px,0.85vw)]">{stat.label}</dt>
              <dd className="text-2xl font-light tracking-tight lg:text-[2.6vw] lg:leading-[1.15]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          aria-label="Replay the opening animation"
          onClick={() => setTake(take + 1)}
          className="absolute bottom-48 left-5 flex cursor-pointer items-center gap-4 text-left font-display text-white motion-safe:animate-fade-up [animation-delay:850ms] lg:top-[calc(24.3svh+23.3vw)] lg:bottom-auto lg:left-[65.4vw] lg:gap-[1.8vw]"
        >
          <span className="relative grid h-14 w-22 place-items-center overflow-hidden rounded-[20px] bg-[url(/images/house-4.webp)] bg-cover bg-center lg:h-[5.2vw] lg:w-[8.2vw]">
            <span className="absolute inset-0 bg-slate-900/55" />
            <svg viewBox="0 0 40 40" className="relative size-9 fill-none stroke-white stroke-2" aria-hidden="true">
              <circle cx="20" cy="20" r="17" />
              <path d="M16 13.5v13l11-6.5z" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-xl leading-none font-light tracking-tight lg:text-[2.2vw]">
            {hero.video.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </span>
        </button>
      </div>
    </section>
  );
}
