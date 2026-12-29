// All text, prices and people on the site live here. Sample data: replace before launch.

export const brand = { light: "LUXE", bold: "STATE" };

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Property List", href: "#properties" },
  { label: "Contact Us", href: "#contact" },
];

export const hero = {
  kicker: "Build Your",
  title: "Future",
  text: "Find your dream home with our wide range of properties. Whether you're looking for a modern apartment or a spacious house, we have the perfect property for you.",
  stats: [
    { value: "100%", label: "Satisfaction" },
    { value: "500+", label: "Properties" },
    { value: "150+", label: "Countries & cities" },
  ],
  video: ["One Property", "at a Time."],
};

export const intro = {
  title: ["Your Primary Home Might", "Begin to Feel Left Out."],
  text: "Each listing offers unique features, exceptional quality, and prime locations",
};

export const houseTypes = ["City", "House", "Residential", "Apartment"] as const;
export type HouseType = (typeof houseTypes)[number];

export type House = {
  id: number;
  image: string;
  alt: string;
  name: string;
  tagline: string;
  price: number;
  type: HouseType;
  area: string;
  floors: number;
  beds: number;
  baths: number;
};

const base = { name: "Serenity Town", tagline: "Luxury Modern Living", price: 340000, area: "350 m²", floors: 2, beds: 4, baths: 3 };

export const housesHeading = {
  title: ["Explore our", "Premier Houses"],
  text: "Each listing offers unique features, exceptional quality, and prime locations, ensuring an exclusive living experience.",
};

export const houses: House[] = [
  { ...base, id: 1, image: "/images/house-1.webp", alt: "Black single-storey gabled house at dusk", type: "House", floors: 1 },
  { ...base, id: 2, image: "/images/house-2.webp", alt: "Cream brick two-storey family house", type: "Residential" },
  { ...base, id: 3, image: "/images/house-3.webp", alt: "Brick house with a steep gable at sunset", type: "House" },
  { ...base, id: 4, image: "/images/house-4.webp", alt: "Barn-style house with a glazed gable", type: "City" },
  { ...base, id: 5, image: "/images/house-5.webp", alt: "Modern two-storey house with charcoal cladding", type: "City" },
  { ...base, id: 6, image: "/images/house-6.webp", alt: "White farmhouse with two pointed gables", type: "Residential" },
];

export const offer = {
  title: ["See What we offer", "and how it work"],
  text: "Each listing offers unique features, exceptional quality, and prime locations",
  // Bar heights in percent, measured from the reference.
  cards: [
    { label: "Total visitors", value: "19%", bars: [87, 75, 57, 69, 82, 61, 55, 87, 73, 83] },
    { label: "Conversion rate", value: "$820,000", bars: [87, 72, 98, 77, 36, 70, 87, 100, 57, 82] },
    { label: "Average CPR", value: "14%", bars: [78, 85, 71, 63, 78, 65, 88, 69, 98, 57] },
  ],
};

export const agents = [
  { name: "James Mitchell", role: "Real estate agent", reviews: "5.0 (200 reviews)", stars: 3, image: "/images/agent-1.webp", phone: "+1-555-0100" },
  { name: "Olivia Barnes", role: "Real estate agent", reviews: "5.0 (200 reviews)", stars: 3, image: "/images/agent-2.webp", phone: "+1-555-0101" },
  { name: "Daniel Carter", role: "Real estate agent", reviews: "5.0 (200 reviews)", stars: 4, image: "/images/agent-3.webp", phone: "+1-555-0102" },
];

export const cta = {
  title: ["Ready to Make Your Dream", "Property a Reality?"],
  text: "Explore a curated selection of properties that align with your vision and goals.",
  button: "Get Started",
};

export const footer = [
  { title: "Quick Links", links: ["Home", "About Us", "Our Team", "Contact Us", "Investment", "Portfolio"] },
  { title: "Company", links: ["How we work", "Capital", "Terms & Agreement", "Privacy Policy"] },
  { title: "Support", links: ["FAQs", "Support Centre", "Contact Us"] },
  { title: "Movement", links: ["What's Real Estate", "Support"] },
];
