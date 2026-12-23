// Final round rewrite for the phone at three percent contest.
// Earlier rounds used a list of three roles and stayed mid field.
// This draft uses one concrete scene instead of a list format.
// A will being written gives the low battery a clear moment.
// The charger cable is the prize everyone suddenly cares about.
// Whoever brought a cable becomes the unlikely heir here.
// Short and visual beats explaining the joke at length.
// Revision pass one: will and cable confirmed as the hook, kept.
// Revision pass two: final line locked for the final round, ready.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "At 3%, my phone wrote its will: the charger cable goes to whoever actually brought one.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
