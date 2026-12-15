// Business details used across every page, plus the LocalBusiness schema.
export const BUSINESS = {
  name: "Kruger Co. Weddings & Portraits",
  shortName: "Kruger Co.",
  parent: { name: "Kruger Co. Productions", url: "https://krugercoproductions.com" },
  owner: "Lane Kruger",
  phone: "641-231-4804",
  phoneHref: "tel:+16412314804",
  email: "Lane@krugercoproductions.com",
  city: "Mason City",
  region: "IA",
  geo: { lat: 43.1536, lng: -93.201 },
  // Lane's existing Unscripted booking portal (same link as krugercoproductions.com).
  bookUrl: "https://unscriptedphotographers.com/b/cNA2dXOZ1hfXWV",
  instagram: "https://www.instagram.com/krugercoproductions",
  unscripted: "https://unscriptedphotographers.com/krugercoproductionsllc",
  areaServed: [
    "Mason City", "Clear Lake", "Forest City", "Charles City", "Garner", "Britt", "Osage",
    "Decorah", "Cedar Falls", "Waterloo", "Waverly", "North Iowa", "Iowa",
  ],
};

export const NAV = [
  { href: "/weddings", label: "Weddings" },
  { href: "/featured", label: "Real Weddings" },
  { href: "/investment", label: "Pricing" },
  { href: "/portraits", label: "Portraits" },
  { href: "/seniors-families", label: "Seniors & Families" },
  { href: "/about", label: "About" },
];
