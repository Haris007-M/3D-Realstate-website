import { Agents } from "@/components/Agents";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Listings } from "@/components/Listings";
import { Offer } from "@/components/Offer";
import { RevealFallback } from "@/components/RevealFallback";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Listings />
        <Offer />
        <Agents />
        <Cta />
      </main>
      <Footer />
      <RevealFallback />
    </>
  );
}
