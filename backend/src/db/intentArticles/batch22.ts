import {
  DISCLAIMER,
  h2,
  h3,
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

/** Everyday Indian calorie lookups: roti, banana, katori rice, katori dal. */

const SRC_IFCT: IntentSource = {
  title: "ICMR-NIN — Indian Food Composition Tables 2017",
  url: "https://www.nin.res.in/",
  note: "Primary nutrient values for Indian foods (per 100 g edible portion)",
};

const SRC_ICMR_GUIDELINES: IntentSource = {
  title: "ICMR-NIN Dietary Guidelines for Indians",
  url: "https://www.nin.res.in/",
  note: "Household measures and everyday meal patterns for Indian diets",
};

const LINK = {
  thali: "/blog/nutrition/calories-energy/calories-in-indian-thali",
  perDay: "/blog/nutrition/calories-energy/how-many-calories-should-i-eat-per-day",
  potato: "/blog/nutrition/calories-energy/calories-in-one-potato",
  ghee: "/blog/nutrition/dietary-fats/calories-in-1-teaspoon-ghee",
  milk: "/blog/nutrition/calories-energy/calories-in-1-litre-cow-milk",
  riceRoti: "/blog/weight-loss/weight-loss-nutrition/rice-vs-roti-for-weight-loss",
  riceWl: "/blog/weight-loss/weight-loss-nutrition/is-rice-good-for-weight-loss",
  indianWl: "/blog/weight-loss/weight-loss-nutrition/best-indian-foods-for-weight-loss",
  proteinFoods: "/blog/nutrition/protein/best-high-protein-indian-foods",
  dietPlan: "/blog/weight-loss/diet-meal-planning/indian-diet-plan-for-weight-loss",
  proteinWl: "/blog/weight-loss/weight-loss-nutrition/protein-for-weight-loss",
  roti: "/foods/roti",
  banana: "/foods/banana",
  rice: "/foods/rice",
  brownRice: "/foods/brown-rice",
  moong: "/foods/moong-dal",
  toor: "/foods/toor-dal",
};

export const batch22: IntentArticleDef[] = [
  {
    slug: "calories-in-1-roti",
    title: "Calories in 1 Roti: Size, Ghee, Protein and How Many to Eat",
    excerpt:
      "How many calories are in one roti? Clear numbers for a small phulka, a medium chapati and a large roti — plain or with ghee — plus protein, daily counts and the mistakes that make logs drift.",
    quickAnswer: `One medium home roti made from about 30 g of whole wheat atta is about 96 calories and 3.2 g protein, with no ghee. A small phulka from 20 g atta is about 64 calories. A large roti from 40 g atta is about 128 calories. One teaspoon of ghee adds about 45 calories, so a medium roti with ghee is closer to 140. Size and ghee change the total more than the word “roti” does. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "calories in 1 roti",
    metaTitle: "Calories in 1 Roti (Size, Ghee, Protein)",
    metaDescription:
      "How many calories in 1 roti? Small phulka, medium and large chapati, ghee on top, protein, and how to count rotis on a typical Indian plate.",
    tags: ["roti", "chapati", "phulka", "calories", "atta", "Indian food"],
    topics: ["Calories", "Indian Nutrition", "Meal Planning"],
    featuredImageAlt: "Stack of freshly cooked wheat rotis being lifted from a hot tawa",
    relatedSlugs: [
      "calories-in-1-katori-rice",
      "calories-in-1-katori-dal",
      "rice-vs-roti-for-weight-loss",
      "calories-in-1-teaspoon-ghee",
      "calories-in-indian-thali",
    ],
    dayOffset: 12,
    faq: [
      {
        question: "How many calories are in one medium roti?",
        answer:
          "About 96 kcal if the roti is rolled from 30 g of whole wheat atta and cooked dry, with no ghee. Our roti food page uses IFCT 2017 atta at 320 kcal per 100 g. Weigh the dough ball once — many “medium” rotis are closer to 40 g.",
      },
      {
        question: "How many calories does ghee add to a roti?",
        answer:
          "About 45 kcal for one level teaspoon. A free pour from the spoon is often two teaspoons, which can add as much energy as half a roti. Measure ghee for a week if you are tracking closely.",
      },
      {
        question: "Is a phulka lower in calories than a roti?",
        answer:
          "Only if it uses less atta. A small phulka from 20 g atta is about 64 kcal. A puffed phulka rolled from the same 30 g dough as a medium roti has the same calories — puffing removes water, not atta.",
      },
      {
        question: "How much protein is in one roti?",
        answer:
          "About 3.2 g in a medium roti from 30 g atta, using 10.6 g protein per 100 g atta. Three medium rotis give roughly 9.5 g protein. That helps, but roti is still mainly a carbohydrate food — pair it with dal, curd, paneer, eggs or chicken.",
      },
      {
        question: "How many rotis can I eat in a day for weight loss?",
        answer:
          "There is no single number. Two medium rotis at lunch and one or two at dinner can fit many fat-loss plates if dal, sabzi and protein fill the rest. The day’s total calories matter more than banning roti. Use your own calorie target, not a viral roti limit.",
      },
    ],
    sources: [SRC_IFCT, SRC_ICMR_GUIDELINES, SRC.usdaFdc],
    body: [
      p(
        "“One roti” is the most common portion in North Indian kitchens, and it is also one of the easiest numbers to get wrong. Search results jump from 70 to 150 calories because one kitchen rolls a thin phulka and another rolls a thick dinner roti, then someone adds ghee and someone else does not. If you track food, the useful question is not a single magic figure. It is: how much atta went into this roti, and what went on top of it?",
      ),
      p(
        `This guide uses the same reference as our <a href="${LINK.roti}">roti food page</a>: Indian Food Composition Tables 2017 for whole wheat atta, at about <strong>320 kcal per 100 g</strong>. Cooking on a tawa drives off some water. It does not burn away the flour. So the calories in a plain roti are the calories in the atta used to make it.`,
      ),

      h2("Quick answer: calories in 1 roti"),
      p(
        "Start with size, then add fat. A medium roti from 30 g atta is about <strong>96 kcal</strong>. A small phulka from 20 g atta is about <strong>64 kcal</strong>. A large roti from 40 g atta is about <strong>128 kcal</strong>. One teaspoon of ghee is about <strong>45 kcal</strong> on top of any of those.",
      ),
      table(
        ["Roti", "Atta used", "Calories, no ghee", "Protein", "With 1 tsp ghee"],
        [
          ["Small phulka", "20 g", "≈ 64 kcal", "≈ 2.1 g", "≈ 109 kcal"],
          ["Medium roti (common home size)", "30 g", "≈ 96 kcal", "≈ 3.2 g", "≈ 141 kcal"],
          ["Large roti", "40 g", "≈ 128 kcal", "≈ 4.2 g", "≈ 173 kcal"],
          ["100 g atta", "100 g", "≈ 320 kcal", "≈ 10.6 g", "Not a roti — use for weighing"],
        ],
      ),
      p(
        "If your dinner roti is rolled from a dough ball that weighs 45 g, log 45 g of atta — about 144 kcal before ghee. Calling it “1 roti” and using 96 kcal is how a day’s log quietly loses 50 calories per bread, three times a day.",
      ),

      h2("Why roti calories change from kitchen to kitchen"),
      p(
        "Atta is fairly stable. Household rotis are not. Four things move the number, and only one of them is the brand of flour.",
      ),
      ul([
        "<strong>Dough weight.</strong> The dough ball is the honest measure. Diameter alone misleads, because a wide thin roti and a smaller thick roti can use the same flour.",
        "<strong>Water in the dough.</strong> A softer dough feels heavier in the hand for the same atta. Weigh flour or the finished dough ball, not the cooked roti after it has dried on the tawa.",
        "<strong>Dry flour for rolling.</strong> A light dusting is small. A thick coat that stays on the roti adds a few grams. For most home logs this is minor next to ghee.",
        "<strong>Ghee, butter or oil.</strong> This is the swing that turns a modest chapati into a richer bread. One teaspoon is measurable. “Just a little” poured by eye often is not.",
      ]),
      p(
        "Restaurant rotis add two more variables: larger dough balls, and butter brushed on at the end. A tandoori roti or butter roti from a dhaba is not the same food as a dry home phulka. Log them as restaurant bread, or weigh one if you eat them often.",
      ),

      h2("What else is in a medium roti?"),
      p(
        "Calories are only half the log. Using the same IFCT atta values, a medium roti from 30 g atta also brings roughly 19 g carbohydrate, 0.5 g fat, 3.4 g fibre and 3.2 g protein. That fibre is one reason whole wheat roti sits better in many Indian meals than a similar calorie serve of maida bread. The protein is real, and it is still modest.",
      ),
      table(
        ["Nutrient (medium roti, 30 g atta)", "Approximate amount", "What it means on the plate"],
        [
          ["Calories", "≈ 96 kcal", "A carb portion, not a free side"],
          ["Protein", "≈ 3.2 g", "Useful, but dal or curd still does the heavy lifting"],
          ["Carbohydrate", "≈ 19 g", "The main energy in the roti"],
          ["Fat", "≈ 0.5 g", "Plain atta roti is low fat until ghee is added"],
          ["Fibre", "≈ 3.4 g", "Higher than polished white rice of similar calories"],
        ],
      ),
      p(
        "Three medium rotis give about 9.5 g protein and 288 kcal before any ghee. That is a solid start to a meal and still not a high-protein meal on its own. The <a href=\"" +
          LINK.proteinFoods +
          "\">high-protein Indian foods guide</a> is the better place to close a protein gap.",
      ),

      h2("Ghee, butter and oil: the add-on that changes the roti"),
      p(
        `Plain roti is not a high-fat food. Ghee is. Our <a href="${LINK.ghee}">teaspoon of ghee guide</a> uses about 45 kcal per teaspoon. Butter is in the same range per teaspoon. The practical rule is simple: count the roti, then count the fat separately, the same way you would count oil in a sabzi.`,
      ),
      table(
        ["What you ate", "Rough calories", "When this usually happens"],
        [
          ["1 medium roti, dry", "≈ 96 kcal", "Everyday tawa roti, no fat"],
          ["1 medium roti + 1 tsp ghee", "≈ 141 kcal", "Ghee brushed on after cooking"],
          ["1 medium roti + 2 tsp ghee", "≈ 186 kcal", "A generous pour, common when ghee is not measured"],
          ["3 medium rotis, dry", "≈ 288 kcal", "A typical adult lunch or dinner bread count"],
          ["3 medium rotis, 1 tsp ghee each", "≈ 423 kcal", "Same bread, richer finish"],
          ["4 large rotis, dry (40 g each)", "≈ 512 kcal", "Big appetite or restaurant-style rotis"],
        ],
      ),
      p(
        "Look at the last two rows. Four large dry rotis can pass 500 kcal before dal is served. Three medium rotis with unmeasured ghee can land in the same neighbourhood. Neither plate is “wrong.” Both plates need an honest count if the goal is fat loss or a careful gain.",
      ),

      h3("Phulka, chapati, tandoori roti and paratha"),
      p(
        "Names overlap in Indian homes, so use the method, not the name.",
      ),
      ul([
        "<strong>Phulka / chapati / roti:</strong> whole wheat, cooked on a tawa, usually little or no oil in the dough. Calories follow atta weight.",
        "<strong>Puffed phulka:</strong> same atta, more air. Puffing does not remove calories.",
        "<strong>Tandoori roti:</strong> often larger, sometimes with butter. Treat restaurant versions as a bigger bread unless you know the dough weight.",
        "<strong>Paratha:</strong> oil or ghee in the layers, sometimes a filling. A plain paratha is not a roti with a different name. Log flour plus the fat used in cooking.",
        "<strong>Naan and roomali:</strong> different flours, often richer. Do not copy home roti numbers onto restaurant naan.",
        "<strong>Missi, jowar, bajra or ragi roti:</strong> still a flatbread, with a different flour. Calories per 100 g are often in a similar band, but protein, fibre and serving size can differ. Use the flour you actually cooked.",
      ]),

      h2("How many rotis in a day?"),
      p(
        `There is no universal roti quota. A smaller, less active adult in a fat-loss phase may do well with two rotis at one meal and one at another. A larger or harder-training person may eat more and still be inside a sensible calorie target. Start from your daily energy need, not from a comment that says “never eat more than two.” Our guide on <a href="${LINK.perDay}">how many calories to eat per day</a> is the frame. Roti is one line inside that frame.`,
      ),
      table(
        ["Example day pattern", "Roti calories (medium, dry)", "What still has to fit"],
        [
          ["2 rotis at lunch, 1 at dinner", "≈ 288 kcal", "Dal, sabzi, curd or another protein, plus breakfast"],
          ["2 rotis at lunch, 2 at dinner", "≈ 384 kcal", "Common maintenance pattern for many adults"],
          ["3 rotis at one meal only", "≈ 288 kcal", "Fine if the other meal is rice, or if training needs the carbs"],
          ["4 large rotis across the day", "≈ 512 kcal", "Easy to reach if rotis are large and hunger is high"],
        ],
      ),
      p(
        `If fat loss is the goal, the first lever is usually portion and ghee, not dropping roti entirely. Keep one or two rotis, add a katori of dal, fill half the plate with sabzi and salad, and put the protein food on the plate before the third roti. The comparison in <a href="${LINK.riceRoti}">rice vs roti for weight loss</a> is useful when the household eats both.`,
      ),

      h2("Roti for weight loss, maintenance and muscle gain"),
      h3("Weight loss"),
      p(
        "Roti can stay. What usually fails is an uncounted stack. Two medium rotis with dal and sabzi is a complete, familiar meal. Four large rotis with ghee, pickle and a small bowl of dal is a carb-heavy meal that leaves little room for protein. If hunger returns quickly, the fix is often more dal, curd or vegetables, not a fifth roti.",
      ),
      h3("Maintenance"),
      p(
        "At maintenance, roti count can follow appetite and activity. The habit that still pays off is weighing atta once, learning what your “normal” roti weighs, and keeping ghee consistent. Maintenance logs fall apart the same way fat-loss logs do: the bread looks the same every night, and the dough ball does not.",
      ),
      h3("Muscle gain"),
      p(
        "Roti is an easy carbohydrate around training, especially with dal, paneer, eggs or chicken. Three or four rotis can be appropriate when total calories and protein are on target. Adding rotis without adding protein builds a bigger plate, not necessarily more muscle. Pair the extra bread with a protein food rather than with more pickle and papad alone.",
      ),

      h2("A simple way to count rotis without weighing every night"),
      ol([
        "On a normal cooking day, weigh the atta for the batch, or weigh one dough ball.",
        "Divide by the number of rotis. That is your household roti weight.",
        "Multiply by 3.2 to get approximate calories per roti (320 kcal per 100 g).",
        "Decide a ghee rule: none, half a teaspoon, or one teaspoon. Write it down.",
        "For two weeks, count rotis with that rule. Recheck if someone else starts rolling the dough.",
      ]),
      p(
        "Example: 300 g atta makes 10 rotis, so each roti uses 30 g and about 96 kcal. If the same 300 g makes only 8 rotis, each roti is 37.5 g and about 120 kcal. Same kitchen, different count. The scale settles the argument in one evening.",
      ),

      h2("Where roti sits next to rice, dal and the rest of the thali"),
      p(
        `A medium roti at 96 kcal is close to a small serve of rice, not a free bread beside a full plate of chawal. One katori of cooked rice in our rice reference is about 178 kcal, because that katori is built from about 50 g raw rice. Two medium rotis are about 192 kcal — similar energy to that katori, with more fibre and a bit more protein. Neither choice wins by a landslide. Portion and the rest of the <a href="${LINK.thali}">Indian thali</a> decide the meal.`,
      ),
      p(
        `Dal is the usual partner. One katori of home moong dal, before tadka, is about 98 kcal and about 7 g protein in our dal reference. Roti plus dal is a better meal than roti alone, because the dal carries protein and the roti carries familiar energy. Add sabzi cooked with measured oil, and the plate is ordinary food that still tracks cleanly.`,
      ),

      h2("Common roti logging mistakes"),
      ul([
        "Using 70–80 kcal for every roti, including large dinner rotis.",
        "Forgetting ghee because it was “only for taste.”",
        "Logging restaurant butter roti as a home phulka.",
        "Counting paratha, thepla with oil, or stuffed roti as plain chapati.",
        "Ignoring the second helping. The first two rotis were planned. The third was automatic.",
        "Comparing a dry roti with a plate of oily fried rice and declaring roti always lower. The fair comparison is plain roti against plain rice, then add the fat that actually went into each dish.",
      ]),
      p(
        `Potato is another food people undercount in the same way. If aloo sabzi or aloo paratha is on the plate with roti, use the <a href="${LINK.potato}">calories in one potato</a> guide so the filling is not treated as a free vegetable.`,
      ),

      h2("Who should be more careful with roti portions?"),
      p(
        "Most healthy adults can eat roti daily. People who need a personal plan — including anyone managing blood glucose with a clinician, anyone with a prescribed diet, and anyone whose weight is changing quickly without trying — should use household numbers as a starting point and follow professional advice. This page does not replace that advice. It only makes the everyday portion easier to see.",
      ),
      p(
        "Children, older adults and very active people also need different totals. A child’s roti is often smaller. An older adult may need the protein beside the roti more than a strict bread limit. Match the bread to the person and the day.",
      ),

      toolCta(
        "/calorie-calculator",
        "calorie calculator",
        "If you want a personal daily target before you decide how many rotis fit, use the",
      ),

      takeaways([
        "One medium roti from 30 g atta is about 96 kcal and 3.2 g protein, with no ghee.",
        "A small phulka is about 64 kcal; a large roti from 40 g atta is about 128 kcal.",
        "One teaspoon of ghee adds about 45 kcal. Measure it if the log matters.",
        "Weigh atta or a dough ball once. “One roti” is not a fixed weight.",
        "Roti can stay in a fat-loss or muscle-gain diet. The day’s total, protein and ghee decide whether the plate works.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },
  {
    slug: "calories-in-1-banana",
    title: "Calories in 1 Banana: Small, Medium, Large and Everyday Snacks",
    excerpt:
      "How many calories are in one banana? Peeled weights for a small, medium and large fruit, plus protein, carbs, ripeness, banana with milk, and how a banana fits a gym snack or a fat-loss day.",
    quickAnswer: `One medium ripe banana, peeled, about 100 g, is about 105 calories and 1.2 g protein in our IFCT reference. A small banana around 70 g peeled is about 74 calories. A large banana around 130 g peeled is about 137 calories. The peel is not eaten, so weigh or judge the fruit inside. Ripeness makes a banana sweeter. It barely changes the calorie count of the same fruit. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "calories in 1 banana",
    metaTitle: "Calories in 1 Banana (Small to Large)",
    metaDescription:
      "Calories in 1 banana: small, medium and large peeled fruit, protein and carbs, ripeness, banana with milk, and how it fits a gym snack or fat-loss day.",
    tags: ["banana", "kela", "calories", "fruit", "pre-workout", "Indian food"],
    topics: ["Calories", "Indian Nutrition", "Snacks"],
    featuredImageAlt: "Bunch of ripe yellow bananas on a bright yellow background",
    relatedSlugs: [
      "calories-in-1-roti",
      "calories-in-dates",
      "calories-in-1-litre-cow-milk",
      "best-breakfast-for-weight-loss",
      "how-many-calories-should-i-eat-per-day",
    ],
    dayOffset: 12,
    faq: [
      {
        question: "How many calories are in one medium banana?",
        answer:
          "About 105 kcal for a medium ripe banana with about 100 g of peeled fruit. That is the serving on our banana food page, based on IFCT 2017 at 105 kcal per 100 g. A larger fruit is more; a small fruit is less.",
      },
      {
        question: "Does a ripe banana have more calories than a green banana?",
        answer:
          "For the same peeled weight, the difference is small. Ripening turns some starch into sugar, so the fruit tastes sweeter. Use the ripe-banana number unless you are eating a cooked raw-banana sabzi, which is a different dish.",
      },
      {
        question: "Is a banana good before a workout?",
        answer:
          "Yes for many people. One medium banana is an easy carbohydrate snack 30–90 minutes before training. Pair it with milk, curd or a few nuts if you want the snack to last longer than the fruit alone.",
      },
      {
        question: "Can I eat bananas every day and still lose weight?",
        answer:
          "Yes, if the banana fits your calorie target. One banana is a normal fruit serve. Four or five bananas plus milkshakes can quietly become a large calorie block. Count the fruit the way you count roti or rice.",
      },
      {
        question: "How many calories are in a banana milkshake?",
        answer:
          "A medium banana is about 105 kcal. A 200 ml glass of whole cow milk is about 146 kcal. Together that is about 250 kcal before sugar, ice cream, honey or peanut butter. Those extras are usually what turn a simple shake into a high-calorie drink.",
      },
    ],
    sources: [SRC_IFCT, SRC.usdaFdc, SRC_ICMR_GUIDELINES],
    body: [
      p(
        "A banana is the fruit most Indian households already keep on the counter. It is also a snack people either treat as free or fear as “too sugary.” Both reactions skip the useful facts. A banana has a real calorie count. That count depends on the size of the peeled fruit. And a banana eaten alone is a different snack from a banana blended with milk, sugar and dry fruits.",
      ),
      p(
        `Our <a href="${LINK.banana}">banana food page</a> uses IFCT 2017 for ripe robusta banana, peeled: about <strong>105 kcal per 100 g</strong>. That is the baseline for this article. If your fruit is much smaller or larger than 100 g of edible banana, scale the number. Guessing “one banana” without a size is how fruit logs drift the same way roti logs drift.`,
      ),

      h2("Quick answer: calories in 1 banana"),
      p(
        "One medium banana with about 100 g peeled fruit is about <strong>105 kcal</strong>. A small banana around 70 g peeled is about <strong>74 kcal</strong>. A large banana around 130 g peeled is about <strong>137 kcal</strong>. These figures are for the fruit you eat, not the fruit plus peel.",
      ),
      table(
        ["Banana size", "Peeled weight", "Calories", "Protein", "Carbohydrate"],
        [
          ["Small", "≈ 70 g", "≈ 74 kcal", "≈ 0.9 g", "≈ 16.5 g"],
          ["Medium (common serve)", "≈ 100 g", "≈ 105 kcal", "≈ 1.2 g", "≈ 23.6 g"],
          ["Large", "≈ 130 g", "≈ 137 kcal", "≈ 1.6 g", "≈ 30.7 g"],
          ["Per 100 g peeled", "100 g", "≈ 105 kcal", "≈ 1.2 g", "≈ 23.6 g"],
        ],
      ),
      p(
        "A “medium” banana in a shop can be closer to 80 g or 120 g once peeled. If you eat bananas most days, peel and weigh three of them once. After that, small, medium and large become useful words again because you know what they mean in your kitchen.",
      ),

      h2("Why banana calorie counts disagree online"),
      p(
        "You will see 89 kcal, 105 kcal and 120 kcal for “one banana.” Usually the writers are not describing the same fruit.",
      ),
      ul([
        "<strong>With peel vs without peel.</strong> Food tables use the edible portion. A whole banana on a scale includes peel that you do not eat.",
        "<strong>Different sizes.</strong> A small elaichi banana and a large robusta banana are both “one banana.”",
        "<strong>Different databases.</strong> USDA and IFCT are close for banana, but serving definitions differ. Stay with one source for your own log.",
        "<strong>Ripe vs raw preparations.</strong> A fresh ripe fruit is not kele ki sabzi, and neither is a bag of banana chips.",
      ]),
      p(
        "For everyday tracking in India, the practical default is the peeled weight and the IFCT ripe-banana value. If a label or another trusted table uses a slightly different number for the same weight, pick one and stay consistent. A 5–10 kcal difference matters less than forgetting a second banana.",
      ),

      h2("What else is in a medium banana?"),
      p(
        "Besides about 105 kcal, a 100 g peeled banana brings about 23.6 g carbohydrate, 1.2 g protein, 0.3 g fat and 1.9 g fibre. It also contributes potassium and some vitamin B6 and vitamin C as part of a normal diet. Protein is low. A banana is a carbohydrate fruit, not a protein snack. That is why it works before a walk or a gym session, and why it is more filling when it sits next to milk, curd, eggs or nuts.",
      ),
      table(
        ["Nutrient", "Medium banana, ≈100 g peeled", "Plain reading"],
        [
          ["Calories", "≈ 105 kcal", "Similar to one medium roti, a little more"],
          ["Protein", "≈ 1.2 g", "Low — add a protein food if this is the meal"],
          ["Carbohydrate", "≈ 23.6 g", "Most of the energy, including natural sugars and starch"],
          ["Fat", "≈ 0.3 g", "Very low unless you add nuts or milk"],
          ["Fibre", "≈ 1.9 g", "Helps the fruit feel more like food than juice"],
        ],
      ),
      p(
        "Juice is a different product. Blending or juicing does not remove the banana’s calories, and a glass is easy to drink faster than a fruit is easy to eat. Whole banana is the better default when the goal is fullness.",
      ),

      h2("Ripeness, spots and sweetness"),
      p(
        "A banana with brown spots tastes sweeter because ripening has converted some starch to sugar. For the same peeled weight, calories stay in the same neighbourhood. The practical change is appetite: a very sweet banana can make a second one easier to eat. If you are tracking, count both.",
      ),
      p(
        "A firm, less ripe banana is starchier and less sweet. Some people prefer that texture. It is still a banana, and the safe logging default remains the ripe peeled weight unless you have a reason to use another table. Raw banana cooked as a sabzi includes oil, spices and sometimes other vegetables. Log that dish as a cooked sabzi, not as one fresh fruit.",
      ),

      h3("Banana chips and dried banana"),
      p(
        "Fried banana chips are a snack food. Oil and sometimes salt or sugar change the calorie density completely. A small handful can match or pass a whole fresh banana. Dried banana is also denser because water has been removed. Neither belongs in the same log line as “1 banana.” Read the pack if you use packaged chips, and still weigh the handful once.",
      ),

      h2("Banana with milk, curd, oats or peanut butter"),
      p(
        `The fruit is only the start of many Indian snacks. Whole cow milk in our database is about 73 kcal per 100 g, so a 200 ml glass is about <strong>146 kcal</strong> and about 6.5 g protein. Details are in the <a href="${LINK.milk}">cow milk calorie guide</a>. Add the banana and the glass, then add anything else that went into the blender.`,
      ),
      table(
        ["Snack", "What to count", "Rough calories"],
        [
          ["1 medium banana alone", "Fruit only", "≈ 105 kcal"],
          ["Banana + 1 glass whole cow milk", "105 + 146", "≈ 251 kcal"],
          ["Banana + 1 cup milk (≈150 ml)", "105 + 110", "≈ 215 kcal"],
          ["Banana + 1 tbsp peanut butter", "Fruit + the spoon you actually used", "Often 200 kcal or more"],
          ["Banana in a sweet milkshake", "Fruit + milk + sugar, ice cream or syrup", "Can pass 350–500 kcal"],
          ["2 medium bananas", "Two fruits", "≈ 210 kcal"],
        ],
      ),
      p(
        "Peanut butter is easy to underestimate because the spoon looks small. Weigh or level the spoon for a week. Honey, dates paste and sugar in a shake are the same kind of quiet add-on. The banana did not become a problem. The extras did.",
      ),

      h2("Banana before or after training"),
      p(
        "Before training, one banana is a simple carbohydrate that many people tolerate well, especially if a full meal would feel heavy. Eat it 30–90 minutes before the session if that timing suits you. After training, a banana can replace some of the carbohydrate, but the meal still needs protein if the day is supposed to support recovery. Banana plus milk, banana plus curd, or banana plus eggs later in the meal all make more sense than fruit alone after a hard session.",
      ),
      ul([
        "Easy pre-walk or pre-gym option: 1 medium banana.",
        "More staying power: 1 banana with a glass of milk or a bowl of curd.",
        "Higher calorie gain snack: banana, milk and a measured spoon of nut butter.",
        "Poor swap on a fat-loss day: banana milkshake with sugar, plus biscuits, called “just fruit.”",
      ]),
      p(
        "If your stomach prefers toast, poha or roti before training, you do not have to force a banana. It is a convenient option, not a required sports food.",
      ),

      h2("Can bananas fit a weight-loss day?"),
      p(
        `Yes. Fat loss depends on the day’s calorie balance, protein, steps and how full you stay — not on banning fruit. One banana is about 105 kcal, similar to a medium roti. It can replace a biscuit break. It becomes a problem only when fruit is added on top of an already full day, or when “healthy shakes” hide milk, sugar and nut butter.`,
      ),
      p(
        `A useful plate rule: keep fruit as fruit. If breakfast is already poha or eggs and toast, one banana can be the mid-morning snack. If dinner was light and you want something sweet, one banana with curd is clearer than leftover mithai. For the wider pattern, see <a href="${LINK.indianWl}">best Indian foods for weight loss</a> and <a href="${LINK.perDay}">how many calories to eat per day</a>.`,
      ),
      table(
        ["How the banana is used", "Typical calorie effect", "Better habit"],
        [
          ["1 banana as a planned snack", "≈ 105 kcal", "Fits most daily targets"],
          ["1 banana after an already large meal", "Adds 105 kcal you may not need", "Save it for the gap between meals"],
          ["2–3 bananas because they feel light", "210–315 kcal", "Count them like any other carb serve"],
          ["Daily banana shake with sugar", "Often 300+ kcal", "Use milk you have measured, skip added sugar"],
        ],
      ),

      h2("Banana compared with other everyday carbs"),
      p(
        `A medium banana at about 105 kcal sits close to one medium roti at about 96 kcal. It is less than one katori of cooked rice, which is about 178 kcal in our rice reference. Three small bananas can match a rice meal in energy and still leave you less full, because fruit is easy to eat quickly and low in protein. That is not a reason to avoid bananas. It is a reason to decide whether the banana is a snack or part of a meal.`,
      ),
      p(
        "Dates are denser. A few dates can match a banana in calories with less volume. If you rotate fruit, compare weights and calories rather than the number of pieces. The dates guide on this site is the right companion when the snack drawer holds both.",
      ),

      h2("How to log bananas without fuss"),
      ol([
        "Peel the banana. The edible fruit is what counts.",
        "Use small ≈ 70 g, medium ≈ 100 g, large ≈ 130 g until you have weighed your usual fruit.",
        "Log shakes as banana + milk + extras, not as “1 banana.”",
        "Log chips and banana sabzi as separate foods.",
        "If you eat the same size most days, save that size in your tracker and stop debating 5 kcal.",
      ]),
      p(
        "Families often keep bananas for children, gym bags and evening hunger. A shared bunch disappears without anyone logging a serve. If the household is tracking, decide whose snack it was, or keep fruit on a plate instead of grazing from the counter.",
      ),

      h2("Who should ask for personal advice?"),
      p(
        "Banana is an ordinary fruit for most people. If a clinician has given you a diet for blood glucose, kidney disease or another condition, follow that plan rather than a general fruit article. Potassium in banana is a normal food fact, not a reason to self-treat or to fear one fruit. This page is educational. It does not diagnose, and it does not replace personal medical advice.",
      ),

      toolCta(
        "/calorie-calculator",
        "calorie calculator",
        "If you want a daily calorie target so a banana snack has a clear place in the day, use the",
      ),

      takeaways([
        "One medium banana, about 100 g peeled, is about 105 kcal and 1.2 g protein.",
        "Small is about 74 kcal; large is about 137 kcal. Size is the main swing.",
        "Ripeness changes sweetness more than it changes calories for the same weight.",
        "Banana plus milk is about 250 kcal before sugar or nut butter.",
        "Bananas can fit fat loss and training. Count the fruit, and count the shake separately.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },
  {
    slug: "calories-in-1-katori-rice",
    title: "Calories in 1 Katori of Rice: Cooked Bowl, Raw Grams and a Full Plate",
    excerpt:
      "How many calories are in one katori of rice? Our household measure, the raw grams behind it, white vs brown rice, ghee and jeera rice, and how to log rice without guessing from a piled plate.",
    quickAnswer: `In our food database, one katori of cooked rice is the rice cooked from about 50 g of raw milled rice. That is about 178 calories and 4 g protein for white rice, and about 177 calories for brown rice. Cooking roughly triples the weight, so 50 g raw becomes about 150 g cooked. A full plate from 100 g raw rice is about 356 calories. Ghee, fried onions and biryani masala sit on top of the rice calories. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "calories in 1 katori rice",
    metaTitle: "Calories in 1 Katori of Rice",
    metaDescription:
      "Calories in 1 katori of rice: cooked bowl vs raw grams, small portion and full plate, white vs brown rice, ghee, and how to log rice without guessing.",
    tags: ["rice", "chawal", "katori", "calories", "brown rice", "Indian food"],
    topics: ["Calories", "Indian Nutrition", "Meal Planning"],
    featuredImageAlt: "Bowl of plain steamed white rice served with an Indian meal",
    relatedSlugs: [
      "calories-in-1-roti",
      "calories-in-1-katori-dal",
      "is-rice-good-for-weight-loss",
      "rice-vs-roti-for-weight-loss",
      "calories-in-indian-thali",
    ],
    dayOffset: 13,
    faq: [
      {
        question: "How many calories are in 1 katori of rice?",
        answer:
          "About 178 kcal for plain cooked white rice, using our household measure: 1 katori cooked rice comes from about 50 g raw rice, and raw milled rice is 356 kcal per 100 g. Brown rice is almost the same, about 177 kcal for the same raw measure.",
      },
      {
        question: "Why do some sites say 150 g cooked rice is about 195 calories?",
        answer:
          "Those figures usually use a cooked-rice calorie value, around 130 kcal per 100 g, times 150 g. We count from raw rice, because that is how Indian kitchens measure the pot. Both methods are estimates. Pick one and stay with it. Do not mix a raw-rice number with a cooked-rice bowl weight.",
      },
      {
        question: "Is brown rice much lower in calories than white rice?",
        answer:
          "No. In our IFCT reference, raw brown rice is 354 kcal per 100 g and raw white rice is 356 kcal per 100 g. Brown rice brings more fibre. The calorie cut comes from a smaller portion, not from the colour of the grain.",
      },
      {
        question: "How many calories are in a plate of rice?",
        answer:
          "About 356 kcal if the plate was cooked from 100 g raw white rice. Many home plates are larger than one katori and smaller than a restaurant mound. Weigh the raw rice for the household pot once, then divide by the number of plates served.",
      },
      {
        question: "Does ghee on rice add many calories?",
        answer:
          "Yes. One teaspoon of ghee is about 45 kcal. Jeera rice, lemon rice and pulao need the oil or ghee counted on top of the rice. Plain steamed rice is the baseline.",
      },
    ],
    sources: [SRC_IFCT, SRC_ICMR_GUIDELINES, SRC.usdaFdc],
    body: [
      p(
        "“One katori rice” sounds precise until two steel bowls sit side by side and one holds half again as much chawal. Rice calories confuse people for a second reason as well: some charts talk about raw rice, and some talk about cooked rice. Mix those two systems and a normal lunch can be logged at half or double its real energy.",
      ),
      p(
        `This article uses the same rule as our <a href="${LINK.rice}">white rice food page</a>. Values are for <strong>raw milled rice</strong> at about <strong>356 kcal per 100 g</strong> (IFCT 2017). One katori of cooked rice is the serve cooked from about <strong>50 g raw rice</strong>, which is about <strong>178 kcal</strong>. Cooking adds water. It does not add a second helping of rice, and it does not remove the calories that were in the dry grain.`,
      ),

      h2("Quick answer: calories in 1 katori of rice"),
      p(
        "One katori of plain cooked white rice, from about 50 g raw rice, is about <strong>178 kcal</strong> and about <strong>4.0 g protein</strong>. A smaller serve from 30 g raw rice is about <strong>107 kcal</strong>. A plate from 100 g raw rice is about <strong>356 kcal</strong>. Brown rice is almost identical in calories for the same raw weight.",
      ),
      table(
        ["Rice serve", "Raw rice", "Cooked weight (approx.)", "White rice calories", "Protein"],
        [
          ["Small portion", "30 g", "≈ 90 g", "≈ 107 kcal", "≈ 2.4 g"],
          ["1 katori cooked rice", "50 g", "≈ 150 g", "≈ 178 kcal", "≈ 4.0 g"],
          ["1 plate cooked rice", "100 g", "≈ 300 g", "≈ 356 kcal", "≈ 7.9 g"],
          ["100 g raw rice", "100 g", "≈ 300 g cooked", "≈ 356 kcal", "≈ 7.9 g"],
        ],
      ),
      p(
        "The cooked weights are household approximations. Rice variety, soaking and how much water stays in the pot all change the cooked grams. That is why the stable measure is the raw rice, or a katori you have already tied to a known raw weight.",
      ),

      h2("Raw rice vs cooked rice: do not mix the two"),
      p(
        "Raw milled rice is energy-dense because it is dry: 356 kcal per 100 g. Cooked rice is diluted with water, so 100 g of cooked rice has far fewer calories than 100 g of raw rice. A common cooked-rice figure used internationally is around 130 kcal per 100 g. On that system, a 150 g bowl lands near 195 kcal. On our raw-rice system, the katori tied to 50 g raw rice is 178 kcal.",
      ),
      table(
        ["Method", "What you weigh", "Example result", "Safe use"],
        [
          ["Our household method", "Raw rice, or a katori already matched to 50 g raw", "1 katori ≈ 178 kcal", "Use this with our rice food page"],
          ["Cooked-weight method", "Rice after cooking", "150 g cooked often ≈ 195 kcal", "Fine if your whole log uses cooked values"],
          ["Mixed method", "Raw calorie value applied to cooked grams", "A large undercount or overcount", "Do not do this"],
        ],
      ),
      p(
        "If your tracker already has a cooked white rice entry you trust, you may keep it. The mistake is taking 356 kcal per 100 g and multiplying by a cooked bowl weight, or taking 130 kcal per 100 g and multiplying by raw grams. Write the method on the first log and leave it alone.",
      ),

      h2("What is in one katori of white rice?"),
      p(
        "Using 50 g raw white rice, one katori is about 178 kcal, 4.0 g protein, 39 g carbohydrate, 0.3 g fat and 1.4 g fibre. Rice is a clean carbohydrate food. It is low in fat and modest in protein. That is why rice with dal, sambar, rajma, curd, fish, eggs or chicken is a meal, and rice alone is mostly starch and water.",
      ),
      table(
        ["Nutrient", "1 katori white rice (50 g raw)", "1 plate (100 g raw)"],
        [
          ["Calories", "≈ 178 kcal", "≈ 356 kcal"],
          ["Protein", "≈ 4.0 g", "≈ 7.9 g"],
          ["Carbohydrate", "≈ 39 g", "≈ 78 g"],
          ["Fat", "≈ 0.3 g", "≈ 0.5 g"],
          ["Fibre", "≈ 1.4 g", "≈ 2.8 g"],
        ],
      ),
      p(
        "Two katoris are about 356 kcal — the same as one of our full plates. Many people who say “I only ate rice and dal” ate two or three katoris, then added ghee. The dal was not the calorie surprise. The rice refill was.",
      ),

      h2("Brown rice, hand-pounded rice and “healthy” swaps"),
      p(
        `Brown rice keeps the bran. In our <a href="${LINK.brownRice}">brown rice food page</a>, raw brown rice is about 354 kcal per 100 g, with more fibre and a little more protein than white rice. One katori from 50 g raw brown rice is about <strong>177 kcal</strong> and about 4.6 g protein. The useful difference is fibre and chewing, not a dramatic calorie saving.`,
      ),
      table(
        ["Rice, 50 g raw → 1 katori", "Calories", "Protein", "Fibre", "Practical note"],
        [
          ["White milled rice", "≈ 178 kcal", "≈ 4.0 g", "≈ 1.4 g", "Everyday baseline"],
          ["Brown rice", "≈ 177 kcal", "≈ 4.6 g", "≈ 2.2 g", "More fibre, similar energy"],
          ["White rice + 1 tsp ghee", "≈ 223 kcal", "≈ 4.0 g", "≈ 1.4 g", "Ghee is the change you can taste"],
        ],
      ),
      p(
        "Hand-pounded, red or other traditional rices can differ in fibre and micronutrients. Unless you have a trusted table for that grain, weigh the raw rice and treat the calorie count as close to other whole or semi-polished rices, then keep the portion honest. A healthier grain served in a heaped restaurant bowl is still a large serve.",
      ),

      h2("Jeera rice, lemon rice, pulao, fried rice and biryani"),
      p(
        "Plain steamed rice is the baseline. Most rice dishes people actually eat are not plain. Oil or ghee in the tadka, fried onion, nuts, coconut, and the meat or paneer in the pot all add energy. A katori of homemade jeera rice is not “rice plus negligible flavour.” It is rice plus the fat used for that katori’s share of the pot.",
      ),
      ul([
        "<strong>Jeera rice:</strong> start with the rice calories, then add the ghee or oil divided across the serves.",
        "<strong>Lemon rice or curd rice:</strong> count rice, oil or ghee, peanuts or coconut if used, and the curd in curd rice.",
        "<strong>Vegetable pulao:</strong> rice plus oil plus the vegetables. Still usually higher than plain rice.",
        "<strong>Fried rice:</strong> restaurant oil can be substantial. Do not log it as steamed rice.",
        "<strong>Biryani:</strong> rice, fat, and often meat, egg or paneer. Log it as biryani, not as one katori of plain chawal.",
      ]),
      p(
        `Ghee is the add-on people skip most often. One teaspoon is about 45 kcal — see <a href="${LINK.ghee}">calories in 1 teaspoon of ghee</a>. If the family pot used two tablespoons of ghee for four katoris, that is about 1.5 teaspoons per katori, or roughly 65–70 kcal on top of the rice, before any other ingredient.`,
      ),

      h2("How katori size changes the log"),
      p(
        "Indian homes use the word katori for bowls that are not identical. A 150 ml bowl filled level is a common teaching measure. A deeper serving bowl used “just for rice” can hold more. The fix is the same as for roti: measure once.",
      ),
      ol([
        "Cook a normal pot and note the raw rice you started with.",
        "Serve your usual katori, level, not heaped.",
        "Count how many katoris the pot made.",
        "Divide raw rice by katoris. That is your household katori in raw grams.",
        "Multiply raw grams by 3.56 for white rice calories.",
      ]),
      p(
        "Example: 200 g raw rice makes 4 level katoris, so each katori is 50 g raw and about 178 kcal. If the same 200 g makes only 3 generous bowls, each bowl is about 67 g raw and about 238 kcal. The bowl did not become unhealthy. It became a larger serve.",
      ),

      h2("Rice for weight loss, maintenance and training"),
      h3("Weight loss"),
      p(
        `Rice can stay on a fat-loss plate. The <a href="${LINK.riceWl}">is rice good for weight loss</a> guide covers the bigger picture. In practice, one katori with dal, sabzi and a protein food is a steadier meal than a piled plate of rice with a spoon of dal on the side. If hunger is the problem, add vegetables and protein before you add a second katori.`,
      ),
      h3("Maintenance"),
      p(
        "At maintenance, rice portions can rise and fall with activity. Keep the katori consistent so a quieter week does not silently become two extra serves a day. Rice is easy to refill because it is mild and familiar. Put the serving spoon down after the planned katoris, then decide on a second help from hunger, not from habit.",
      ),
      h3("Training and muscle gain"),
      p(
        "Rice is useful around training because it is easy to digest for many people and easy to scale. A larger rice serve after lifting can fit a gaining plan if protein is already covered. The rice still counts. Gaining does not require unmeasured fried rice every night. Plain rice plus dal, eggs, chicken or paneer is usually the cleaner way to add calories.",
      ),

      h2("Rice and roti on the same day"),
      p(
        `Some plates carry both. Two medium rotis are about 192 kcal. One katori of rice is about 178 kcal. Eating both, plus dal and sabzi, can be a full meal — or too much for a smaller fat-loss target — depending on the rest of the day. Use <a href="${LINK.riceRoti}">rice vs roti for weight loss</a> when you are choosing one staple, and still count both when the thali includes both. The <a href="${LINK.thali}">Indian thali calorie guide</a> is the better page for the whole plate.`,
      ),
      table(
        ["Staple serve", "Approx. calories", "Fibre and protein character"],
        [
          ["1 medium roti, no ghee", "≈ 96 kcal", "More fibre than rice; about 3.2 g protein"],
          ["2 medium rotis, no ghee", "≈ 192 kcal", "Close to one katori of rice in energy"],
          ["1 katori white rice", "≈ 178 kcal", "Easy carbohydrate; about 4 g protein"],
          ["1 katori rice + 1 medium roti", "≈ 274 kcal", "A double staple — count both"],
        ],
      ),

      h2("Dal chawal as a meal, not as “just rice”"),
      p(
        `One katori of rice plus one katori of moong dal is about 178 + 98 = 276 kcal before tadka, with the dal supplying most of the protein. Add one teaspoon of ghee or oil in the tadka and the meal is about 320 kcal. That is a reasonable home lunch for many people. Two katoris of rice, two katoris of oily dal and papad is a different meal. Build the plate in this order: dal, sabzi, protein if you eat it, then the planned rice.`,
      ),
      p(
        "South Indian meals may centre rice with sambar and poriyal. North Indian meals may put rice after rotis. The tracking rule does not change with the region. Count every staple that landed on the plate, and count the cooking fat once.",
      ),

      h2("Common rice logging mistakes"),
      ul([
        "Logging a heaped dinner plate as one katori.",
        "Using cooked grams with raw-rice calories.",
        "Treating brown rice as half the calories of white rice.",
        "Logging biryani, pulao or fried rice as plain steamed rice.",
        "Forgetting the second katori after saying the meal was “light.”",
        "Ignoring ghee because it was mixed through the pot rather than served on the side.",
      ]),
      p(
        "Leftover rice reheated the next day has the same calories as the rice you stored. Cooling and reheating is a food-safety habit. It is not a calorie trick you can count on for fat loss. If you saved half the pot, log the portion you ate.",
      ),

      h2("A steady rice habit that does not feel like a diet"),
      p(
        `You do not need a new rice brand to eat with more clarity. Use one katori, level it, keep dal and vegetables generous, and put ghee on a teaspoon when you want it. If you want rice at both lunch and dinner, plan both serves inside the day’s calories. If you want <a href="${LINK.dietPlan}">a full week of Indian meals</a>, use a diet plan that already portions the staples rather than inventing a new rice rule every morning.`,
      ),

      toolCta(
        "/calorie-calculator",
        "calorie calculator",
        "If you want a daily calorie target before you set your rice portion, use the",
      ),

      takeaways([
        "One katori of plain white rice, from about 50 g raw rice, is about 178 kcal and 4 g protein.",
        "A plate from 100 g raw rice is about 356 kcal. A small 30 g raw serve is about 107 kcal.",
        "Brown rice is almost the same calories as white rice. The gain is fibre, not a free extra bowl.",
        "Do not mix raw-rice calories with cooked bowl weights.",
        "Ghee, pulao, fried rice and biryani need their fat and extras counted on top of plain rice.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },
  {
    slug: "calories-in-1-katori-dal",
    title: "Calories in 1 Katori of Dal: Moong, Toor, Masoor, Protein and Tadka",
    excerpt:
      "How many calories are in one katori of dal? Home-style numbers for moong, toor, masoor and chana dal, protein per bowl, tadka oil, thin vs thick dal, and why dal makhani is a different dish.",
    quickAnswer: `One katori of home dal in our database is cooked from about 30 g of dry dal. Plain moong dal at that measure is about 98 calories and 7.2 g protein, before tadka. Toor, masoor and chana dal land in the same calorie band, roughly 97–99 calories per katori, with about 6.5–7.3 g protein. One teaspoon of oil or ghee in the tadka adds about 40–45 calories. Restaurant dal makhani, with butter and cream, is not the same food as everyday ghar ki dal. ${DISCLAIMER}`,
    categorySlug: "nutrition",
    subcategorySlug: "calories-energy",
    primaryKeyword: "calories in 1 katori dal",
    metaTitle: "Calories in 1 Katori Dal (Protein)",
    metaDescription:
      "Calories in 1 katori of dal: moong, toor, masoor and chana, protein per bowl, tadka oil, thick vs thin dal, and home dal vs rich restaurant dal.",
    tags: ["dal", "moong dal", "toor dal", "katori", "calories", "protein", "Indian food"],
    topics: ["Calories", "Protein", "Indian Nutrition"],
    featuredImageAlt: "Bowl of yellow dal with green chilli, lemon and onion on a wooden table",
    relatedSlugs: [
      "calories-in-1-katori-rice",
      "calories-in-1-roti",
      "dal-vs-chicken-for-protein",
      "best-high-protein-indian-foods",
      "calories-in-indian-thali",
    ],
    dayOffset: 13,
    faq: [
      {
        question: "How many calories are in 1 katori of dal?",
        answer:
          "About 98 kcal for plain moong dal cooked from 30 g dry dal, before tadka. Toor dal is about 99 kcal, masoor about 97 kcal and chana dal about 99 kcal for the same 30 g dry measure. Add about 40–45 kcal for each teaspoon of oil or ghee that belongs to that bowl.",
      },
      {
        question: "How much protein is in one katori of dal?",
        answer:
          "About 7.2 g for moong, 7.3 g for masoor, 6.5 g for toor and 6.5 g for chana dal, using 30 g dry dal. Two katoris roughly double that. Dal helps a vegetarian plate, and two bowls still do not replace a full daily protein target for many adults.",
      },
      {
        question: "Does thin dal have fewer calories than thick dal?",
        answer:
          "If both bowls were cooked from the same 30 g dry dal, the calories are similar. Extra water changes thickness, not the dal you started with. A thicker bowl can still be higher if it used more dry dal.",
      },
      {
        question: "Is dal makhani the same as everyday dal?",
        answer:
          "No. Dal makhani usually includes butter, cream and a longer, richer cook. Log it as a restaurant or special dish. Everyday toor or moong dal with a measured tadka is the lower, simpler baseline.",
      },
      {
        question: "Can I eat dal every day and lose weight?",
        answer:
          "Yes. Dal is a useful daily food because it brings protein and fibre for a modest calorie cost. The plate still needs a sensible staple portion, vegetables and a tadka that is measured rather than free-poured.",
      },
    ],
    sources: [SRC_IFCT, SRC_ICMR_GUIDELINES, SRC.whoProtein],
    body: [
      p(
        "Dal is the protein bowl on millions of Indian plates, and it is still easy to log badly. One home calls a watery moong “one katori.” Another serves a thick chana dal finished with a heavy tadka. A restaurant bowl of dal makhani arrives with butter on top. All three are called dal. They are not the same calorie entry.",
      ),
      p(
        `This guide follows our pulse food pages. Values are for <strong>dry dal</strong>, and one katori of cooked dal is the serve made from about <strong>30 g dry dal</strong>. For <a href="${LINK.moong}">moong dal</a>, that is about <strong>98 kcal</strong> and <strong>7.2 g protein</strong> before the tadka. Cooking water changes the volume in the bowl. It does not erase the dal you rinsed and pressure-cooked.`,
      ),

      h2("Quick answer: calories in 1 katori of dal"),
      p(
        "Plain home dal from 30 g dry pulses is roughly <strong>97–99 kcal per katori</strong>, depending on the dal. Protein is about <strong>6.5–7.3 g</strong>. Add the tadka separately. One teaspoon of oil or ghee is about 40–45 kcal. A second katori doubles the dal, and it doubles the tadka only if the second bowl was finished the same way.",
      ),
      table(
        ["Dal, 1 katori (≈30 g dry)", "Calories before tadka", "Protein", "Fibre", "Dry-dal reference"],
        [
          ["Moong dal", "≈ 98 kcal", "≈ 7.2 g", "≈ 2.8 g", "326 kcal, 23.9 g protein / 100 g"],
          ["Toor / arhar dal", "≈ 99 kcal", "≈ 6.5 g", "≈ 2.7 g", "331 kcal, 21.7 g protein / 100 g"],
          ["Masoor dal", "≈ 97 kcal", "≈ 7.3 g", "≈ 3.1 g", "322 kcal, 24.4 g protein / 100 g"],
          ["Chana dal", "≈ 99 kcal", "≈ 6.5 g", "≈ 4.5 g", "329 kcal, 21.6 g protein / 100 g"],
        ],
      ),
      p(
        "Those four dals are close in calories. Choose by taste, digestion and the meal, not because one everyday dal is a miracle fat-loss food. Chana dal brings more fibre. Masoor and moong bring a little more protein per katori in this reference. The tadka and the second helping still move the bowl more than the choice between moong and toor.",
      ),

      h2("Why dal calories depend on dry grams, not on how full the bowl looks"),
      p(
        "Dal swells and takes up water. A thin dal can fill a large katori and still come from 30 g dry dal. A thick dal can sit lower in the bowl and come from 40–50 g. If you log “1 katori” without knowing the dry measure, you are guessing.",
      ),
      ul([
        "<strong>Weigh dry dal for the pot once.</strong> 120 g dry dal for four people is 30 g each, if everyone gets one equal serve.",
        "<strong>Notice the second ladle.</strong> A refill is another portion of the pot, not a free garnish.",
        "<strong>Separate the tadka.</strong> Oil, ghee, butter and cream are not inside the dry-dal number.",
        "<strong>Watch mixed dals.</strong> Dal fry, panchmel and restaurant mixes need the recipe, not a single moong value, if you eat them often.",
      ]),
      p(
        "Example: the family cooker used 150 g dry moong dal and the pot served five katoris. Each katori used 30 g and about 98 kcal before tadka. If the same 150 g served only three thick bowls, each bowl used 50 g and about 163 kcal before tadka. Same dal, different serve.",
      ),

      h2("Protein in dal: useful, and easy to overestimate"),
      p(
        `Dal is one of the most practical vegetarian proteins in an Indian kitchen. It is not a complete substitute for a full protein plan by itself. One katori gives about 7 g protein. Two katoris give about 14 g. Many adults aiming to lose fat or train regularly need more protein across the day than dal alone usually provides. See <a href="${LINK.proteinWl}">protein for weight loss</a> for the daily target, and <a href="${LINK.proteinFoods}">high-protein Indian foods</a> for foods that close the gap.`,
      ),
      table(
        ["Dal serve", "Approx. protein", "What it covers", "What it does not cover"],
        [
          ["1 katori moong or masoor", "≈ 7 g", "A useful part of lunch or dinner", "A full meal’s protein for many adults"],
          ["2 katoris", "≈ 14 g", "A stronger vegetarian base", "The whole day’s target"],
          ["1 katori + curd or paneer or eggs", "Dal protein + the side", "A more complete plate", "Nothing, if the staple portion is still planned"],
          ["Dal makhani, restaurant bowl", "Varies", "A richer dish", "Do not assume it matches home moong"],
        ],
      ),
      p(
        "Pairing dal with rice or roti improves the meal because grains and pulses together give a more useful amino-acid pattern than either food alone. That is a food-combination point, not a reason to eat unlimited rice. The classic plate still works: dal, a planned staple, sabzi, and curd or another protein if the day needs it.",
      ),

      h2("Tadka, ghee, butter and the calories people forget"),
      p(
        `The dry dal is the baseline. The tempering is the variable. Cumin, hing, turmeric and tomato add flavour and very little energy compared with the fat. Oil and ghee are the lines that matter. Use about 40 kcal for a teaspoon of cooking oil and about 45 kcal for a teaspoon of ghee. The <a href="${LINK.ghee}">ghee teaspoon guide</a> is the companion page if the family uses ghee every night.`,
      ),
      table(
        ["Bowl", "Dal calories", "Tadka or finish", "Approx. bowl total"],
        [
          ["1 katori moong, plain", "≈ 98 kcal", "None", "≈ 98 kcal"],
          ["1 katori moong + 1 tsp oil tadka", "≈ 98 kcal", "≈ 40 kcal", "≈ 138 kcal"],
          ["1 katori toor + 1 tsp ghee tadka", "≈ 99 kcal", "≈ 45 kcal", "≈ 144 kcal"],
          ["2 katoris moong + 2 tsp oil", "≈ 196 kcal", "≈ 80 kcal", "≈ 276 kcal"],
          ["Dal with butter or cream finish", "Start from dry dal", "Butter and cream counted in full", "Often far above home dal"],
        ],
      ),
      p(
        "A shared tadka needs dividing. If the pot used 3 teaspoons of oil and served 4 katoris, each katori carries about three-quarters of a teaspoon, not a full extra teaspoon and not zero. Write the pot total once. Then the bowl is easy.",
      ),

      h3("Onion, tomato, spinach and mixed vegetable dal"),
      p(
        "Palak dal, tomato dal and dal with lauki or other vegetables are still dal meals. Vegetables add volume, fibre and micronutrients, with a smaller calorie change than oil does. Count the dry dal, count the fat, and treat a large handful of vegetables as a helpful extra rather than a new calorie category. Fried onion on top is different: if the onion was fried in oil, that oil belongs in the log.",
      ),

      h2("Dal chawal and dal roti: the meals people actually eat"),
      p(
        `Dal rarely arrives alone. One katori of moong dal plus one katori of white rice is about 98 + 178 = <strong>276 kcal</strong> before tadka and ghee. Add one teaspoon of oil to the dal and the lunch is about 316 kcal, with roughly 11 g protein from the dal and rice together. That is a clear, ordinary meal.`,
      ),
      table(
        ["Home meal", "Approx. calories before extra ghee", "Approx. protein"],
        [
          ["1 katori moong dal + 1 medium roti", "≈ 98 + 96 = 194 kcal", "≈ 10.4 g"],
          ["1 katori moong dal + 2 medium rotis", "≈ 98 + 192 = 290 kcal", "≈ 13.5 g"],
          ["1 katori moong dal + 1 katori rice", "≈ 98 + 178 = 276 kcal", "≈ 11.2 g"],
          ["2 katori dal + 1 katori rice", "≈ 196 + 178 = 374 kcal", "≈ 18.4 g"],
          ["Any of the above + 1 tsp tadka oil", "Add ≈ 40 kcal", "Protein unchanged"],
        ],
      ),
      p(
        `These meal totals are why dal is so useful on a fat-loss or maintenance day. The bowl itself is modest. The meal grows when rice, roti and ghee grow. For the staple side of the same plate, use <a href="/blog/nutrition/calories-energy/calories-in-1-katori-rice">calories in 1 katori of rice</a> and <a href="/blog/nutrition/calories-energy/calories-in-1-roti">calories in 1 roti</a>. For the whole plate, use the <a href="${LINK.thali}">Indian thali guide</a>.`,
      ),

      h2("Dal makhani, dal fry and restaurant bowls"),
      p(
        "Restaurant dal is often thicker, sweeter or richer than weekday home dal. Butter, cream, cashew paste and a generous oil tadka can push a bowl well past the home number. If you eat out, do not log dal makhani as 98 kcal. Use a restaurant estimate, share the bowl, or treat it as an occasional dish and keep the rest of the day simpler.",
      ),
      p(
        "Home dal fry sits between the two. It is still built from dry dal, but the tadka is usually heavier than plain pressure-cooked dal, and sometimes butter finishes the pan. Cook it, note the oil, and give that recipe its own saved entry if it is a weekly dish. One careful cook-through is enough. You do not need to rebuild the recipe every Tuesday.",
      ),

      h2("Dal for weight loss, maintenance and muscle gain"),
      h3("Weight loss"),
      p(
        `Dal earns its place because it adds protein and fibre without a large calorie cost. A fat-loss plate can keep one or two katoris, cut back a little on the staple if the day is tight, and keep the tadka measured. Dal does not cancel a large rice portion. It makes a smaller staple portion more satisfying. The wider food list is in <a href="${LINK.indianWl}">best Indian foods for weight loss</a>.`,
      ),
      h3("Maintenance"),
      p(
        "At maintenance, dal can stay daily. The habit worth keeping is the dry measure for the pot, especially in a family where one person wants thick dal and another wants soupier dal. Thickness preference is fine. The dry grams still decide the calories.",
      ),
      h3("Muscle gain"),
      p(
        `Dal helps, and many lifters still need more protein than dal and roti alone provide. Two katoris at lunch and a protein food at dinner is a stronger pattern than three bowls of thin dal and no other protein. Compare pulses with animal protein in <a href="/blog/nutrition/protein/dal-vs-chicken-for-protein">dal vs chicken for protein</a> if that choice is relevant to your diet. Vegetarians can add curd, paneer, tofu, soya or milk rather than only adding more dal water.`,
      ),

      h2("How to cook and log dal once, then stop guessing"),
      ol([
        "Weigh the dry dal for the pot.",
        "Cook the usual way. Do not drain away the point of the dish and then guess.",
        "Measure the oil or ghee for the tadka.",
        "Count the katoris served, including refills.",
        "Save one line in your log: dry grams per katori, plus tadka per katori.",
      ]),
      p(
        "After that, weekday dal becomes a repeat entry. Change the entry when the recipe changes — chana dal instead of moong, or butter instead of a teaspoon of oil — not because the bowl looks slightly fuller.",
      ),

      h2("Common dal logging mistakes"),
      ul([
        "Logging every dal as a low number and ignoring the tadka.",
        "Treating a thick 50 g dry-dal bowl as the same as a 30 g katori.",
        "Counting dal makhani as home moong dal.",
        "Assuming one katori covers the day’s protein.",
        "Forgetting the refill because dal feels like a side, not a serve.",
        "Adding calories for water. Water changes thickness. Dry dal changes calories.",
      ]),
      p(
        "Sprouted moong salad is another related food with a different serve. It is not a katori of cooked dal. If sprouts are a regular snack or dinner, give them their own entry rather than borrowing the cooked-dal number.",
      ),

      h2("Who should use personal advice?"),
      p(
        "Dal is everyday food for most people. Anyone with a prescribed diet, a digestive condition that needs individual care, or a medical protein or potassium plan should follow their clinician rather than a general katori guide. This article is educational. It does not diagnose deficiency or disease, and it does not replace personal advice.",
      ),

      toolCta(
        "/protein-calculator",
        "protein calculator",
        "If you want a daily protein target so you can see how far one or two katoris of dal go, use the",
      ),

      takeaways([
        "One katori of home dal from about 30 g dry dal is roughly 97–99 kcal before tadka.",
        "Moong is about 98 kcal and 7.2 g protein; toor, masoor and chana sit in the same calorie band.",
        "Thickness from water does not decide calories. Dry dal weight does.",
        "One teaspoon of tadka oil or ghee adds about 40–45 kcal.",
        "Dal chawal or dal roti can be a clear everyday meal when the staple and the fat are counted with the dal.",
      ]),
      p(DISCLAIMER),
    ].join("\n"),
  },
];
