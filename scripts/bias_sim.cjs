/**
 * Bias / fairness check for the persona set.
 *
 * The quiz matches you to the nearest persona by Euclidean distance in 5-D, so
 * figures sitting in sparsely-populated regions of opinion space win for a
 * disproportionate share of inputs. This Monte-Carlo simulation estimates each
 * persona's "catchment" so you can spot over-represented results after editing
 * coordinates in src/data/personas.ts.
 *
 *   node scripts/bias_sim.cjs
 *
 * Two models are reported:
 *   A) Uniform opinion space — points sampled uniformly across [-100,100]^5
 *      (every viewpoint equally likely). Measures structural catchment.
 *   B) Random responder — 65 random Likert answers → axis scores cluster near
 *      the centre. Measures who a noise/lazy answerer tends to land on.
 *
 * Persona coords are duplicated below so the script has no build step; keep them
 * in sync with src/data/personas.ts (or wire up a loader if you prefer).
 */
const PERSONAS = [
  ["Mahinda Rajapaksa", 60, -55, 78, 52, -30],
  ["Gotabaya Rajapaksa", 55, -40, -35, 75, -15],
  ["Ranil Wickremesinghe", -70, -20, -80, -40, 80],
  ["Anura Kumara Dissanayake", 0, 80, 50, 0, -50],
  ["Sajith Premadasa", -40, 30, 40, 20, -20],
  ["Wimal Weerawansa", 50, -30, 80, 90, -60],
  ["Harsha de Silva", -80, 70, -60, -30, 60],
  ["Mervyn Silva", 10, -90, 60, 60, 0],
  ["Basil Rajapaksa", 50, -70, -40, 50, -10],
  ["Namal Rajapaksa", 60, -50, 30, 60, -20],
  ["Patali Champika Ranawaka", -20, 20, -30, 40, 10],
  ["Sarath Fonseka", -30, 30, 40, 70, -10],
  ["Chandrika Kumaratunga", -30, -10, 40, -50, 20],
  ["Maithripala Sirisena", -10, -40, 10, 40, -20],
  ["Mangala Samaraweera", -70, 50, 0, -80, 50],
  ["Tilvin Silva", 10, 70, -20, 10, -80],
  ["M. A. Sumanthiran", -60, 60, -40, -80, 20],
  ["Mano Ganesan", -40, 30, 30, -60, 0],
  ["Karu Jayasuriya", -10, 70, -20, 20, 10],
  ["Rauff Hakeem", -10, -40, 30, -10, -20],
  ["Eran Wickramaratne", -50, 80, -50, -20, 60],
  ["Dinesh Gunawardena", 40, -30, 20, 70, -50],
  ["Ranjan Ramanayake", -30, 50, 70, -10, -20],
  ["Arjuna Ranatunga", -40, 20, 50, 30, -10],
  ["Sanath Jayasuriya", 30, 0, 60, 40, 0],
  ["The Colombo 7 Liberal", -70, 60, -50, -70, 70],
  ["The Three-Wheeler Maama", 20, -20, 90, 60, -30],
  ["The Aragalaya Protestor", -20, 90, 60, -40, -30],
  ["The Gam Politician", 30, -40, 40, 90, -20],
];

const N = Number(process.argv[2]) || 400000;

function nearest(v) {
  let bi = 0, bd = Infinity;
  for (let i = 0; i < PERSONAS.length; i++) {
    let s = 0;
    for (let k = 0; k < 5; k++) {
      const d = v[k] - PERSONAS[i][k + 1];
      s += d * d;
    }
    if (s < bd) { bd = s; bi = i; }
  }
  return bi;
}

function tally(sampler) {
  const counts = new Array(PERSONAS.length).fill(0);
  for (let i = 0; i < N; i++) counts[nearest(sampler())]++;
  return counts
    .map((c, i) => [PERSONAS[i][0], (100 * c) / N])
    .sort((a, b) => b[1] - a[1]);
}

const uniform = () => {
  const v = [0, 0, 0, 0, 0];
  for (let k = 0; k < 5; k++) v[k] = Math.random() * 200 - 100;
  return v;
};
const responder = () => {
  const v = [];
  for (let k = 0; k < 5; k++) {
    let raw = 0;
    for (let q = 0; q < 13; q++) raw += Math.floor(Math.random() * 5) - 2;
    v.push(Math.round((raw / 26) * 100));
  }
  return v;
};

const even = (100 / PERSONAS.length).toFixed(1);
const print = (title, rep) => {
  console.log(`\n=== ${title} (even share ${even}%) ===`);
  rep.forEach(([n, p]) => console.log(`  ${p.toFixed(1).padStart(5)}%  ${n}`));
};

console.log(`Personas: ${PERSONAS.length}   Samples: ${N.toLocaleString()}`);
print("A · Uniform opinion space (catchment)", tally(uniform));
print("B · Random responder", tally(responder));
