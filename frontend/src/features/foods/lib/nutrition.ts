import type { FoodServing, FoodSummary } from "@/features/foods/types";

export type Nutrients = { kcal: number; proteinG: number; carbsG: number; fatG: number; fiberG: number };

/** Scale per-100 g values to a gram amount, rounded for display. */
export function forGrams(food: Pick<FoodSummary, keyof Nutrients>, grams: number): Nutrients {
  const k = grams / 100;
  const r1 = (v: number) => Math.round(v * k * 10) / 10;
  return {
    kcal: Math.round(food.kcal * k),
    proteinG: r1(food.proteinG),
    carbsG: r1(food.carbsG),
    fatG: r1(food.fatG),
    fiberG: r1(food.fiberG),
  };
}

/** Share of calories from protein / carbs / fat (Atwater 4/4/9), summing to 100. */
export function macroSplit(food: Pick<FoodSummary, "proteinG" | "carbsG" | "fatG">) {
  const p = food.proteinG * 4;
  const c = food.carbsG * 4;
  const f = food.fatG * 9;
  const total = p + c + f;
  if (!total) return { proteinPct: 0, carbsPct: 0, fatPct: 0 };
  const proteinPct = Math.round((p / total) * 100);
  const fatPct = Math.round((f / total) * 100);
  return { proteinPct, carbsPct: Math.max(0, 100 - proteinPct - fatPct), fatPct };
}

/** Grams of protein per 100 kcal — the most useful "protein density" number. */
export function proteinPer100Kcal(food: Pick<FoodSummary, "proteinG" | "kcal">) {
  return food.kcal ? Math.round((food.proteinG / food.kcal) * 1000) / 10 : 0;
}

export function isHighProtein(food: Pick<FoodSummary, "proteinG" | "kcal">) {
  return food.proteinG >= 15 || proteinPer100Kcal(food) >= 10;
}

export function isLowCalorie(food: Pick<FoodSummary, "kcal">) {
  return food.kcal <= 60;
}

/** "Rajma (Red Kidney Beans)" → "Rajma". */
export function shortName(name: string) {
  return name.replace(/\s*\(.*\)\s*$/, "").trim();
}

/**
 * "1 medium roti (30 g atta)" → "Roti", "1 egg white (≈30 g)" → "Egg White",
 * "1 katori cooked dal (…)" → "Katori"; falls back to "Serving".
 */
export function servingNoun(serving: FoodServing | null | undefined) {
  const grams = serving?.label.match(/^(\d+) g\b/);
  if (grams && grams[1] !== "100") return `${grams[1]} g`;
  const m = serving?.label.match(/^1 (?:small |medium |large |big )?([^(]+?)\s*(?:\(|$)/i);
  if (!m) return "Serving";
  const words = m[1].split(/\s+/).filter((w) => /^[a-z]+$/i.test(w));
  if (!words.length) return "Serving";
  const picked = words.length <= 2 && words.length === m[1].split(/\s+/).length ? words : words.slice(0, 1);
  return picked.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
}

export function formatG(v: number) {
  return `${Number.isInteger(v) ? v : v.toFixed(1)} g`;
}

/** Plain-language goal notes computed from the numbers, not opinions. */
export function goalNotes(food: FoodSummary): { weightLoss: string; muscle: string } {
  const density = proteinPer100Kcal(food);
  const name = shortName(food.name);
  const serving = food.defaultServing;
  const servingKcal = serving ? forGrams(food, serving.grams).kcal : null;

  let weightLoss: string;
  if (food.kcal <= 60) {
    weightLoss = `${name} is low in calories (${food.kcal} kcal per 100 g), so it adds volume to meals without adding much energy.`;
  } else if (food.kcal >= 450) {
    weightLoss = `${name} is energy-dense (${food.kcal} kcal per 100 g). It can fit a weight-loss diet, but measure portions — small amounts add up quickly.`;
  } else if (food.fiberG >= 8 || density >= 7) {
    weightLoss = `${name} is filling for its calories thanks to its ${food.fiberG >= 8 ? "fibre" : "protein"}${servingKcal != null ? ` (${serving!.label}: about ${servingKcal} kcal)` : ""}. A good fit for a calorie deficit in normal portions.`;
  } else {
    weightLoss = `${name} fits a weight-loss diet in measured portions${servingKcal != null ? ` (${serving!.label}: about ${servingKcal} kcal)` : ""}. Total daily calories matter more than any single food.`;
  }

  let muscle: string;
  if (density >= 10) {
    muscle = `Excellent protein for the calories: about ${density} g of protein per 100 kcal. A strong choice when you're trying to hit a daily protein target.`;
  } else if (density >= 5) {
    muscle = `A useful protein source with about ${density} g of protein per 100 kcal. Combine it with other protein foods across the day.`;
  } else {
    muscle = `Not a significant protein source (${density} g per 100 kcal). Pair it with dal, paneer, eggs, curd or meat to reach your protein target.`;
  }
  return { weightLoss, muscle };
}

type FoodWithServings = FoodSummary & { servings?: FoodServing[] };

function servingMacros(food: FoodWithServings) {
  const s = food.defaultServing ?? food.servings?.[0];
  if (!s) return null;
  return { serving: s, nutrients: forGrams(food, s.grams) };
}

function isDryBasis(basisLabel: string) {
  return /\b(dry|uncooked|raw)\b/i.test(basisLabel);
}

/** 2–3 paragraphs on practical portions for fat loss vs muscle, using this food's numbers. */
export function portionGuide(food: FoodWithServings): string[] {
  const name = shortName(food.name);
  const sm = servingMacros(food);
  const density = proteinPer100Kcal(food);
  const split = macroSplit(food);
  const paragraphs: string[] = [];

  if (sm) {
    const { serving, nutrients } = sm;
    const noun = servingNoun(serving).toLowerCase();
    paragraphs.push(
      `A typical portion of ${name} is ${serving.label.toLowerCase()}, which works out to about ${nutrients.kcal} kcal and ${formatG(nutrients.proteinG)} protein on the numbers we show. In a full Indian lunch or dinner (often roughly 400–700 kcal for the plate, before extras like chutney), that ${noun} can be a side, a main, or just part of a combo — depending on what else you add (roti, rice, oil, curd).`,
    );
  } else {
    paragraphs.push(
      `${name} is listed per 100 g (${food.basisLabel}). For planning, pick a gram amount you actually eat, then scale: 100 g is about ${food.kcal} kcal and ${formatG(food.proteinG)} protein.`,
    );
  }

  if (food.kcal >= 400) {
    const halfKcal = Math.round(food.kcal / 2);
    paragraphs.push(
      `For fat loss, energy density matters: ${name} packs ${food.kcal} kcal per 100 g, so smaller weighed portions keep calories predictable. Many people stay near ${sm ? `one ${servingNoun(sm.serving).toLowerCase()} (${sm.nutrients.kcal} kcal)` : `50 g (~${halfKcal} kcal)`} and build the rest of the meal from vegetables, dal or curd for volume without pushing the total too high.`,
    );
  } else if (food.kcal <= 80 && food.fiberG >= 2) {
    const k150 = forGrams(food, 150);
    paragraphs.push(
      `For fat loss, ${name} is relatively light (${food.kcal} kcal per 100 g) and can add bulk to meals. A larger portion — for example about 150 g (~${k150.kcal} kcal, ${formatG(k150.proteinG)} protein) — often still fits a calorie target better than a small handful of nuts or extra oil.`,
    );
  } else {
    const smKcal = sm?.nutrients.kcal ?? Math.round(food.kcal * 1.5);
    paragraphs.push(
      `For fat loss, weigh or measure rather than guessing: ${sm ? `one ${servingNoun(sm.serving).toLowerCase()} is about ${smKcal} kcal` : `150 g is about ${forGrams(food, 150).kcal} kcal`}. Pair ${name.toLowerCase()} with plenty of vegetables and limit added fats so the meal stays satisfying without overshooting your daily calories.`,
    );
  }

  if (density >= 8) {
    const two = sm ? forGrams(food, sm.serving.grams * 2) : forGrams(food, 200);
    paragraphs.push(
      `For muscle-building meals, protein density helps: ${name} delivers about ${density} g protein per 100 kcal (${split.proteinPct}% of calories from protein). ${sm ? `Two servings (${two.kcal} kcal, ${formatG(two.proteinG)} protein)` : `About 200 g (${two.kcal} kcal, ${formatG(two.proteinG)} protein)`} can contribute a solid chunk of a daily protein goal — still adjust for your total calories and the rest of the day's foods.`,
    );
  } else if (food.proteinG >= 12) {
    const two = sm ? forGrams(food, sm.serving.grams * 2) : forGrams(food, 150);
    paragraphs.push(
      `For muscle building, ${name} adds protein (${formatG(food.proteinG)} per 100 g) but is not as protein-dense per calorie as paneer, eggs or dal on their own. ${sm ? `Doubling the usual ${servingNoun(sm.serving).toLowerCase()} brings you to about ${formatG(two.proteinG)} protein` : `A 150 g portion has about ${formatG(two.proteinG)} protein`}; combine with another protein source at the same meal or across the day.`,
    );
  } else {
    paragraphs.push(
      `For muscle building, ${name} is mainly a carb or fat source (${split.carbsPct}% carbs, ${split.fatPct}% fat by calories). Use it for energy and meal structure, and add explicit protein — dal, curd, eggs, paneer or fish — so each meal moves you toward your protein target.`,
    );
  }

  return paragraphs;
}

/** Category-aware Indian meal ideas and swaps that reference this food by name. */
export function indianMealUses(food: FoodWithServings): { lead: string; ideas: string[] } {
  const name = shortName(food.name);
  const sm = servingMacros(food);
  const portion = sm
    ? `${servingNoun(sm.serving).toLowerCase()} (~${sm.nutrients.kcal} kcal, ${formatG(sm.nutrients.proteinG)} protein)`
    : `a weighed portion`;

  const ideasByCategory: Record<string, string[]> = {
    pulses: [
      `Pressure-cook ${name.toLowerCase()} with minimal oil, finish with lemon and coriander, and serve with one or two rotis — protein from the dal plus carbs from atta.`,
      `Swap half the rice at lunch for an extra katori of ${name.toLowerCase()} when you want more protein and fibre for similar fullness.`,
      `Make a thinner sambar-style dal with vegetables; log the oil you use for tadka separately so calories stay honest.`,
    ],
    dairy: [
      `Use ${portion} of ${name.toLowerCase()} in a post-workout chaas or lassi and pair with a fruit if you need quick carbs.`,
      `Sub ${name.toLowerCase()} for heavy cream in some curries — same meal pattern, often fewer calories per bite if portions match.`,
      `Layer curd with roasted cumin and cucumber as a raita side; the serving above is easy to log beside biryani or pulao.`,
    ],
    cereals: [
      `Pair ${portion} of ${name.toLowerCase()} with dal and sabzi instead of doubling starch — keeps the plate balanced when ${food.basisLabel.includes("cooked") ? "cooked" : "dry"} weights are logged correctly.`,
      `For breakfast, combine with milk or curd and fruit; weigh the grain ${isDryBasis(food.basisLabel) ? "dry before cooking" : "as eaten"} so kcal match the app.`,
      `Choose ${name.toLowerCase()} over a second serving of fried paratha on heavy days — similar ritual, different calorie curve.`,
    ],
    eggs: [
      `Whisk ${name.toLowerCase()} into a veggie omelette with ${sm ? `${sm.nutrients.kcal} kcal from the egg alone` : "measured oil"}; add toast only if you have room in your target.`,
      `Boiled eggs with idli or dosa: log each item separately — ${formatG(food.proteinG)} protein per 100 g here stacks fast when you eat two or three.`,
      `Swap a greasy restaurant egg curry for home-style ${name.toLowerCase()} with measured oil and extra peppers.`,
    ],
    "meat-fish": [
      `Dry-roast spices and grill ${name.toLowerCase()} with salad and roti — ${food.kcal} kcal per 100 g makes portion size the main lever.`,
      `Use ${portion} in a weekday tiffin with rice and beans or rajma for a complete plate.`,
      `When eating out, assume extra oil; at home, recreate the same dish with weighed ${name.toLowerCase()} for predictable macros.`,
    ],
    fruits: [
      `Eat ${portion} of ${name.toLowerCase()} before a workout for carbs, or after with peanuts if you need fats and protein in the same snack.`,
      `Replace a packaged fruit juice with whole ${name.toLowerCase()} — fibre (${formatG(food.fiberG)} per 100 g) often keeps you fuller for similar sweetness.`,
      `Add to curd or overnight oats; log the fruit grams, not just "one piece," if size varies.`,
    ],
    vegetables: [
      `Steam or sauté ${name.toLowerCase()} with measured oil; ${food.kcal} kcal per 100 g is usually low, so volume helps fat-loss plates.`,
      `Mix into dal, upma or khichdi near the end of cooking so you log ${name.toLowerCase()} and starch separately if you weigh each.`,
      `Double the sabzi portion and keep roti fixed — an easy swap when you want fullness without extra flatbread calories.`,
    ],
    "nuts-seeds": [
      `Pre-portion ${name.toLowerCase()} (${food.kcal} kcal per 100 g) into small containers — ${sm ? `one ${servingNoun(sm.serving).toLowerCase()} is ${sm.nutrients.kcal} kcal` : "even 30 g adds up quickly"}.`,
      `Use as crunch on poha or salad instead of sev; you keep texture with clearer numbers.`,
      `Pair a small serve of ${name.toLowerCase()} with fruit after gym, and skip a second handful unless it fits your calorie budget.`,
    ],
    "fats-sweeteners": [
      `Measure ${name.toLowerCase()} for cooking — ${food.kcal} kcal per 100 g means a tablespoon can matter more than the sabzi itself.`,
      `Use less ghee on roti and account for ${name.toLowerCase()} in the same meal so totals do not drift.`,
      `In sweets, log ${name.toLowerCase()} as its own line item; swapping to a smaller portion is easier when you see kcal per 100 g.`,
    ],
  };

  const ideas = ideasByCategory[food.category] ?? [
    `Build a thali with ${portion} of ${name.toLowerCase()}, dal, roti and salad — each component logged on its own.`,
    `Use ${name.toLowerCase()} on heavy training days for energy and a lighter portion on rest days if calories are tighter.`,
    `Compare with another food in our database before swapping staples every week — protein per 100 kcal differs more than people expect.`,
  ];

  const lead = `${name} fits everyday Indian meals as ${FOOD_CATEGORY_BLURB[food.category] ?? "a staple ingredient"}. Below are practical ways to use it without treating every plate as identical calories.`;

  return { lead, ideas };
}

const FOOD_CATEGORY_BLURB: Record<string, string> = {
  pulses: "a protein- and fibre-rich dal base",
  dairy: "a dairy anchor for curd, lassi and cooking",
  cereals: "a grain or flour in roti, rice and breakfast bowls",
  eggs: "a quick complete protein",
  "meat-fish": "a lean or rich animal protein",
  fruits: "a whole-food carb and micronutrient source",
  vegetables: "a low-calorie volume food",
  "nuts-seeds": "a dense fat-and-protein snack",
  "fats-sweeteners": "a cooking fat or sweetener to measure carefully",
};

/** Weighing, oil and cooking notes keyed to category and energy density. */
export function trackingTips(food: FoodWithServings): string[] {
  const name = shortName(food.name);
  const tips: string[] = [];
  const dry = isDryBasis(food.basisLabel);

  if (dry) {
    tips.push(
      `Nutrition here is per 100 g ${food.basisLabel}. ${name} absorbs water when cooked — weigh dry before soaking or boiling, or weigh the cooked batch and estimate your share. Cooked kcal per 100 g are lower only because water adds weight, not because protein disappears.`,
    );
  } else if (food.basisLabel.toLowerCase().includes("cooked")) {
    tips.push(
      `These numbers are for 100 g cooked ${name.toLowerCase()}. If you start from dry grain or dal, use the dry entry in your tracker (or convert using the dry weight you actually used) so you do not under-log calories.`,
    );
  } else {
    tips.push(
      `Log ${name.toLowerCase()} in the form you eat — values on this page match "${food.basisLabel}". Mixed dishes (curries, pulaos) are easier to track when you weigh this ingredient separately before it goes into the pan.`,
    );
  }

  if (food.fatG >= 15 || food.kcal >= 350) {
    tips.push(
      `At ${food.kcal} kcal and ${formatG(food.fatG)} fat per 100 g, ${name} is energy-dense. Weigh on a kitchen scale instead of using scoops or "small bowls." Restaurant portions often use extra oil or ghee — add a few grams of fat manually if you eat out.`,
    );
  } else if (food.fatG <= 3 && food.kcal < 120) {
    tips.push(
      `Plain ${name.toLowerCase()} is low in fat; most extra calories come from tadka, butter, cream or deep-frying. Note oil separately (even 1 tbsp ≈ 120 kcal) when you turn this into sabzi or snack.`,
    );
  }

  switch (food.category) {
    case "pulses":
      tips.push(
        `Foam and soaking water do not change macros much, but salt, sambar powder and jaggery do — log add-ins if they are meaningful. One katori of cooked dal is not interchangeable with 100 g dry; always match the serving label above.`,
      );
      break;
    case "cereals":
      tips.push(
        `For roti and rice, weigh ${dry ? "atta or raw rice" : "the cooked portion"} consistently. Freezing cooked rice in known gram portions saves guesswork on busy days.`,
      );
      break;
    case "dairy":
      tips.push(
        `Homemade curd thickness changes water content; weighing beats "one bowl." Full-fat vs toned milk shifts kcal — use the product that matches your label or the closest food entry.`,
      );
      break;
    case "nuts-seeds":
      tips.push(
        `Never track nuts from an open bag while snacking. Pour ${name.toLowerCase()} onto the scale first — at ${food.kcal} kcal per 100 g, an extra 20 g is about ${forGrams(food, 20).kcal} kcal.`,
      );
      break;
    case "meat-fish":
      tips.push(
        `Trim visible fat after cooking if you want numbers closer to lean cuts. Gravy counts: log marinades and oil that stay in the pan, not only the raw ${name.toLowerCase()} weight.`,
      );
      break;
    case "fruits":
      tips.push(
        `Medium vs large fruit can differ by 30–50 g. Cut, weigh, then eat — especially for bananas, mangoes and apples when using ${name.toLowerCase()} in shakes.`,
      );
      break;
    case "vegetables":
      tips.push(
        `Raw vs cooked weight changes for ${name.toLowerCase()} but kcal stay tied to what you ate. Steaming avoids invisible oil; if you roast with oil, add that fat to your log.`,
      );
      break;
    default:
      break;
  }

  const sm = servingMacros(food);
  if (sm && tips.length < 4) {
    tips.push(
      `When in doubt, use the default serving (${sm.serving.label}: ${sm.nutrients.kcal} kcal) as your reference, then adjust grams up or down in your tracker to match what was on your plate.`,
    );
  }

  return tips.slice(0, 5);
}
