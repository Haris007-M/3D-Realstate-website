"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { agents } from "@/lib/content";

function Arrow({ label, flip, onClick }: { label: string; flip?: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-12 cursor-pointer place-items-center rounded-full bg-black transition-colors hover:bg-neutral-700 lg:size-[4vw]">
      <svg viewBox="0 0 24 24" className={`size-1/2 fill-none stroke-white stroke-[2.5] ${flip ? "" : "rotate-180"}`} aria-hidden="true">
        <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function Agents() {
  const [active, setActive] = useState(1);
  const track = useRef<HTMLUListElement>(null);

  // On phones the list is a swipeable row, so moving means scrolling. On wider screens it never scrolls.
  const center = (index: number, behavior: ScrollBehavior) => {
    const list = track.current!;
    const card = list.children[index] as HTMLElement;
    list.scrollTo({ left: card.offsetLeft - (list.clientWidth - card.offsetWidth) / 2, behavior });
  };
  const move = (step: number) => {
    const next = (active + step + agents.length) % agents.length;
    setActive(next);
    center(next, matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth");
  };
  const followSwipe = () => {
    const list = track.current!;
    if (list.scrollWidth <= list.clientWidth + 1) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const distance = [...list.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth / 2 - middle));
    setActive(distance.indexOf(Math.min(...distance)));
  };

  useEffect(() => center(1, "instant"), []);

  return (
    <section id="agents" className="px-5 pt-24 lg:px-[10.6vw] lg:pt-[9vw]">
      <div data-reveal className="max-lg:scroll-reveal flex items-center justify-between">
        <h2 className="text-[clamp(1.75rem,2.85vw,3.4rem)]">Expert agent</h2>
        <div className="flex gap-3 lg:gap-[1.4vw]">
          <Arrow label="Previous agent" onClick={() => move(-1)} />
          <Arrow label="Next agent" flip onClick={() => move(1)} />
        </div>
      </div>
      <p aria-live="polite" className="sr-only">{agents[active].name} selected</p>

      {/* Everything inside a card is sized in cqw, so it scales as one piece when the card grows. */}
      <ul
        ref={track}
        onScroll={followSwipe}
        className="relative -mx-5 mt-8 flex snap-x snap-mandatory items-center gap-1 overflow-x-auto px-[10vw] py-4 [scrollbar-width:none] md:mx-0 md:mt-10 md:h-[46vw] md:justify-between md:gap-0 md:overflow-visible md:p-0 lg:mt-[4vw] lg:h-[41vw]"
      >
        {agents.map((agent, i) => (
          <li
            key={agent.name}
            className={`@container w-[80vw] shrink-0 snap-center transition-[width,scale,opacity] duration-700 ease-settle motion-reduce:transition-none ${i === active ? "md:w-[43%]" : "max-md:scale-85 max-md:opacity-60 md:w-[25%]"}`}
          >
            <article className="rounded-[14.5cqw] bg-white p-[5cqw]">
              <div className="relative aspect-[1.35] overflow-hidden rounded-[10.5cqw] bg-[#e8e7e8]">
                <Image src={agent.image} alt={`Portrait of ${agent.name}`} fill sizes="(min-width: 768px) 38vw, 90vw" className="object-cover object-top" />
              </div>
              <div className="px-[4cqw] pt-[6cqw] pb-[2cqw]">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[5.6cqw]">{agent.name}</h3>
                  <p className="text-[2.9cqw] max-md:text-[10px] font-light text-neutral-500">{agent.reviews}</p>
                </div>
                <p className="mt-[1.5cqw] text-[4.2cqw] font-light text-neutral-600">{agent.role}</p>
                <div className="mt-[3.5cqw] flex items-center justify-between">
                  <p role="img" aria-label={`${agent.stars} of 5 stars`} className="flex gap-[1.6cqw] text-[5cqw] leading-none">
                    {Array.from({ length: 5 }, (_, s) => (
                      <span key={s} className={s < agent.stars ? "text-black" : "text-neutral-300"}>★</span>
                    ))}
                  </p>
                  <a href={`tel:${agent.phone}`} className="flex items-center gap-[2cqw] rounded-full bg-black px-[4cqw] py-[2cqw] text-[4.4cqw] leading-none text-white transition-colors hover:bg-neutral-700">
                    <svg viewBox="0 0 24 24" className="size-[5cqw] fill-current" aria-hidden="true">
                      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1z" />
                    </svg>
                    Call now
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
