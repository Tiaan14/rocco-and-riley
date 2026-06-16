// ============================================================
// ROCCO & RILEY — CATERING PACKAGES
// Edit this file to update package details, pricing and best-for info.
// ============================================================

export interface CateringPackage {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  includes: string[];
  price: string; // TODO: replace with actual from-pricing
  minPeople: number; // TODO: confirm with kitchen
  maxPeople: number; // TODO: confirm with kitchen
  image: string; // path under /public/images/packages/
  tags: string[];
  featured?: boolean;
}

export const cateringPackages: CateringPackage[] = [
  {
    id: "boardroom-breakfast",
    name: "The Boardroom Breakfast",
    description:
      "Breakfast wraps, buns, coffee and optional smoothies for morning meetings that need fewer yawns and more focus.",
    bestFor: "Morning meetings, client briefings, MD visits",
    includes: [
      "Choice of breakfast wraps or buns",
      "Coffee for the group (flat whites, cappuccinos, americanos)",
      "Optional smoothies or juice",
      "Optional pastries",
      "Individually packed and labelled",
    ],
    price: "From R XX pp", // TODO
    minPeople: 8,
    maxPeople: 30,
    image: "/images/packages/boardroom-breakfast.jpg",
    tags: ["breakfast", "individually-packed", "coffee"],
    featured: true,
  },
  {
    id: "wrap-meeting",
    name: "The Wrap Meeting",
    description:
      "Fresh wholewheat wraps with Rocco & Riley's most popular fillings. Easy to eat, easy to label, hard to complain about.",
    bestFor: "Boardroom lunches, working lunches, client presentations",
    includes: [
      "Choice of wrap fillings (minimum 2 options)",
      "Individually packed and labelled",
      "Dietary labels clearly marked",
      "Napkins and packaging included",
    ],
    price: "From R XX pp",
    minPeople: 10,
    maxPeople: 60,
    image: "/images/packages/wrap-meeting.jpg",
    tags: ["lunch", "individually-packed"],
    featured: true,
  },
  {
    id: "bowl-briefing",
    name: "The Bowl Briefing",
    description:
      "Grain bowls with greens, protein and proper toppings. Comfortably conscious without making lunch sad.",
    bestFor: "Health-conscious teams, wellness days, exec lunches",
    includes: [
      "Grain base (lentils, quinoa, bulgur wheat, barley)",
      "Choice of protein",
      "Fresh toppings and dressings",
      "Individually packed and labelled",
    ],
    price: "From R XX pp",
    minPeople: 10,
    maxPeople: 50,
    image: "/images/packages/bowl-briefing.jpg",
    tags: ["lunch", "individually-packed", "healthy"],
    featured: true,
  },
  {
    id: "bagel-drop",
    name: "The Bagel Drop",
    description:
      "Loaded bagels for breakfast or lunch. Simple, generous and office-safe.",
    bestFor: "Late morning meetings, casual lunches, Fridays",
    includes: [
      "Choice of bagel fillings",
      "Individually wrapped",
      "Napkins included",
    ],
    price: "From R XX pp",
    minPeople: 8,
    maxPeople: 40,
    image: "/images/packages/bagel-drop.jpg",
    tags: ["breakfast", "lunch", "individually-packed"],
  },
  {
    id: "training-day-table",
    name: "The Training Day Table",
    description:
      "A mixed spread of wraps, sandwiches, bowls, coffee and drinks for longer sessions. People need to eat to learn.",
    bestFor: "Full-day training, workshops, induction days, team days",
    includes: [
      "Mixed wraps and sandwiches",
      "Bowl or salad options",
      "Morning coffee and tea",
      "Afternoon drinks",
      "Individually packed or shared — your choice",
    ],
    price: "From R XX pp",
    minPeople: 15,
    maxPeople: 80,
    image: "/images/packages/training-day-table.jpg",
    tags: ["lunch", "breakfast", "coffee", "full-day"],
    featured: true,
  },
  {
    id: "friday-burger-situation",
    name: "The Friday Burger Situation",
    description:
      "Burgers, fries and the necessary morale correction. A standing order for teams who have earned it.",
    bestFor: "Fridays, end-of-month, staff appreciation, team celebrations",
    includes: [
      "Choice of burger (beef or chicken)",
      "Fries or sweet potato fries",
      "Condiments and packaging",
      "Optional drinks upgrade",
    ],
    price: "From R XX pp",
    minPeople: 10,
    maxPeople: 50,
    image: "/images/packages/friday-burgers.jpg",
    tags: ["lunch", "burgers", "team-lunch"],
    featured: true,
  },
  {
    id: "coffee-pastry-run",
    name: "Coffee & Pastry Run",
    description:
      "Coffee, hot drinks and baked goods for early starts, client meetings and staffrooms. The lowest-effort, highest-impact catering decision.",
    bestFor: "Early morning meetings, client arrivals, staffroom treats",
    includes: [
      "Group coffee order (flat whites, cappuccinos, americanos, etc.)",
      "Selection of pastries",
      "Hot chocolate and alternative drinks available",
      "Delivered ready to serve",
    ],
    price: "From R XX pp",
    minPeople: 6,
    maxPeople: 40,
    image: "/images/packages/coffee-pastry-run.jpg",
    tags: ["breakfast", "coffee"],
  },
  {
    id: "comfortably-conscious-lunch",
    name: "The Comfortably Conscious Lunch",
    description:
      "A balanced mix of salads, bowls, wraps and vegetarian-friendly options. Fresh, filling and unlikely to cause any dietary arguments.",
    bestFor: "Mixed teams, health-focused offices, vegetarian-friendly drops",
    includes: [
      "Salad and bowl options",
      "Wrap selection including vegetarian builds",
      "Clearly labelled dietary info",
      "Individually packed",
    ],
    price: "From R XX pp",
    minPeople: 10,
    maxPeople: 60,
    image: "/images/packages/conscious-lunch.jpg",
    tags: ["lunch", "vegetarian-friendly", "individually-packed"],
  },
];
