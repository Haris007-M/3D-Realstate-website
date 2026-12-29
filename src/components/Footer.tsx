import { brand, footer } from "@/lib/content";

export function Footer() {
  return (
    // Overlaps the balcony. The inner panel slides up over it on scroll, and the clip keeps that from adding page height.
    <footer className="foot-scope pointer-events-none relative flow-root z-10 -mt-[calc(var(--u)*32)] overflow-clip [--u:1.9vw] lg:[--u:1vw]">
      <div className="foot-slide flow-root bg-linear-to-b from-transparent to-foot to-[calc(var(--u)*9)] pt-[calc(var(--u)*9)] will-change-transform">
        <div className="pointer-events-auto px-5 lg:px-[10.6vw]">
          <div className="grid grid-cols-2 gap-10 md:flex md:justify-between">
            {footer.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[clamp(1rem,1.2vw,1.6rem)]">{column.title}</h2>
                <ul className="mt-5 space-y-3 text-[clamp(13px,0.9vw,18px)] font-light text-neutral-600 lg:mt-[1.4vw] lg:space-y-[0.75vw]">
                  {column.links.map((link) => (
                    <li key={link} className={link.startsWith("Terms") ? "lg:pt-[2vw]" : ""}>
                      <a href="#home" className="transition-colors hover:text-black">{link}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <form action="#home" className="mt-10 flex h-12 w-full lg:h-11 md:max-w-[15rem] items-center gap-3 rounded-full bg-white pr-5 pl-2 transition-shadow has-[input:focus-visible]:shadow-lg md:ml-auto lg:-mt-[5.6vw]">
            <button type="submit" aria-label="Subscribe" className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full bg-black transition-colors hover:bg-neutral-700">
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-white stroke-2" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <input type="email" name="email" required aria-label="Email address" placeholder="Enter your email" className="w-full min-w-0 text-base outline-none lg:text-[13px] font-light placeholder:text-neutral-500" />
          </form>

          <p aria-hidden="true" className="relative left-1/2 mt-8 pb-[1vw] w-max -translate-x-1/2 bg-linear-to-b from-[#8f8c8e] to-[#cfccce] bg-clip-text font-display text-[16.4vw] leading-none font-light tracking-tight whitespace-nowrap text-transparent select-none lg:mt-[2.4vw]">
            {brand.light}{brand.bold}
          </p>
        </div>
      </div>
    </footer>
  );
}
