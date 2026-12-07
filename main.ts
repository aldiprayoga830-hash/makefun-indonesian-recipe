// Soto Ayam Kuning entry for make.fun
// Writes one Indonesian recipe (<=1000 characters) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Soto Ayam Kuning — serves 4, 50 min
East Java turmeric chicken soup: golden lemongrass broth, shredded chicken, lime to finish.

Ingredients: 600g bone-in chicken thighs, 1.5L water, 2 tbsp oil, 2 lemongrass bruised, 4 kaffir lime leaves, 3cm galangal sliced, 2 bay leaves, 1.5 tsp salt, 1 tsp sugar, 0.5 tsp white pepper.
Paste: 8 shallots, 4 garlic, 3cm turmeric, 2cm ginger, 3 candlenuts, 1 tsp coriander seed.
Serve: rice for 4, 2 boiled eggs halved, 100g bean sprouts, 2 spring onions sliced, fried shallots, lime, sambal.

1. Blend paste with 2 tbsp water. Fry in oil, medium heat, 6-8 min stirring, until deep gold, oil separates, no raw shallot smell.
2. Add lemongrass, lime leaves, galangal, bay; fry 1 min. Add chicken+water, boil, skim, simmer 25 min until tender.
3. Shred chicken, discard bones/skin, return meat to broth with salt, sugar, pepper; simmer 3 min.
4. Blanch sprouts 30 sec. Bowl rice+sprouts, ladle soto over, top egg, spring onion, fried shallots. Lime+sambal at table.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);

