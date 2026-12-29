/**
 * Search-intent meta titles and descriptions for the seeded articles, from
 * docs/SEO_KEYWORD_MAP.md. Titles stay ≤ 49 characters because the site layout
 * appends " | fitlives"; descriptions are 140–160 characters.
 */
export const SEO_META: Record<string, { metaTitle: string; metaDescription: string }> = {
  "how-much-protein-do-you-need-per-day": {
    metaTitle: "How Much Protein Per Day? Simple Guide by Goal",
    metaDescription:
      "How much protein per day do you need? Simple g/kg targets for health, fat loss and muscle gain, a per-meal split and Indian protein foods that hit your number.",
  },
  "how-many-calories-should-i-eat-to-lose-weight": {
    metaTitle: "How Many Calories to Eat to Lose Weight?",
    metaDescription:
      "How many calories should you eat to lose weight? Estimate your TDEE, set a safe 10–20% deficit and adjust with weekly weigh-ins. Free calculator included.",
  },
  "how-to-calculate-your-calorie-deficit": {
    metaTitle: "How to Calculate Your Calorie Deficit",
    metaDescription:
      "How to calculate your calorie deficit step by step: find maintenance calories (TDEE), subtract 10–20%, check the maths with a worked example and adjust weekly.",
  },
  "how-much-protein-to-build-muscle": {
    metaTitle: "How Much Protein to Build Muscle? (g/kg Guide)",
    metaDescription:
      "How much protein do you need to build muscle? Evidence-based g/kg ranges, how to spread protein across meals, and Indian foods that make the target easy.",
  },
  "100g-chicken-breast-calories-and-protein": {
    metaTitle: "100g Chicken Breast: Protein & Calories",
    metaDescription:
      "How much protein is in 100g chicken breast? Calories and protein for raw vs cooked chicken, how to track it accurately and easy high-protein Indian meal ideas.",
  },
  "100g-paneer-calories-and-protein": {
    metaTitle: "100g Paneer: Calories, Protein & Fat",
    metaDescription:
      "Calories, protein and fat in 100g paneer, full-fat vs low-fat paneer compared, how much to eat on a diet and simple high-protein Indian paneer meal ideas.",
  },
  "2-eggs-calories-and-protein": {
    metaTitle: "2 Eggs: Calories & Protein (Whole vs Whites)",
    metaDescription:
      "How many calories and grams of protein are in 2 eggs? Whole eggs vs egg whites compared, cooking tips and how to build a filling high-protein Indian breakfast.",
  },
  "best-high-protein-indian-foods": {
    metaTitle: "Best High Protein Indian Foods (With Servings)",
    metaDescription:
      "The best high protein Indian foods with practical serving sizes — dals, paneer, curd, soy, eggs and more — for vegetarians, gym-goers and fat-loss diets.",
  },
  "is-whey-protein-safe": {
    metaTitle: "Is Whey Protein Safe? Side Effects & Kidney Myths",
    metaDescription:
      "Is whey protein safe for kidneys, liver and skin? Real side effects, who should avoid it, how much to take and how to spot fake or contaminated whey in India.",
  },
  "how-much-whey-protein-per-day": {
    metaTitle: "How Much Whey Protein Per Day? Scoops by Goal",
    metaDescription:
      "How much whey protein per day: scoop maths from your total protein target, when 1–2 scoops are enough, and who should skip powder — with Indian food examples.",
  },
  "whey-protein-concentrate-vs-isolate": {
    metaTitle: "Whey Concentrate vs Isolate: Which Is Better?",
    metaDescription:
      "Whey concentrate vs isolate: protein %, lactose, price, and who should pick which — plus India buying tips to avoid fake or blended tubs.",
  },
  "best-time-to-take-whey-protein": {
    metaTitle: "Best Time to Take Whey Protein (Before or After?)",
    metaDescription:
      "Best time to take whey protein: post-workout vs anytime, morning and night myths, and how timing fits your daily protein target.",
  },
  "whey-protein-for-vegetarians": {
    metaTitle: "Whey Protein for Vegetarians: Does It Fit?",
    metaDescription:
      "Whey protein for vegetarians: dairy vs vegan rules, scoop use with Indian meals, isolate tips, and food-first alternatives when you skip powder.",
  },
  "how-much-cardio-for-fat-loss": {
    metaTitle: "How Much Cardio for Fat Loss?",
    metaDescription:
      "How much cardio for fat loss: weekly minutes that work, walking vs harder sessions, and how to add cardio without killing recovery or muscle.",
  },
  "hiit-vs-steady-state-for-fat-loss": {
    metaTitle: "HIIT vs Steady State for Fat Loss",
    metaDescription:
      "HIIT vs steady-state cardio for fat loss: equal weekly work, similar fat loss — choose the style you can recover from and stick with.",
  },
  "best-cardio-for-weight-loss": {
    metaTitle: "Best Cardio for Weight Loss Beginners",
    metaDescription:
      "Best cardio for weight loss beginners: walking first, then cycling, swimming or easy intervals — plus how to fit sessions around Indian workdays.",
  },
  "protein-before-or-after-workout": {
    metaTitle: "Protein Before or After Workout? What Matters",
    metaDescription:
      "Should you have protein before or after a workout? What research says about protein timing, the anabolic window and why your daily total matters far more.",
  },
  "how-much-water-should-you-drink": {
    metaTitle: "How Much Water Should You Drink a Day?",
    metaDescription:
      "How much water should you drink a day? Simple daily targets for your weight, training and hot Indian summers, signs you need more, and common hydration myths.",
  },
  "is-ghee-good-for-you": {
    metaTitle: "Is Ghee Good for You? Heart Health & Weight Loss",
    metaDescription:
      "Is ghee good or bad for you? What research says about ghee, cholesterol, heart health and weight loss, how much per day is okay, and ghee vs oil vs butter.",
  },
  "is-creatine-safe": {
    metaTitle: "Is Creatine Safe? Side Effects, Kidneys & Dosage",
    metaDescription:
      "Is creatine safe? What research says about kidneys, hair loss and water weight, the right dose (3–5 g a day), whether to load, and how to buy genuine creatine.",
  },
  "creatine-dosage": {
    metaTitle: "How Much Creatine Per Day? Dose by Weight",
    metaDescription:
      "Creatine dosage explained: 3–5 g a day for most people, when to use 5 g, optional loading at ~20 g, timing tips, and who should ask a doctor first.",
  },
  "creatine-loading-phase": {
    metaTitle: "Creatine Loading Phase: Is It Necessary?",
    metaDescription:
      "Is a creatine loading phase necessary? Compare ~20 g/day for a week vs 3–5 g daily, water weight, stomach upset, and when loading is worth it.",
  },
  "creatine-for-women": {
    metaTitle: "Creatine for Women: Benefits, Dose & Myths",
    metaDescription:
      "Creatine for women: benefits with lifting, 3–5 g dose, bloating vs bulk myths, hormones, and when to ask a doctor — with Indian buying notes.",
  },
  "creatine-monohydrate-vs-hcl": {
    metaTitle: "Creatine Monohydrate vs HCl: Which Is Better?",
    metaDescription:
      "Creatine monohydrate vs HCl: what the evidence says, dose differences, stomach comfort claims, and how to compare price per gram when buying in India.",
  },
  "how-long-does-it-take-to-build-muscle": {
    metaTitle: "How Long Does It Take to Build Muscle?",
    metaDescription:
      "How long does it take to build muscle? Honest timelines for beginners and lifters, what newbie gains really look like, and the habits that speed up progress.",
  },
  "beginner-gym-diet-plan": {
    metaTitle: "Beginner Gym Diet Plan (Indian-Friendly)",
    metaDescription:
      "A simple beginner gym diet plan with Indian meals: daily protein and calorie targets, a sample day of eating and easy food swaps for building muscle.",
  },
  "what-is-progressive-overload": {
    metaTitle: "What Is Progressive Overload? Beginner Guide",
    metaDescription:
      "What is progressive overload? The 6 ways to progress your training, a week-by-week double progression example, home options and how to break a plateau safely.",
  },
  "how-many-calories-should-i-eat-to-lose-10-kg": {
    metaTitle: "How Many Calories to Lose 10 kg? Timeline & Plan",
    metaDescription:
      "How many calories should you eat to lose 10 kg? A realistic timeline, how to set and adjust your deficit, and sustainable habits that make the goal reachable.",
  },
  "how-to-lose-belly-fat": {
    metaTitle: "How to Lose Belly Fat: What Actually Works",
    metaDescription:
      "How to lose belly fat for real: a calorie deficit, enough protein, strength training and daily steps — plus the spot-reduction myths and gimmicks to ignore.",
  },
  "rice-vs-roti-for-weight-loss": {
    metaTitle: "Rice vs Roti for Weight Loss: Which Is Better?",
    metaDescription:
      "Rice vs roti for weight loss: calories per serving compared, fibre and protein, sensible portions and how to enjoy both on a fat-loss diet without guilt.",
  },
  "best-indian-foods-for-weight-loss": {
    metaTitle: "Best Indian Foods for Weight Loss (Diet List)",
    metaDescription:
      "The best Indian foods for weight loss: high-protein, high-fibre picks from dals to paneer and sabzi, with portion tips that fit real Indian kitchens.",
  },
  "is-paneer-good-for-weight-loss": {
    metaTitle: "Is Paneer Good for Weight Loss? Portions & Tips",
    metaDescription:
      "Is paneer good for weight loss? Its protein and calories, how much to eat a day, low-fat vs regular paneer, and easy ways to add it to a fat-loss diet.",
  },
  "is-rice-good-for-weight-loss": {
    metaTitle: "Is Rice Good for Weight Loss? Portions That Work",
    metaDescription:
      "Is rice good for weight loss? Why you don't need to quit rice, how much to eat per meal, white vs brown rice, and how to build a balanced plate around it.",
  },
  "best-breakfast-for-weight-loss": {
    metaTitle: "Best Breakfast for Weight Loss: Indian Ideas",
    metaDescription:
      "The best breakfast for weight loss: protein-forward Indian ideas like eggs, besan chilla and curd bowls that keep you full and your energy steady till lunch.",
  },
  "best-dinner-for-weight-loss": {
    metaTitle: "Best Dinner for Weight Loss: Indian Meal Ideas",
    metaDescription:
      "The best dinner for weight loss: simple high-protein Indian dinner templates, portion guides for roti and rice, and late-night eating myths explained.",
  },
  "does-walking-help-you-lose-weight": {
    metaTitle: "Does Walking Help You Lose Weight?",
    metaDescription:
      "Does walking help you lose weight? How many calories walking burns, realistic daily step and pace targets, and why your diet still decides most of the result.",
  },
  "why-am-i-not-losing-weight": {
    metaTitle: "Why Am I Not Losing Weight? Reasons & Fixes",
    metaDescription:
      "Why am I not losing weight? The 9 real reasons the scale stalls — hidden Indian calories, weekends, water retention, sleep — plus a 14-day plan to restart.",
  },
  "does-intermittent-fasting-work": {
    metaTitle: "Does Intermittent Fasting Work? 16:8 Evidence",
    metaDescription:
      "Does intermittent fasting work for weight loss? What big 16:8 trials found, an Indian-friendly fasting day, what breaks a fast and who should avoid it.",
  },
  "maintenance-calories": {
    metaTitle: "What Are Maintenance Calories? How to Find Yours",
    metaDescription:
      "What are maintenance calories? Calculate yours from BMR and activity level with worked Indian examples, then confirm the number with two weeks of weigh-ins.",
  },
  "bmr-vs-tdee": {
    metaTitle: "BMR vs TDEE: What’s the Difference?",
    metaDescription:
      "BMR vs TDEE explained: what each number measures, how to calculate both with a worked Indian example, and why calorie targets should start from TDEE.",
  },
  "1500-calorie-indian-diet-plan": {
    metaTitle: "1500 Calorie Indian Diet Plan (Veg & Non-Veg)",
    metaDescription:
      "A 1500 calorie Indian diet plan with veg and non-veg menus, gram weights, protein per meal and simple swaps to scale it to 1,200 or 1,800 calories a day.",
  },
  "indian-diet-plan-for-weight-loss": {
    metaTitle: "Indian Diet Plan for Weight Loss (7-Day Veg)",
    metaDescription:
      "A 7-day vegetarian Indian diet plan for weight loss with home-style meals, calories and protein for each day, portion guides and a simple weekly grocery list.",
  },
  "vegetarian-protein-sources-india": {
    metaTitle: "Vegetarian Protein Sources: Best Indian Foods",
    metaDescription:
      "Vegetarian protein sources in India ranked by protein per serving and per calorie, how to combine dal and grains, and a sample 90 g protein vegetarian day.",
  },
  "protein-for-weight-loss": {
    metaTitle: "Protein for Weight Loss: How Much Per Day?",
    metaDescription:
      "How much protein for weight loss? Simple g/kg targets by body weight, why protein helps in a deficit, and how to hit it with Indian veg and non-veg meals.",
  },
  "calories-in-one-potato": {
    metaTitle: "Calories in 1 Potato (Boiled, Baked, Fries)",
    metaDescription:
      "How many calories in one potato? Small, medium and large aloo for boiled, baked, mashed and fries, with Indian cooking tips and IFCT numbers.",
  },
  "calories-in-1-litre-cow-milk": {
    metaTitle: "Calories in 1 Litre Cow Milk",
    metaDescription:
      "Calories in 1 litre cow milk plus protein and fat: per litre, per glass and vs buffalo or toned milk, with IFCT 2017 numbers and Indian tracking tips.",
  },
  "calories-in-dates": {
    metaTitle: "Dates Calories: Per Date & Per 100 g",
    metaDescription:
      "Calories in dates (khejur): per date, per 3 dates and per 100 g, plus fresh vs dry, workout snack ideas and how to keep portions honest.",
  },
  "calories-in-1-teaspoon-ghee": {
    metaTitle: "1 Teaspoon Ghee Calories (With Tbsp)",
    metaDescription:
      "Calories in 1 teaspoon of ghee and 1 tablespoon, how free-pouring compares, ghee vs oil, and how to keep ghee in an Indian fat-loss or maintenance diet.",
  },
  "calories-in-1-roti": {
    metaTitle: "Calories in 1 Roti (Size, Ghee, Protein)",
    metaDescription:
      "How many calories in 1 roti? Small phulka, medium and large chapati, ghee on top, protein, and how to count rotis on a typical Indian plate.",
  },
  "calories-in-1-banana": {
    metaTitle: "Calories in 1 Banana (Small to Large)",
    metaDescription:
      "Calories in 1 banana: small, medium and large peeled fruit, protein and carbs, ripeness, banana with milk, and how it fits a gym snack or fat-loss day.",
  },
  "calories-in-1-katori-rice": {
    metaTitle: "Calories in 1 Katori of Rice",
    metaDescription:
      "Calories in 1 katori of rice: cooked bowl vs raw grams, small portion and full plate, white vs brown rice, ghee, and how to log rice without guessing.",
  },
  "calories-in-1-katori-dal": {
    metaTitle: "Calories in 1 Katori Dal (Protein)",
    metaDescription:
      "Calories in 1 katori of dal: moong, toor, masoor and chana, protein per bowl, tadka oil, thick vs thin dal, and home dal vs rich restaurant dal.",
  },
};

type SeoRewrite = {
  from: { metaTitle: string; metaDescription: string };
  to: { metaTitle?: string; metaDescription?: string };
};

/**
 * Later title/description rewrites (logged in docs/SEO_SCOREBOARD.md). `from` is
 * the value being replaced; live rows are only updated while they still hold it.
 */
export const SEO_META_REWRITES: Record<string, SeoRewrite> = {
  "how-to-calculate-your-calorie-deficit": {
    from: SEO_META["how-to-calculate-your-calorie-deficit"],
    to: {
      metaTitle: "How to Calculate a Calorie Deficit (With Example)",
      metaDescription:
        "Calculate your calorie deficit in 3 steps: find maintenance calories (TDEE), subtract 10–20%, then check it against weekly weigh-ins. Worked Indian example.",
    },
  },
  "does-walking-help-you-lose-weight": {
    from: SEO_META["does-walking-help-you-lose-weight"],
    to: { metaTitle: "Does Walking Help You Lose Weight? (Steps Guide)" },
  },
  "how-long-does-it-take-to-build-muscle": {
    from: SEO_META["how-long-does-it-take-to-build-muscle"],
    to: { metaTitle: "How Long Does It Take to Build Muscle? Timeline" },
  },
  "how-much-water-should-you-drink": {
    from: SEO_META["how-much-water-should-you-drink"],
    to: { metaTitle: "How Much Water Should You Drink a Day? (Litres)" },
  },
  "protein-before-or-after-workout": {
    from: SEO_META["protein-before-or-after-workout"],
    to: { metaTitle: "Protein Before or After Workout? Research Says" },
  },
};
