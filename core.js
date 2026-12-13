/* ===== INTI ALGORITMA & BENCHMARK ===== */
// Kunci urut = rating (x10) -> jumlah kunjungan -> Place_Id (pemecah seri)
function makeKey(r10, visits, id) { return r10 * 1e8 + visits * 1e5 + id; }

// Dataset n elemen terurut naik. n <= 437: data asli. n > 437: data asli
// diperbanyak dengan variasi rating/kunjungan (PRNG LCG, seed tetap).
function buildDataset(n) {
  const keys = new Float64Array(n);
  let seed = 20260101;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const m = BASE_R10.length;
  for (let i = 0; i < n; i++) {
    let r = BASE_R10[i % m], v = BASE_VISITS[i % m];
    if (i >= m) {
      r = Math.min(50, Math.max(30, r + Math.floor(rnd() * 3) - 1));
      v = Math.max(1, v + Math.floor(rnd() * 7) - 3);
    }
    keys[i] = makeKey(r, v, i + 1);
  }
  keys.sort();
  return keys;
}

let ops = 0; // penghitung iterasi / pemanggilan (hanya untuk analisis langkah)

// --- Binary Search ITERATIF: O(log n) waktu, O(1) memori ---
function binarySearchIter(a, t) {
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    ops++;
    const mid = lo + ((hi - lo) >> 1);
    if (a[mid] === t) return mid;
    if (a[mid] < t) lo = mid + 1; else hi = mid - 1;
  }
  return -1;
}

// --- Binary Search REKURSIF: O(log n) waktu, O(log n) memori (call stack) ---
function binarySearchRec(a, t, lo, hi) {
  if (lo > hi) return -1;
  ops++;
  const mid = lo + ((hi - lo) >> 1);
  if (a[mid] === t) return mid;
  if (a[mid] < t) return binarySearchRec(a, t, mid + 1, hi);
  return binarySearchRec(a, t, lo, mid - 1);
}
const searchRec = (a, t) => binarySearchRec(a, t, 0, a.length - 1);

let sink = 0; // mencegah optimasi JIT membuang pemanggilan
function timeNs(fn, a, t, reps, trials) {
  for (let i = 0; i < 2000; i++) sink += fn(a, t); // pemanasan JIT
  const res = [];
  for (let k = 0; k < trials; k++) {
    const t0 = performance.now();
    for (let i = 0; i < reps; i++) sink += fn(a, t);
    res.push(((performance.now() - t0) * 1e6) / reps);
  }
  res.sort((x, y) => x - y);
  return res[res.length >> 1]; // median
}

function measure(n, reps = 100000, trials = 5) {
  const a = buildDataset(n);
  const targets = { best: a[(n - 1) >> 1], worst: a[n - 1] + 1 }; // best: elemen tengah; worst: tidak ada (lebih besar dari semua)
  const out = {};
  for (const sc of ["best", "worst"]) {
    const t = targets[sc];
    ops = 0; const ri = binarySearchIter(a, t); const stepsIter = ops;
    ops = 0; const rr = searchRec(a, t); const stepsRec = ops;
    out[sc] = { n, iterNs: timeNs(binarySearchIter, a, t, reps, trials),
      recNs: timeNs(searchRec, a, t, reps, trials), stepsIter, stepsRec,
      found: ri !== -1, same: ri === rr };
  }
  return out;
}
