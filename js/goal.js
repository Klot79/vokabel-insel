// ================================================================
//  Klassenziel: pro Vokabelliste, gemeinsam, selbst-anpassend
// ----------------------------------------------------------------
//  • Punkte: jedes Wort, das ein Kind aus dem Kopf richtig schreibt oder spricht (Lernen/Testen),
//    zählt 1× pro Tag; jedes Spiel mit mindestens 50 % richtig gibt +1 (höchstens 3 pro Tag).
//  • Das Ziel läuft, bis die nächste Vokabelliste beginnt; dann neues Bauwerk bei 0.
//  • Erste Liste: Startziel = 10 Punkte pro Kind.
//  • Bei jeder neuen Liste passt sich das Ziel an die vorige an:
//      locker erreicht (≥150 %) → bis +50 %, höchstens 80 % des Erreichten
//      erreicht            → bis +15 %, aber höchstens 90 % des Erreichten
//      ≥ 70 % geschafft    → bleibt gleich
//      < 70 % geschafft    → bis −15 % (nie unter 110 % des Erreichten)
//      niemand geübt       → bleibt gleich (Ferien)
//    Grenzen: 10–60 Punkte pro Kind.
//  • Ergebnis des Glücksrads wird aus Klassencode + Woche berechnet –
//    darum bleibt es bei jedem Kind auf demselben Feld stehen.
// ================================================================
import { Store } from "./store.js?v=20261202d";
import { mondayOf, todayStr, DAY } from "./srs.js?v=20261202d";

export const BUILDINGS = [
  { key: "lighthouse", name: "Leuchtturm", g: "m" }, { key: "bridge", name: "Brücke", g: "f" }, { key: "castle", name: "Burg", g: "f" },
  { key: "harbor", name: "Hafen", g: "m" }, { key: "ship", name: "Segelschiff", g: "n" }, { key: "windmill", name: "Windmühle", g: "f" },
  { key: "treehouse", name: "Baumhaus", g: "n" }, { key: "tent", name: "Zirkuszelt", g: "n" }, { key: "balloon", name: "Heißluftballon", g: "m" },
  { key: "spaceship", name: "Rakete", g: "f" },
];

export const DEFAULT_REWARDS = [
  "Stopptanz zum Lieblingslied",
  "Bewegungsspiel „Alle, die …“",
  "Witze-Runde",
  "Die Lehrkraft liest eine Geschichte vor",
  "10 Minuten freie Aktivität",
  "Malpause mit leiser Musik",
  "„Ich sehe was …“ auf Französisch",
  "5 Minuten früher in die Pause",
  "Hausaufgaben-Joker für alle",
  "Klassen-Karaoke: ein Lied mitsingen",
];

export const START_PER_KID = 10;
export const START_TARGET = 154; // nur Anzeige-Fallback; tatsächlich 7 × Kinderzahl
const MIN_PER_KID = 10, MAX_PER_KID = 60;
const UNIT = "w3"; // Version der Zählweise (Wörter 3× geschrieben)

export function weekDays(mon) {
  const a = new Date(mon + "T12:00").getTime();
  return Array.from({ length: 7 }, (_, i) => todayStr(new Date(a + i * DAY)));
}
export function weekPoints(progs, mon) {
  const days = weekDays(mon);
  let sum = 0;
  for (const p of progs) for (const d of days) sum += p.days?.[d]?.wp || 0;
  return sum;
}
// An welchem Tag wurde das Ziel erreicht?
export function reachedDay(progs, mon, target) {
  let cum = 0;
  for (const d of weekDays(mon)) {
    for (const p of progs) cum += p.days?.[d]?.wp || 0;
    if (cum >= target) return d;
  }
  return null;
}

export function adapt(prevTarget, achieved, kids) {
  const lo = MIN_PER_KID * kids, hi = MAX_PER_KID * kids;
  let t = prevTarget;
  if (achieved <= 0) t = prevTarget;                                   // Ferien
  else if (achieved >= prevTarget * 1.5) t = Math.min(prevTarget * 1.5, achieved * 0.8);          // viel zu leicht → größerer Schritt
  else if (achieved >= prevTarget) t = Math.min(prevTarget * 1.15, Math.max(prevTarget, achieved * 0.9));
  else if (achieved >= prevTarget * 0.7) t = prevTarget;
  else t = Math.max(prevTarget * 0.85, Math.min(prevTarget, achieved * 1.1));
  return Math.min(hi, Math.max(lo, Math.round(t / 5) * 5));
}

function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
export function wheelIndex(code, mon, n) { return hash(`${String(code).toUpperCase()}|${mon}|belohnung`) % n; }
export const rewardsOf = cls => (cls.rewards?.length ? cls.rewards : DEFAULT_REWARDS).slice(0, 12);

// ---- Zeitraum = eine Vokabelliste -------------------------------------
// Das Ziel läuft, bis die nächste Vokabelliste beginnt (neue Lektion oder
// neue Wochen-Lektion). Dann beginnt ein neues Bauwerk bei 0.
const listStart = l => l.week || (l.created ? todayStr(new Date(l.created)) : null);
export function periodStart(lessons, since) {
  const today = todayStr();
  let s = null;
  for (const l of lessons || []) {
    if (!l.words?.length) continue;
    const d = listStart(l);
    if (d && d <= today && (!s || d > s)) s = d;
  }
  if (!s || (since && s < since)) s = since || mondayOf();
  return s;
}
export function daysFrom(from, to = todayStr()) {
  const out = [], a = new Date(from + "T12:00").getTime();
  for (let i = 0; i < 400; i++) { const d = todayStr(new Date(a + i * DAY)); if (d > to) break; out.push(d); }
  return out;
}
export function periodPoints(progs, from, to) {
  let sum = 0;
  for (const d of daysFrom(from, to)) for (const p of progs) sum += p.days?.[d]?.wp || 0;
  return sum;
}
function periodReachedDay(progs, from, to, target, bonus = 0) {
  let cum = bonus;
  for (const d of daysFrom(from, to)) {
    for (const p of progs) cum += p.days?.[d]?.wp || 0;
    if (cum >= target) return d;
  }
  return null;
}
const dayBefore = d => todayStr(new Date(new Date(d + "T12:00").getTime() - DAY));

// Ziel der laufenden Vokabelliste bestimmen (und abgeschlossene festhalten).
// Gleiche Daten → gleiches Ergebnis auf jedem Gerät.
export async function currentGoal(cls, progs, kids, lessons) {
  let rec = null;
  try { rec = await Store.getOne("class", "goals"); } catch {}
  rec = rec ? { weeks: {}, ...rec } : { weeks: {} };
  delete rec.id; delete rec._updated;
  if (rec.unit !== UNIT) rec = { unit: UNIT, weeks: {} };
  let changed = false;
  const weeks = rec.weeks;
  const start = Math.max(START_PER_KID * kids, (cls.goal?.unit === UNIT && cls.goal?.start) || START_PER_KID * kids);
  const auto = cls.goal?.auto !== false;
  // Umstellung von Wochen auf Vokabellisten: die laufende Woche wird übernommen
  if (!rec.periods) {
    const mon = mondayOf(), w = weeks[mon];
    rec.since = mon; rec.periods = {};
    // ältere Wochen abschließen
    for (const k of Object.keys(weeks)) if (k < mon && weeks[k].achieved == null) {
      weeks[k].achieved = weekPoints(progs, k) + (weeks[k].bonus || 0); weeks[k].reached = weeks[k].achieved >= weeks[k].target; weeks[k].day = reachedDay(progs, k, weeks[k].target);
    }
    if (w) { rec.periods[mon] = { target: w.target, bonus: w.bonus || 0 }; delete weeks[mon]; }
    changed = true;
  }
  const periods = rec.periods;
  const known = Object.keys(periods).sort();
  let cur = periodStart(lessons, rec.since);
  if (known.length && cur < known.at(-1)) cur = known.at(-1);   // nie rückwärts
  if (!periods[cur]) {
    const prevKey = known.filter(k => k < cur).pop();
    let target = start;
    if (prevKey) {
      const pp = periods[prevKey];
      if (pp.achieved == null) {
        const end = dayBefore(cur);
        pp.achieved = periodPoints(progs, prevKey, end) + (pp.bonus || 0);
        pp.reached = pp.achieved >= pp.target; pp.day = periodReachedDay(progs, prevKey, end, pp.target, pp.bonus || 0); pp.end = end;
      }
      if (auto) target = adapt(pp.target, pp.achieved, kids);
    } else {
      // Vorgänger aus der alten Wochenzählung
      const lastW = Object.keys(weeks).sort().pop();
      if (lastW && auto) target = adapt(weeks[lastW].target, weeks[lastW].achieved || 0, kids);
    }
    periods[cur] = { target };
    changed = true;
  }
  // ältere, noch offene Zeiträume abschließen
  const keys = Object.keys(periods).sort();
  keys.forEach((k, i) => {
    if (k < cur && periods[k].achieved == null) {
      const end = dayBefore(keys[i + 1] || cur), p = periods[k];
      p.achieved = periodPoints(progs, k, end) + (p.bonus || 0); p.reached = p.achieved >= p.target; p.day = periodReachedDay(progs, k, end, p.target, p.bonus || 0); p.end = end;
      changed = true;
    }
  });
  if (cls.goal?.unit === UNIT && cls.goal?.override && periods[cur].target !== cls.goal.override) { periods[cur].target = cls.goal.override; changed = true; }
  if (changed) { try { await Store.put("class", "goals", rec); } catch {} }

  const p = periods[cur];
  const done = [
    ...Object.keys(weeks).sort().filter(k => weeks[k].reached),
    ...keys.filter(k => k < cur && periods[k].reached),
  ];
  const achieved = periodPoints(progs, cur) + (p.bonus || 0);   // Bonus der Lehrkraft zählt mit
  const reached = achieved >= p.target;
  const rewards = rewardsOf(cls);
  return {
    mon: cur, since: cur, target: p.target, achieved, reached,
    day: reached ? periodReachedDay(progs, cur, todayStr(), p.target, p.bonus || 0) : null,
    building: BUILDINGS[done.length % BUILDINGS.length],
    built: done.map((k, i) => ({ mon: k, ...BUILDINGS[i % BUILDINGS.length], reward: rewards[wheelIndex(Store.code, k, rewards.length)] })),
    rewards, rewardIdx: wheelIndex(Store.code, cur, rewards.length),
    history: [...Object.keys(weeks).sort().map(k => ({ mon: k, week: true, ...weeks[k] })), ...keys.map(k => ({ mon: k, ...periods[k] }))],
  };
}

// Lehrkraft: Fortschritt der laufenden Vokabelliste einmalig auf einen Prozentsatz anheben (Bonuspunkte)
export async function setWeekBonus(cls, progs, kids, pct, lessons) {
  const g = await currentGoal(cls, progs, kids, lessons);     // legt den Zeitraum an, falls nötig
  let rec = null;
  try { rec = await Store.getOne("class", "goals"); } catch {}
  if (!rec?.periods?.[g.mon]) throw new Error("Das Klassenziel wurde noch nicht angelegt.");
  delete rec.id; delete rec._updated;
  const p = rec.periods[g.mon], pts = periodPoints(progs, g.mon);
  p.bonus = Math.max(0, Math.ceil(p.target * pct / 100) - pts);
  await Store.put("class", "goals", rec);
  return currentGoal(cls, progs, kids, lessons);
}

// Artikel für Sätze: der/die/das, unser/unsere, zum/zur
export const der = b => ({ m: "der", f: "die", n: "das" })[b.g] || "das";
export const unser = b => b.g === "f" ? "unsere" : "unser";
export const zum = b => b.g === "f" ? "zur fertigen" : "zum fertigen";
