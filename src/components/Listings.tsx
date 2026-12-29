"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { type House, type HouseType, houses, housesHeading, houseTypes, intro } from "@/lib/content";

const fields = [
  { name: "query", label: "Looking for", hint: "Enter type" },
  { name: "price", label: "Price", hint: "Enter type", numeric: true },
  { name: "location", label: "Locations", hint: "Enter type" },
  { name: "beds", label: "Number", hint: "Enter type", numeric: true },
];

type Filters = { query: string; price: number; location: string; beds: number };

const includes = (text: string, part: string) => text.toLowerCase().includes(part.trim().toLowerCase());
const toNumber = (value: string) => Number(value.replace(/[^\d.]/g, ""));

const matches = (house: House, type: HouseType | null, f: Filters | null) =>
  (!type || house.type === type) &&
  (!f ||
    (includes(`${house.type} ${house.tagline} ${house.name}`, f.query) &&
      (!f.price || house.price <= f.price) &&
      includes(house.name, f.location) &&
      house.beds >= f.beds));

export function Listings() {
  const [type, setType] = useState<HouseType | null>(null);
  const [filters, setFilters] = useState<Filters | null>(null);
  const visible = houses.filter((house) => matches(house, type, filters));

  const search = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "");
    setFilters({ query: text("query"), price: toNumber(text("price")), location: text("location"), beds: toNumber(text("beds")) });
    document.getElementById("properties")?.scrollIntoView();
  };

  return (
    <>
      <section id="about" className="px-5 pt-20 lg:px-[10.6vw] lg:pt-[6.6vw]">
        <div className="lg:scroll-reveal"><SectionHeading {...intro} /></div>

        <form data-reveal onSubmit={search} className="scroll-reveal mt-12 rounded-[2rem] bg-white p-6 lg:-mx-[4.4vw] lg:mt-[7.4vw] lg:rounded-[3.4vw] lg:px-[4.4vw] lg:pt-[2.6vw] lg:pb-[2.6vw]">
          <h3 className="text-2xl lg:text-[2.2vw]">Find the best place</h3>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 lg:mt-[2.8vw] lg:grid-cols-4 lg:gap-[1.4vw]">
            {fields.map((field) => (
              <label key={field.name} className="block text-[clamp(0.9rem,1.15vw,1.25rem)]">
                {field.label}
                <input
                  name={field.name}
                  inputMode={field.numeric ? "numeric" : undefined}
                  placeholder={field.hint}
                  className="mt-2 block h-12 w-full rounded-xl bg-paper px-4 text-base font-light lg:px-5 lg:text-[clamp(0.875rem,1.05vw,1.1rem)] placeholder:text-neutral-500"
                />
              </label>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-2 gap-y-5 sm:justify-start sm:gap-4 text-[clamp(0.875rem,1.05vw,1.1rem)]">
            <span className="max-sm:w-full">Filter :</span>
            {houseTypes.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={type === option}
                onClick={() => setType(type === option ? null : option)}
                className="cursor-pointer py-1 text-neutral-500 transition-colors hover:text-black aria-pressed:text-black aria-pressed:underline aria-pressed:underline-offset-4"
              >
                {option}
              </button>
            ))}
            <button type="submit" className="cursor-pointer rounded-full bg-black px-6 py-2 text-white transition-colors hover:bg-neutral-700 max-sm:w-full max-sm:py-3.5 sm:ml-auto">
              Search Properties
            </button>
          </div>
        </form>
      </section>

      <section id="properties" className="scroll-mt-6 px-5 pt-20 lg:px-[10.6vw] lg:pt-[6.4vw]">
        <SectionHeading {...housesHeading} />
        <p aria-live="polite" className="sr-only">{visible.length} properties shown</p>

        {visible.length === 0 && (
          <p className="mt-14 rounded-3xl bg-white p-10 text-center text-neutral-600">No homes match that search. Try a higher price or clear a filter.</p>
        )}
        <ul className="drop-scope mt-12 grid gap-8 sm:grid-cols-2 lg:mt-[5.4vw] lg:grid-cols-3 lg:gap-x-[4.2vw] lg:gap-y-[3.5vw]">
          {visible.map((house, i) => {
            const drops = visible.length === houses.length && i === 1;
            return (
              <li key={house.id} data-reveal className={`max-lg:card-rise relative rounded-[2.9rem] bg-white p-4 pb-6 ${drops ? "drop-card z-10" : ""}`}>
                <div className={`relative aspect-[4/2.95] overflow-hidden rounded-[2.5rem] max-lg:photo-open ${drops ? "drop-photo" : ""}`}>
                  <Image src={house.image} alt={house.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 110vw" className="object-cover max-lg:photo-drift" />
                </div>
                <div className={drops ? "drop-text" : ""}>
                  <div className="mt-6 flex items-center justify-between gap-3 px-3">
                    <div className="min-w-0">
                      <h3 className="text-[clamp(0.9rem,1.1vw,1.2rem)]">{house.name}</h3>
                      <p className="mt-0.5 text-[clamp(0.8rem,1vw,1.05rem)] font-light text-neutral-600">{house.tagline}</p>
                    </div>
                    <p className="border-l border-neutral-200 py-1 pl-4 text-[clamp(1.1rem,1.4vw,1.6rem)] font-light text-neutral-700">
                      ${house.price.toLocaleString("en-US")}
                    </p>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 px-3 text-[11px] font-light text-neutral-500">
                    {[house.area, `${house.floors} Floor`, `${house.beds} Beds`, `${house.baths} Baths`].map((spec) => (
                      <li key={spec} className="flex items-center gap-1.5 before:size-1 before:rounded-full before:bg-neutral-700">{spec}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
