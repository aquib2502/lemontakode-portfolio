// Single source of truth for site-wide facts.
// TODO(owner): confirm the public contact details below before launch.
export const SITE = {
  name: "LemontaKode",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lemontakode.com",
  description:
    "LemontaKode builds custom software and intelligent systems that take repetitive work off your hands, simplify complex processes, and make everyday life easier.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@lemontakode.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  // TODO(owner): set these in .env.local — links render only when a real URL is provided.
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
};

export const NAV = [
  { href: "/what-we-do", label: "What We Do" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about-us", label: "About Us" },
];

export const ENQUIRY_TYPES = [
  { value: "automate-processes", label: "Automate my business processes", hint: "Cut repetitive, manual work" },
  { value: "custom-business-software", label: "Build custom business software", hint: "A system shaped around how you operate" },
  { value: "web-or-mobile-app", label: "Build a website or mobile app", hint: "For customers, teams, or users" },
  { value: "ai-solution", label: "Explore an AI-powered solution", hint: "Only where it genuinely helps" },
  { value: "personal-tool", label: "Build something for personal use", hint: "A tool made around your routine" },
  { value: "something-else", label: "Something else", hint: "Tell us what you have in mind" },
];

export const LEAD_STATUSES = ["New", "Contacted", "Qualified", "Proposal Sent", "Converted", "Lost"];
