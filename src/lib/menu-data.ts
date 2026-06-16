// ============================================================
// ROCCO & RILEY — MENU DATA
// Edit this file to update menu items, prices and descriptions.
// ============================================================

export type DietaryTag =
  | "vegetarian"
  | "vegan"
  | "contains-dairy"
  | "contains-gluten"
  | "high-protein"
  | "breakfast"
  | "hot"
  | "cold"
  | "individually-packed"
  | "dairy-free";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: DietaryTag[];
  price: string; // TODO: replace "From R XX pp" with actual pricing
  minQty: number; // TODO: confirm minimum order quantities with kitchen
  image: string; // path under /public/images/menu/
}

export interface MenuCategory {
  id: string;
  label: string;
  description?: string;
  items: MenuItem[];
}

// ── 1. BREAKFAST ─────────────────────────────────────────────
const breakfast: MenuCategory = {
  id: "breakfast",
  label: "Breakfast Catering",
  description:
    "Start the meeting with coffee and breakfast and suddenly everyone has fewer opinions.",
  items: [
    {
      id: "boss-brekkie-wrap",
      name: "Boss Breakfast Bun / Wrap Pack",
      description:
        "Egg, bacon, cheese and choice of bun or wholewheat wrap. Office-safe and surprisingly filling.",
      category: "breakfast",
      tags: ["breakfast", "contains-dairy", "contains-gluten", "individually-packed"],
      price: "From R XX pp", // TODO
      minQty: 8, // TODO
      image: "/images/menu/boss-brekkie-wrap.jpg",
    },
    {
      id: "egg-cheese-pack",
      name: "Egg & Cheese Breakfast Pack",
      description: "Scrambled or fried egg with melted cheddar on a toasted roll.",
      category: "breakfast",
      tags: ["breakfast", "vegetarian", "contains-dairy", "contains-gluten", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/egg-cheese-pack.jpg",
    },
    {
      id: "avo-egg-toast",
      name: "Avo & Egg Toast Pack",
      description: "Smashed avo, poached egg and a squeeze of lemon on thick-cut toast.",
      category: "breakfast",
      tags: ["breakfast", "vegetarian", "contains-gluten", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/avo-egg-toast.jpg",
    },
    {
      id: "classic-brekkie-box",
      name: "Classic Breakfast Box",
      description:
        "Egg, bacon, tomato, toast and a smile. The full spread in a neat individual box.",
      category: "breakfast",
      tags: ["breakfast", "contains-dairy", "contains-gluten", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/classic-brekkie-box.jpg",
    },
    {
      id: "banting-bowl",
      name: "Banting Breakfast Bowl",
      description:
        "Eggs, bacon, avo, cherry tomatoes and greens. No bread, no regrets.",
      category: "breakfast",
      tags: ["breakfast", "high-protein", "dairy-free", "cold"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/banting-bowl.jpg",
    },
    {
      id: "coffee-pastry-pack",
      name: "Coffee & Breakfast Pastry Pack",
      description:
        "A selection of freshly baked pastries paired with your coffee order. The most popular way to start a meeting.",
      category: "breakfast",
      tags: ["breakfast", "contains-dairy", "contains-gluten"],
      price: "From R XX pp",
      minQty: 6,
      image: "/images/menu/coffee-pastry-pack.jpg",
    },
  ],
};

// ── 2. WRAPS, SALADS & BOWLS ─────────────────────────────────
const wrapsAndBowls: MenuCategory = {
  id: "wraps-salads-bowls",
  label: "Wraps, Salads & Bowls",
  description:
    "The Rocco & Riley base system. Choose your format — wrap, salad or bowl — and pick your build. Individually packed, labelled and ready to serve.",
  items: [
    {
      id: "clean-build",
      name: "The Clean",
      description:
        "Hummus, basil & sundried tomato pesto, greens, avo, feta and beetroot. Vegetarian and quietly excellent.",
      category: "wraps-salads-bowls",
      tags: ["vegetarian", "contains-dairy", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/clean-build.jpg",
    },
    {
      id: "crunchy-sweet-chilli",
      name: "Crunchy Sweet Chilli",
      description:
        "Crunchy chicken, greens, sweet chilli, mayo and feta. The one that disappears first.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/crunchy-sweet-chilli.jpg",
    },
    {
      id: "rr-classic",
      name: "The R&R",
      description:
        "Grilled chicken, honey mustard mayo, greens, avo and feta. The house favourite, for good reason.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/rr-classic.jpg",
    },
    {
      id: "baconator",
      name: "The Baconator",
      description: "Bacon, paprika mayo, greens, avo and feta. No apology needed.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/baconator.jpg",
    },
    {
      id: "flying-high",
      name: "Flying High",
      description:
        "Hot honey chicken or beef, sweet potato, feta and coleslaw. Warm, slightly sweet, completely reliable.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/flying-high.jpg",
    },
    {
      id: "meltdown",
      name: "The Meltdown",
      description:
        "Chicken or beef, peppers, corn, black beans, cheddar, caramelised onion and spinach. Big flavour, organised packaging.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/meltdown.jpg",
    },
    {
      id: "tex-mex",
      name: "Tex Mex",
      description:
        "Chicken, beef or sweet potato, black beans, avo, cheddar, corn, red onion and relish.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/tex-mex.jpg",
    },
    {
      id: "curry-burrito",
      name: "Curry Me Burrito",
      description:
        "Chicken or beef in a mild creamy curry sauce, served on grains with spinach.",
      category: "wraps-salads-bowls",
      tags: ["contains-dairy", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/curry-burrito.jpg",
    },
  ],
};

// ── 3. SANDWICHES, TOASTIES & BAGELS ─────────────────────────
const sandwichesAndBagels: MenuCategory = {
  id: "sandwiches-bagels",
  label: "Sandwiches, Toasties, Manwiches & Bagels",
  description:
    "Classic office food done properly. Individually packed, clearly labelled and genuinely good.",
  items: [
    {
      id: "cheese-tomato-pesto",
      name: "Cheese, Tomato & Basil Pesto",
      description: "Melted cheddar, ripe tomato and basil pesto on toasted bread. A classic that earns its place every time.",
      category: "sandwiches-bagels",
      tags: ["vegetarian", "contains-dairy", "contains-gluten", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/cheese-tomato-pesto.jpg",
    },
    {
      id: "chicken-mayo",
      name: "Chicken Mayo",
      description: "Classic chicken mayo on fresh bread. The meeting crowd-pleaser that never fails.",
      category: "sandwiches-bagels",
      tags: ["contains-gluten", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/chicken-mayo.jpg",
    },
    {
      id: "mince-cheese-onion",
      name: "Mince, Cheese & Caramelised Onion",
      description: "Savoury beef mince, melted cheddar and sweet caramelised onion on toasted bread.",
      category: "sandwiches-bagels",
      tags: ["contains-dairy", "contains-gluten", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/mince-cheese-onion.jpg",
    },
    {
      id: "bacon-cheese-tomato",
      name: "Bacon, Cheese & Tomato",
      description: "Grilled bacon, melted cheddar and fresh tomato. The toastie people actually want.",
      category: "sandwiches-bagels",
      tags: ["contains-dairy", "contains-gluten", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/bacon-cheese-tomato.jpg",
    },
    {
      id: "club-sandwich",
      name: "Club",
      description: "Chicken, bacon, tomato, greens and paprika mayo. Three layers of organisation.",
      category: "sandwiches-bagels",
      tags: ["contains-dairy", "contains-gluten", "high-protein", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/club-sandwich.jpg",
    },
    {
      id: "breakfast-bagel",
      name: "Breakfast Bagel",
      description: "Egg, bacon and cheese on a toasted bagel. Fast, filling and boardroom-safe.",
      category: "sandwiches-bagels",
      tags: ["breakfast", "contains-dairy", "contains-gluten", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/breakfast-bagel.jpg",
    },
    {
      id: "avo-cream-cheese-bagel",
      name: "Avo & Cream Cheese Bagel",
      description: "Smashed avo and cream cheese on a toasted bagel. Simple, fresh and reliably good.",
      category: "sandwiches-bagels",
      tags: ["vegetarian", "contains-dairy", "contains-gluten", "cold", "individually-packed"],
      price: "From R XX pp",
      minQty: 8,
      image: "/images/menu/avo-cream-cheese-bagel.jpg",
    },
  ],
};

// ── 4. BURGERS & FRIDAY FOOD ──────────────────────────────────
const burgers: MenuCategory = {
  id: "burgers-friday",
  label: "Burgers & Friday Food",
  description:
    "Necessary morale correction. Best deployed on Fridays. Can also be used to improve difficult Tuesdays.",
  items: [
    {
      id: "classic-cheese-burger",
      name: "Classic Cheese Burger",
      description: "Beef or chicken, cheddar, lettuce, tomato and a proper bun. Unambiguous.",
      category: "burgers-friday",
      tags: ["contains-dairy", "contains-gluten", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/classic-cheese-burger.jpg",
    },
    {
      id: "avo-honey-mustard-burger",
      name: "Avo & Honey Mustard Burger",
      description: "Chicken schnitzel or beef, avo and honey mustard mayo.",
      category: "burgers-friday",
      tags: ["contains-dairy", "contains-gluten", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/avo-honey-mustard-burger.jpg",
    },
    {
      id: "bacon-caramelised-onion-burger",
      name: "Bacon & Caramelised Onion Burger",
      description: "Chicken or beef, streaky bacon and sweet caramelised onion.",
      category: "burgers-friday",
      tags: ["contains-dairy", "contains-gluten", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/bacon-onion-burger.jpg",
    },
    {
      id: "hot-honey-feta-burger",
      name: "Hot Honey, Feta & Coleslaw Burger",
      description: "Chicken or beef, hot honey glaze, feta crumble and creamy coleslaw.",
      category: "burgers-friday",
      tags: ["contains-dairy", "contains-gluten", "high-protein", "hot", "individually-packed"],
      price: "From R XX pp",
      minQty: 10,
      image: "/images/menu/hot-honey-feta-burger.jpg",
    },
  ],
};

// ── 5. COFFEE & HOT DRINKS ────────────────────────────────────
const coffee: MenuCategory = {
  id: "coffee-drinks",
  label: "Coffee & Drinks",
  description:
    "Truth-style specialty coffee and hot drinks for meetings, morning drops and staffroom runs.",
  items: [
    {
      id: "espresso", name: "Espresso", description: "Single or double shot.",
      category: "coffee-drinks", tags: ["dairy-free", "hot"], price: "R XX", minQty: 1, image: "/images/menu/espresso.jpg",
    },
    {
      id: "americano", name: "Americano", description: "Espresso and hot water. The workhorse.",
      category: "coffee-drinks", tags: ["dairy-free", "hot"], price: "R XX", minQty: 1, image: "/images/menu/americano.jpg",
    },
    {
      id: "cortado", name: "Cortado", description: "Equal parts espresso and warm milk. Short and serious.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/cortado.jpg",
    },
    {
      id: "flat-white", name: "Flat White", description: "Microfoam milk and a double ristretto. No froth drama.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/flat-white.jpg",
    },
    {
      id: "cappuccino", name: "Cappuccino", description: "Equal thirds espresso, steamed milk and foam.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/cappuccino.jpg",
    },
    {
      id: "latte", name: "Latte", description: "Espresso with steamed milk. Long, warm, reliable.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/latte.jpg",
    },
    {
      id: "cafe-mocha", name: "Café Mocha", description: "Espresso, chocolate and steamed milk. For meetings that need extra diplomacy.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/cafe-mocha.jpg",
    },
    {
      id: "iced-coffee", name: "Iced Coffee", description: "Cold, caffeinated, summer-ready.",
      category: "coffee-drinks", tags: ["contains-dairy", "cold"], price: "R XX", minQty: 1, image: "/images/menu/iced-coffee.jpg",
    },
    {
      id: "hot-choc", name: "Hot Chocolate", description: "Rich and comforting. For the non-coffee people in the room.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/hot-choc.jpg",
    },
    {
      id: "red-capp", name: "Red Cappuccino", description: "Rooibos-based cappuccino. The South African default.",
      category: "coffee-drinks", tags: ["dairy-free", "hot"], price: "R XX", minQty: 1, image: "/images/menu/red-capp.jpg",
    },
    {
      id: "chai-latte", name: "Chai Latte", description: "Spiced and steamed. Popular in training rooms.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/chai-latte.jpg",
    },
    {
      id: "rooibos-tea", name: "Rooibos / English Tea", description: "Classic. No one ever complains about tea.",
      category: "coffee-drinks", tags: ["dairy-free", "hot"], price: "R XX", minQty: 1, image: "/images/menu/tea.jpg",
    },
    {
      id: "matcha", name: "Matcha Latte", description: "Ceremonial-grade matcha with steamed milk.",
      category: "coffee-drinks", tags: ["contains-dairy", "hot"], price: "R XX", minQty: 1, image: "/images/menu/matcha.jpg",
    },
    {
      id: "strawberry-matcha", name: "Strawberry Matcha", description: "Matcha, strawberry and milk over ice. A very popular choice.",
      category: "coffee-drinks", tags: ["contains-dairy", "cold"], price: "R XX", minQty: 1, image: "/images/menu/strawberry-matcha.jpg",
    },
  ],
};

// ── 6. SMOOTHIES ─────────────────────────────────────────────
const smoothies: MenuCategory = {
  id: "smoothies",
  label: "Smoothies",
  description: "Made fresh. Good for morale. Better than nothing at 8am.",
  items: [
    {
      id: "creamy-green", name: "Creamy Green", description: "Matcha, avo, banana, yoghurt and honey.",
      category: "smoothies", tags: ["vegetarian", "contains-dairy", "cold"], price: "R XX", minQty: 4, image: "/images/menu/creamy-green.jpg",
    },
    {
      id: "very-berry", name: "Very Berry", description: "Strawberry, blueberry, banana, yoghurt and honey.",
      category: "smoothies", tags: ["vegetarian", "contains-dairy", "cold"], price: "R XX", minQty: 4, image: "/images/menu/very-berry.jpg",
    },
    {
      id: "strawberry-banana", name: "Strawberry & Banana", description: "Simple, sweet, always works.",
      category: "smoothies", tags: ["vegetarian", "contains-dairy", "cold"], price: "R XX", minQty: 4, image: "/images/menu/strawberry-banana.jpg",
    },
    {
      id: "tropical", name: "Tropical", description: "Mango, coconut or vanilla, banana, yoghurt and honey.",
      category: "smoothies", tags: ["vegetarian", "contains-dairy", "cold"], price: "R XX", minQty: 4, image: "/images/menu/tropical.jpg",
    },
    {
      id: "pb-cocoa", name: "Peanut Butter Cocoa", description: "Peanut butter, banana, cocoa and milk. Post-meeting approved.",
      category: "smoothies", tags: ["vegetarian", "contains-dairy", "cold", "high-protein"], price: "R XX", minQty: 4, image: "/images/menu/pb-cocoa.jpg",
    },
  ],
};

// ── 7. ADD-ONS ────────────────────────────────────────────────
const addons: MenuCategory = {
  id: "addons",
  label: "Add-ons & Extras",
  description: "Small upgrades. Big difference.",
  items: [
    {
      id: "protein-powder", name: "Protein Powder", description: "Add to any smoothie.",
      category: "addons", tags: ["dairy-free"], price: "+ R XX", minQty: 1, image: "/images/menu/protein-powder.jpg",
    },
    {
      id: "almond-milk", name: "Almond Milk", description: "Dairy-free swap for any drink.",
      category: "addons", tags: ["dairy-free", "vegan"], price: "+ R XX", minQty: 1, image: "/images/menu/almond-milk.jpg",
    },
    {
      id: "oat-milk", name: "Oat Milk", description: "Dairy-free swap for any drink.",
      category: "addons", tags: ["dairy-free", "vegan"], price: "+ R XX", minQty: 1, image: "/images/menu/oat-milk.jpg",
    },
    {
      id: "extra-shot", name: "Extra Espresso Shot", description: "For meetings before 9am.",
      category: "addons", tags: ["dairy-free", "hot"], price: "+ R XX", minQty: 1, image: "/images/menu/extra-shot.jpg",
    },
    {
      id: "side-salad", name: "Side Salad", description: "Greens, cucumber and cherry tomatoes.",
      category: "addons", tags: ["vegan", "dairy-free", "cold"], price: "+ R XX", minQty: 1, image: "/images/menu/side-salad.jpg",
    },
    {
      id: "fries", name: "Fries", description: "Classic golden fries.",
      category: "addons", tags: ["vegan", "dairy-free", "hot"], price: "+ R XX", minQty: 1, image: "/images/menu/fries.jpg",
    },
    {
      id: "sweet-potato-fries", name: "Sweet Potato Fries", description: "The slightly better choice.",
      category: "addons", tags: ["vegan", "dairy-free", "hot"], price: "+ R XX", minQty: 1, image: "/images/menu/sweet-potato-fries.jpg",
    },
    {
      id: "roasted-veg", name: "Roasted Vegetables", description: "Seasonal roasted veg. Good alongside anything.",
      category: "addons", tags: ["vegan", "dairy-free", "hot"], price: "+ R XX", minQty: 1, image: "/images/menu/roasted-veg.jpg",
    },
  ],
};

export const menuCategories: MenuCategory[] = [
  breakfast,
  wrapsAndBowls,
  sandwichesAndBagels,
  burgers,
  coffee,
  smoothies,
  addons,
];
