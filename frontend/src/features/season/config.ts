/**
 * New Year 2027 theme. It is live from deploy until `SEASON_END`, then switches
 * itself off. To remove it for good, delete `features/season` and its imports.
 */
export const SEASON_ID = "new-year";
export const SEASON_YEAR = 2027;

/** 1 Jan 2027, 00:00 IST. */
export const MIDNIGHT_MS = Date.UTC(2026, 11, 31, 18, 30, 0);

/** 7 Jan 2027, 23:59:59 IST. */
export const SEASON_END_MS = Date.UTC(2027, 0, 7, 18, 29, 59);

/** `?season=new-year` forces the theme on, `?season=off` forces it off. */
export const SEASON_PARAM = "season";

export const EFFECTS_STORAGE_KEY = "fk_season_effects";

/** Golds and oranges. White vanishes on the navbar, and black looks like specks on its text. */
export const CONFETTI_COLORS = ["#FF9800", "#FFC107", "#F5C542", "#FFB74D", "#F57C00"];

/** Home band fireworks. The engine cycles through exactly four. */
export const FIREWORK_COLORS = ["#FF9800", "#FFC107", "#FF6D00", "#FFD54F"];

export const GOALS_2027 = [
  {
    id: "lose-fat",
    label: "Lose fat",
    blurb: "Find your daily calorie deficit",
    href: "/calorie-deficit-calculator",
  },
  {
    id: "build-muscle",
    label: "Build muscle",
    blurb: "See how much protein you need",
    href: "/protein-calculator",
  },
  {
    id: "eat-better",
    label: "Eat better",
    blurb: "Compare calories and protein in Indian foods",
    href: "/foods/indian",
  },
] as const;
