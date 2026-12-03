export type FoodCopyEnrichment = {
  slug: string;
  intro: string;
  tips: string[];
  robotsIndex?: boolean;
};

/** Deep intros for seeded IFCT foods (batches 1–5) — applied via content migration. */
export const FOOD_COPY_ENRICHMENTS: FoodCopyEnrichment[] = [
  {
    slug: "paneer",
    robotsIndex: true,
    intro:
      "Paneer sits at the centre of many North Indian plates — bhurji at breakfast, skewers at dinner, cubes in gravies. For muscle gain it is one of the few vegetarian foods that delivers roughly 15–20 g protein in a modest 100 g portion, plus useful calcium from milk solids. On a fat-loss diet the same portion can feel heavy because milk fat travels with the protein; restaurant malai paneer or deep-fried tikka can triple what you logged from raw paneer alone. Home cooks often underestimate how much oil the pan adds during bhurji. Weigh cubes on a kitchen scale once so your 'two slices' match the numbers on this page. Toned-milk paneer from the dairy counter is a practical swap when calories need to come down without dropping protein entirely. Pair paneer with dal and roti when bulking; when cutting, keep the portion fixed and load the plate with salad or sabzi volume instead of extra cheese.",
    tips: [
      "Weigh paneer once — pack labels and cube size vary a lot.",
      "Prefer grill, air-fryer or dry bhurji over cream-based restaurant gravies.",
      "Toned-milk paneer cuts fat while keeping most of the protein.",
      "Bulking: 150–200 g with rice and dal; cutting: cap near 75–100 g.",
      "Log the oil you cook with; it often exceeds the paneer itself.",
    ],
  },
  {
    slug: "moong-dal",
    robotsIndex: true,
    intro:
      "Yellow moong dal is the dal many households reach for when someone wants something light — thin consistency, gentle on the stomach, and quick after a soak. Per 100 g dry it ranks among the higher-protein everyday pulses, which makes it useful for vegetarians who need plant protein without leaning only on paneer or whey. For fat loss, a bowl of moong dal with roti and vegetables can anchor a meal while staying relatively low in fat, provided the tadka is measured. Muscle gain works the same way at larger portions: two bowls plus rice post-training is a classic home combo. The trap in Indian cooking is generous ghee in the tadka and sugar in certain South Indian variants; those extras do not show up in IFCT dry-dal numbers. Soak 30–60 minutes for even cooking, skim foam when boiling, and finish with lemon and coriander instead of extra butter when calories are tight.",
    tips: [
      "Soak briefly for faster, even cooking; skip long pressure if you prefer whole texture.",
      "Keep tadka oil or ghee to a measured teaspoon per serving.",
      "Pair with roti or rice and a non-starchy sabzi for balanced macros.",
      "Moong chilla and sprouts bump protein without heavy gravy.",
      "Log restaurant dal fry separately — it is often richer than home.",
    ],
  },
  {
    slug: "toor-dal",
    robotsIndex: true,
    intro:
      "Toor dal (arhar) is the backbone of sambar in the South and everyday dal tadka in the North. Its protein and fibre per 100 g dry make it a workhorse for vegetarian muscle-supporting meals at a fraction of the cost of animal protein. When you are eating for fat loss, sambar poured over idli or a modest cup of dal with one or two rotis keeps energy moderate — but watch coconut, jaggery and extra oil in festive sambar recipes. Bulking lifters often stack dal-rice combos twice a day; the habit works if total calories and protein targets are tracked, not guessed. Pressure-cook to a smooth texture for toddlers and athletes alike, then temper with mustard, curry leaves and a small spoon of oil rather than a free pour from the jar. If sodium is a concern, rinse pickles and papad on the side instead of salting the dal heavily.",
    tips: [
      "Standardise one katori size so daily dal portions stay comparable.",
      "Sambar calories rise with coconut and oil — adjust when cutting.",
      "Mix with brown rice or extra vegetables when white rice dominates the plate.",
      "Leftover dal thins well into soup with spinach for volume.",
      "Combine with a second protein (curd, egg, chicken) on heavy training days.",
    ],
  },
  {
    slug: "masoor-dal",
    robotsIndex: true,
    intro:
      "Masoor cooks faster than most dals and turns creamy without much effort, which is why busy weeknight kitchens love it. Split red lentils carry solid plant protein and iron on paper — helpful for vegetarians and eggetarians building meals around dal. For fat loss, masoor dal soup with tomatoes and carrots fills a bowl with few calories from the pulse itself; adding butter or cream at the end is what changes the math. Muscle gain favours larger servings with jeera rice or roti and a side of paneer or eggs when you need more protein in one sitting. In North India masoor often appears in khichdi with rice; that pairing is comfort food and can be glycemic-heavy, so athletes sometimes balance it with extra dal proportion or a protein side. Avoid burning the tadka — bitter dal leads people to compensate with more ghee.",
    tips: [
      "No long soak needed; rinse until water runs clear.",
      "Tomato-based masoor keeps gravies lighter than cream styles.",
      "Khichdi works for recovery if you size the rice portion.",
      "Add lemon at the end for iron absorption context with meals.",
      "Restaurant dal makhani style masoor blends are much higher in fat.",
    ],
  },
  {
    slug: "chana-dal",
    robotsIndex: true,
    intro:
      "Chana dal is nuttier and chewier than moong or masoor, and it is the parent of besan — so the same pulse shows up in laddoos, pakoras and savoury batters. That versatility matters for meal planning: dry roasted dal as a crunchy topping, boiled dal in curry, or besan chilla for breakfast protein. Fat-loss plates benefit from boiled chana dal with minimal oil and plenty of vegetables; festival sweets and fried snacks built from besan are where calories spike without feeling like a 'meal'. For muscle building, combine chana dal curry with rice and yogurt or add besan to missi roti for extra protein in the roti itself. Fibre is high, so increase water intake when you suddenly eat larger portions. Soak chana dal longer than moong for even doneness, and pressure-cook with turmeric — a household habit that does not change macros but improves digestibility for many people.",
    tips: [
      "Roast a small batch for salad crunch instead of sev on chaat.",
      "Besan dishes need separate calorie logging from plain boiled dal.",
      "Soak 2–4 hours for even cooking in curry form.",
      "Pair with curd or raita to round out a vegetarian lunch.",
      "Skip deep-fried besan snacks on deficit weeks unless budgeted.",
    ],
  },
  {
    slug: "rajma",
    robotsIndex: true,
    intro:
      "Rajma-chawal is cultural comfort and, when portioned deliberately, a credible gym meal: kidney beans supply plant protein and fibre, and rice supplies training carbohydrate. For fat loss the whole plate matters — a large mound of rice, extra spoon of rajma gravy fat, and pickle on the side can exceed a single bowl's worth of beans. Muscle gain often uses a bigger rice serving post-leg day; beans help but are not as protein-dense per 100 g as chicken, so lifters sometimes add curd, eggs or a second protein. Overnight soaking reduces cook time and digestive discomfort for many people; discard soaking water if your household tradition does so. Tomatoes, onions and spices add negligible calories compared with the oil used to fry the masala base — that step is where home and restaurant rajma diverge. Meal prep rajma in bulk, freeze in portions, and reheat with a splash of water instead of extra ghee.",
    tips: [
      "Soak rajma 8+ hours; undercooked beans are hard to digest.",
      "Measure rice separately — it usually dominates plate calories.",
      "Tomato-onion masala: limit oil when frying the base.",
      "Add paneer or boiled eggs when you need more protein per meal.",
      "Canned rajma is fine for speed; rinse if sodium is high.",
    ],
  },
  {
    slug: "kala-chana",
    robotsIndex: true,
    intro:
      "Kala chana (black chickpeas) is denser and more fibre-rich than many dals, which makes it excellent for satiety on a calorie budget. Street chaat with boiled kala chana, onion and lemon can be a high-volume snack; the same pulse in a coconut-heavy curry behaves like a fat-loss obstacle if portions are large and oil is generous. Vegetarians aiming for muscle often use kala chana as a midday protein alongside curd or as a salad with cucumber and tomato after boiling. Sprouted kala chana is a common winter snack in parts of North India — crunchy, low oil, and easy to carry. Pressure-cook with salt and bay leaf, then split batches: one for chaat, one for dry sabzi with minimal mustard oil. Compared with white chana, textures differ but the planning lesson is the same: boil plain, flavour at serving time so you control fat per portion.",
    tips: [
      "Sprout for snacking; boil for curries and chaat bases.",
      "Chaat stays lighter without sev, extra potato and sweet chutney.",
      "Fibre is high — increase water and portion up gradually.",
      "Combine with buttermilk or curd for a complete-feeling lunch.",
      "Dry-roast spices instead of deep-frying when making sabzi.",
    ],
  },
  {
    slug: "boiled-egg",
    robotsIndex: true,
    intro:
      "A boiled egg is one of the cheapest complete proteins in India — no added cooking fat unless you peel and eat it plain. Two eggs at breakfast or after training is a familiar pattern for muscle gain and for fat loss when the rest of the meal stays modest. Hostels, offices and travel tiffin boxes rely on boiled eggs because they survive without refrigeration for a few hours better than many cooked dishes. The yolk carries most of the fat and micronutrients; whole eggs fit most balanced diets, while some cutters eat more whites and fewer yolks to keep protein high and fat lower — a personal preference, not a rule for everyone. Avoid counting restaurant anda curry as boiled-egg macros; gravy oil changes everything. Soft boil for dosa side, hard boil for salad — either way, batch-cook six at once in a pot to remove weekday friction.",
    tips: [
      "Batch-boil 6–8 eggs on Sunday for grab-and-go protein.",
      "Plain eggs beat fried anda in oil when calories are tight.",
      "Pair with roti or fruit, not always with buttered toast.",
      "Peel under running water to save time before the gym.",
      "Log bhurji and curry eggs separately from boiled.",
    ],
  },
  {
    slug: "chicken-breast",
    robotsIndex: true,
    intro:
      "Skinless chicken breast is the default lean protein in many Indian gym diets — tandoori, grilled, shredded in salads, or sliced into wraps. Per 100 g it delivers high protein with little fat when skin and visible fat are trimmed, which helps fat-loss meal prep where every gram of oil counts. Muscle gain uses larger portions with rice, roti or millet and often cycles breast with thigh when flavour matters. The mistake is assuming all 'chicken' is breast: biryani, butter chicken and fried street portions use different cuts and cooking methods. At home, marinate with yogurt and spices instead of cream, cook on a non-stick or air fryer, and rest the meat before slicing so it stays juicy without extra butter. Fresh wet markets and frozen fillets both work; brine briefly in salted water if breast dries out. Pair with dal and sabzi on Indian plates rather than only living on plain chicken and broccoli.",
    tips: [
      "Trim skin and visible fat before weighing raw breast.",
      "Yogurt marinades add flavour without cream-based gravies.",
      "Air-fryer or grill keeps oil lower than shallow fry.",
      "Weigh raw; cooked weight shrinks — do not confuse the two.",
      "Alternate with thigh occasionally for taste on maintenance calories.",
    ],
  },
  {
    slug: "roti",
    robotsIndex: true,
    intro:
      "Whole wheat roti (chapati) is everyday energy for much of North India — modest fat when rolled thin and cooked dry on a tawa, but easy to stack three or four without noticing the carb total. For muscle gain, two rotis with dal, sabzi and a protein (paneer, egg, chicken) is a classic mass-building template. Fat loss often moves to one or two smaller rotis and a larger vegetable portion, or swaps occasional meals to millet rotis for variety and fibre. Ghee on top is traditional and delicious; a teaspoon per roti is measurable, a free pour is not. Restaurant roomali and butter naan belong in a different category than home atta roti — do not copy home macros onto restaurant bread. Roll evenly, cook without excess dry flour burning on the tawa, and store in a cloth rather than plastic if you batch-cook for the week. Fitness plates still work best when roti is the side, not the only component.",
    tips: [
      "Count each roti — 'just one more' adds up fast on deficit.",
      "Measure ghee or skip it during aggressive cuts.",
      "Thicker rotis mean more flour per piece; size by diameter.",
      "Pair with dal and protein, not only pickle and tea.",
      "Millet rotis (ragi, jowar) rotate in for fibre variety.",
    ],
  },
  {
    slug: "rice",
    robotsIndex: true,
    intro:
      "Polished white rice is the default carb on millions of Indian thalis. It is low fat and easy to digest, which is why athletes often put rice back on the plate after training even during fat-loss phases — the portion size decides whether it helps or hinders. Muscle gain frequently uses large rice servings with dal, chicken or eggs; the same habit without training volume leads to steady weight gain. South Indian meals may pair rice with sambar and vegetables; North Indian plates may stack rice after roti — track the total starch. Cooking method matters less than extras: ghee on khichdi, coconut in lemon rice, and fried rice street versions carry fat beyond plain steamed rice. Use a standard katori or cup measure cooked rice once, then eyeball less blindly. Cooling and reheating rice is a storage-safety topic at home; for macros, plain steamed rice remains the baseline this database reflects.",
    tips: [
      "Measure cooked rice with a katori or scale, not a piled plate.",
      "Post-workout portions can be larger than sedentary day portions.",
      "Fried rice, biryani and lemon rice need separate logging.",
      "Pair with dal and protein so rice is not the whole meal.",
      "Brown rice swaps fibre, not a magic calorie cut — still portion.",
    ],
  },
  {
    slug: "brown-rice",
    robotsIndex: true,
    intro:
      "Brown rice keeps the bran layer, so it feels chewier and delivers more fibre than polished white rice at nearly the same calories per 100 g cooked. That fibre helps fullness on fat-loss plans where hunger is the main struggle — you still must portion it because it is not a low-carb food. Muscle gain uses brown rice the same way as white: as a training carb with protein and vegetables. Many Indian households only recently adopted brown rice; pressure-cooker timing differs, and undercooked grains lead people to add extra ghee or pickle to force palatability. Soak 30–60 minutes for softer texture. Brown rice biryani and pulao still include oil and nuts; plain boiled brown rice is what matches IFCT-style comparisons. Mix with white rice during transition weeks if family acceptance matters.",
    tips: [
      "Soak before pressure cooking for softer South-style meals.",
      "Calories are close to white rice — do not overserve because 'healthy'.",
      "Extra chewing can help mindful eating on deficit weeks.",
      "Use separate logging for pulao and biryani styles.",
      "Combine with sambar or rajma for a filling vegetarian plate.",
    ],
  },
  {
    slug: "poha",
    robotsIndex: true,
    intro:
      "Poha (flattened rice) is a morning staple from Maharashtra to Madhya Pradesh — light, fast, and mostly carbohydrate until you add peanuts, potato and sev. For fat loss, a vegetable-heavy poha with minimal oil and a measured handful of peanuts beats the street version piled with fried toppings. Muscle gain can use larger poha portions with milk or eggs on the side if daily protein is still short. Rinse thick poha briefly so it softens without turning mushy; thin poha needs even less water. Turmeric, lemon and coriander add flavour without calories; the calories usually come from cooking oil and groundnuts. Green peas boost protein and colour — common in home kitchens. If you eat poha daily, rotate with eggs or dal another day so fibre and protein variety stay reasonable.",
    tips: [
      "Rinse and drain poha — soggy poha pushes people to add more oil.",
      "Cap peanuts and skip sev when cutting.",
      "Add peas, carrot and onion for volume without much calorie.",
      "One tablespoon oil is often enough for a family batch.",
      "Street poha counts as a cooked dish, not dry flake macros.",
    ],
  },
  {
    slug: "ragi",
    robotsIndex: true,
    intro:
      "Ragi (finger millet) is treasured in Karnataka and Tamil Nadu for porridge, mudde, and roti — high calcium for a grain and meaningful fibre. Traditional ragi mudde with sambar is filling; athletes bulking may need additional protein from sambar lentils, eggs or fish because millet alone is not a protein anchor. Fat-loss cooks use ragi porridge made with water or skim milk and minimal jaggery instead of sweetened commercial mixes. Ragi dosa batter fermented at home picks up urad dal protein from the mix — read your recipe ratios. Store-bought ragi malt drinks can be sugar-heavy; whole grain at home keeps control. Cooking ragi requires patience — lumps form if you dump flour cold into water. Stir continuously for porridge, or knead with hot water for mudde the way elders teach.",
    tips: [
      "Mudde pairs with protein-rich sambar, not sambar alone for lifters.",
      "Sweet porridge: limit jaggery to taste, not cup measures.",
      "Ragi roti needs practice — uneven thickness changes calories slightly.",
      "Fermented ragi dosa inherits dal protein from batter.",
      "Check packaged malt labels for added sugar.",
    ],
  },
  {
    slug: "jowar",
    robotsIndex: true,
    intro:
      "Jowar bhakri is rural Maharashtra and Gujarat fuel — dense, gluten-free, and suited to farms and gyms alike when paired with the right sides. A dry bhakri with peanut chutney and thecha can exceed fat targets quickly because groundnuts and oil concentrate calories; with usal, chicken curry or egg bhurji it becomes a balanced plate. Muscle gain uses two bhakris where one might suffice on white bread because satiety differs. Fat loss keeps one bhakri and doubles sabzi or salad. Rolling bhakri thin takes skill; thick discs mean more flour per piece. Fresh bhakri hardens fast — reheat on tawa with a drop of water, not a slab of ghee unless planned. Jowar flour also appears in thalipeeth mixes; those multigrain pancakes need their own oil accounting.",
    tips: [
      "Measure peanut chutney — nuts dominate bhakri meal calories.",
      "Pair with usal, eggs or lean meat for protein completeness.",
      "Practice thin rolls so each bhakri matches your usual flour scoop.",
      "Reheat dry bhakri with water on tawa, not always with ghee.",
      "Thalipeeth and multigrain mixes are separate from plain bhakri.",
    ],
  },
  {
    slug: "bajra",
    robotsIndex: true,
    intro:
      "Bajra (pearl millet) thrives in Rajasthan and Gujarat winters — rotis that smell of earth and go with lehsun chutney, ghee and buttermilk. It carries a bit more fat than wheat on paper and plenty of fibre, which helps hunger on chilly evenings when fat-loss dieters want comfort food. Bulking season treats bajra roti with ghee and dal as clean carbs plus fats; cutting season might skip ghee and add a clear soup. Bajra khichdi with moong dal is another winter classic — starch plus pulse in one pot, good for recovery if portions are sized. Grind fresh flour when possible; packaged flour is fine but store sealed in humid climates. Because bajra is chewy, people sometimes compensate with extra pickle and ghee — track those sides.",
    tips: [
      "Winter staple — still portion like any other roti grain.",
      "Lehsun chutney oil adds up alongside roti.",
      "Bajra-moong khichdi works post-training if dal ratio is high.",
      "Buttermilk side helps protein without frying anything.",
      "Skip extra ghee layers during aggressive fat loss.",
    ],
  },
  {
    slug: "suji",
    robotsIndex: true,
    intro:
      "Suji (semolina) turns into upma, rava idli, halwa and kesari — foods that look small but can be calorie-dense once ghee, cashews and sugar enter. Upma with vegetables and a measured spoon of oil is a weekday carb anchor; kesari bath at weddings is a different food entirely. Muscle gain may use rava idli with sambar and chutney for morning carbs before lifting. Fat loss favours savoury upma over sweet halwa most days, and keeps coconut chutney portions honest. Dry roast suji before upma for nuttier flavour without extra fat. Restaurant rava dosa includes oil on the tawa; home idli steams leaner. Because suji digests quickly for some people, pairing with moong dal or curd stabilises energy for desk workers.",
    tips: [
      "Dry-roast rava before upma to reduce stickiness with less oil.",
      "Halwa and kesari are desserts — log separately from savoury upma.",
      "Load upma with beans, carrot and capsicum for volume.",
      "Rava idli plus sambar beats plain idli for protein if sambar is dal-rich.",
      "Watch coconut chutney portion on deficit breakfasts.",
    ],
  },
  {
    slug: "dalia",
    robotsIndex: true,
    intro:
      "Dalia is cracked wheat — the same grain family as atta, but with more visible fibre in a porridge or savoury khichdi. North Indian mothers serve sweet dalia with milk for growing kids; gym-goers borrow the idea for a filling breakfast when bananas and nuts are measured. Savoury dalia with moong dal, peas and minimal ghee behaves like a one-pot gym meal if you add eggs or curd on the side for extra protein. Fat loss uses water-based savoury dalia with lots of vegetables; sweet dalia needs portion control on milk and sugar. Pressure-cook savoury versions for speed; stovetop works for sweet. Because dalia swells, a small dry measure becomes a large bowl — weigh dry once to learn your scoop.",
    tips: [
      "Weigh dry dalia — cooked volume is deceptive.",
      "Sweet breakfast: use measured milk and limit sugar or dates.",
      "Savoury khichdi with moong is a balanced vegetarian base.",
      "Add boiled egg or curd when protein target is high.",
      "Avoid frying dry dalia in ghee before sweet versions unless budgeted.",
    ],
  },
  {
    slug: "quinoa",
    robotsIndex: true,
    intro:
      "Quinoa entered Indian urban kitchens as a 'superfood' swap for rice — higher protein than polished rice and a complete plant protein profile among grains, though still mostly carbohydrate by calories. It suits muscle gain when you want variety beyond white rice and need a gluten-free bowl base. Fat loss works if portions stay rice-equivalent; quinoa salads with olive oil dressing can overshoot deficit targets silently. Rinse quinoa well to remove saponin bitterness; toast lightly in the pan before boiling for nuttier flavour. Upma-style quinoa with mustard seeds and vegetables fits Indian spice habits better than plain boiled seeds for many palates. Price is higher than local millets — ragi and jowar may cover similar goals for less money. Meal prep quinoa plain, then split into savoury Indian bowls and cold salads.",
    tips: [
      "Rinse and toast before boiling for better taste and texture.",
      "Portion like cooked rice — it is not a free vegetable.",
      "Indian-spiced upma quinoa needs its own oil tally.",
      "Compare cost with ragi or jowar before making it a daily staple.",
      "Batch cook plain, season per meal to control fat.",
    ],
  },
  {
    slug: "murmura",
    robotsIndex: true,
    intro:
      "Murmura (puffed rice) is so airy that a large handful weighs little — which helps volume eaters on a budget but tricks the eye into thinking calories are zero. Bhel puri, chivda and jhalmuri are Indian street icons where murmura is only the carrier; sev, peanuts, potato and chutney supply most of the energy. For fat loss, plain murmura with roasted chana and spices beats packaged chivda fried in repeated oil. Muscle gain rarely centres on murmura except as a pre-workout carb snack when bananas are unavailable. At home, dry-roast murmura with curry leaves and a teaspoon of oil for a crunchy topping on salad instead of croutons. Read packaged bhel kits — they hide palm oil and sugar in the chutney sachets.",
    tips: [
      "Street bhel is a full meal macro — not just 'puffed rice'.",
      "Homemade chivda: measure oil per batch.",
      "Mix with roasted chana for snack protein.",
      "Do not eat from the sack; pour one bowl.",
      "Check chutney sachets in kits for hidden sugar and oil.",
    ],
  },
  {
    slug: "cow-milk",
    robotsIndex: true,
    intro:
      "Cow milk in India spans toned, double-toned and full-cream cartons — the fat percentage shifts calories more than most people track when they pour 'one glass' twice a day. It delivers protein, calcium and carbs in liquid form, which helps skinny lifters add calories without cooking another dish. Fat-loss diets sometimes cut milk quantity or switch to double-toned while keeping curd or paneer for protein variety. Haldi doodh at night adds negligible spice calories but honey or sugar changes the drink. Milk in chai is repeated all day — count the milk you actually consume, not just the morning glass. Lactose intolerance is common; tolerance varies by fermented forms like curd. For muscle recovery, milk after training is convenient with a banana; for deficit, align milk with hunger rather than habit alone.",
    tips: [
      "Read carton fat % — full cream doubles many toned estimates.",
      "Count chai milk across the whole day.",
      "Double-toned fits cuts; full cream fits hard gainers.",
      "Pair with oats or dalia, not always with sugary powders.",
      "Curd may digest easier if plain milk bloats you.",
    ],
  },
  {
    slug: "buffalo-milk",
    robotsIndex: true,
    intro:
      "Buffalo milk is richer and whiter than cow milk — more fat and calories per glass, which is why many sweet shops and halwais prefer it for khoa-based mithai. Village and peri-urban households often drink it undiluted; urban buyers may get it mixed or labelled full-cream without realising the source animal. Muscle gain on a hard bulk can use buffalo milk shakes with disciplined sugar control; fat loss usually shrinks portion size or dilutes with water as traditional households sometimes do for children. Paneer and ghee made from buffalo milk inherit that fat density. If your tracker assumes cow-toned macros but you drink buffalo, numbers will drift. Heat milk slowly to avoid skin waste unless you eat the malai intentionally.",
    tips: [
      "Treat as higher fat than toned cow milk unless lab-tested.",
      "Halwa and milk sweets scale calories fast — separate logging.",
      "Smaller glasses help on fat-loss plans.",
      "Paneer from buffalo milk is richer — check vendor type.",
      "Skim malai off if you do not want extra fat calories.",
    ],
  },
  {
    slug: "khoa",
    robotsIndex: true,
    intro:
      "Khoa (mawa) is milk reduced until most water is gone — the foundation of gulab jamun, barfi and peda. Per 100 g it is extraordinarily calorie-dense because it is essentially milk solids and fat without the hydrating volume of a glass of milk. Muscle gain does not need khoa; it appears in festivals and bulk calories sneak through sweets rather than through intentional protein planning. Fat loss during Diwali season is where khoa hurts — one small piece of barfi can equal a meal's worth of energy. Home cooks making khoa spend hours stirring; store-bought versions vary in moisture and fat. Fitness-minded eaters treat khoa sweets as planned indulgences, not daily dairy. If you bake with khoa, weigh the crumble — tablespoons are misleading.",
    tips: [
      "Log festival sweets by piece weight, not 'one bite'.",
      "Not a protein strategy — carbs and fat dominate.",
      "Homemade khoa varies; packaged labels help when available.",
      "Pair celebrations with normal meals, not extra sweet meals.",
      "Avoid assuming khoa is 'just milk' in calorie apps.",
    ],
  },
  {
    slug: "egg-white",
    robotsIndex: true,
    intro:
      "Egg white is nearly pure protein with minimal fat — useful when you already ate whole eggs or paneer for fats and micronutrients but still need grams of protein without extra calories. Bodybuilders in Indian gyms have long separated yolks in hostel messes; modern meal prep uses cartons of pasteurised whites where available in metros. Fat loss loves whites in omelettes loaded with spinach and onion; muscle gain still needs dietary fat from other meals if yolks are discarded daily. Whipped egg whites turn dry without vegetables or a non-stick pan; a thin spray of oil still counts. Do not waste yolks habitually if your diet lacks variety — whole eggs fit many plans. Boiled eggs peeled, yolks removed, stuffed with chaat masala is a common dieting snack at home.",
    tips: [
      "Use leftovers from whole-egg cooking instead of binning yolks daily.",
      "Non-stick pan or minimal spray — whites stick fast.",
      "Carton whites need refrigeration; check expiry in summer.",
      "Omelette with veggies beats plain whites for satiety.",
      "Still count any oil used to keep the pan wet.",
    ],
  },
  {
    slug: "omelette",
    robotsIndex: true,
    intro:
      "An Indian masala omelette on the tawa is breakfast culture — eggs beaten with onion, chilli and coriander, cooked in oil or butter. Compared with boiled eggs, the same number of eggs carries extra fat from the pan, which helps flavour and satiety but must be logged for fat-loss accuracy. Muscle gain often stacks two or three eggs with two rotis before college or office; cutters might use one egg plus extra whites and a smaller roti. Street stall omelettes can be greasy; cooking at home lets you control spoon-by-spoon oil. Cheese overload is common in cafe omelettes — not traditional but popular in cities. Pair with vegetables on the side instead of doubling bread when cutting. Evening omelette with dal avoids late-night biscuit snacking for many trainees.",
    tips: [
      "Log pan oil and butter — often more than the eggs.",
      "Add capsicum and tomato for volume without carb jumps.",
      "Street stall portions use more oil than home.",
      "Whites + one yolk balances protein and fat on cuts.",
      "Skip cheese unless dairy fat fits the day's budget.",
    ],
  },
  {
    slug: "chicken-thigh",
    robotsIndex: true,
    intro:
      "Chicken thigh with skin removed still carries more fat than breast, which is why it tastes juicier on a tawa after leg day. Indian home curries often use thigh pieces because breast dries out in long simmers; the trade-off is higher calories per 100 g. Fat loss can use thigh in measured amounts when adherence beats dryness — some people quit chicken breast entirely and rebound to fried street food; thigh in curry with skimmed gravy may stick better. Muscle gain embraces thigh in biryani, sukka and Chettinad styles with eyes open on oil. Trim visible fat and skin before marinating. Yogurt-based marinades tenderise without cream. If you log breast macros for thigh curry, adjust expectations: protein is still solid, fat is higher.",
    tips: [
      "Remove skin before weighing for leaner estimates.",
      "Curry gravies add oil beyond thigh fat — skim when possible.",
      "Juicier than breast for tawa and biryani cuts.",
      "Weigh bone-in pieces on edible meat, not total pack weight.",
      "Balance weekly protein across eggs, dal and fish.",
    ],
  },
  {
    slug: "mutton",
    robotsIndex: true,
    intro:
      "In Indian butchery, mutton usually means goat, not lamb — leaner than many assume when visible fat is trimmed, but still richer than chicken breast. It is celebration and Sunday curry meat in many families, with iron and protein that support training when red meat fits your preferences and budget. Fat loss treats mutton as a occasional dense protein — small portions in rich gravies still carry oil from fried onion bases. Muscle gain during bulking may use larger cuts with roti and raita after heavy squats. Pressure-cook tough cuts for stew; avoid assuming restaurant keema equals home lean trim. Goat biryani layers rice, meat and ghee — log the dish, not plain boiled goat alone. Digestive comfort varies; fibre from dal and vegetables on the same plate helps many people.",
    tips: [
      "Trim fat; goat can still be leaner than oily gravies.",
      "Keema and korma need dish-level logging, not plain meat macros.",
      "Pressure-cook for stew; saves added fat from frying.",
      "Rotate with fish and chicken so weekly fat stays balanced.",
      "Portion rice on biryani days before going back for seconds.",
    ],
  },
  {
    slug: "rohu",
    robotsIndex: true,
    intro:
      "Rohu is a freshwater staple from Bengal to Bihar — mild, flaky, and usually cooked mustard-dressed or in light curry rather than battered fry. Fish gives high-quality protein with modest fat when not shallow-fried, which suits fat-loss thalis with rice and a little dal. Muscle gain adds larger fillet portions; omega-3 levels are modest compared with sea fish but the protein economics work in riverine markets. Mustard oil carries pungent flavour and fat calories — measure the tempering spoon. Restaurant fish kalia and pakora blow past home-steamed rohu macros. Freshness matters for taste and safety; frozen rohu from metros is acceptable for weekday meal prep. Bone-in pieces teach you edible yield — weigh what you actually eat. Sunday fish curry with extra vegetables and one measured cup of rice keeps both fat loss and family traditions on speaking terms.",
    tips: [
      "Steamed or mustard curry beats deep-fried pakora for cuts.",
      "Mustard oil in tempering counts toward daily fat.",
      "Buy bone-in; estimate edible meat when logging.",
      "Pair with rice and dal like local thali customs.",
      "Frozen fillets work; pat dry before light pan cook.",
    ],
  },
  {
    slug: "prawns",
    robotsIndex: true,
    intro:
      "Prawns are among the leanest animal proteins — most calories from protein, little fat until butter garlic or coconut curry enters. Coastal India knows prawns in malai curry, tawa fry and biryani; each style shifts macros away from plain grilled prawns. Fat loss loves chilli garlic prawns with minimal oil and a salad; muscle gain scales portion size with rice or millet roti. Clean and devein fresh prawns quickly; overcooking makes rubbery seafood that people smother in sauce — sauce adds calories. Frozen prawns thaw under cold water for weeknight stir-fry. Allergy caution is real though this page is about nutrition planning, not medicine. Buy counted per kilo sizes so you know how many medium prawns equal 100 g edible meat.",
    tips: [
      "Grill or tawa with measured oil; avoid cream gravies on deficit.",
      "Coconut prawn curry is a separate calorie tier.",
      "Do not overcook — dry prawns soak up extra butter sauce.",
      "Count medium vs large sizes when buying by piece.",
      "Thaw frozen prawns safely; cook same day.",
    ],
  },
  {
    slug: "soybean",
    robotsIndex: true,
    intro:
      "Whole dry soybean tops many pulses for protein per 100 g, which is why vegetarian lifters use soya chunks, milk and sometimes boiled beans. Soy needs soaking and thorough cooking — undercooked beans are unpleasant and historically worried home cooks. Fat loss uses modest portions of boiled soy in salad or usal; muscle gain may combine soy with rice and vegetables when chicken is off the menu. Soya chunk curries absorb gravy oil like sponges — squeeze and dry chunks before cooking to limit fat uptake. Textured vegetable protein in Indian brands varies; read hydration instructions. Whole soy behaves differently from soya bari; log the form you eat. Rotation with dal prevents monotony and spreads fibre intake. If gas is an issue, start with half a katori cooked soy and build up over a fortnight rather than jumping straight to a full bowl.",
    tips: [
      "Soak overnight; pressure-cook until soft.",
      "Soya chunks: squeeze water and limit oily gravy absorption.",
      "Whole beans differ from soya bari — separate food logs.",
      "Combine with rice and sabzi for complete vegetarian lunches.",
      "Introduce portions slowly if fibre is new to your gut.",
    ],
  },
  {
    slug: "banana",
    robotsIndex: true,
    intro:
      "Bananas are India's default portable carb — ripening on the counter from green for sabzi to yellow-black for smoothies. One medium fruit before evening training tops glycogen without cooking; muscle gain sometimes eats two with milk or peanut butter. Fat loss allows bananas but not unlimited ones — they are not 'free fruit' when six a day stack sugar calories. Robusta versus dwarf varieties differ slightly in sweetness and size; weigh once. Raw banana sabzi and banana chips belong in other categories — fried chips are not fresh fruit macros. Pair with curd or eggs after workouts instead of only chai biscuits. Green bananas resist starch for cooks; ripe ones mash into post-workout shakes with whey if dairy fits. Office workers often do better timing banana before the commute home than grazing biscuits at the desk.",
    tips: [
      "One medium banana is often enough pre-workout carbs.",
      "Chips and kele ki sabzi are cooked dishes — log separately.",
      "Pair with protein after gym, not alone with tea.",
      "Brown spots mean sweeter — same portion, stronger craving.",
      "Freeze ripe bananas for smoothies without added ice cream.",
    ],
  },
  {
    slug: "apple",
    robotsIndex: true,
    intro:
      "Apples travel well in office bags and school tiffins — fibre and water with modest calories when eaten whole, not juiced. Kashmir and Himachal apples flood winter markets; wash and eat with skin for fibre unless wax bothers you. Fat loss uses apples as a bridge between lunch and dinner when samosa cravings hit; muscle gain adds apple to oatmeal or post-lunch dessert without guilt if total carbs fit. Apple juice from stalls removes fibre and concentrates sugar — not interchangeable with the whole fruit. Cinnamon apple slices baked at home beat deep-fried apple jalebi for diet weeks. Cheese or peanut butter with apple adds fat and protein for a more satisfying snack than fruit alone before leg day. Keep washed apples visible on the counter so fruit beats biscuit jars during long work-from-home afternoons.",
    tips: [
      "Eat whole; avoid packaged juice on deficit plans.",
      "Skin on for fibre unless you peel by habit.",
      "Add peanut butter measured — snack becomes a mini meal.",
      "Winter apples store weeks; buy local when possible.",
      "Slice and carry — whole fruit reduces mindless munching speed.",
    ],
  },
  {
    slug: "mango",
    robotsIndex: true,
    intro:
      "Mango season is emotional in India — Alphonso, Dasheri, Langra — and the fruit is sweeter than its calorie reputation suggests when you eat three at a sitting. One medium mango fits many fat-loss plans; mango milkshake with sugar and ice cream does not. Muscle gain can time ripe mango post-training with curd or lassi for carbs and protein without cooking. Aamras with puri is festival food — log the puri and ghee, not mango alone. Green mango chutney and pickles add salt and oil tangents. Freeze pulp cubes without added sugar for smoothies in off-season months. Diabetics and insulin-sensitive trainees often pace mango with protein and walks — personal medical guidance beats internet rules. Treat Alphonso season like any other carb budget: enjoy, measure, and return to dal-roti plates between sweet days.",
    tips: [
      "Count whole mangoes, not 'seasonal exception' mindset.",
      "Shakes with sugar and cream are desserts.",
      "Aamras-puri meals need full-plate logging.",
      "Freeze plain pulp for portioned off-season use.",
      "Pair with curd or lassi for post-workout carbs.",
    ],
  },
  {
    slug: "guava",
    robotsIndex: true,
    intro:
      "Guava (amrud) is a fat-loss friendly fruit in Indian orchards — high fibre, vitamin C, and chewing time that slows eating. Pink versus white varieties differ in aroma; both beat many imported fruits on price per bowl. Muscle gain uses guava as a low-fat carb between meals when bananas feel too sugary. Chaat-style guava with salt and chilli is nearly free calories beyond the fruit; guava juice with strained fibre is less filling. Seeds annoy some eaters — slice wedges instead of biting whole if that helps adherence. Street vendors sell ripe guava in winter; buy slightly firm if you stock for the week. Combine with roasted chana for a snack that has both carb and plant protein. Winter guava after lunch can replace pastry cravings when salt and chilli make each wedge feel like chaat without fried flour.",
    tips: [
      "Eat with seeds for fibre unless texture blocks adherence.",
      "Salt-chilli guava is still mostly whole-fruit calories.",
      "Juicing removes filling fibre — prefer wedges.",
      "Buy firm-ripe for weekly storage at room temp.",
      "Snack with chana when you need protein plus fruit.",
    ],
  },
  {
    slug: "papaya",
    robotsIndex: true,
    intro:
      "Ripe papaya is one of the lightest fruits per bowl — high water, soft texture, common after heavy lunches in some families for digestion comfort anecdote. Fat loss stacks papaya cubes when you want dessert volume without cream. Muscle gain rarely centres on papaya but it clears palate between protein-heavy meals. Green papaya sabzi and Thai-style salads use unripe fruit — different macro feel from ripe bowls. Papaya shakes with milk add protein and calories; plain fruit stays lean. Choose fruit with slight yellow skin blush; overly green ripens on the counter. Seeds are edible but bitter — most people discard. Morning papaya before yoga is a Mumbai gym cliché that works if protein comes later in the day. Serve ripe cubes chilled after spicy meals so the bowl feels like dessert while keeping oil-heavy sweets off the nightly menu.",
    tips: [
      "Ripe bowl fruit differs from green papaya sabzi logging.",
      "Milk shakes need separate entries from plain papaya.",
      "Large bowls still count — water volume is not zero calories.",
      "Ripen at home to reduce waste in summer heat.",
      "Follow fruit with dal or eggs so protein arrives same day.",
    ],
  },
  {
    slug: "orange",
    robotsIndex: true,
    intro:
      "Oranges and mausambi season brings vitamin C to stalls next to gym bags — peel, segment, eat; fibre stays intact unlike many bottled juices. Fat loss favours whole oranges over free roadside juice that strips fibre and doubles fast drinking. Muscle gain uses orange as a citrus carb with nuts or eggs when variety matters. Nagpur santra fame aside, sizes vary — weigh one to learn your 'medium'. Orange barfi and marmalade are sugar products, not fresh fruit. Zest into salads and marinades for flavour without pouring oil. Evening orange instead of fried pakora is a small adherence win on Indian deficit weeks. Carry two segments in a box if you train after office — vitamin C from whole fruit beats bottled sugary drinks sold outside metro stations.",
    tips: [
      "Whole fruit beats strained juice for fullness.",
      "Stall juice often has added sugar — ask or avoid.",
      "Segments travel well in tiffins.",
      "Candy and marmalade are separate from fresh macros.",
      "Zest chicken marinades instead of extra oil only.",
    ],
  },
  {
    slug: "pomegranate",
    robotsIndex: true,
    intro:
      "Anar seeds sparkle on raita, bhel and salads — sweetness with crunch and antioxidants marketing aside, the portion still counts as fruit carbs. Extracting seeds is labour; many buy peeled cups in metros — check freshness and price per 100 g edible seed. Fat loss sprinkles seeds on curd for a dessert-like bowl with protein. Muscle gain treats pomegranate as garnish more than fuel unless you eat a full fruit. Juice concentrates sugar quickly; whole seeds slow eating. Diwali anar photos hide that one fruit is modest volume — two fruits double carbs. Pair with walnuts for crunch fats measured in halves, not handfuls. When guests arrive, place one peeled fruit on the thali instead of opening multiple juice cartons — fibre and pacing stay on your side.",
    tips: [
      "Cup-buyers: verify weight — peeled cups vary.",
      "Full fruit beats juice for fibre and pace of eating.",
      "Raita with seeds is protein plus fruit, not fruit alone.",
      "Salad garnish still needs total daily fruit budget.",
      "Add nuts measured, not poured from the bag.",
    ],
  },
  {
    slug: "watermelon",
    robotsIndex: true,
    intro:
      "Watermelon dominates summer hydration — low calories per wedge because water weight is high, which helps volume eaters on terrace evenings. Muscle gain still needs protein elsewhere; watermelon alone before bed is not recovery food. Fat loss enjoys large bowls if sodium-heavy snacks are avoided the same night. Indian street carts sell salted wedges; salt does not change calories much but can drive thirst and more eating. Feta-style salads with watermelon are urban cafe food — oil in dressing counts. Do not confuse tarbooz with sugary sherbet drinks. Pick fruit with hollow thump sound; refrigerate cut halves wrapped. Picnic portions grow — cut wedges in advance so one slice is one serving mentally. After heavy summer training, follow watermelon with curd or buttermilk so hydration fruit does not replace the protein you still owe the day.",
    tips: [
      "Pre-cut wedges to avoid eating half the melon casually.",
      "Street salt wedges are fine macro-wise; watch total fruit load.",
      "Sherbet and drinks are not wedge-equivalent.",
      "Pair meals with protein — melon is not dinner.",
      "Store cut fruit cold; summer spoilage wastes money.",
    ],
  },
  {
    slug: "dates",
    robotsIndex: true,
    intro:
      "Dates (khajoor) are nature's compact sugar — Ramadan iftar tradition and gym bag 'natural energy' share the same fruit. One or two Medjool-class dates before a morning workout can replace processed bars; a handful after dinner can undo deficit without noticing because they are small and sweet. Muscle gain uses dates in milk shakes and homemade laddoos with ghee when bulking calories need density. Fat loss measures dates like candy — weigh them. Ajwa versus ordinary deglet nuance is taste; macros stay energy-dense. Stuff with peanut butter for snack balance; dip in chocolate is dessert territory. Soak for baking substitutes to refined sugar in fitness-friendly muffins at home. Keep a labelled box in the pantry so dates are a deliberate pre-workout tool, not a mindless handful while cooking dal.",
    tips: [
      "Weigh dates — two large ones can be 100+ kcal.",
      "Pre-workout: one or two, not a palm full.",
      "Milk shakes with dates need full drink logging.",
      "Peanut-stuffed dates are snacks with fat — measure.",
      "Do not replace meals with dates during cuts.",
    ],
  },
  {
    slug: "grapes",
    robotsIndex: true,
    intro:
      "Grapes invite mindless eating — bowl refills while studying or watching cricket add carb calories fast because each grape is small. Nashik table grapes export fame reaches home fridges in bunches still on stems; freezing grapes is a summer trick for slow eating. Fat loss portions grapes into a small katori instead of the cluster. Muscle gain may add grapes to post-workout yogurt bowls with granola — granola is the hidden calorie. Wine is not table grapes; fermentation is another topic entirely. Wash bunches well; pesticide awareness pushes some buyers to soak briefly. Combine with cheese or nuts only when fat fits the plan. During exam season, set a bunch limit on the table — once the katori is empty, protein from curd or roasted chana should be the next snack, not another refill.",
    tips: [
      "Portion into a bowl; never eat from the bag.",
      "Frozen grapes slow consumption in heat.",
      "Yogurt parfaits need granola and honey logged.",
      "One bunch split across family — not solo nightly.",
      "Raisins are dried grapes — much denser per spoon.",
    ],
  },
  {
    slug: "potato",
    robotsIndex: true,
    intro:
      "Potato is unfairly villainised — plain boiled potato is moderate in calories; french fries, pakoras and cream aloo dominate the bad reputation. Indian gym diets often fear rice and potato equally; both can fit fat loss when oil and portion cooperate. Muscle gain uses potato in post-leg-day rajma alternates or with eggs for cheap carbs. Aloo paratha oil is in the dough and tawa, not the tuber alone. Choose boiling, air-frying or oven roasting over double-frying chat. Green sprouts on old potatoes mean discard — safety over thrift. Sweet versus white potato swaps happen in fitness blogs; this entry is white potato as IFCT lists it. Meal prep boiled baby potatoes with chaat masala and lemon so street aloo tikki cravings hit a reheated tray instead of the fryer.",
    tips: [
      "Boiled aloo in salad beats fried chat on deficit weeks.",
      "Paratha and tikki need dish-level oil logging.",
      "Air-fryer wedges with spices replace deep fry cravings.",
      "Discard green-sprouted potatoes.",
      "Pair with dal or eggs so starch is not the only macro.",
    ],
  },
  {
    slug: "sweet-potato",
    robotsIndex: true,
    intro:
      "Shakarkand vendors roast sweet potatoes on coal in winter — street carbs with fibre and beta-carotene, minimal fat until butter or chaat masala glugs appear. Gym meal prep bakes sweet potato cubes as a rice alternative; macros still demand portion respect because it is starchy, not a free vegetable. Muscle gain adds sweet potato to chicken bowls; fat loss uses one medium tuber with curd or grilled fish. South Indian confusion sometimes mixes yam (suran) names — verify you bought orange-fleshed sweet potato. Microwaving works in hostels; roasting caramelises natural sugars without added jaggery. Store in a cool dry place; sprouts matter less than white potato but rot if damp. Batch-roast wedges with peri-peri or Indian spice blends so weeknight plates get colour without reaching for deep-fried snack mixes after the gym.",
    tips: [
      "Street coal-roasted: skip extra butter when cutting.",
      "Bake or microwave instead of shakarkandi halwa for daily use.",
      "One medium tuber ≈ one carb serving — not unlimited.",
      "Confirm orange flesh — suran is different vegetable.",
      "Meal prep cubes for three days, reheat dry.",
    ],
  },
  {
    slug: "spinach",
    robotsIndex: true,
    intro:
      "Palak (spinach) wilts to almost nothing in the pan — which tricks beginners into thinking they ate 'no calories' while the palak paneer gravy carries cream and paneer energy. Raw spinach in smoothies bulks micronutrients for lifters who hate salad; Indian palak sabzi with measured oil fits fat loss when cream is skipped. Iron content helps vegetarian plates alongside dal, though absorption pairs with vitamin C sources like lemon on the same meal. Frozen palak blocks speed weeknight cooking in metros. Sand and grit require thorough washing — kitchen time is the hidden cost. Muscle gain does not rely on spinach for protein; use it for volume and minerals while paneer or chicken carry macros. Stir fresh leaves into hot dal at the end of cooking so North Indian thalis gain colour without another oily sabzi on the stove.",
    tips: [
      "Palak paneer cream and paneer dominate — not the leaves alone.",
      "Squeeze lemon on sabzi for everyday meal habit.",
      "Frozen blocks save time; check for added salt.",
      "Smoothies need fruit logging too, not just greens.",
      "Wash thoroughly; volume shrinks — cook more than you think.",
    ],
  },
  {
    slug: "green-peas",
    robotsIndex: true,
    intro:
      "Mattar (green peas) punch above average vegetable protein and sweeten pulaos, aloo matar and pav bhaji at home. Frozen peas year-round made them a freezer staple for Indian meal prep — toss into upma, fried rice or dal for colour and macros. Fat loss benefits from peas stretching starch meals with fibre; muscle gain adds peas to keema and paneer dishes for variety, not as sole protein. Fresh winter peas taste best; frozen need brief cooking to stay bright. Restaurant bhaji swimming in butter carries peas as garnish only — log the dish. Mashed pea filler in veg cutlets adds binding and modest protein when baked instead of fried. Keep a bag in the freezer beside soya and corn so every pulao gets protein-colour even when fresh sabzi shopping slips a week.",
    tips: [
      "Frozen peas: quick boil, do not overcook grey.",
      "Pav bhaji and restaurant gravies need full-dish macros.",
      "Stir into upma and pulao for protein bump.",
      "Fresh winter peas cook faster — watch texture.",
      "Cutlets bake better than fry for leaner snack versions.",
    ],
  },
  {
    slug: "almonds",
    robotsIndex: true,
    intro:
      "Badam soaked overnight is grandmother wisdom and gym-bro snack culture meeting in one nut — healthy fats, vitamin E and protein in a dense package. A small handful fits most diets; the jar-by-the-desk habit breaks fat loss silently. Muscle gain uses almonds in milk, laddoos and trail mix when calories need raising. Indian weddings gift almond boxes; portion before bingeing. Salted roasted almonds add sodium and sometimes oil; raw or dry-roasted plain are easier to budget. Almond flour baking is urban trend; still energy-dense. Compare price with peanuts when student budgets matter — protein per rupee may favour peanuts even if almonds win on micronutrient marketing. Split daily nuts into a small steel dabba in the gym bag so trail mix stops meaning the entire wedding gift box by Thursday.",
    tips: [
      "Count 15–20 nuts, not palmfuls, on deficit weeks.",
      "Soaked versus raw — same calories; soak for texture habit.",
      "Salted roasted may include extra oil — read label.",
      "Badam milk with sugar is dessert, not hydration.",
      "Weigh once to learn what 'one handful' truly is.",
    ],
  },
  {
    slug: "peanuts",
    robotsIndex: true,
    intro:
      "Moongfali is India's democratic protein-fat snack — sabzi peanut powder in Maharashtra, chikki in winter, roadside salted cones after college. Peanuts beat almonds on affordability and still deliver meaningful protein per 100 g, which helps hostel lifters. Fat loss measures peanuts strictly; peanut chutney on dosa is delicious and caloric. Muscle gain adds peanut butter to shakes and roti rolls when gaining weight. Aflatoxin awareness pushes storage in dry jars, not damp monsoon tins. Boiled peanuts differ from roasted macro-wise — street versions may be salted heavily. Homemade chutney from roasted peanuts uses less oil than store jars if you control grind. Sindhi kadhi and Maharashtrian peanut powder sabzi show how the same nut spans regions — log each dish, not one generic peanut entry for the whole week.",
    tips: [
      "Chutney and chikki are concentrated — log by tablespoon or piece.",
      "Store dry in monsoon; discard musty smell batches.",
      "Peanut butter labels vary — check added sugar and palm oil.",
      "Boiled street peas: watch salt, not just fat.",
      "Student gainers: peanuts plus milk beat expensive bars.",
    ],
  },
  {
    slug: "cashew",
    robotsIndex: true,
    intro:
      "Cashews smooth gravies — kaju katli festivals and vegan cream substitutes in metro kitchens share the same nut. They are lower fibre and higher carb fat than almonds, so keto bloggers and Indian aunties argue different cases. Fat loss keeps cashews as garnish tablespoons, not gravy cups. Muscle gain in rich bulking phases may accept cashew chicken occasionally with eyes on oil. Raw versus roasted: roasted often oiled. Soak and blend for dairy-free curry cream at home; measure the half cup of nuts you blend. Goan curries traditionally use coconut and cashew — magnificent and calorie-heavy. Fitness versions temper nuts with tomato and capsicum volume. When ordering North Indian restaurant curry, assume kaju paste unless the menu states tomato-only — ask or pick tandoori protein plus salad instead on deficit weeks.",
    tips: [
      "Gravy thickness often means cup-level nuts — separate logging.",
      "Katli and barfi are sweets, not daily nuts.",
      "Soaked blend for sauce: weigh nuts before soaking.",
      "Roasted party cashews may be oil-coated.",
      "Garnish sprinkle only on aggressive cuts.",
    ],
  },
  {
    slug: "walnut",
    robotsIndex: true,
    intro:
      "Akhrot is the usual plant source of ALA omega-3 among nuts Indians buy routinely — brain-food marketing meets salad topping reality. Walnuts are calorie-dense like all nuts; fat loss uses halves on oatmeal or curd, not bag snacking. Muscle gain adds walnuts to morning porridge when gaining. Kashmiri walnut quality is prized; store shelled nuts in the fridge in humid cities to avoid rancidity. Walnut chutney in some regions includes yogurt and chilli — log the recipe. Baking banana walnut muffins is treat food. Compare with flaxseed for budget omega-3 if walnuts price out students. Crush a few halves over morning dalia or curd instead of sweet granola when you want crunch fats without opening a second snack category before lunch.",
    tips: [
      "Halves not handfuls on fat-loss weeks.",
      "Refrigerate shelled nuts in humid climates.",
      "Rancid bitter taste means discard batch.",
      "Chutney and baked goods need recipe-level logging.",
      "Flax or chia rotate in if cost bites.",
    ],
  },
  {
    slug: "ghee",
    robotsIndex: true,
    intro:
      "Ghee is clarified butter — pure fat energy in dal tadka, paratha finishing, and festival mithai. Indian strength culture never fully removed ghee; modern fat-loss culture often measures teaspoons per roti instead of banning it outright. Muscle gain on hard bulk may keep traditional ghee touches for adherence. One teaspoon per serving flavour strategy beats fear-then-binge patterns. Homemade ghee from malai feels virtuous but calories equal store brands per gram. Bulletproof coffee trends reached metros; still fat logging. Replace some tadka ghee with mustard oil or dry roast spices when cutting aggressively, but sudden zero fat hurts taste and compliance for many households. Teach family cooks to keep the ghee dabba on the table with a measuring spoon rather than hiding it — measured tradition lasts longer than banned tradition.",
    tips: [
      "Measure teaspoons per roti and dal serving.",
      "Homemade versus branded — calories track by gram.",
      "Festive sweets ghee load is separate from daily tadka.",
      "Dry roast spices sometimes to cut fat without zero flavour.",
      "Do not forget ghee brushed on dosa and paratha edges.",
    ],
  },
  {
    slug: "jaggery",
    robotsIndex: true,
    intro:
      "Gur replaces refined sugar in many Indian kitchens — mineral trace marketing aside, it still behaves like sugar metabolically for planning purposes. Winter til gud chikki and harbhara usal with jaggery comfort without white sugar bags. Fat loss treats jaggery like any sweetener: small amounts in chai or post-meal, not spoons all day because it is 'natural'. Muscle gain bulking may use jaggery in homemade laddoos with ghee and nuts for calorie density. Palm versus cane gur tastes different; calories similar by weight. Powdered jaggery measures easier in baking swaps. Diabetics need professional guidance — this page stays educational for healthy adults tracking macros. Swap one daily chai spoon of gur for stevia or reduce gradually during a cut — sudden festival leftovers plus new strict rules often rebound into mithai binges.",
    tips: [
      "Weigh grams — gur is not a free sweetener on cuts.",
      "Chikki and laddoos bundle fat plus sugar.",
      "Chai gur habit stacks across many cups daily.",
      "Powdered form eases baking substitution math.",
      "Read labels on 'organic' blocks — still sugar calories.",
    ],
  },
];