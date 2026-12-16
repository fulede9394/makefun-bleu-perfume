// A kitchen-scale woody citrus, weighed rather than guessed.
// Citrus up front, dry woods underneath, nothing proprietary.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const bottle = {
  target: "entry.txt",
  ceiling: 780,
  card: [
    "Woody Citrus Kitchen Perfume (Bleu-inspired, original, 30 g)",
    "Weigh into a clean glass bottle: grapefruit 1.6 g, lemon 1.0 g,",
    "mint 0.2 g, ginger 0.5 g, cedarwood 3.2 g, sandalwood 2.6 g,",
    "incense 1.1 g. Pour in 19.8 g perfumer's alcohol, cap, and",
    "swirl for one minute until the oils disappear into it.",
    "Rest 24 hours in a dark cupboard, then shake once daily for",
    "14 days; the sharp citrus softens and the woods deepen.",
    "Strain through a coffee filter if cloudy, settle 3 more days,",
    "and decant into a spray bottle. One spray opens bright and",
    "sparkling, dries down woody and calm, and lasts about 4 hours.",
    "Patch-test on your inner elbow and wait 24 hours before wearing.",
  ],
};

function checkCard(text: string): void {
  if (!text.trim()) throw new Error("recipe card came out empty");
  if (text.length > bottle.ceiling) {
    throw new Error(`recipe card is ${text.length} chars, over ${bottle.ceiling}`);
  }
}

function decant(): void {
  const text = bottle.card.join("\n") + "\n";
  checkCard(text);
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, bottle.target), text, "utf8");
}

decant();

// A tenth of a gram of mint goes a long way; weigh it last,
// and label the bottle with the date it went into the cupboard.
