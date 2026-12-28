// The game keys its normal save by the complete game pathname (climb/main.ts).
// Only strip this page's suffix. Never search storage for a different branch.
// openJourney also migrates old saves, so this viewer deliberately uses getItem alone.
const query = new URLSearchParams(location.search);
const moment = query.get("moment");
const explicitSample = moment === "gate" || moment === "scar";
const root = location.pathname.match(/^(.*\/)codex(?:\/(?:index\.html)?)?$/)?.[1];
const baseKey = root && "ithaca-climb@" + root;
const replay = query.has("again");
const keys = baseKey ? [baseKey, baseKey + "index.html", baseKey + "climb/"] : [];

function savedFacts(again) {
  try {
    for (const key of keys) {
      const raw = localStorage.getItem(key + (again ? ":again" : ""));
      if (raw === null) continue;
      const f = JSON.parse(raw)?.facts;
      if (!f || typeof f !== "object" || Array.isArray(f)) return null;
      // Only committed facts count. Old marks, answers in progress and arbitrary
      // strings from storage must never supply page content.
      const flags = [
        "revealed",
        "advised",
        "disguised",
        "welcomed",
        "tale",
        "at_palace",
        "in_court",
        "met_queen",
      ];
      if (!flags.some((name) => typeof f[name] === "boolean")) return null;
      return {
        ...Object.fromEntries(flags.map((name) => [name, f[name] === true])),
        known: f.claim === "known",
        doubted: f.claim === "doubted",
        named: f.gave === "name",
        clasp: f.clasp === "told",
      };
    }
  } catch {
    // A corrupt save or denied access leaves the game untouched.
  }
  return null;
}
function readJourney() {
  const normal = savedFacts(false),
    again = savedFacts(true);
  const current = replay ? again : normal;
  return { facts: explicitSample ? null : current, normal: !!normal, again: !!again };
}
const journey = readJourney();
const sample = !journey.facts;
const facts = journey.facts ?? {
  revealed: true,
  advised: true,
  disguised: true,
  welcomed: true,
  known: moment === "scar",
};
const available = {
  athena: facts.revealed,
  eumaeus: facts.welcomed,
  farm: facts.welcomed,
  bread: facts.welcomed,
  xenia: facts.welcomed,
  homer: facts.welcomed,
  palace: facts.at_palace || facts.in_court,
  penelope: facts.met_queen,
};

// A return to an earlier moment can also remove entries. Rebuild only when
// the displayed facts change, never for a position-only autosave.
function syncJourney() {
  if (JSON.stringify(readJourney()) !== JSON.stringify(journey)) location.reload();
}
window.addEventListener("storage", (e) => {
  if (e.key === null || keys.some((k) => e.key === k || e.key === k + ":again")) syncJourney();
});
window.addEventListener("pageshow", syncJourney);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncJourney();
});
