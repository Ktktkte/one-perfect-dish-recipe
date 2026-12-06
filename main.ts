import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Soto Ayam Lamongan — the recipe text is the program's own data.
const recipe = `Soto Ayam Lamongan — East Java's golden chicken soup
Turmeric-gold broth, fried garlic, lime, galangal, lemongrass.

For 4: 600 g bone-in chicken, 1.5 L water, 2 tbsp oil. Paste: 6 shallots, 4 garlic cloves, 2 cm turmeric, ginger, galangal, 1 lemongrass stalk, 2 candlenuts, 1 tsp each coriander, salt and sugar, 2 bay leaves, 3 lime leaves. To serve: 4 spring onions, 2 celery stalks, 100 g bean sprouts, 2 boiled eggs, 400 g cooked rice, 2 tbsp fried shallots, 4 tbsp koya, sambal to taste, 1 lime.

1. Simmer chicken 30 minutes on medium heat until it shreds; lift out, shred, keep broth.
2. Blend the paste; fry in oil on medium heat about 5 minutes until fragrant and the oil separates.
3. Stir in the paste and leaves, salt and sugar; simmer 10 minutes.
4. Blanch sprouts 30 seconds. Bowl rice, sprouts, chicken, halved egg.
5. Ladle over hot broth; top with koya, fried shallots, spring onion, celery, sambal, lime.

Silky golden broth, tender chicken, koya crunch.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${recipe.length} characters)`);
