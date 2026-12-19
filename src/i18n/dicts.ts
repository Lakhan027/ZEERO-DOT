/**
 * Picks the dictionary for a language.
 * Rajasthani (raj.ts) and Mumbai-style Hindi (mum.ts) sit on top of Hindi: any text that has no own
 * version yet falls back to Hindi, never to English.
 */
import type { Dict, Lang } from "./core";
import { hi } from "./hi";
import { raj } from "./raj";
import { mum } from "./mum";

const rajasthani: Dict = { ...hi, ...raj };
const mumbai: Dict = { ...hi, ...mum };

export const dictFor = (lang: Lang): Dict | undefined => (lang === "hi" ? hi : lang === "raj" ? rajasthani : lang === "mum" ? mumbai : undefined);
