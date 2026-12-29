"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { offer } from "@/lib/content";

function ChartCard({ card, tall }: { card: (typeof offer.cards)[number]; tall: boolean }) {
  // Each card watches itself: stacked on a phone, the group is too tall to ever be mostly on screen.
  const root = useRef<HTMLElement>(null);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setGrown(true), { threshold: 0.45 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={root} className={`flex h-[300px] flex-col rounded-[1.25rem] bg-white p-6 md:p-7 lg:p-[2.1vw] ${tall ? "md:h-[420px] lg:h-[34.2vw]" : "md:h-[380px] lg:h-[30.6vw]"}`}>
      <h3 className="text-[clamp(0.8rem,1vw,1.1rem)] text-neutral-500">{card.label}</h3>
      <p className="mt-3 text-[clamp(1.75rem,3.5vw,4rem)] leading-tight font-semibold">{card.value}</p>
      <div aria-hidden="true" className="mt-6 flex min-h-0 flex-1 items-end gap-[3%]">
        {card.bars.map((height, i) => (
          <span key={i} className="flex h-full flex-1 items-end">
            <span
              className="block w-full border-t-4 border-neutral-600 bg-linear-to-b from-[#e6e4e6] to-[#ebe9ef] transition-[height] duration-700 ease-settle motion-reduce:transition-none"
              style={{ height: grown ? `${height}%` : "4%", transitionDelay: `${i * 35}ms` }}
            />
          </span>
        ))}
      </div>
    </article>
  );
}

export function Offer() {
  return (
    <section className="px-5 pt-24 lg:px-[10.6vw] lg:pt-[8vw]">
      <SectionHeading {...offer} />
      <div className="mt-12 grid items-end gap-6 md:grid-cols-3 lg:mt-[7.4vw] lg:gap-[2.4vw]">
        {offer.cards.map((card, i) => (
          <ChartCard key={card.label} card={card} tall={i === 1} />
        ))}
      </div>
    </section>
  );
}
