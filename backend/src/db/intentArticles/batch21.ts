import {
  DISCLAIMER,
  h2,
  ol,
  p,
  SRC,
  table,
  takeaways,
  toolCta,
  ul,
  type IntentArticleDef,
  type IntentSource,
} from "./helpers";

/** Food-calorie cluster seeded for Search Console impressions (potato, milk, dates, ghee). */

const SRC_IFCT: IntentSource = {
  title: "ICMR-NIN — Indian Food Composition Tables 2017",
  url: "https://www.nin.res.in/",
  note: "Primary nutrient values for Indian foods (per 100 g edible portion)",
};

const SRC_ICMR_GUIDELINES: IntentSource = {
  title: "ICMR-NIN Dietary Guidelines for Indians",
  url: "https://www.nin.res.in/",
  note: "Household measures and total fat/oil guidance for Indian diets",
};

const LINK = {
  thali: "/blog/nutrition/calories-energy/calories-in-indian-thali",
  perDay: "/blog/nutrition/calories-energy/how-many-calories-should-i-eat-per-day",
  gheeHealth: "/blog/nutrition/dietary-fats/is-ghee-good-for-you",
  indianWl: "/blog/weight-loss/weight-loss-nutrition/best-indian-foods-for-weight-loss",
  riceRoti: "/blog/weight-loss/weight-loss-nutrition/rice-vs-roti-for-weight-loss",
  gainSkinny: "/blog/muscle-building/bulking/how-to-gain-weight-for-skinny-guys",
  proteinFoods: "/blog/nutrition/protein/best-high-protein-indian-foods",
};

export const batch21: IntentArticleDef[] = [
  {
    slug: "calories-in-one-potato",
    title: "Calories in 1 Potato: Boiled, Baked, Mashed and Fries",
    excerpt:
      "How many calories are in one potato? Clear numbers for a small, medium and large aloo — boiled, baked, mashed and fries — plus how Indian cooking changes the count.",
    quickAnswer: `A medium potato (about 150–170 g edible) is roughly 105–145 calories when boiled or baked with almost no fat. Our Indian reference (IFCT 2017) lists raw potato at about 70 kcal per 100 g, so one 150 g potato is about 105 kcal before oil. Fries, aloo bhujia, butter mash and deep-fried tikki can double or triple that. The potato itself is mostly starch and water — the cooking fat is what usually makes it “fattening.” ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "calories in 1 potato",
    metaTitle: "Calories in 1 Potato (Boiled, Baked, Fries)",
    metaDescription:
      "How many calories in one potato? Small, medium and large aloo calories for boiled, baked, mashed and fries, with Indian cooking tips and IFCT numbers.",
    tags: ["potato", "aloo", "calories", "carbohydrates", "Indian food"],
    topics: ["Calories", "Indian Nutrition", "Meal Planning"],
    featuredImageAlt: "One boiled potato on a plate next to a kitchen scale showing weight",
    relatedSlugs: [
      "calories-in-indian-thali",
      "rice-vs-roti-for-weight-loss",
      "best-indian-foods-for-weight-loss",
      "how-many-calories-should-i-eat-per-day",
      "calories-in-1-teaspoon-ghee",
    ],
    dayOffset: 11,
    faq: [
      {
        question: "How many calories are in one medium potato?",
        answer:
          "About 105 kcal if you use IFCT raw potato at 150 g, or about 144–161 kcal for a USDA-style medium boiled or baked potato (roughly 167–173 g cooked) with no butter or oil. Weigh yours once — “medium” bags vary a lot.",
      },
      {
        question: "Are potatoes bad for weight loss?",
        answer:
          "No. Plain boiled or roasted potato can fit a fat-loss diet. What usually breaks the budget is oil, butter, cheese, cream or deep frying. Count potato as a carb portion, like rice or roti — not as a free vegetable.",
      },
      {
        question: "Boiled vs baked vs fries — which is lowest?",
        answer:
          "Boiled or baked without fat are similar and lowest. Mashed with milk and butter is higher. French fries and chips are highest because of absorbed oil.",
      },
      {
        question: "Does the skin add many calories?",
        answer:
          "The skin itself is a small slice of the total calories and adds fibre. Keeping the skin is a good default unless texture bothers you. The bigger swing is still cooking fat.",
      },
      {
        question: "How should I log aloo sabzi or aloo paratha?",
        answer:
          "Weigh the potato you used, then add the oil or ghee from the tadka or stuffing. One teaspoon of oil or ghee is about 40–45 kcal — often more than people expect for a “light” sabzi.",
      },
    ],
    sources: [SRC_IFCT, SRC.usdaFdc, SRC.icmr],
    body: [
      p(
        "Search “one potato calories” and you will see everything from 70 to 300. That is not bad science — it is different potato sizes and different cooking methods answering as if they were the same question. Here is a clean way to think about it if you cook Indian food and track calories.",
      ),

      h2("Quick answer: one potato calories"),
      p(
        `Start with the potato alone. In the <a href="/foods/potato">potato food page</a> we use IFCT 2017: about <strong>70 kcal per 100 g</strong> for raw potato. A medium home potato of about 150 g is therefore about <strong>105 kcal</strong> before any oil.`,
        "International tables (USDA) often quote a medium boiled potato around 144 kcal and a medium baked potato with skin around 161 kcal, because their “medium” weighs more after cooking conventions. Use one system and stay consistent.",
      ),

      h2("Calories by potato size (plain)"),
      table(
        ["Potato size", "Approx. edible weight", "Calories (IFCT raw ≈70 kcal/100 g)", "Notes"],
        [
          ["Small", "≈ 80 g", "≈ 56 kcal", "Side with dal or eggs"],
          ["Medium (common home size)", "≈ 150 g", "≈ 105 kcal", "One carb portion for many plates"],
          ["Large", "≈ 250–300 g", "≈ 175–210 kcal", "Closer to 2 rotis of energy"],
          ["Per 100 g", "100 g", "≈ 70 kcal raw", "Weigh when unsure"],
        ],
      ),
      p(
        "If your market “medium” is closer to 200–250 g, log that weight. Guessing “1 potato” is how logs quietly undercount.",
      ),

      h2("Boiled, baked, mashed and fries"),
      table(
        ["Preparation (no extra guesswork)", "What changes", "Rough calorie story"],
        [
          ["Boiled / pressure-cooked, plain", "Mostly water + starch", "Close to the potato’s own calories"],
          ["Baked / roasted, dry", "Slightly denser per 100 g as water leaves", "Still modest if oil is measured"],
          ["Mashed with milk + butter", "Dairy fat and volume", "Often 200+ kcal per generous cup"],
          ["French fries / deep-fried", "Absorbed oil", "Can jump past 300 kcal for a restaurant serving"],
          ["Aloo sabzi (1 tsp oil)", "Measured tadka", "Potato calories + ≈40 kcal oil"],
          ["Aloo paratha with ghee", "Flour + potato + fat", "Often 250–400+ kcal each, depending on size and fat"],
        ],
      ),
      p(
        "The plant did not suddenly become “junk.” Fat did. One teaspoon of oil or ghee is a small pour in a kadhai and a noticeable line in a food log.",
      ),

      h2("What else is in a potato?"),
      p(
        "Besides calories, a potato gives carbohydrate for energy, a little fibre (more with skin), potassium, and some vitamin C. Protein is low — about 1.5 g per 100 g — so pair it with dal, curd, eggs, paneer or chicken if the meal needs staying power.",
      ),
      ul([
        "Count potato in the same mental bucket as rice or roti.",
        "Boil or roast when you want volume for fewer add-on calories.",
        "Measure oil for sabzi; do not free-pour “for taste” every night.",
        "Leftover boiled potato cooled in the fridge can feel more filling for some people — still count the calories the same way.",
      ]),

      h2("Where potato fits in an Indian day"),
      p(
        `One medium boiled potato with a katori of dal and salad is a balanced lunch side. Two large fried aloo tikkis with chutney are a snack that can match a full meal. If you are building a deficit, see <a href="${LINK.perDay}">how many calories you should eat per day</a> and keep potato portions honest inside your <a href="${LINK.thali}">thali calorie picture</a>.`,
      ),
      toolCta(
        "/calorie-calculator",
        "calorie calculator",
        "If you want a personal daily target before you portion aloo, use the",
      ),

      takeaways([
        "One medium potato is roughly 105 kcal (IFCT, 150 g raw) or about 145–160 kcal on many USDA medium cooked entries — weigh yours.",
        "Boiled and dry-baked stay modest; fries, rich mash and oily sabzi do not.",
        "Treat potato as a carb portion, not a free vegetable.",
        "Oil and ghee usually change the total more than the potato variety does.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },

  {
    slug: "calories-in-1-litre-cow-milk",
    title: "Calories in 1 Litre Cow Milk (With Protein & Fat)",
    excerpt:
      "How many calories are in 1 litre of cow milk? Clear litre, glass and cup numbers for whole cow milk, toned milk and buffalo milk, with protein and Indian tracking tips.",
    quickAnswer: `One litre of whole cow milk has about <strong>730–750 kcal</strong> and roughly <strong>33 g of protein</strong>, using IFCT 2017 values (about 73 kcal and 3.3 g protein per 100 g) and milk’s density of ~1.03 g per ml. A 200 ml glass is about 146 kcal and 6–7 g protein. Buffalo milk is richer; toned and double-toned packs are lower — always prefer your carton label when it differs. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "1 litre cow milk calories",
    metaTitle: "Calories in 1 Litre Cow Milk",
    metaDescription:
      "Calories in 1 litre cow milk plus protein and fat: per litre, per glass and vs buffalo or toned milk, with IFCT 2017 numbers and Indian tracking tips.",
    tags: ["cow milk", "milk calories", "dairy", "protein", "Indian nutrition"],
    topics: ["Calories", "Protein", "Indian Nutrition"],
    featuredImageAlt: "Glass bottle of cow milk beside a measuring jug marked 1 litre",
    relatedSlugs: [
      "best-high-protein-indian-foods",
      "how-to-gain-weight-for-skinny-guys",
      "100g-paneer-calories-and-protein",
      "how-many-calories-should-i-eat-per-day",
      "calories-in-dates",
    ],
    dayOffset: 11,
    faq: [
      {
        question: "How many calories are in 1 litre of cow milk?",
        answer:
          "About 730–750 kcal for whole cow milk when you convert IFCT’s per-100 g figures across a litre (milk is slightly denser than water). Many labels round near 60–70 kcal per 100 ml depending on fat percentage — use your pack if you buy toned milk.",
      },
      {
        question: "How much protein is in 1 litre of milk?",
        answer:
          "Roughly 33 g for whole cow milk (about 3.3 g per 100 g). That is a strong contribution toward a daily protein target, especially if you also eat dal, curd or paneer.",
      },
      {
        question: "Is buffalo milk much higher?",
        answer:
          "Yes. Buffalo milk is higher in fat and energy — often around 100+ kcal per 100 g in Indian tables — so a litre can land well above 1,000 kcal. Do not swap “milk” and “buffalo milk” in a tracker.",
      },
      {
        question: "Does boiling change the calories?",
        answer:
          "Boiling itself does not meaningfully change calories. What changes the number is cream skimmed off the top, water added, or switching to toned milk.",
      },
      {
        question: "Is 1 litre of milk a good weight-gain strategy?",
        answer:
          "It can help people who struggle to eat enough, because liquid calories are easy. It is also a lot of fat and lactose for some guts. Spread glasses through the day and keep protein-rich meals solid too.",
      },
    ],
    sources: [SRC_IFCT, SRC.icmr, SRC.usdaFdc],
    body: [
      p(
        "“1 litre cow milk calories” is one of those searches people make when they start tracking — or when a coach says “drink more milk” without saying how much energy that adds. Here are practical numbers for Indian kitchens.",
      ),

      h2("1 litre cow milk calories and macros"),
      p(
        `On our <a href="/foods/cow-milk">cow milk page</a>, whole cow milk (IFCT 2017, code L002) is about <strong>73 kcal</strong>, <strong>3.3 g protein</strong>, <strong>4.5 g fat</strong> and <strong>4.9 g carbohydrate</strong> per 100 g. Milk weighs a little more than water (about 1.03 g per ml), so one litre is roughly 1,030 g of milk — about <strong>750 kcal</strong> and <strong>33–34 g protein</strong>.`,
      ),
      table(
        ["Amount", "Approx. calories", "Approx. protein", "Approx. fat"],
        [
          ["100 ml / 100 g (guide)", "≈ 73 kcal", "≈ 3.3 g", "≈ 4.5 g"],
          ["1 cup (≈150 ml)", "≈ 110 kcal", "≈ 4.9 g", "≈ 6.7 g"],
          ["1 glass (≈200 ml)", "≈ 146 kcal", "≈ 6.5 g", "≈ 9 g"],
          ["500 ml", "≈ 365–375 kcal", "≈ 16–17 g", "≈ 23 g"],
          ["1 litre", "≈ 730–750 kcal", "≈ 33 g", "≈ 46 g"],
        ],
      ),
      p(
        "If your carton says toned or double-toned, trust the label. Fat percentage is the main reason litre calories swing between brands.",
      ),

      h2("Cow vs buffalo vs toned"),
      table(
        ["Milk type", "Energy picture", "When people choose it"],
        [
          ["Whole cow milk", "~730–750 kcal per litre", "Everyday chai, curd, paneer base"],
          ["Buffalo milk", "Clearly higher (more fat)", "Richer taste; easier to overshoot calories"],
          ["Toned / double-toned", "Lower on most packs", "Fat-loss phases and lighter tea milk"],
        ],
      ),
      p(
        "A common mistake is logging “cow milk” while drinking buffalo milk from the local dairy. Taste is creamier for a reason.",
      ),

      h2("How milk shows up in a real day"),
      ul([
        "Tea and coffee: 50 ml milk × 3 cups is still ~110 kcal before sugar.",
        "One glass at breakfast: easy 6–7 g protein.",
        "Protein shakes mixed with milk instead of water: convenient, but add the milk calories.",
        "Homemade curd and paneer: the litre’s calories move into the next food — they do not disappear.",
      ]),
      p(
        `For food ideas that raise protein without only leaning on milk, see the <a href="${LINK.proteinFoods}">best high-protein Indian foods</a>. If you are intentionally gaining, milk is one of the tools in <a href="${LINK.gainSkinny}">how to gain weight for skinny guys</a> — still measure the litre.`,
      ),

      h2("Tracking tips that keep you honest"),
      ul([
        "Log volume (ml) from the glass you actually use once measured.",
        "Separate “milk in tea” from “glass of milk” in your head.",
        "If lactose bothers you, calories are not the only issue — comfort matters for adherence.",
        "Children, pregnancy and clinical diets need personal advice; this page is general education.",
      ]),
      toolCta(
        "/protein-calculator",
        "protein calculator",
        "Want a daily protein target to place that 33 g from a litre against? Try the",
      ),

      takeaways([
        "1 litre whole cow milk ≈ 730–750 kcal and ≈ 33 g protein (IFCT-based).",
        "A 200 ml glass ≈ 146 kcal and 6–7 g protein.",
        "Buffalo milk is higher; toned packs are lower — read the carton.",
        "Tea milk and shake milk count, even when the glass never looks “full.”",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },

  {
    slug: "calories-in-dates",
    title: "Dates Calories: Per Date, Per 100 g and Khejur Portions",
    excerpt:
      "How many calories are in dates (khejur)? Per date, per 3 dates and per 100 g, with IFCT numbers, fresh vs dry, and how to use them before workouts or in sweets.",
    quickAnswer: `Dried dates (khejur) are about <strong>311 kcal per 100 g</strong> in IFCT 2017. One seedless date of about 8 g is roughly <strong>25 kcal</strong>; three dates are about <strong>75 kcal</strong>. They are mostly natural sugar plus useful fibre and minerals — excellent for quick energy, easy to overeat from the box. Fresh dates are less calorie-dense by weight because they hold more water. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "dates calories",
    metaTitle: "Dates Calories: Per Date & Per 100 g",
    metaDescription:
      "Calories in dates (khejur): per date, per 3 dates and per 100 g, plus fresh vs dry, workout snack ideas and how to keep portions honest.",
    tags: ["dates", "khejur", "khajur", "calories", "fruit", "Indian food"],
    topics: ["Calories", "Indian Nutrition", "Meal Planning"],
    featuredImageAlt: "Bowl of dry dates (khejur) with a few dates beside a kitchen scale",
    relatedSlugs: [
      "how-to-gain-weight-for-skinny-guys",
      "calories-in-1-litre-cow-milk",
      "best-indian-foods-for-weight-loss",
      "how-many-calories-should-i-eat-per-day",
      "calories-in-one-potato",
    ],
    dayOffset: 12,
    faq: [
      {
        question: "How many calories are in one date?",
        answer:
          "About 25 kcal for a typical small-to-medium dry Indian date around 8 g without the seed. Large soft Medjool-style dates can be 60–70+ kcal each because they weigh more.",
      },
      {
        question: "Are dates good for weight loss?",
        answer:
          "They can fit if you portion them. Two or three dates beat a sugary biscuit for many people, but a handful every evening adds up fast. Dates are not a free food.",
      },
      {
        question: "Dates vs banana for energy?",
        answer:
          "Both give carbohydrate. Dates are more calorie-dense by weight; bananas bring more volume and potassium per typical fruit. Pick what you will actually eat before a workout.",
      },
      {
        question: "Do dates raise blood sugar quickly?",
        answer:
          "They are high in natural sugars. Pairing with protein or fat (nuts, milk, curd) and keeping portions small helps. If you have diabetes, follow your clinician’s guidance on dried fruit.",
      },
      {
        question: "Is khejur the same as khajur or kharek?",
        answer:
          "In everyday Indian use, yes — dried dates. Soft, sticky imported dates and very dry hard dates still differ in weight per piece, so piece counts are less reliable than grams.",
      },
    ],
    sources: [SRC_IFCT, SRC.usdaFdc, SRC.icmr],
    body: [
      p(
        "Dates — khejur, khajur, kharek — show up in Ramadan tables, gym bags and winter laddoos. The calorie question is simple once you separate <em>per piece</em> from <em>per 100 g</em>.",
      ),

      h2("Dates calories at a glance"),
      p(
        `Our <a href="/foods/dates">dates food page</a> uses IFCT 2017 dry dates at about <strong>311 kcal per 100 g</strong>, with roughly 73 g carbohydrate, 2.4 g protein, 0.4 g fat and about 9 g fibre.`,
      ),
      table(
        ["Portion", "Approx. weight", "Calories", "Carbs (approx.)"],
        [
          ["1 dry date (seedless)", "≈ 8 g", "≈ 25 kcal", "≈ 6 g"],
          ["3 dates", "≈ 24 g", "≈ 75 kcal", "≈ 17 g"],
          ["5 dates", "≈ 40 g", "≈ 125 kcal", "≈ 29 g"],
          ["100 g dry dates", "100 g", "≈ 311 kcal", "≈ 73 g"],
        ],
      ),
      p(
        "Large soft dates sold as Medjool-style snacks are often 20–25 g each after pitting. At that size, one date can land near 60–80 kcal. When the piece looks plump, weigh it.",
      ),

      h2("Why dried dates feel “high calorie”"),
      p(
        "Drying removes water. What remains is concentrated sugar and fibre. That makes dates brilliant for a compact energy boost and sneaky if you graze from a shared box while watching a series.",
      ),
      ul([
        "Pre-workout: 2–3 dates 30–45 minutes before training is simple fuel.",
        "With milk or curd: carbohydrate plus some protein for a small snack.",
        "In laddoos or smoothies: replace some sugar, but still count the dates.",
        "Weight-gain phases: easy calories when appetite is low — see measured handfuls, not endless grazing.",
      ]),

      h2("Fresh vs dry, and cooking"),
      p(
        "Fresh dates hold more moisture, so calories per 100 g are lower than dry dates — but you may eat a larger piece. Cooking dates into chutneys or stuffing them with mawa adds whatever else you put in. The fruit’s baseline is still the dry or fresh weight you started with.",
      ),

      h2("A sensible daily portion"),
      p(
        `For most adults who like dates, <strong>2–4 dates</strong> is a clear, memorable portion. Athletes needing quick carbs can go higher around training. If fat loss is the goal, trade dates against other sweets rather than stacking both. For broader plate context, compare with <a href="${LINK.indianWl}">Indian foods for weight loss</a> and your <a href="${LINK.perDay}">daily calorie target</a>.`,
      ),
      toolCta(
        "/foods/dates",
        "dates nutrition page",
        "Want the full micronutrient line and serving toggles? Open the",
      ),

      takeaways([
        "Dry dates ≈ 311 kcal per 100 g (IFCT); one small date ≈ 25 kcal.",
        "Three dates ≈ 75 kcal — a useful default snack size.",
        "Large soft dates can be 60–80 kcal each; weigh when unsure.",
        "Great for quick energy; easy to overeat straight from the box.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },

  {
    slug: "calories-in-1-teaspoon-ghee",
    title: "1 Teaspoon Ghee Calories (And 1 Tablespoon)",
    excerpt:
      "How many calories are in 1 teaspoon of ghee? Clear teaspoon and tablespoon numbers, why free-pouring adds up, and how to keep ghee in a healthy Indian diet.",
    quickAnswer: `One level teaspoon of ghee (about 5 g) has roughly <strong>44–45 calories</strong>, almost entirely from fat. One tablespoon (about 14–15 g) is about <strong>120–135 calories</strong>. Ghee is pure fat — flavourful and useful in small amounts, easy to overshoot when the kadhai pour is generous. Measure the spoon you actually use once. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "dietary-fats",
    primaryKeyword: "1 teaspoon ghee calories",
    metaTitle: "1 Teaspoon Ghee Calories (With Tbsp)",
    metaDescription:
      "Calories in 1 teaspoon of ghee and 1 tablespoon, how free-pouring compares, ghee vs oil, and how to keep ghee in an Indian fat-loss or maintenance diet.",
    tags: ["ghee", "calories", "fats", "Indian cooking", "portions"],
    topics: ["Calories", "Indian Nutrition", "Meal Planning"],
    featuredImageAlt: "Level teaspoon of golden ghee held above a small bowl",
    relatedSlugs: [
      "is-ghee-good-for-you",
      "calories-in-indian-thali",
      "calories-in-one-potato",
      "how-many-calories-should-i-eat-per-day",
      "best-indian-foods-for-weight-loss",
    ],
    dayOffset: 12,
    faq: [
      {
        question: "How many calories are in 1 teaspoon of ghee?",
        answer:
          "About 44–45 kcal for a level 5 g teaspoon. That is the number to use for roti smears and tadkas when the spoon is levelled, not heaped.",
      },
      {
        question: "How many calories are in 1 tablespoon of ghee?",
        answer:
          "About 120–135 kcal for 14–15 g. Recipes that say “2 tablespoons ghee” are adding a snack’s worth of energy before the rest of the dish.",
      },
      {
        question: "Is ghee higher calorie than oil?",
        answer:
          "Per gram, almost the same. All cooking fats are about 9 kcal per gram. A spoon of ghee and a spoon of mustard or groundnut oil are in the same calorie neighbourhood.",
      },
      {
        question: "Can I eat ghee while losing weight?",
        answer:
          "Yes, if it fits your calorie budget. Many people do well with 1 teaspoon a day for flavour. The problem is invisible pours across dal, roti and sabzi that become 3–4 teaspoons.",
      },
      {
        question: "Does “desi ghee” have fewer calories?",
        answer:
          "No meaningful calorie discount. Bilona or cream ghee can differ in aroma and fatty-acid story, but a gram of fat is still about 9 kcal.",
      },
    ],
    sources: [SRC_IFCT, SRC.usdaFdc, SRC_ICMR_GUIDELINES, SRC.icmr],
    body: [
      p(
        "Indian cooking debates love big claims about ghee. The calorie maths is quieter and more useful: once you know <strong>1 teaspoon ghee calories</strong>, you can decide whether tonight’s tadka is a flavour finish or a second snack.",
      ),

      h2("1 teaspoon and 1 tablespoon, clearly"),
      p(
        `On our <a href="/foods/ghee">ghee food page</a>, ghee is treated as essentially pure fat. Using ~884–900 kcal per 100 g (IFCT-style calculation and USDA clarified butter), a level teaspoon is:`,
      ),
      table(
        ["Measure", "Approx. weight", "Calories", "Fat"],
        [
          ["Thin smear on 1 roti", "≈ 3 g", "≈ 27 kcal", "≈ 3 g"],
          ["1 teaspoon (level)", "≈ 5 g", "≈ 44–45 kcal", "≈ 5 g"],
          ["2 teaspoons", "≈ 10 g", "≈ 88–90 kcal", "≈ 10 g"],
          ["1 tablespoon", "≈ 14–15 g", "≈ 120–135 kcal", "≈ 14–15 g"],
          ["100 g", "100 g", "≈ 884–900 kcal", "≈ 100 g"],
        ],
      ),
      p(
        "Heaped spoons and melted free-pours weigh more than “1 tsp” on a recipe card. Weigh your usual spoon once on a kitchen scale and you are done arguing with the tracker.",
      ),

      h2("Why ghee adds up in Indian meals"),
      ul([
        "Dal tadka: 1 tsp looks small in a kadhai for four people — until you also finish rotis with ghee.",
        "Jeera aloo or methi thepla: fat is flavour and also the main calorie swing.",
        "Temple or festival prasadam: sweet + ghee stacks fast.",
        "“Just a little more” on hot rice is often another teaspoon.",
      ]),
      p(
        `For the health framing — cholesterol, heart narratives, and how much per day is sensible — read <a href="${LINK.gheeHealth}">is ghee good for you</a>. This page stays on the calorie and portion question people type into Google.`,
      ),

      h2("Ghee vs oil for calories"),
      p(
        "Mustard, groundnut, rice bran and other cooking oils sit near 884 kcal per 100 g. Ghee is not a “heavier” fat in any practical spoon-to-spoon sense. Choose ghee for flavour where it matters; use unsaturated oils for bulk everyday cooking if that matches your clinician’s advice and your palate.",
      ),

      h2("A practical daily approach"),
      ol([
        "Pick a flavour budget: many active adults do well with about 1 teaspoon of ghee a day inside a wider fat allowance.",
        "Put that teaspoon where you taste it — finishing dal or one roti — not lost in deep frying.",
        "Count every other oil spoon in sabzi and tadka separately.",
        "If weight is stalled, audit invisible fats before cutting rice or fruit.",
      ]),
      p(
        `ICMR-NIN dietary guidance keeps total visible fats and oils modest inside a balanced day. Ghee should share that budget, not sit on top of it. For plate-level context, see <a href="${LINK.thali}">calories in an Indian thali</a>.`,
      ),
      toolCta(
        "/calorie-deficit-calculator",
        "calorie deficit calculator",
        "If you are cutting and need room for a daily teaspoon of ghee, set the rest of the day with the",
      ),

      takeaways([
        "1 teaspoon ghee ≈ 44–45 kcal; 1 tablespoon ≈ 120–135 kcal.",
        "Ghee and cooking oil are similar per gram — measure both.",
        "Free-pours and heaped spoons are why logs drift.",
        "Keep ghee for flavour; keep the gram weight honest.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },
];
