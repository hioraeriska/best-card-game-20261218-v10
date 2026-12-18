import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
writeFileSync(
  join(out, "dossier.md"),
  [
    "# EMBERCOURT — 60-card draft pool, 1-of-3 picks, 5 rivals, 15 relics, burn/frost/venom, boss Phase 2",
    "",
    "Roguelite deckbuilder card game. Draft 1 of 3 from a 60-card pool",
    "(20 designs x 3 tiers) after every duel, collect 15 relics, climb a",
    "5-rival ladder (Sister Cinder, Rime Duke, Mother Venom, Gilded",
    "Jester, Ember Queen). Status system: Burn and Venom tick each turn,",
    "Frost weakens telegraphed rival intent. Ember Queen ignites Phase 2",
    "at half HP: intent +9 and a burn aura. Court ledger logs every",
    "cause and effect. Deterministic seed, offline, keyboard 1-5 + E,",
    "mouse click. Screens: title, battle, draft, win, loss.",
    "",
    "Play: open game/index.html. Screenshots in screenshots/.",
    "",
  ].join("\n"),
);
console.log("EMBERCOURT dossier written to", out);
