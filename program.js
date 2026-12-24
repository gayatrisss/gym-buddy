/* Kaci's five workouts, in session order, from the Trainerize plan (Dec 2026).
   Block: {kind, sets, rest, ex}. rest is in seconds after each round (0 = not given); each: true rests after every exercise. Exercise: [name, target, fields, default].
   fields: which numbers to log. w = weight, r = reps, s = seconds.
   default: the reps or seconds to assume when the plan gives one number (0 when it gives a range or none).
   An exercise's name is its key in saved logs, so renaming one here disconnects it from its history. */
window.GB_PROGRAM = [
  [
    { kind: 'Superset', sets: 2, rest: 60, ex: [
      ['Tibialis raises', '15', 'r', 15],
      ['Peterson step-down', '8 each side', 'wr', 8],
      ['Banded hip airplane', '10-15 each side', 'r', 0],
      ['Deep goblet squat hold', '45 sec', 'ws', 45]] },
    { kind: '', sets: 5, rest: 90, ex: [
      ['Barbell back squat', '4, tempo 4-1-1 (4 count down)', 'wr', 4]] },
    { kind: 'Superset', sets: 3, rest: 90, ex: [
      ['Band-assisted wide-grip pull-up', '4-6', 'r', 0],
      ['Dumbbell incline bench press', '8-12', 'wr', 0],
      ['Angled machine leg press', '8-12', 'wr', 0],
      ['Dumbbell chest-supported row', '8-12', 'wr', 0]] },
    { kind: 'Superset', sets: 2, rest: 60, ex: [
      ['Sit-up on ball', '15-20', 'wr', 0],
      ['Roman chair back extension', '15-20', 'wr', 0]] }
  ],
  [
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['Dumbbell single-leg deadlift', '8 each', 'wr', 8],
      ['Banded straight-arm glute bridge hold', '30 sec', 's', 30],
      ['Large loop band face pull', '15', 'r', 15],
      ['Knees-over-toes split squat', '5-8 each', 'wr', 0]] },
    { kind: 'Superset', sets: 4, rest: 90, ex: [
      ['Barbell Romanian deadlift', '6, tempo 4-1-1', 'wr', 6],
      ['Band Pallof press and raise', '6 each side', 'r', 6]] },
    { kind: 'Superset', sets: 3, rest: 90, ex: [
      ['Negative pull-up', '5', 'r', 5],
      ['Landmine half-kneeling single-arm press', '5-8 each arm', 'wr', 0],
      ['Dumbbell single-arm row', '5-8 each side, heavy', 'wr', 0]] },
    { kind: 'Superset', sets: 2, rest: 90, ex: [
      ['Medicine ball over-shoulder toss', '8 total', 'wr', 8],
      ['Stabilized box step back (toe reach)', '5-8 each leg', 'wr', 0],
      ['Plate Russian twist', '20-30', 'wr', 0]] }
  ],
  [
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['Cable rope tricep extension', '20-30', 'wr', 0],
      ['Jefferson curl', '10', 'wr', 10],
      ['Banded Cuban press', '10-16 total', 'r', 0]] },
    { kind: '', sets: 5, rest: 90, ex: [
      ['Barbell overhead press', '3, tempo 3-1-1', 'wr', 3]] },
    { kind: 'Superset', sets: 3, rest: 90, ex: [
      ['Bar hang', '20 sec', 's', 20],
      ['Cable chest press', '12', 'wr', 12],
      ['Machine seated leg extension', '12', 'wr', 12],
      ['Dumbbell lying tricep extension', '12', 'wr', 12]] },
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['Medicine ball pass crunch', '10', 'wr', 10],
      ['Stability ball tuck', '10-15', 'r', 0]] }
  ],
  [
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['TKE', '20 each knee', 'r', 20],
      ['Lateral band walk, band at ankles', '1 min', 's', 60],
      ['Single-leg sit to stand', '5-8 each', 'wr', 0]] },
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['Nordic hamstring curl', '5-8', 'r', 0],
      ['Sit-up on ball', '20', 'wr', 20],
      ['Bench single-leg hip thrust', '10 each', 'wr', 10]] },
    { kind: '', sets: 5, rest: 90, ex: [
      ['Barbell hip thrust', '8-10', 'wr', 0]] },
    { kind: 'Superset', sets: 3, rest: 90, ex: [
      ['Kettlebell contralateral Bulgarian split squat', '8-10 each side', 'wr', 0],
      ['Close-grip strict lat pulldown', '8, tempo 1-3-3', 'wr', 8]] },
    { kind: 'Tabata circuit', sets: 1, rest: 10, each: true, ex: [
      ['Kettlebell swing', '20 sec', 'ws', 20],
      ['Battle ropes', '20 sec', 's', 20]] }
  ],
  [
    { kind: '', sets: 1, rest: 0, ex: [
      ['Suitcase carry', 'up and back twice, go up in weight each set', 'w', 0]] },
    { kind: '', sets: 1, rest: 0, ex: [
      ['90-90 hip rotations', '16 total', 'r', 16]] },
    { kind: '', sets: 1, rest: 0, ex: [
      ['Clamshell', '20 each side, with a band', 'r', 20]] },
    { kind: '', sets: 1, rest: 90, ex: [
      ['Roman chair back extension', '10-15', 'wr', 0]] },
    { kind: 'Superset', sets: 3, rest: 90, ex: [
      ['Medicine ball slam', '8', 'wr', 8],
      ['Trap bar deadlift', '8, speed reps', 'wr', 8]] },
    { kind: 'Superset', sets: 3, rest: 120, ex: [
      ['Chin-up', 'as hard as possible for 4', 'r', 4],
      ['Push-up', 'as hard as possible for 6', 'r', 6]] },
    { kind: 'Superset', sets: 3, rest: 60, ex: [
      ['Band-abducted glute bridge', '1 min', 's', 60],
      ['Lateral band walk variations', '1 min', 's', 60],
      ['Lateral and anterior dumbbell raise', '10', 'wr', 10],
      ['Rear delt dumbbell fly', '10', 'wr', 10],
      ['TRX mid row', 'as many as possible', 'r', 0]] }
  ]
];
