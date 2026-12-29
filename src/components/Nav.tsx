import { brand, navLinks } from "@/lib/content";

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 flex justify-center px-5 pt-5 xl:px-[10.6vw] lg:pt-9">
      <div className="flex w-full max-w-[1800px] flex-wrap items-center justify-between gap-y-4 font-display text-[15px] motion-safe:animate-nav-open">
        <a href="#home" className="tracking-tight xl:w-40">
          <span className="font-light">{brand.light}</span>
          <span className="font-semibold">{brand.bold}</span>
        </a>

        <nav aria-label="Main" className="order-last flex w-full justify-center md:order-none md:w-auto">
          <ul className="flex h-[47px] items-center rounded-full bg-black p-[3px] text-white">
            {navLinks.map((link, i) => (
              <li key={link.href} className={i === 0 ? "h-full" : "overflow-hidden whitespace-nowrap max-w-40 motion-safe:animate-links-open"}>
                <a
                  href={link.href}
                  aria-current={i === 0 ? "page" : undefined}
                  className={
                    i === 0
                      ? "flex h-full items-center rounded-full bg-white px-3 text-neutral-600 min-[360px]:px-4 sm:px-5 xl:px-7"
                      : "block px-[clamp(5px,2.6vw,10px)] py-2 text-[clamp(11px,3.2vw,12px)] transition-colors hover:text-neutral-300 sm:px-4 sm:text-[15px] xl:px-5"
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-5 xl:w-40 xl:gap-8">
          <span className="flex items-center gap-1.5 text-neutral-600">
            <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.4]" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
            Eng
          </span>
          <a href="#contact" className="whitespace-nowrap rounded-full bg-black px-[18px] py-2 text-white transition-colors hover:bg-neutral-700">Sign up</a>
        </div>
      </div>
    </header>
  );
}
