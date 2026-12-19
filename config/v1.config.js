// ============================================================================
// DO NOT REMOVE THIS COMMENT
// Version: 5.1.0
//
// This file is the single source of truth for all site content (V1 template).
// Components import from here instead of hardcoding text/links, so edit
// values below to update the live site — no component code changes needed.
//
// Image fields (e.g. heroConfig.backgroundImage, servicesConfig.cards[].image):
// - Leave as an empty string '' to keep the current design (gradient / no photo).
// - Paste an image URL to display that photo instead.
// ============================================================================


export const siteConfig = {
  businessName: "Izzy's Plumbing",
  tagline: 'Licensed Master Plumber — 30+ Years of Experience',
  description:
    "Izzy's Plumbing provides professional residential and commercial plumbing services in San Antonio, TX.",
  subdomain: 'izzysplumbing',
  url: 'https://izzysplumbing.mybizsolutions.us',
  parentDomain: 'mybizsolutions.us',
  schemaType: 'Plumber',
  keywords: [
    'plumbing services',
    'residential plumbing',
    'commercial plumbing',
    'San Antonio plumber',
    'drain cleaning',
    'water heater repair',
    'leak detection',
    'gas line services',
    'sewer line repair',
    'licensed master plumber San Antonio',
  ],
  themeColor: '#f97316',
  backgroundColor: '#0d1117',
  googleVerification: '',
  bingVerification: '',
}

export const logoConfig = {
  part1: "IZZY'S",
  part2: 'PLUMBING',
}

export const navConfig = {
  links: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: {
    label: 'Request Service',
    href: '#contact',
  },
}

export const heroConfig = {
  backgroundImage: 'https://cdn.pixabay.com/photo/2023/04/24/09/15/ai-generated-7947637_1280.jpg',
  h1: ['PROFESSIONAL', 'PLUMBING', 'DONE RIGHT'],
  subtext:
    'Reliable residential and commercial plumbing services backed by over 30 years of experience, quality workmanship, and honest service.',
  primaryCta: {
    label: 'Request Service',
    href: '#contact',
  },
  secondaryCta: {
    label: 'Our Services',
    href: '#services',
  },
  stats: [
    { value: '30+', label: 'Years Experience' },
    { value: 'RMP #38782', label: 'Licensed Master Plumber' },
    { value: '100%', label: 'Fully Insured' },
  ],
}

export const servicesConfig = {
  label: 'WHAT WE DO',
  title: 'Our Plumbing Services',
  cards: [
    {
      image: 'https://cdn.prod.website-files.com/60085ab794a5304e9c4e73d6/69247da64f8c8939afc34697_ai_leak_1.webp',
      title: 'Leak Detection & Repair',
      desc: 'Professional slab leak detection, pinhole leak repairs, and water line leak solutions.',
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoXAB0uLy8GQ5BKj06evjqS4O3Ysf5D-Y0K9LKXRzNLA&s=10',
      title: 'Water Heater Services',
      desc: 'Tank and tankless water heater repairs, replacements, and installations.',
    },
    {
      image: 'https://t4.ftcdn.net/jpg/21/00/44/63/360_F_2100446389_GAHZokhGDbeilRB4CjDL1SNQK34XzKmH.jpg',
      title: 'Drain Cleaning & Sewer',
      desc: 'Drain cleaning, sewer line repairs, hydro-jetting, and camera inspections.',
    },
    {
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJatAj4JyoN2z7QFV2rrJ8BPh14KobXRvf3uLhMM32dA&s',
      title: 'Fixtures & Plumbing Repairs',
      desc: 'Faucet, toilet, shower valve, garbage disposal, and plumbing fixture repairs.',
    },
    {
      image: 'https://media.istockphoto.com/id/2194013841/photo/yellow-metal-pipes-and-valves-showcase-a-gas-pipeline-connection-within-an-industrial.jpg?s=612x612&w=0&k=20&c=0MGex-Lx2bhLCNKTkhoZFGmJ83YrFgzIuQDmWV0mFWQ=',
      title: 'Gas Lines & Repiping',
      desc: 'Gas line installation, leak testing, whole-house PEX repiping, and plumbing upgrades.',
    },
    {
      image: 'https://media.istockphoto.com/id/1396869659/photo/home-construction-with-hot-and-cold-blue-and-red-pex-pipe-layout-in-pipes-new-bathtub-house.jpg?s=612x612&w=0&k=20&c=pKmNVHDr8GMIWOyw3B0FvXbbaONKD5KwGvs79D5oIOI=',
      title: 'New Construction Plumbing',
      desc: 'Residential and commercial plumbing for new construction, additions, and finish-outs.',
    },
  ],
}

export const bizSolutionsConfig = {
  url: 'https://mybizsolutions.us/biz/izzys-plumbing',
  name: 'MyBizSolutions',
  label: 'BizSolutions Partner',
}

export const mainwebsiteConfig = {
  url: 'https://izzysplumbingsa.com/',
  name: "Izzy's Plumbing",
  label: 'Official Website',
}

export const aboutConfig = {
  label: 'WHY CHOOSE US',
  h2: ['Experience You Trust,', 'Quality You Deserve'],
  desc:
    "With over 30 years of plumbing experience, Israel Velazquez brings dependable service, honest pricing, and quality workmanship to homes and businesses throughout San Antonio. When you call, you deal directly with Izzy.",
  checklist: [
    'Licensed Texas Master Plumber',
    'Fully insured',
    'Over 30 years of experience',
    'Written pricing before work begins',
  ],
  founder: {
    emoji: '🔧',
    name: 'Israel Velazquez',
    role: "Owner & Master Plumber — Izzy",
    quote:
      '"I show up when I say I will, find the actual problem, and stand behind my work."',
  },
}

export const contactConfig = {
  label: 'REACH US',
  h2: ['CONTACT', '& REQUEST SERVICE'],
  phone: '(210) 849-7184',
  email: 'izzy@izzysplumbingsa.com',
  address: 'San Antonio, TX 78221',
  mapsUrl: 'https://maps.google.com/?q=San+Antonio,+TX+78221',
  primaryCta: {
    label: 'Call Now',
    href: 'tel:+12108497184',
  },
  secondaryCta: {
    label: 'Get Directions',
    href: 'https://maps.google.com/?q=San+Antonio,+TX+78221',
  },
}

export const footerConfig = {
  links: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: "© 2026 Izzy's Plumbing. All rights reserved.",
}
