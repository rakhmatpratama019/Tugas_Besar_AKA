/* ===== Utilitas ===== */
const $ = id => document.getElementById(id);
const fmt = x => x.toLocaleString("id-ID", { maximumFractionDigits: 1 });
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== Efek halaman: chip melayang, hitung naik, muncul saat scroll ===== */
(function () {
  const names = ["Monas", "Kota Tua", "Malioboro", "Borobudur", "Gedung Sate", "Lawang Sewu", "Tugu Pahlawan", "Kawah Putih", "Dufan", "Tangkuban Perahu", "Prambanan", "Taman Pintar"];
  $("top").querySelector(".chips").innerHTML = names.map((n, i) =>
    `<span style="left:${70 + (i * 11) % 22}%;top:${6 + (i * 23) % 84}%;--d:${5 + i % 5}s;--x:${(i % 2 ? 1 : -1) * 18}px;--y:${(i % 3 - 1) * 16}px">${n}</span>`).join("");
  document.querySelectorAll("[data-to]").forEach(el => {
    const to = +el.dataset.to, t0 = performance.now();
    const tick = t => { const p = reduce ? 1 : Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString("id-ID"); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .08 });
  document.querySelectorAll(".rv").forEach(s => io.observe(s));
})();

/* ===== Jelajah: pencarian destinasi + visualisasi ===== */
const SORTED = buildDataset(PLACES.length);              // 437 kunci asli, terurut naik
const byId = Object.fromEntries(PLACES.map(p => [p[0], p]));
const placeAt = i => byId[SORTED[i] % 1e5];
const idxOf = id => { for (let i = 0; i < SORTED.length; i++) if (SORTED[i] % 1e5 === id) return i; };
const label = p => `${p[1]} (${p[2]})`;
$("dl").innerHTML = PLACES.map(p => `<option value="${label(p).replace(/"/g, "&quot;")}">`).join("");

const V = { trace: [], step: -1, mode: "iter", timer: null, target: null, d: { lo: 0, hi: SORTED.length - 1, mid: -1 }, tgtIdx: -1, found: false };
const cv = $("viz"), g = cv.getContext("2d");

function makeTrace(t) {
  const a = SORTED, tr = []; let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1), c = a[mid] === t ? "eq" : a[mid] < t ? "lt" : "gt";
    tr.push({ lo, hi, mid, c }); if (c === "eq") break;
    c === "lt" ? lo = mid + 1 : hi = mid - 1;
  }
  return tr;
}
function setTarget(t, idx) {
  stop(); V.target = t; V.tgtIdx = idx; V.trace = makeTrace(t); V.step = -1;
  V.found = V.trace.length > 0 && V.trace[V.trace.length - 1].c === "eq";
  V.d = { lo: 0, hi: SORTED.length - 1, mid: -1 }; $("res").innerHTML = ""; updateState();
}
function pick(id) {
  const i = idxOf(id), p = byId[id]; $("q").value = label(p);
  setTarget(SORTED[i], i); showResult(p, i);
}
function showResult(p, i) {
  const n = SORTED.length, tr = V.trace.length;
  $("res").innerHTML = `<h4>Destinasi yang dicari</h4><b>${p[1]}</b><br>${p[2]} | ${p[3]}<br>
  <span class="pill">Rating ${(p[4] / 10).toFixed(1)}</span><span class="pill">${p[5]} kunjungan</span><span class="pill">Peringkat ${n - i} dari ${n}</span>
  <p>Binary Search menemukannya dalam <b>${tr} langkah</b>. Pencarian linear dari awal butuh <b>${i + 1} pembandingan</b>.</p>`;
}
function noTarget() {
  const miss = SORTED[SORTED.length - 1] + 1; $("q").value = "";
  setTarget(miss, -1);
  $("res").innerHTML = `<h4>Target tidak ada (worst case)</h4><p>Nilai yang dicari lebih besar dari semua kunci. Pencarian terus ke kanan hingga ruang cari habis: ${V.trace.length} langkah = &lfloor;log&#8322; ${SORTED.length}&rfloor; + 1.</p>`;
}
$("q").addEventListener("change", () => {
  const p = PLACES.find(x => label(x) === $("q").value) || PLACES.find(x => x[1].toLowerCase() === $("q").value.trim().toLowerCase());
  p ? pick(p[0]) : ($("res").innerHTML = `<p class="miss">Destinasi tidak ditemukan. Pilih dari daftar saran.</p>`);
});
$("rand").onclick = () => pick(PLACES[Math.floor(Math.random() * PLACES.length)][0]);
$("bestb").onclick = () => { const i = (SORTED.length - 1) >> 1; pick(SORTED[i] % 1e5); };
$("worstb").onclick = noTarget;
document.querySelector("#jelajah .seg").onclick = e => { const m = e.target.dataset.m; if (!m) return; V.mode = m; [...e.currentTarget.children].forEach(b => b.classList.toggle("on", b === e.target)); updateState(); };

function updateState() {
  const s = V.trace[V.step], total = V.trace.length;
  let h = `<h4>Langkah ${Math.max(V.step + 1, 0)} dari ${total}</h4>`;
  if (V.step < 0) h += `<p>Tekan <b>Putar</b> atau <b>Langkah berikut</b>. Ruang cari awal: seluruh ${SORTED.length} destinasi.</p>`;
  else if (V.mode === "iter") {
    const nx = s.c === "eq" ? "ditemukan" : s.c === "lt" ? `lo ← ${s.mid + 1}` : `hi ← ${s.mid - 1}`;
    h += `<div class="vars"><b>lo</b>= ${s.lo}<br><b>hi</b>= ${s.hi}<br><b>mid</b>= ${s.mid}<br>A[mid] ${s.c === "eq" ? "=" : s.c === "lt" ? "&lt;" : "&gt;"} target, ${nx}</div>`;
  } else {
    h += `<p>Tumpukan pemanggilan (call stack):</p>` + V.trace.slice(0, V.step + 1).map((f, i, arr) =>
      `<div class="frame${i === arr.length - 1 ? " top" : ""}">cari(lo=${f.lo}, hi=${f.hi}) → mid=${f.mid}</div>`).join("");
  }
  if (V.step >= 0 && V.step === total - 1) {
    const mk = V.found ? `<p class="found">Ditemukan: ${label(placeAt(s.mid))} di indeks ${s.mid}</p>` : `<p class="miss">Tidak ditemukan setelah ${total} langkah (lo &gt; hi)</p>`;
    h += mk + (V.mode === "rec" ? `<small>Kedalaman rekursi maksimum: ${total}</small>` : "");
  } else if (V.step >= 0) {
    const p = placeAt(s.mid); h += `<small>mid: ${label(p)}, rating ${(p[4] / 10).toFixed(1)}, ${p[5]} kunjungan</small>`;
  }
  $("state").innerHTML = h;
}
function next() {
  if (!V.trace.length) pick(PLACES[Math.floor(Math.random() * PLACES.length)][0]);
  if (V.step < V.trace.length - 1) { V.step++; updateState(); } else stop();
}
function stop() { clearInterval(V.timer); V.timer = null; $("play").textContent = "Putar"; }
$("play").onclick = () => {
  if (V.timer) return stop();
  if (!V.trace.length || V.step >= V.trace.length - 1) { if (!V.trace.length) pick(PLACES[Math.floor(Math.random() * PLACES.length)][0]); V.step = -1; }
  $("play").textContent = "Jeda"; next(); V.timer = setInterval(next, 1500 - $("spd").value * 250);
};
$("step").onclick = () => { stop(); next(); };
$("reset").onclick = () => { stop(); V.step = -1; V.d = { lo: 0, hi: SORTED.length - 1, mid: -1 }; updateState(); };
$("spd").oninput = () => { if (V.timer) { clearInterval(V.timer); V.timer = setInterval(next, 1500 - $("spd").value * 250); } };

(function loop() {                                       // gambar kanvas, rentang bergerak halus
  const n = SORTED.length, W = cv.width, H = cv.height, s = V.trace[V.step], tgt = s ? s : { lo: 0, hi: n - 1, mid: -1 };
  const k = reduce ? 1 : .16;
  V.d.lo += (tgt.lo - V.d.lo) * k; V.d.hi += (tgt.hi - V.d.hi) * k; V.d.mid = tgt.mid;
  g.clearRect(0, 0, W, H); const bw = W / n, last = V.step === V.trace.length - 1 && V.step >= 0;
  for (let i = 0; i < n; i++) {
    const h = 20 + (i / n) * (H - 50), inR = i >= V.d.lo - .5 && i <= V.d.hi + .5;
    g.fillStyle = i === V.d.mid && V.step >= 0 ? (last && V.found ? "#16a34a" : "#ea580c") : inR ? "#5eead4" : "#cbd9de";
    g.fillRect(i * bw + .5, H - 22 - h, Math.max(bw - 1, 1), h);
  }
  if (V.tgtIdx >= 0) { const x = V.tgtIdx * bw + bw / 2; g.fillStyle = "#14232b"; g.beginPath(); g.moveTo(x, H - 18); g.lineTo(x - 6, H - 4); g.lineTo(x + 6, H - 4); g.fill(); }
  g.fillStyle = "#587080"; g.font = "12px sans-serif"; g.fillText("rating terendah", 4, 14); g.textAlign = "right"; g.fillText("rating tertinggi", W - 4, 14); g.textAlign = "start";
  if (V.step >= 0 && s) { g.fillStyle = "#0b2f3a"; g.font = "bold 12px sans-serif"; g.textAlign = "center"; const x = Math.min(Math.max(V.d.mid * bw, 40), W - 40); g.fillText("mid", x, H - 4); g.textAlign = "start"; }
  requestAnimationFrame(loop);
})();
pick(PLACES[0][0]);

/* ===== Benchmark ===== */
let results = [];
function parseSizes() {
  const s = $("sizes").value.split(/[,\s;]+/).map(Number).filter(v => Number.isInteger(v) && v >= 1 && v <= 99999);
  return [...new Set(s)].sort((a, b) => a - b);
}
function renderTable() {
  const mode = $("algo").value, tb = $("tbl").tBodies[0]; tb.innerHTML = "";
  for (const r of results) for (const sc of ["best", "worst"]) {
    const x = r[sc], it = mode !== "rec", rc = mode !== "iter", tr = tb.insertRow();
    [r.n.toLocaleString("id-ID"), sc === "best" ? "Best case" : "Worst case", it ? fmt(x.iterNs) : "-", rc ? fmt(x.recNs) : "-",
      it && rc ? (x.recNs / x.iterNs).toFixed(2) + "x" : "-", x.stepsIter, Math.floor(Math.log2(r.n)) + 1].forEach((c, i) => { const td = tr.insertCell(); td.textContent = c; if (i === 2) td.className = "it"; if (i === 3) td.className = "rc"; });
  }
}
function drawChart(cv, sc, title, p = 1) {
  const g = cv.getContext("2d"), W = cv.width, H = cv.height, L = 62, R = 16, T = 40, B = 52;
  g.clearRect(0, 0, W, H); g.fillStyle = "#14232b"; g.font = "bold 14px sans-serif"; g.fillText(title, L, 22); g.font = "12px sans-serif";
  if (!results.length) { g.fillStyle = "#587080"; g.fillText("Belum ada data. Jalankan pengujian.", L, H / 2); return; }
  const mode = $("algo").value, series = [];
  if (mode !== "rec") series.push({ k: "iterNs", c: "#0d9488", name: "Iteratif" });
  if (mode !== "iter") series.push({ k: "recNs", c: "#ea580c", name: "Rekursif" });
  const ns = results.map(r => r.n), x0 = Math.log10(ns[0]), x1 = Math.max(Math.log10(ns[ns.length - 1]), x0 + .001);
  let ymax = 0; for (const r of results) for (const s of series) ymax = Math.max(ymax, r[sc][s.k]);
  ymax = Math.ceil(ymax * 1.15 / 10) * 10 || 10;
  const X = v => L + (Math.log10(v) - x0) / (x1 - x0) * (W - L - R), Y = v => H - B - v / ymax * (H - T - B);
  g.strokeStyle = "#e3edf0"; g.fillStyle = "#587080"; g.textAlign = "right";
  for (let i = 0; i <= 5; i++) { const v = ymax * i / 5, y = Y(v); g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke(); g.fillText(Math.round(v), L - 6, y + 4); }
  g.textAlign = "center";
  const ticks = ns.length > 8 ? ns.filter((_, i) => (i % 2 === 0 && i < ns.length - 3) || i === ns.length - 1) : ns;
  for (const n of ticks) g.fillText(n.toLocaleString("id-ID"), X(n), H - B + 16);
  g.fillText("Ukuran input n (skala log)", (L + W - R) / 2, H - 10);
  g.save(); g.translate(14, (T + H - B) / 2); g.rotate(-Math.PI / 2); g.fillText("ns per pencarian", 0, 0); g.restore();
  g.strokeStyle = "#14232b"; g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - B); g.lineTo(W - R, H - B); g.stroke();
  g.save(); g.beginPath(); g.rect(0, 0, L + (W - L) * p, H); g.clip();
  series.forEach((s, si) => {
    g.strokeStyle = g.fillStyle = s.c; g.lineWidth = 2.5; g.beginPath();
    results.forEach((r, i) => { const x = X(r.n), y = Y(r[sc][s.k]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
    results.forEach(r => { g.beginPath(); g.arc(X(r.n), Y(r[sc][s.k]), 3.5, 0, 7); g.fill(); });
  });
  g.restore(); g.lineWidth = 1; g.textAlign = "left";
  series.forEach((s, si) => { g.fillStyle = s.c; g.fillRect(W - R - 190 + si * 100, 12, 14, 4); g.fillStyle = "#14232b"; g.fillText(s.name, W - R - 172 + si * 100, 18); });
}
function redraw(anim) {
  renderTable(); const t0 = performance.now();
  (function f(t) { const p = anim && !reduce ? Math.min(1, (t - t0) / 900) : 1;
    drawChart($("c_best"), "best", "Best case (target di tengah)", p); drawChart($("c_worst"), "worst", "Worst case (target tidak ada)", p); if (p < 1) requestAnimationFrame(f); })(t0);
}
function showKpi() {
  const w = results.map(r => r.worst), mean = w.reduce((s, x) => s + x.recNs / x.iterNs, 0) / w.length, big = results[results.length - 1];
  $("kpi").innerHTML = `<div><b>${mean.toFixed(2)}x</b><span>rata-rata rekursif / iteratif (worst case)</span></div>
  <div><b>${big.worst.stepsIter} langkah</b><span>worst case pada n = ${big.n.toLocaleString("id-ID")}</span></div>
  <div><b>${big.n.toLocaleString("id-ID")} vs ${big.worst.stepsIter}</b><span>pembandingan linear vs Binary Search</span></div>`;
}
$("run").onclick = async () => {
  const sizes = parseSizes();
  if (!sizes.length) { $("status").textContent = "Ukuran input tidak valid. Isi bilangan bulat 1 sampai 99.999 dipisah koma."; return; }
  const reps = +$("reps").value; results = []; measure(10, 20000, 1); measure(1000, 20000, 1); /* pemanasan JIT */ $("kpi").innerHTML = ""; $("run").disabled = true; $("csv").disabled = true;
  for (let i = 0; i < sizes.length; i++) {
    $("status").textContent = `Mengukur n = ${sizes[i].toLocaleString("id-ID")} (${i + 1}/${sizes.length})...`; $("prog").style.width = (i / sizes.length * 100) + "%";
    await new Promise(r => setTimeout(r, 30)); results.push({ n: sizes[i], ...measure(sizes[i], reps) }); renderTable();
  }
  $("prog").style.width = "100%"; redraw(true); showKpi();
  const ok = results.every(r => r.best.same && r.worst.same && r.best.found && !r.worst.found);
  $("status").textContent = "Selesai. Kedua algoritma " + (ok ? "konsisten (indeks hasil sama)." : "TIDAK konsisten, periksa kode.");
  $("run").disabled = false; $("csv").disabled = false;
};
$("algo").onchange = () => redraw(false);
$("csv").onclick = () => {
  let s = "n,skenario,iteratif_ns,rekursif_ns,langkah_iteratif,kedalaman_rekursi\n";
  for (const r of results) for (const sc of ["best", "worst"]) { const x = r[sc]; s += [r.n, sc, x.iterNs.toFixed(2), x.recNs.toFixed(2), x.stepsIter, x.stepsRec].join(",") + "\n"; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([s], { type: "text/csv" })); a.download = "hasil_running_time.csv"; a.click();
};
redraw(false);

/* ===== Teori: tampilkan kode asli ===== */
const showCode = c => { $("code").textContent = (c === "iter" ? binarySearchIter : binarySearchRec).toString(); document.querySelectorAll("#codetabs button").forEach(b => b.classList.toggle("on", b.dataset.c === c)); };
$("codetabs").onclick = e => e.target.dataset.c && showCode(e.target.dataset.c);
showCode("iter");
