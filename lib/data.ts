export type SignatureShake = {
  id: string;
  name: string;
  tag: string;
  protein: number;
  calories: number;
  carbs: number;
  fat: number;
  price: number;
  description: string;
  series: "Mass" | "Lean" | "Recovery" | "Signature";
};

export const SIGNATURE_SHAKES: SignatureShake[] = [
  {
    id: "beast",
    name: "The Beast",
    tag: "Power",
    protein: 45,
    calories: 620,
    carbs: 58,
    fat: 14,
    price: 11.5,
    description: "Triple whey blend, creatine, peanut butter, oats. For the heaviest sets of the week.",
    series: "Signature",
  },
  {
    id: "lean-machine",
    name: "Lean Machine",
    tag: "Cut",
    protein: 35,
    calories: 280,
    carbs: 12,
    fat: 4,
    price: 9.5,
    description: "Clear whey isolate, water base, mango. Light, sharp, zero compromise.",
    series: "Lean",
  },
  {
    id: "mass-builder",
    name: "Mass Builder",
    tag: "Bulk",
    protein: 55,
    calories: 880,
    carbs: 110,
    fat: 18,
    price: 13.5,
    description: "Casein + whey concentrate, banana, oats, almond butter, cocoa.",
    series: "Mass",
  },
  {
    id: "athlete-recovery",
    name: "Athlete Recovery",
    tag: "Restore",
    protein: 40,
    calories: 420,
    carbs: 44,
    fat: 8,
    price: 10.5,
    description: "Whey isolate, tart cherry, BCAA, electrolytes, chia. Post-session ritual.",
    series: "Recovery",
  },
];

export type Ingredient = {
  id: string;
  name: string;
  protein?: number;
  calories?: number;
  price?: number;
  note?: string;
};

export const PROTEINS: Ingredient[] = [
  { id: "whey-isolate", name: "Whey Isolate", protein: 30, calories: 130, price: 6.5, note: "Lean • Fast-absorbing" },
  { id: "whey-concentrate", name: "Whey Concentrate", protein: 25, calories: 150, price: 6.0, note: "Creamy • Classic" },
  { id: "casein", name: "Casein", protein: 28, calories: 140, price: 6.5, note: "Slow-release • Overnight" },
  { id: "vegan", name: "Vegan Blend", protein: 24, calories: 145, price: 6.5, note: "Pea + Rice • Dairy-free" },
];

export const BASES: Ingredient[] = [
  { id: "water", name: "Water", calories: 0, price: 0, note: "Cleanest macros" },
  { id: "milk", name: "Whole Milk", calories: 150, price: 1.0, note: "Rich + creamy" },
  { id: "almond", name: "Almond Milk", calories: 40, price: 1.0, note: "Light, nutty" },
  { id: "oat", name: "Oat Milk", calories: 120, price: 1.25, note: "Smooth, modern" },
];

export const FLAVORS: Ingredient[] = [
  { id: "chocolate", name: "Chocolate", price: 1.0 },
  { id: "vanilla", name: "Vanilla", price: 1.0 },
  { id: "cookies", name: "Cookies & Cream", price: 1.0 },
  { id: "strawberry", name: "Strawberry", price: 1.0 },
  { id: "salted-caramel", name: "Salted Caramel", price: 1.0 },
  { id: "mango", name: "Mango", price: 1.0 },
];

export const BOOSTERS: Ingredient[] = [
  { id: "creatine", name: "Creatine", protein: 0, calories: 5, price: 1.5, note: "5g monohydrate" },
  { id: "peanut-butter", name: "Peanut Butter", protein: 4, calories: 95, price: 0.75, note: "Natural" },
  { id: "oats", name: "Oats", protein: 5, calories: 150, price: 0.75, note: "Slow carbs" },
  { id: "banana", name: "Banana", protein: 1, calories: 100, price: 0.75, note: "Potassium boost" },
  { id: "chia", name: "Chia Seeds", protein: 2, calories: 60, price: 0.75, note: "Omega-3" },
  { id: "coffee", name: "Coffee Shot", protein: 0, calories: 5, price: 1.5, note: "Espresso pull" },
  { id: "almonds", name: "Almonds", protein: 4, calories: 80, price: 0.75, note: "Crunch + fat" },
  { id: "bcaa", name: "BCAA", protein: 5, calories: 20, price: 1.5, note: "Recovery" },
];

export const MENU_CATEGORIES = [
  { id: "signature", label: "Signature Shakes" },
  { id: "byo", label: "Build Your Own" },
  { id: "recovery", label: "Recovery Series" },
  { id: "lean", label: "Lean Series" },
  { id: "mass", label: "Mass Gainer Series" },
];

export type MenuItem = SignatureShake & { categoryId: string };

export const MENU_ITEMS: MenuItem[] = [
  ...SIGNATURE_SHAKES.map((s) => ({ ...s, categoryId: "signature" })),
  {
    id: "byo-base",
    name: "Build Your Own",
    tag: "Custom",
    protein: 0,
    calories: 0,
    carbs: 0,
    fat: 0,
    price: 8.5,
    description: "Start from a clean base. Pick protein, liquid, flavor, boosters.",
    series: "Signature",
    categoryId: "byo",
  },
  {
    id: "rec-tart-cherry",
    name: "Tart Cherry Reset",
    tag: "Recovery",
    protein: 35,
    calories: 320,
    carbs: 36,
    fat: 4,
    price: 10.5,
    description: "Tart cherry, BCAA, electrolytes, vanilla isolate.",
    series: "Recovery",
    categoryId: "recovery",
  },
  {
    id: "rec-collagen",
    name: "Collagen Restore",
    tag: "Recovery",
    protein: 32,
    calories: 280,
    carbs: 22,
    fat: 5,
    price: 10.5,
    description: "Marine collagen, vanilla isolate, oat milk, honey.",
    series: "Recovery",
    categoryId: "recovery",
  },
  {
    id: "lean-clear-citrus",
    name: "Clear Citrus",
    tag: "Lean",
    protein: 30,
    calories: 140,
    carbs: 4,
    fat: 0,
    price: 9.5,
    description: "Clear whey isolate, lemon-lime, electrolytes. Like juice, not a shake.",
    series: "Lean",
    categoryId: "lean",
  },
  {
    id: "lean-cold-brew",
    name: "Cold Brew Cut",
    tag: "Lean",
    protein: 32,
    calories: 180,
    carbs: 8,
    fat: 3,
    price: 10.5,
    description: "Cold brew, vanilla isolate, almond milk, cinnamon.",
    series: "Lean",
    categoryId: "lean",
  },
  {
    id: "mass-cookies",
    name: "Mass Cookies",
    tag: "Mass",
    protein: 50,
    calories: 780,
    carbs: 92,
    fat: 16,
    price: 12.5,
    description: "Cookies & cream, oats, peanut butter, whey concentrate, whole milk.",
    series: "Mass",
    categoryId: "mass",
  },
  {
    id: "mass-banana-pb",
    name: "PB Banana Mass",
    tag: "Mass",
    protein: 52,
    calories: 820,
    carbs: 98,
    fat: 18,
    price: 12.5,
    description: "Banana, peanut butter, oats, casein + whey, whole milk.",
    series: "Mass",
    categoryId: "mass",
  },
];

export const LOCATIONS = [
  {
    id: "soho",
    name: "WheyLab SoHo",
    address: "112 Spring St, New York, NY",
    hours: "Mon–Fri 6:00–22:00 · Sat–Sun 8:00–20:00",
    phone: "+1 (212) 555-0142",
  },
  {
    id: "venice",
    name: "WheyLab Venice",
    address: "1430 Abbot Kinney Blvd, Venice, CA",
    hours: "Mon–Sun 6:00–21:00",
    phone: "+1 (310) 555-0188",
  },
  {
    id: "shoreditch",
    name: "WheyLab Shoreditch",
    address: "84 Curtain Rd, London EC2A",
    hours: "Mon–Fri 6:30–21:30 · Sat–Sun 8:00–20:00",
    phone: "+44 20 7946 0231",
  },
  {
    id: "dubai",
    name: "WheyLab DIFC",
    address: "Gate Village 4, DIFC, Dubai",
    hours: "Daily 6:00–23:00",
    phone: "+971 4 555 0112",
  },
];

export const TESTIMONIALS = [
  {
    quote: "I stopped meal-prepping protein. WheyLab dialed in 220g/day across four shakes I actually look forward to.",
    name: "Maya R.",
    role: "Hybrid athlete · Brooklyn",
  },
  {
    quote: "The clear whey isolate is the cleanest post-lift I've had. Tastes like juice. Doesn't sit heavy.",
    name: "Jordan K.",
    role: "CrossFit L2 · Venice",
  },
  {
    quote: "I run on macros. Their builder lets me pull a 50g shake under 400 cals in 90 seconds. That's the entire bar.",
    name: "Priya S.",
    role: "Marathoner · London",
  },
  {
    quote: "It feels like an Apple Store for protein. The product is the experience.",
    name: "Ahmed N.",
    role: "Trainer · Dubai",
  },
];
