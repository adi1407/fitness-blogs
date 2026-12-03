import type { ReactNode } from "react";
import Link from "next/link";

/** Long-form listing guides so hub pages clear AdSense depth bars without filler. */

function GuideShell({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="article-body mt-14 max-w-3xl" aria-labelledby="listing-guide">
      <h2 id="listing-guide" className="text-2xl font-semibold tracking-tight">
        {heading}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function ExercisesListingGuide() {
  return (
    <GuideShell heading="How to use this exercise library">
      <p>
        Each guide in this library is written so you can learn a movement, put
        it in a program, and progress it for months — not just copy a random
        tip from social media. Pages are grouped by muscle so you can build a
        balanced week: presses and flyes under chest, rows and pulldowns under
        back, squats and hinges under legs, and so on.
      </p>
      <p>
        Open any exercise and you should find setup cues, step-by-step form,
        common mistakes, useful variations, and a sensible sets-and-reps range.
        That structure exists because technique mistakes waste weeks of
        training. If a lift feels wrong in your joints, reduce the load, film
        a set from the side, and compare it with the cues before adding weight.
      </p>
      <p>
        Beginners usually need fewer exercises done well. A three-day full-body
        week built from a squat or leg press, a hinge, a horizontal push, a
        horizontal pull, an overhead press pattern and a core drill covers most
        of what drives early progress. Intermediate lifters can add isolation
        work after the compounds. Use the{" "}
        <Link href="/programs" className="fk-link">
          training programs
        </Link>{" "}
        if you want a ready-made weekly layout, and the{" "}
        <Link href="/muscle-building" className="fk-link">
          muscle building guide
        </Link>{" "}
        for protein, recovery and progression rules.
      </p>
      <p>
        Progressive overload still decides whether the library helps you. Log
        the working weight and reps for each hard set. Add a rep when you can,
        then a small amount of weight. Easy sets that never approach a
        challenging effort send a weak growth signal. Taking most working sets
        within roughly one to three reps of form failure is enough for most
        people.
      </p>
      <p>
        Pair lifting with daily walking and enough protein. Cardio pages in this
        library support fat-loss and heart-health goals; they do not replace
        strength work if your goal is muscle. For calorie targets while
        training, start with the{" "}
        <Link href="/calorie-calculator" className="fk-link">
          calorie calculator
        </Link>{" "}
        and{" "}
        <Link href="/protein-calculator" className="fk-link">
          protein calculator
        </Link>
        . Educational information only — stop any exercise that causes sharp
        pain and speak with a qualified professional if you have an injury or
        medical condition.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Warm up with lighter sets of the same pattern before working sets.</li>
        <li>Prefer controlled tempo over bouncing or half-reps.</li>
        <li>Leave one or two hard sets “in the tank” on days you feel wiped.</li>
        <li>Revisit the cues every few weeks; form drifts as loads climb.</li>
        <li>
          Use{" "}
          <Link href="/training" className="fk-link">
            training fundamentals
          </Link>{" "}
          when you are unsure how many days to train.
        </li>
      </ul>
    </GuideShell>
  );
}

export function AuthorsListingGuide() {
  return (
    <GuideShell heading="How fitlives credits writers and reviewers">
      <p>
        fitlives separates <strong>who wrote</strong> a guide from{" "}
        <strong>who reviewed</strong> it. Writers draft the article, gather
        sources and own the wording. When an editor or subject-matter reviewer
        has checked the piece, they appear as “Reviewed by.” If no reviewer is
        listed, treat the article as written and edited in-house without a
        separate clinical review.
      </p>
      <p>
        Open an author profile to see their bio, credentials when provided, and
        every published article under their name. That trail matters for
        trust: you can follow one writer’s work across protein, weight loss or
        training instead of treating the site as anonymous tips. We update
        bios when roles change; older articles keep their historical byline.
      </p>
      <p>
        Our editorial bar is educational, India-aware and evidence-informed. We
        avoid cure claims, medication advice and “miracle” supplements. Sources
        sit at the bottom of articles so you can check primary papers and
        guidelines yourself. Read the{" "}
        <Link href="/editorial-policy" className="fk-link">
          editorial policy
        </Link>{" "}
        and{" "}
        <Link href="/medical-disclaimer" className="fk-link">
          medical disclaimer
        </Link>{" "}
        for the full rules.
      </p>
      <p>
        If something looks wrong — a broken number, an outdated claim, or a
        missing credit — use the{" "}
        <Link href="/corrections" className="fk-link">
          corrections
        </Link>{" "}
        page. Corrections are part of how we keep the library honest as research
        and product details change. Contact details for the operator are on{" "}
        <Link href="/about" className="fk-link">
          About
        </Link>{" "}
        and{" "}
        <Link href="/contact" className="fk-link">
          Contact
        </Link>
        .
      </p>
      <p>
        Authors do not replace your doctor, dietitian or physiotherapist. Use
        calculators and guides to learn the principles, then get personal advice
        when you have a medical condition, are pregnant, or are changing
        medication. The people listed here write for a general adult audience
        unless an article says otherwise.
      </p>
    </GuideShell>
  );
}

export function FoodsListingGuide() {
  return (
    <GuideShell heading="How to use the Indian food database">
      <p>
        This database is built for real Indian portions — katoris, rotis, bowls
        and 100 g references — with calories and macros drawn primarily from the
        Indian Food Composition Tables (IFCT 2017). Open a food page to see a
        quick answer for a common serving, a per-100 g table, tips for fat loss
        or muscle goals, and links into related foods and calculators.
      </p>
      <p>
        Start from{" "}
        <Link href="/foods/indian" className="fk-link">
          Indian foods
        </Link>{" "}
        if you want filters, or jump to the{" "}
        <Link href="/foods/indian/protein-ranking" className="fk-link">
          protein ranking
        </Link>{" "}
        when you need the most protein per typical serving. High-protein staples
        such as paneer, dal, curd, eggs and chicken breast appear throughout the
        guides so you can build meals without imported diet products.
      </p>
      <p>
        Numbers are estimates. Variety, brand, cooking oil and water absorption
        change the true calories on your plate. Use the database to compare
        choices and plan portions, then adjust from your own weigh-ins over two
        to three weeks. For a daily calorie or protein target, pair this library
        with the{" "}
        <Link href="/calorie-calculator" className="fk-link">
          calorie calculator
        </Link>{" "}
        and{" "}
        <Link href="/protein-calculator" className="fk-link">
          protein calculator
        </Link>
        .
      </p>
      <p>
        Cooking fat is the silent variable in Indian kitchens. One tablespoon of
        oil is about 120 kcal. Measuring tadka and finishing oil often explains
        a “mystery” stall more than rice versus roti. Weigh dry dals and grains
        when you can; cooked volumes swing with water.
      </p>
      <p>
        Educational use only. Food pages are not medical nutrition therapy. See
        the{" "}
        <Link href="/nutrition-disclaimer" className="fk-link">
          nutrition disclaimer
        </Link>{" "}
        and speak with a qualified professional for clinical diets.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Prefer per-serving answers for meal planning; use per 100 g to compare foods.</li>
        <li>Log oil and ghee separately from the base food.</li>
        <li>Batch-cook measured portions so weekday meals stay consistent.</li>
        <li>
          Cross-check meal ideas in the{" "}
          <Link href="/recipes" className="fk-link">
            recipe library
          </Link>
          .
        </li>
      </ul>
    </GuideShell>
  );
}

export function ReviewsListingGuide() {
  return (
    <GuideShell heading="How we write buyer’s guides">
      <p>
        fitlives reviews and buyer’s guides focus on <strong>criteria</strong>,
        not paid rankings of every tub on the market. We explain what to check
        on a label, which claims are marketing noise, and which red flags show
        up in Indian retail — under-dosed blends, proprietary blends that hide
        amounts, and “too good to be true” protein percentages.
      </p>
      <p>
        Open a guide when you are about to buy whey, creatine or a similar
        product and want a checklist you can take to the shop. We do not run a
        secret lab on every brand, so we avoid fake precision. Where third-party
        testing or published analyses exist, we point to them. Where evidence is
        thin, we say so.
      </p>
      <p>
        Pair these guides with the educational articles on{" "}
        <Link href="/nutrition/protein" className="fk-link">
          protein
        </Link>{" "}
        and muscle-building nutrition so you know whether you need a supplement
        at all. Food-first still wins for most people; powder is a convenience
        tool. Read the{" "}
        <Link href="/affiliate-disclosure" className="fk-link">
          affiliate disclosure
        </Link>{" "}
        to understand how recommendations may be monetised without changing the
        criteria.
      </p>
      <p>
        Before you buy anything, decide the job: closing a protein gap, supporting
        training with creatine, or replacing a meal on busy days. Many people in
        India can hit protein targets with dal, curd, paneer, eggs and measured
        portions — powder is optional. Use the{" "}
        <Link href="/protein-calculator" className="fk-link">
          protein calculator
        </Link>{" "}
        and{" "}
        <Link href="/foods/indian/protein-ranking" className="fk-link">
          Indian protein ranking
        </Link>{" "}
        first so you are not shopping for a problem you do not have.
      </p>
      <p>
        Label literacy beats brand lore. Look for protein per scoop of powder
        (not just “per serving” with tiny scoops), amino-spiking red flags, and
        whether creatine is listed as monohydrate with a clear gram dose. Avoid
        proprietary blends that hide milligrams. Cross-check claims against our{" "}
        <Link href="/editorial-policy" className="fk-link">
          editorial policy
        </Link>
        : educational framing, no miracle language, sources when we cite studies.
      </p>
      <p>
        Price per effective dose matters more than sticker price. A cheaper tub
        with less protein per scoop can cost more per gram. Compare cost for 25 g
        of protein or 3–5 g of creatine, not cost per kilogram of powder. Store
        products cool and dry; discard powders that clump with moisture or smell
        off.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Decide food-first targets before adding powder.</li>
        <li>Read protein and creatine doses on the label, not the marketing panel.</li>
        <li>Prefer transparent formulas over proprietary blends.</li>
        <li>Recheck needs after body-weight or training changes.</li>
        <li>
          Use{" "}
          <Link href="/corrections" className="fk-link">
            corrections
          </Link>{" "}
          if a guide goes stale.
        </li>
      </ul>
    </GuideShell>
  );
}

export function ProgramsListingGuide() {
  return (
    <GuideShell heading="How to pick a training program">
      <p>
        Every program on this page is a template: exact exercises, sets and
        progression ideas you can run for 8–12 weeks. Choose based on how many
        days you can train, what equipment you have, and whether your main goal
        is getting started, building muscle or training at home.
      </p>
      <p>
        A good program is one you can repeat. Three full-body days beat a
        six-day split you skip. Log every working set, add reps before weight,
        and take an easier week when fatigue stacks up. Use the{" "}
        <Link href="/exercises" className="fk-link">
          exercise library
        </Link>{" "}
        for form on each lift and the{" "}
        <Link href="/one-rep-max-calculator" className="fk-link">
          one-rep max calculator
        </Link>{" "}
        if you need training percentages.
      </p>
      <p>
        Beginners usually need full-body or upper/lower templates with compounds
        first: squat or leg press, hinge, press, row, and a simple core drill.
        Intermediate lifters can add isolation after the big lifts. If you train
        at home with dumbbells or bands, pick the home plan and swap only when
        you lack a piece of kit — do not rewrite the whole week every Monday.
      </p>
      <p>
        Progressive overload is the program. Write the working weight and reps
        for each hard set. Add a rep when you can, then a small load jump. Easy
        sets that never challenge you waste time. Pair lifting with daily walking
        and enough protein; use the{" "}
        <Link href="/protein-calculator" className="fk-link">
          protein calculator
        </Link>{" "}
        and{" "}
        <Link href="/muscle-building" className="fk-link">
          muscle building guide
        </Link>{" "}
        for the nutrition side.
      </p>
      <p>
        Schedule beats motivation. Block training days on a calendar you already
        use. If life cuts a session, keep the next one — do not “make up” by
        doubling volume the day after. Take an easier week every 4–8 weeks or
        when sleep and joints complain. Programs are educational, not personal
        coaching. Get cleared by a professional if you have pain, a recent
        injury or a medical condition before hard training.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Match days-per-week to your real calendar, not an ideal one.</li>
        <li>Run a template 8–12 weeks before major changes.</li>
        <li>Film a set from the side when a lift feels wrong.</li>
        <li>
          Read{" "}
          <Link href="/training" className="fk-link">
            training fundamentals
          </Link>{" "}
          for recovery and progression rules.
        </li>
      </ul>
    </GuideShell>
  );
}
