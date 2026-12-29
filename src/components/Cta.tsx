import Image from "next/image";
import { cta } from "@/lib/content";
import { srcSet } from "@/lib/images";

// --u is the scene's unit: 1% of its width. Phones show a wider crop, so the unit is larger there.
// The handrail is the anchor, 15u below the top of the scene; everything else is placed from it.
export function Cta() {
  return (
    <section id="contact" className="relative bg-paper pt-24 [--u:1.9vw] lg:pt-[9vw] lg:[--u:1vw]">
      <div className="mx-5 rounded-[2.25rem] bg-white px-5 pt-12 pb-[calc(var(--u)*17)] text-center shadow-[0_10px_50px_rgb(0_0_0/0.04)] lg:mx-[10.8vw] lg:pt-[3.4vw]">
        <div data-reveal className="max-lg:scroll-reveal relative z-10">
          <h2 className="text-[clamp(1.75rem,4vw,4.75rem)] leading-[1.15] tracking-tight">
            {cta.title.map((line) => (
              <span key={line} className="sm:block">{line} </span>
            ))}
          </h2>
          <p className="mt-6 text-[clamp(0.875rem,1.05vw,1.15rem)] font-light text-neutral-600 lg:mt-[2vw]">{cta.text}</p>
          <a href="#properties" className="mt-7 inline-block rounded-full bg-black px-7 py-2.5 text-[clamp(1rem,1.35vw,1.5rem)] text-white transition-colors hover:bg-neutral-700 lg:mt-[1.8vw]">
            {cta.button}
          </a>
        </div>
      </div>

      <div className="pointer-events-none relative -mt-[calc(var(--u)*17)] h-[calc(var(--u)*55)]">
        {/* Villas: zoom and rise behind the railing. The box starts 30u higher so they can grow upwards.
            It needs overflow-clip, not clip-path: clip-path would still let the zoomed photo lengthen the page. */}
        <div className="absolute inset-x-0 -top-[calc(var(--u)*30)] h-[calc(var(--u)*64.7)] overflow-clip">
          <div className="villas-rise absolute top-[calc(var(--u)*32.25)] left-1/2 -ml-[calc(var(--u)*50)] aspect-video w-[calc(var(--u)*100)] origin-[50%_22.7%] will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/villas-2000.webp" srcSet={srcSet("villas", [1280, 2000, 3200])} sizes="(min-width: 1024px) 150vw, 285vw" alt="White villas among palm trees" loading="lazy" className="size-full object-cover" />
          </div>
        </div>

        {/* Glass, handrail, ledge */}
        <div className="absolute inset-x-0 top-[calc(var(--u)*15)] h-[calc(var(--u)*19.7)] bg-linear-to-b from-[#dfe6e0]/30 to-white/45" />
        <div className="absolute inset-x-0 top-[calc(var(--u)*15)] h-[calc(var(--u)*0.8)] bg-linear-to-b from-white from-45% to-[#aeb6b0]" />
        <div className="absolute inset-x-0 top-[calc(var(--u)*34.7)] bottom-0 bg-linear-to-b from-white via-[#dde2dd] via-[calc(var(--u)*0.8)] to-foot to-[calc(var(--u)*4)]" />

        <Image
          src="/images/woman.webp"
          alt="Woman in a green dress looking out from a glass balcony"
          width={1307}
          height={1700}
          sizes="(min-width: 1024px) 25vw, 47vw"
          quality={90}
          className="absolute top-[calc(var(--u)*2.6)] left-1/2 h-[calc(var(--u)*32)] w-auto max-w-none -translate-x-1/2"
        />
      </div>
    </section>
  );
}
