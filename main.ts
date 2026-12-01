// Donut Duel: The 1 kg High-Protein Recipe — one complete donut recipe
// for 1 kg of high-protein flour, 1 to 1000 characters. Node 22,
// standard library only. Writes the recipe to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader).
// Deterministic: the same recipe on every run.
//
// The recipe is built from structured data, not a pasted blob: the
// ingredient table carries baker's percentages on 1,000 g flour, the
// program totals the dough weight, and the rendered text is checked
// against the 1,000-character gate before it is written.
//
// Baker's math: yeast 1.2%, sugar 12%, salt 1.5%, butter 8% of flour;
// liquid (milk 450 ml + eggs 100 g) is 55% hydration — right for a
// soft enriched dough. 1,777 g of dough makes 24 donuts of ~74 g.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Ingredient = { name: string; amount: string; grams: number };

const FLOUR_G = 1000;

const INGREDIENTS: Ingredient[] = [
  { name: "high-protein flour", amount: "1000 g", grams: 1000 },
  { name: "instant yeast", amount: "12 g", grams: 12 },
  { name: "sugar", amount: "120 g", grams: 120 },
  { name: "salt", amount: "15 g", grams: 15 },
  { name: "2 large eggs", amount: "(100 g)", grams: 100 },
  { name: "whole milk", amount: "450 ml, lukewarm", grams: 450 },
  { name: "unsalted butter", amount: "80 g, softened", grams: 80 },
];

const STEPS: string[] = [
  "Mix flour, yeast, sugar, salt. Add eggs and milk; knead 10 min until smooth.",
  "Knead in butter 2-3 min until glossy, then rest dough 15 min.",
  "Proof 60 min at 26 C until doubled.",
  "Roll 1.5 cm thick, cut 8 cm rings, proof 30 min until puffy.",
  "Fry at 175 C, 60-90 s a side, until golden; drain on a rack 2 min.",
];

const TOPPINGS: string[] = [
  "(A) Vanilla glaze — 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm.",
  "(B) Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; toss while warm.",
];

const TIPS: string[] = [
  "Hold oil at 175 C: cooler oil soaks in greasy, hotter burns the outside raw inside.",
  "Do the poke test: dough should spring back slowly, not fast (under) or stay dented (over).",
  "Rest high-protein dough 15 min after kneading or it shrinks and turns tough.",
];

const MAX_CHARS = 1000;

function render(): string {
  const total = INGREDIENTS.reduce((sum, i) => sum + i.grams, 0);
  const lines: string[] = [];
  lines.push("High-Protein Donuts — 1 kg flour, makes 24");
  lines.push("");
  const dough = INGREDIENTS.map((i) => `${i.name} ${i.amount}`).join(", ");
  lines.push(`Dough (total ${total.toLocaleString("en-US")} g): ${dough}.`);
  lines.push("");
  STEPS.forEach((step, i) => lines.push(`${i + 1}. ${step}`));
  lines.push("");
  lines.push(`Toppings: ${TOPPINGS.join(" ")}`);
  lines.push("");
  lines.push(`Tips: ${TIPS.map((t, i) => `(${i + 1}) ${t}`).join(" ")}`);
  return lines.join("\n") + "\n";
}

const recipe = render();
const chars = [...recipe.trimEnd()].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`recipe is ${chars} characters, limit is 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`entry.txt: ${chars} characters`);
console.log(recipe);
