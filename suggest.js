/* Which workout to suggest, based on how recovered each muscle is.
   Every exercise is worth some hard sets to the muscles it trains. Those sets fade over the next few days, and a day's pick is
   the one that leaves the least overlap across the next few sessions. */
(() => {
const MUSCLES = ['quads', 'glutes', 'hamstrings', 'lower back', 'upper back', 'chest', 'shoulders', 'arms', 'core'];

/* Per set: [how hard it is from 0 to 1, how much of that each muscle gets (1 = main muscle, .5 = helper, .25 = a little)].
   Estimates from the exercise lists in program.js, keyed by exercise name. Swapped-in exercises that aren't here use the rougher shares in exercises.js. */
const EX = {
  'Tibialis raises': [.25, {}],
  'Peterson step-down': [.5, { quads: 1 }],
  'Banded hip airplane': [.25, { glutes: 1 }],
  'Deep goblet squat hold': [.25, { quads: 1 }],
  'Barbell back squat': [1, { quads: 1, glutes: .5, 'lower back': .5, core: .25 }],
  'Band-assisted wide-grip pull-up': [1, { 'upper back': 1, arms: .5 }],
  'Dumbbell incline bench press': [1, { chest: 1, shoulders: .5, arms: .5 }],
  'Angled machine leg press': [1, { quads: 1, glutes: .5 }],
  'Dumbbell chest-supported row': [1, { 'upper back': 1, arms: .5, shoulders: .25 }],
  'Sit-up on ball': [.75, { core: 1 }],
  'Roman chair back extension': [.75, { 'lower back': 1, glutes: .5, hamstrings: .5 }],

  'Dumbbell single-leg deadlift': [.75, { hamstrings: 1, glutes: .5, 'lower back': .25 }],
  'Banded straight-arm glute bridge hold': [.5, { glutes: 1 }],
  'Large loop band face pull': [.5, { shoulders: .5, 'upper back': .5 }],
  'Knees-over-toes split squat': [.75, { quads: 1, glutes: .5 }],
  'Barbell Romanian deadlift': [1, { hamstrings: 1, glutes: .5, 'lower back': .5, 'upper back': .25 }],
  'Band Pallof press and raise': [.5, { core: 1 }],
  'Negative pull-up': [1, { 'upper back': 1, arms: .5 }],
  'Landmine half-kneeling single-arm press': [1, { shoulders: 1, chest: .25, arms: .5 }],
  'Dumbbell single-arm row': [1, { 'upper back': 1, arms: .5 }],
  'Medicine ball over-shoulder toss': [.5, { glutes: .5, 'lower back': .5, shoulders: .25 }],
  'Stabilized box step back (toe reach)': [.75, { quads: .5, glutes: 1 }],
  'Plate Russian twist': [.75, { core: 1 }],

  'Cable rope tricep extension': [.5, { arms: 1 }],
  'Jefferson curl': [.5, { 'lower back': 1, hamstrings: .5 }],
  'Banded Cuban press': [.5, { shoulders: 1 }],
  'Barbell overhead press': [1, { shoulders: 1, arms: .5, core: .25 }],
  'Bar hang': [.5, { 'upper back': .5, arms: .25 }],
  'Cable chest press': [1, { chest: 1, shoulders: .5, arms: .5 }],
  'Machine seated leg extension': [1, { quads: 1 }],
  'Dumbbell lying tricep extension': [1, { arms: 1 }],
  'Medicine ball pass crunch': [.75, { core: 1 }],
  'Stability ball tuck': [.75, { core: 1 }],

  'TKE': [.25, { quads: 1 }],
  'Lateral band walk, band at ankles': [.5, { glutes: 1 }],
  'Single-leg sit to stand': [.75, { quads: 1, glutes: .5 }],
  'Nordic hamstring curl': [1, { hamstrings: 1 }],
  'Bench single-leg hip thrust': [.75, { glutes: 1, hamstrings: .5 }],
  'Barbell hip thrust': [1, { glutes: 1, hamstrings: .5 }],
  'Kettlebell contralateral Bulgarian split squat': [1, { quads: 1, glutes: 1 }],
  'Close-grip strict lat pulldown': [1, { 'upper back': 1, arms: .5 }],
  'Kettlebell swing': [.5, { hamstrings: 1, glutes: 1 }],
  'Battle ropes': [.5, { shoulders: 1 }],

  'Suitcase carry': [1.5, { core: 1, 'upper back': .25 }], // one set in the plan, but it's up and back twice
  '90-90 hip rotations': [.25, {}],
  'Clamshell': [.25, { glutes: 1 }],
  'Medicine ball slam': [.5, { core: .5, 'upper back': .5, shoulders: .25 }],
  'Trap bar deadlift': [1, { glutes: 1, quads: .5, hamstrings: .5, 'lower back': .5, 'upper back': .25 }],
  'Chin-up': [1, { 'upper back': 1, arms: .5 }],
  'Push-up': [1, { chest: 1, arms: .5, shoulders: .5 }],
  'Band-abducted glute bridge': [.5, { glutes: 1 }],
  'Lateral band walk variations': [.5, { glutes: 1 }],
  'Lateral and anterior dumbbell raise': [1, { shoulders: 1 }],
  'Rear delt dumbbell fly': [1, { shoulders: 1, 'upper back': .5 }],
  'TRX mid row': [1, { 'upper back': 1, arms: .5 }]
};

/* Days for half of the fatigue to fade. */
const HALF = { quads: 1.25, glutes: 1.25, hamstrings: 1.25, 'lower back': 1.25, 'upper back': 1, chest: 1, shoulders: 1, arms: 1, core: .75 };
const REAL = 3;         // hard sets that count as properly training a muscle
const SORE = 2;         // hard sets still in a muscle that make it "still recovering" in the explanations
const CHOICES = 2;      // pick between this many workouts, the longest-waiting ones, so none gets dropped
const AHEAD = 4;        // sessions to plan together, counting the one being picked
const WAIT = .3;        // credit per day since the workout was last done
const DUE = .3;         // credit for muscles not properly trained for more than 5 days
const NEVER = 30;

const zero = () => Object.fromEntries(MUSCLES.map(m => [m, 0]));
/* How hard a set is for swapped-in exercises, which exercises.js only sorts by muscle and equipment. Anything not here is 1. */
const EFFORT = { body: .75, band: .5, ball: .5, other: .5 };
/* Hard sets per muscle for a list of {n: exercise, sets, lib: its {q: equipment, g: group} from exercises.js, o: the exercise it replaced}.
   The scores above come first, then the library's, then those of the exercise it replaced. */
function load(list) {
  const l = zero();
  for (const e of list) {
    const x = EX[e.n] || (e.lib ? [EFFORT[e.lib.q] || 1, e.lib.g.works] : EX[e.o]);
    if (x) for (const m in x[1]) if (m in l) l[m] += e.sets * x[0] * x[1][m];
  }
  return l;
}
const PLAN = (window.GB_PROGRAM || []).map(w => load(w.flatMap(b => b.ex.map(e => ({ n: e[0], sets: b.sets })))));
const USUAL = zero();
for (const m of MUSCLES) USUAL[m] = PLAN.reduce((n, l) => n + l[m], 0) / (PLAN.length || 1) || 1;

const dayNo = d => { const [y, m, n] = d.split('-').map(Number); return Date.UTC(y, m - 1, n) / 864e5; };
const loadOf = o => o.load || PLAN[o.w - 1];
/* Hard sets still in a muscle on day t. */
const left = (occ, t, m) => occ.reduce((n, o) => o.t < t ? n + loadOf(o)[m] * 2 ** (-(t - o.t) / HALF[m]) : n, 0);
/* Days to the nearest time this workout is done, before or after. */
const gapTo = (occ, t, w) => Math.min(NEVER, ...occ.filter(o => o.w === w && o.t !== t).map(o => Math.abs(t - o.t)));
const choices = (occ, t) => [1, 2, 3, 4, 5].map(w => [gapTo(occ, t, w), w]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, CHOICES).map(x => x[1]);

/* Lower is better: work landing on tired muscles, less credit for a workout and muscles that have waited. */
function cost(occ, t, o) {
  const l = loadOf(o); let c = 0;
  for (const m of MUSCLES) {
    if (!l[m]) continue;
    c += l[m] * left(occ, t, m) / USUAL[m] ** 2;
    if (l[m] >= REAL) {
      const since = Math.min(14, ...occ.filter(x => x.t < t && loadOf(x)[m] >= REAL).map(x => t - x.t));
      c -= DUE * Math.max(0, since - 5) / 7;
    }
  }
  return c - WAIT * Math.min(21, gapTo(occ, t, o.w));
}
/* Cheapest way to fill the sessions that follow. One with a workout already set keeps it. */
function best(occ, ahead) {
  if (!ahead.length) return 0;
  const [e, ...rest] = ahead;
  if (e.w) return cost(occ, e.t, e) + best(occ, rest);
  return Math.min(...choices(occ, e.t).map(w => { const o = { t: e.t, w }; return cost(occ, e.t, o) + best(occ.concat(o), rest); }));
}
/* All five workouts for day d, best first. occ: the other sessions as {d, w, load?}; w 0 is a coming session still to be picked. */
function rank(occ, d) {
  const t = dayNo(d), all = occ.map(o => ({ t: dayNo(o.d), w: o.w, load: o.load })).filter(o => o.t !== t && o.t > t - 45);
  const known = all.filter(o => o.w), ahead = all.filter(o => o.t > t).sort((a, b) => a.t - b.t).slice(0, AHEAD - 1), ok = choices(known, t);
  return [1, 2, 3, 4, 5].map(w => { const o = { t, w }; return { w, ok: ok.includes(w), cost: cost(known, t, o) + best(known.concat(o), ahead) }; })
    .sort((a, b) => b.ok - a.ok || a.cost - b.cost || a.w - b.w);
}
/* Muscles a workout is mainly for, and the ones it also trains properly. */
const top = (w, lo, hi) => MUSCLES.filter(m => PLAN[w - 1][m] >= lo && PLAN[w - 1][m] < hi).sort((a, b) => PLAN[w - 1][b] - PLAN[w - 1][a]);
const mains = w => top(w, 6, 99), also = w => top(w, REAL, 6);
/* Main muscles of workout w that haven't recovered by day d. */
const tired = (occ, d, w) => { const t = dayNo(d), k = occ.filter(o => o.w).map(o => ({ t: dayNo(o.d), w: o.w, load: o.load })); return mains(w).filter(m => left(k, t, m) >= SORE); };

window.GB_SUGGEST = { MUSCLES, EX, PLAN, load, rank, mains, also, tired };
})();
