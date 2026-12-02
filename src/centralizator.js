// Rapoarte pentru contabilitate: foaia „Fractii” si „Centralizator <Luna>” din Raportul Complet.
// Fisier fara React si fara baza de date: primeste randurile deja incarcate si intoarce randuri de Excel (liste de celule),
// ca sa poata fi verificat separat de aplicatie.

export const LUNI_RO = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];

const faraDiacr = (x) => String(x ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "");
const colat = (a, b) => String(a ?? "").localeCompare(String(b ?? ""), "ro", { sensitivity: "base", numeric: true });
export const r2 = (n) => Math.round(((Number(n) || 0) + Number.EPSILON) * 100) / 100;

// La fel ca parseSuma din aplicatie: "457,89", "457.89" si "1.234,56" sunt acceptate.
export const numar = (s) => {
  if (s === null || s === undefined || s === "") return 0;
  if (typeof s === "number") return Number.isFinite(s) ? s : 0;
  const str = String(s).trim();
  if (str.includes(",")) return parseFloat(str.replace(/\./g, "").replace(",", ".")) || 0;
  return parseFloat(str) || 0;
};

// ── luni ("MM.AAAA") ──────────────────────────────────────────
export const lunaDinData = (s) => {
  const m = String(s ?? "").match(/^\s*(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/);
  if (!m) return "";
  const luna = +m[2];
  const an = +m[3] < 100 ? 2000 + +m[3] : +m[3];
  return luna >= 1 && luna <= 12 ? `${String(luna).padStart(2, "0")}.${an}` : "";
};
export const numeLuna = (luna) => { const [m, a] = String(luna).split("."); return `${LUNI_RO[(+m || 1) - 1]} ${a}`; };
export const numeLunaMare = (luna) => { const t = numeLuna(luna); return t.charAt(0).toUpperCase() + t.slice(1); };
export const comparaLuni = (a, b) => { const [ma, ya] = String(a).split("."); const [mb, yb] = String(b).split("."); return (+ya - +yb) || (+ma - +mb); };
export const lunaValida = (t) => { const m = String(t ?? "").trim().match(/^(0?[1-9]|1[0-2])[./-](20\d{2})$/); return m ? `${m[1].padStart(2, "0")}.${m[2]}` : ""; };

// ── coduri de deseu ───────────────────────────────────────────
export const formatCod = (c) => {
  const t = String(c ?? "").trim();
  const m = t.match(/^(\d{2})\s?(\d{2})\s?(\d{2})\s*(\*?)$/);
  return m ? `${m[1]} ${m[2]} ${m[3]}${m[4]}` : t;
};
const COD_IN_NUME = /(?:^|\D)(\d{2})\s?(\d{2})\s?(\d{2})(?!\d)(\s?\*)?/;
// codul unui produs: din lista de produse; daca produsul nu e gasit, din textul „... COD 16 02 14”
export function codDeseu(den, produse) {
  const nume = String(den ?? "").trim();
  if (!nume) return "";
  const lista = produse || [];
  const fd = lista.find((p) => p.den === den) || lista.find((p) => String(p.den ?? "").trim().toUpperCase() === nume.toUpperCase());
  const dinLista = formatCod(fd?.cod);
  if (dinLista) return dinLista;
  const m = nume.match(COD_IN_NUME);
  return m ? `${m[1]} ${m[2]} ${m[3]}${m[4] ? "*" : ""}` : "";
}

// ── furnizori / clienti: aceeasi firma scrisa diferit ("S.A." / "SA") se aduna la un loc ──
const cheieFirma = (x) => faraDiacr(x).toUpperCase().replace(/[.,]/g, "").replace(/\s+/g, " ").trim()
  .replace(/\b(SRL-D|SRL|S R L|SA|S A|PFA|SNC|II)\b/g, "").replace(/[^A-Z0-9]/g, "");

// ── borderou (Registru PF) trecut si in Achizitii ─────────────
// La nr. document apare „GK 18054” / „GK18054” / „18054”, cu acelasi furnizor (sau aceeasi data / cantitate).
const alnum = (x) => String(x ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const cheieText = (x) => faraDiacr(x).toUpperCase().replace(/[^A-Z0-9]/g, "");
export function borderouEAchizitie(b, c) {
  const nr = alnum(b.nr), serie = alnum(b.serie), d = alnum(c.nr_doc);
  if (!nr) return false;
  if (!(d === nr || d === serie + nr || (serie && d.startsWith(serie) && d.endsWith(nr)))) return false;
  return cheieText(c.furn) === cheieText(b.furnizor) || c.data === b.data || Math.abs(numar(c.cant) - numar(b.cantitate)) < 0.01;
}

// ── agregari ──────────────────────────────────────────────────
// linii: [{ nume, sub, kg, val }]  ->  { kg, val, grupuri: [{ nume, subs: [{ nume, kg, val }] }], subs: [{ nume, kg, val }] }
function agrega(linii, colatSub = colat) {
  const grupuri = new Map(), subTotal = new Map();
  let kg = 0, val = 0;
  for (const l of linii) {
    const k = cheieFirma(l.nume);
    let g = grupuri.get(k);
    if (!g) { g = { variante: new Map(), subs: new Map() }; grupuri.set(k, g); }
    g.variante.set(l.nume, (g.variante.get(l.nume) || 0) + 1);
    const s = g.subs.get(l.sub) || { kg: 0, val: 0 };
    s.kg += l.kg; s.val += l.val; g.subs.set(l.sub, s);
    const t = subTotal.get(l.sub) || { kg: 0, val: 0 };
    t.kg += l.kg; t.val += l.val; subTotal.set(l.sub, t);
    kg += l.kg; val += l.val;
  }
  const alege = (variante) => [...variante.entries()].sort((a, b) => b[1] - a[1] || colat(a[0], b[0]))[0][0];
  const lista = (m) => [...m.entries()].map(([nume, v]) => ({ nume, kg: v.kg, val: v.val })).sort((a, b) => colatSub(a.nume, b.nume));
  return {
    kg, val,
    grupuri: [...grupuri.values()].map((g) => ({ nume: alege(g.variante) || "(fara nume)", subs: lista(g.subs) })).sort((a, b) => colat(a.nume, b.nume)),
    subs: lista(subTotal),
  };
}

// ── achizitiile unei luni: achizitii cu Nr. doc. + borderouri (Registru PF) + PV (Registru PJ) ──
export function liniiAchizitii({ luna, achizitii = [], borderouri = [], pvuri = [], produse = [] }) {
  const bLuna = borderouri.filter((b) => lunaDinData(b.data) === luna);
  const linii = [];
  achizitii
    .filter((c) => String(c.nr_doc ?? "").trim() && lunaDinData(c.data) === luna && !bLuna.some((b) => borderouEAchizitie(b, c)))
    .forEach((c) => linii.push({ sursa: "Achizitii", nume: String(c.furn ?? "").trim(), den: String(c.produs ?? "").trim(), sub: codDeseu(c.produs, produse), kg: numar(c.cant), val: numar(c.cant) * numar(c.pret) }));
  bLuna.forEach((b) => linii.push({ sursa: "Borderou PF", nume: String(b.furnizor ?? "").trim(), den: String(b.denumire ?? "").trim(), sub: codDeseu(b.denumire, produse), kg: numar(b.cantitate), val: numar(b.cantitate) * numar(b.pu) }));
  pvuri.filter((p) => lunaDinData(p.data) === luna).forEach((p) => (p.materiale || []).filter((m) => m.den).forEach((m) =>
    linii.push({ sursa: "PV titlu gratuit", nume: String(p.client_denumire ?? "").trim(), den: String(m.den ?? "").trim(), sub: m.cod ? formatCod(m.cod) : codDeseu(m.den, produse), kg: numar(m.cant), val: 0 })));
  return linii.filter((l) => l.kg || l.val).map((l) => ({ ...l, sub: l.sub || "Fara cod" }));
}

export function liniiLivrari({ luna, livrari = [], produse = [] }) {
  return livrari
    .filter((r) => String(r.nr ?? "").trim() && lunaDinData(r.data) === luna)
    .map((r) => ({ nume: String(r.client ?? "").trim(), sub: String(r.produs ?? "").trim() || "(fara produs)", cod: codDeseu(r.produs, produse), kg: numar(r.cant), val: numar(r.cant) * numar(r.pret) }))
    .filter((l) => l.kg || l.val);
}

// ── stiluri (xlsx-js-style): culori si forme pentru tabelele din Excel ──
const VERDE = "1B5E20", VERDE2 = "2E7D32", VERDE_DESCHIS = "E8F5E9", GRI = "F1F3F4", GRI_TEXT = "6B7280", MARGINE = "BFC5CC";
const chenar = (culoare = MARGINE) => { const l = { style: "thin", color: { rgb: culoare } }; return { top: l, bottom: l, left: l, right: l }; };
const baza = (extra = {}) => ({ font: { name: "Calibri", sz: 11, ...(extra.font || {}) }, alignment: { vertical: "center", ...(extra.alignment || {}) }, ...(extra.fill ? { fill: { patternType: "solid", fgColor: { rgb: extra.fill } } } : {}), ...(extra.border === false ? {} : { border: extra.border || chenar() }) });
export const STILURI = {
  titlu: baza({ font: { sz: 16, bold: true, color: { rgb: "FFFFFF" } }, fill: VERDE, alignment: { horizontal: "left", indent: 1 }, border: false }),
  subtitlu: baza({ font: { sz: 10, italic: true, color: { rgb: GRI_TEXT } }, alignment: { horizontal: "left", indent: 1 }, border: false }),
  antet: baza({ font: { bold: true, color: { rgb: "FFFFFF" } }, fill: VERDE2, alignment: { horizontal: "center", wrapText: true } }),
  antetS: baza({ font: { bold: true, color: { rgb: "FFFFFF" } }, fill: VERDE2, alignment: { horizontal: "left", wrapText: true, indent: 1 } }),
  grup: baza({ font: { bold: true }, fill: GRI, alignment: { horizontal: "left" } }),
  grupNum: baza({ font: { bold: true }, fill: GRI, alignment: { horizontal: "right" } }),
  cod: baza({ alignment: { horizontal: "left", indent: 2 } }),
  txt: baza({ alignment: { horizontal: "left", indent: 1 } }),
  txtC: baza({ alignment: { horizontal: "center" } }),
  num: baza({ alignment: { horizontal: "right" } }),
  total: baza({ font: { bold: true }, fill: VERDE_DESCHIS, alignment: { horizontal: "left", indent: 1 }, border: { ...chenar(VERDE2), top: { style: "medium", color: { rgb: VERDE2 } } } }),
  totalNum: baza({ font: { bold: true }, fill: VERDE_DESCHIS, alignment: { horizontal: "right" }, border: { ...chenar(VERDE2), top: { style: "medium", color: { rgb: VERDE2 } } } }),
  codBloc: baza({ font: { bold: true, sz: 12, color: { rgb: VERDE } }, fill: VERDE_DESCHIS, alignment: { horizontal: "center", vertical: "center" } }),
  nota: baza({ font: { sz: 9, italic: true, color: { rgb: GRI_TEXT } }, alignment: { horizontal: "left", vertical: "center" }, border: false }),
};

// ── foaia „Fractii” ───────────────────────────────────────────
const ordoneazaFractii = (fractii) => [...fractii].sort((a, b) => colat(a.cod_tratat, b.cod_tratat) || (numar(a.ord) - numar(b.ord)));
const codurileTratate = (fractii) => [...new Set(fractii.map((f) => f.cod_tratat))].sort(colat);

export function foaieFractii(luna, fractii) {
  const antet = ["Luna", "Cod tratat", "Cod Fractie", "Denumire Fractie", "Cantitate (kg)", "% din Dezmembrat"];
  const aoa = [antet], formate = [], stiluri = [[0, 0, 0, 5, "antet"]], inaltimi = { 0: 24 };
  const sortate = ordoneazaFractii(fractii);
  codurileTratate(sortate).forEach((cod, i) => {
    if (i) aoa.push([]);
    let total = 0;
    sortate.filter((f) => f.cod_tratat === cod).forEach((f) => {
      aoa.push([numeLuna(luna), cod, f.cod_fractie, f.den_fractie, numar(f.kg), numar(f.procent)]);
      const r = aoa.length - 1;
      formate.push([r, 4, "#,##0.00"], [r, 5, "0.00"]);
      stiluri.push([r, 0, r, 2, "txtC"], [r, 3, r, 3, "txt"], [r, 4, r, 5, "num"]);
      total += numar(f.kg);
    });
    aoa.push([null, cod, null, "TOTAL OUTPUT", r2(total), null]);
    const r = aoa.length - 1;
    formate.push([r, 4, "#,##0.00"]);
    stiluri.push([r, 0, r, 3, "total"], [r, 4, r, 5, "totalNum"]);
  });
  return { aoa, formate, stiluri, inaltimi, cols: [18, 12, 14, 38, 18, 20] };
}

// ── foaia „Centralizator <Luna>” ──────────────────────────────
// Sus: titlu. Stanga (A-E): achizitiile lunii pe furnizor si articol, in doua tabele: DEEE (16 02 14 si 20 01 36) si celelalte.
// Mijloc (G-K): achizitii pe cod si livrari. Dreapta (M-Q): fractiile rezultate din tratare, iar langa ele (S-V) tabelul TRATAT.
const DECALAJ = 3; // randuri deasupra tabelelor: titlu, subtitlu, rand liber
export const COD_DEEE = ["16 02 14", "20 01 36"]; // codurile care se trateaza: raman in acelasi tabel
const cheieSub = (cod, den) => cod + "\u0001" + den;
const desfaSub = (s) => { const i = s.indexOf("\u0001"); return i < 0 ? { cod: s, den: "" } : { cod: s.slice(0, i), den: s.slice(i + 1) }; };
const subsSortate = (subs) => subs.map((s) => ({ ...desfaSub(s.nume), kg: s.kg, val: s.val })).sort((a, b) => colat(a.cod, b.cod) || colat(a.den, b.den));

export function construiesteCentralizator({ luna, achizitii, borderouri, pvuri, livrari, produse, fractii = [] }) {
  const grila = new Map();
  let maxR = 0, maxC = 0;
  const formate = [], merges = [], stiluri = [], inaltimi = {};
  const pune = (r, c, v, z) => { const rr = r + DECALAJ; grila.set(`${rr},${c}`, v); if (z) formate.push([rr, c, z]); maxR = Math.max(maxR, rr); maxC = Math.max(maxC, c); };
  const stil = (r1, c1, r2, c2, nume) => stiluri.push([r1 + DECALAJ, c1, r2 + DECALAJ, c2, nume]);
  const KG = "#,##0.00", LEI = "#,##0.00", PRET = "0.0000";
  const pretMediu = (val, kg) => (kg ? val / kg : "");
  const numeLunaMica = LUNI_RO[+luna.split(".")[0] - 1].toUpperCase();

  // achizitii: o linie pe (furnizor, cod, articol)
  const toate = liniiAchizitii({ luna, achizitii, borderouri, pvuri, produse });
  const pentruTabel = (linii) => agrega(linii.map((l) => ({ ...l, sub: cheieSub(l.sub, l.den || "") })), colat);
  const achDeee = pentruTabel(toate.filter((l) => COD_DEEE.includes(l.sub)));
  const achAlte = pentruTabel(toate.filter((l) => !COD_DEEE.includes(l.sub)));
  const ach = agrega(toate.map((l) => ({ ...l, sub: l.sub })), colat); // pe cod, pentru tabelul „Achizitii pe cod” si pentru Tratat
  const denCod = new Map(); // denumirea articolului pentru fiecare cod: cea cu cele mai multe kg
  { const kgDen = new Map(); toate.forEach((l) => { const k = l.sub + "\u0001" + (l.den || ""); kgDen.set(k, (kgDen.get(k) || 0) + l.kg); });
    [...kgDen.entries()].sort((a, b) => b[1] - a[1]).forEach(([k]) => { const { cod, den } = desfaSub(k); if (den && !denCod.has(cod)) denCod.set(cod, den); }); }
  const liv = agrega(liniiLivrari({ luna, livrari, produse }).map((l) => ({ ...l, sub: cheieSub(l.cod, l.sub) })), colat);
  const coduri = codurileTratate(fractii);

  // titlu
  grila.set("0,0", `CENTRALIZATOR ${numeLuna(luna).toUpperCase()}`);
  grila.set("1,0", "Achizitii (cu Nr. doc., borderouri Persoane Fizice, PV titlu gratuit), cantitati tratate si livrari. Valori in lei, cantitati in kg.");
  const ULTIMA = 21;
  maxC = ULTIMA;
  merges.push({ s: { r: 0, c: 0 }, e: { r: 0, c: ULTIMA } }, { s: { r: 1, c: 0 }, e: { r: 1, c: ULTIMA } });
  stiluri.push([0, 0, 0, ULTIMA, "titlu"], [1, 0, 1, ULTIMA, "subtitlu"]);
  inaltimi[0] = 30; inaltimi[2] = 8;

  // tabel pe furnizor / client, cu articolele (denumire + cod) sub fiecare; intoarce randul liber de dupa tabel
  const tabelGrupat = (r0, c0, antetA, antetVal, agr) => {
    let r = r0;
    [antetA, "Cod", "Total Kg", antetVal, "Pret Mediu"].forEach((t, i) => pune(r, c0 + i, t));
    stil(r, c0, r, c0, "antetS"); stil(r, c0 + 1, r, c0 + 4, "antet"); r++;
    pune(r, c0, numeLunaMica); pune(r, c0 + 2, r2(agr.kg), KG); pune(r, c0 + 3, r2(agr.val), LEI); if (agr.kg) pune(r, c0 + 4, pretMediu(agr.val, agr.kg), PRET);
    stil(r, c0, r, c0 + 1, "total"); stil(r, c0 + 2, r, c0 + 4, "totalNum"); r++;
    agr.grupuri.forEach((g) => {
      const subs = subsSortate(g.subs);
      const gKg = subs.reduce((s, x) => s + x.kg, 0), gVal = subs.reduce((s, x) => s + x.val, 0);
      pune(r, c0, g.nume); pune(r, c0 + 2, r2(gKg), KG); pune(r, c0 + 3, r2(gVal), LEI); if (gKg) pune(r, c0 + 4, pretMediu(gVal, gKg), PRET);
      stil(r, c0, r, c0 + 1, "grup"); stil(r, c0 + 2, r, c0 + 4, "grupNum"); r++;
      subs.forEach((s) => {
        pune(r, c0, s.den || "(fara denumire)"); if (s.cod) pune(r, c0 + 1, s.cod);
        pune(r, c0 + 2, r2(s.kg), KG); pune(r, c0 + 3, r2(s.val), LEI); if (s.kg) pune(r, c0 + 4, pretMediu(s.val, s.kg), PRET);
        stil(r, c0, r, c0, "cod"); stil(r, c0 + 1, r, c0 + 1, "txtC"); stil(r, c0 + 2, r, c0 + 4, "num"); r++;
      });
    });
    return r;
  };

  // stanga: achizitii DEEE (16 02 14 + 20 01 36), apoi, separat, celelalte
  let r = tabelGrupat(0, 0, "ACHIZITII DEEE: FURNIZOR / ARTICOL", "Total Achizitie", achDeee);
  if (achAlte.kg || achAlte.val || achAlte.grupuri.length) tabelGrupat(r + 1, 0, "ALTE ACHIZITII: FURNIZOR / ARTICOL", "Total Achizitie", achAlte);

  // mijloc sus: achizitii pe cod
  let q = 0;
  ["ACHIZITII PE COD: ARTICOL", "Cod", "Total Kg", "Total Achizitie", "Pret Mediu"].forEach((t, i) => pune(q, 6 + i, t));
  stil(q, 6, q, 6, "antetS"); stil(q, 7, q, 10, "antet"); q++;
  const pePod = [...ach.subs].sort((a, b) => colat(a.nume, b.nume));
  pePod.forEach((s) => {
    pune(q, 6, denCod.get(s.nume) || "(fara denumire)"); pune(q, 7, s.nume); pune(q, 8, r2(s.kg), KG); pune(q, 9, r2(s.val), LEI); if (s.kg) pune(q, 10, pretMediu(s.val, s.kg), PRET);
    stil(q, 6, q, 6, "cod"); stil(q, 7, q, 7, "txtC"); stil(q, 8, q, 10, "num"); q++;
  });
  pune(q, 6, "TOTAL"); pune(q, 8, r2(ach.kg), KG); pune(q, 9, r2(ach.val), LEI); if (ach.kg) pune(q, 10, pretMediu(ach.val, ach.kg), PRET);
  stil(q, 6, q, 7, "total"); stil(q, 8, q, 10, "totalNum"); q += 2;

  // mijloc jos: livrari pe client si articol
  tabelGrupat(q, 6, "LIVRARI: CLIENT / ARTICOL", "Total Livrari", liv);

  // fractiile din tratare, cate un bloc pe cod (cod tratat | cod fractie | denumire | kg | %)
  const pretCod = (cod) => { const s = ach.subs.find((x) => x.nume === cod); return s && s.kg ? s.val / s.kg : null; };
  const sortate = ordoneazaFractii(fractii);
  let f = 0;
  coduri.forEach((cod) => {
    const start = f;
    ["Cod Fractie", "Denumire Fractie", "Cantitate (kg)", "% din Dezmembrat"].forEach((t, i) => pune(f, 13 + i, t));
    stil(f, 13, f, 16, "antet"); f++;
    let total = 0;
    sortate.filter((x) => x.cod_tratat === cod).forEach((x) => {
      pune(f, 13, x.cod_fractie); pune(f, 14, x.den_fractie); pune(f, 15, numar(x.kg), KG); pune(f, 16, numar(x.procent), "0.00");
      stil(f, 13, f, 13, "txtC"); stil(f, 14, f, 14, "txt"); stil(f, 15, f, 16, "num");
      total += numar(x.kg); f++;
    });
    pune(f, 14, "TOTAL OUTPUT"); pune(f, 15, r2(total), KG);
    stil(f, 13, f, 14, "total"); stil(f, 15, f, 16, "totalNum");
    pune(start, 12, cod);
    stil(start, 12, f, 12, "codBloc");
    merges.push({ s: { r: start + DECALAJ, c: 12 }, e: { r: f + DECALAJ, c: 12 } });
    f += 2;
  });

  // dreapta, langa fractii: Tratat (kg tratat si valoarea lor la pretul mediu de achizitie al codului)
  ["TRATAT", "Total Kg", "Total Valoare", "Pret Mediu"].forEach((t, i) => pune(0, 18 + i, t));
  stil(0, 18, 0, 18, "antetS"); stil(0, 19, 0, 21, "antet");
  let t = 1, totTratat = 0, totValTratat = 0;
  coduri.forEach((cod) => {
    const kg = r2(fractii.filter((x) => x.cod_tratat === cod).reduce((s, x) => s + numar(x.kg), 0));
    const pret = pretCod(cod);
    pune(t, 18, denCod.get(cod) ? `${cod} - ${denCod.get(cod)}` : cod); pune(t, 19, kg, KG);
    if (pret !== null) { pune(t, 20, r2(kg * pret), LEI); pune(t, 21, pret, PRET); totValTratat += r2(kg * pret); }
    stil(t, 18, t, 18, "txt"); stil(t, 19, t, 21, "num");
    totTratat += kg; t++;
  });
  if (coduri.length) { pune(t, 18, "TOTAL"); pune(t, 19, r2(totTratat), KG); pune(t, 20, r2(totValTratat), LEI); stil(t, 18, t, 18, "total"); stil(t, 19, t, 21, "totalNum"); t++; }
  pune(t, 18, coduri.length ? "Valoare = kg tratat x pretul mediu de achizitie al codului." : "Nu sunt fractii importate pentru aceasta luna.");
  stil(t, 18, t, 21, "nota"); merges.push({ s: { r: t + DECALAJ, c: 18 }, e: { r: t + DECALAJ, c: 21 } });

  const aoa = [];
  for (let i = 0; i <= maxR; i++) { const rand = []; for (let c = 0; c <= maxC; c++) rand.push(grila.has(`${i},${c}`) ? grila.get(`${i},${c}`) : null); aoa.push(rand); }
  const cols = [44, 11, 15, 18, 13, 3, 44, 11, 15, 18, 13, 3, 12, 14, 38, 17, 19, 3, 38, 15, 17, 13];
  return {
    aoa, formate, merges, cols, stiluri, inaltimi,
    rezumat: { kgAchizitii: r2(ach.kg), valAchizitii: r2(ach.val), kgDeee: r2(achDeee.kg), valDeee: r2(achDeee.val), kgAlte: r2(achAlte.kg), valAlte: r2(achAlte.val), kgLivrari: r2(liv.kg), valLivrari: r2(liv.val), tratat: coduri.map((c) => [c, r2(fractii.filter((x) => x.cod_tratat === c).reduce((s, x) => s + numar(x.kg), 0))]) },
  };
}

// pune o foaie (aoa + formate + stiluri + latimi + inaltimi) in registrul de lucru; stilurile se vad doar cu xlsx-js-style
export function adaugaFoaie(XLSX, wb, nume, foaie) {
  const ws = XLSX.utils.aoa_to_sheet(foaie.aoa);
  ws["!cols"] = foaie.cols.map((w) => ({ wch: w }));
  if (foaie.merges?.length) ws["!merges"] = foaie.merges;
  foaie.formate.forEach(([r, c, z]) => { const cel = ws[XLSX.utils.encode_cell({ r, c })]; if (cel) cel.z = z; });
  (foaie.stiluri || []).forEach(([r1, c1, r2_, c2, numeStil]) => {
    for (let r = r1; r <= r2_; r++) for (let c = c1; c <= c2; c++) {
      const adr = XLSX.utils.encode_cell({ r, c });
      if (!ws[adr]) ws[adr] = { t: "s", v: "" };
      ws[adr].s = STILURI[numeStil];
    }
  });
  const maxR = Math.max(foaie.aoa.length - 1, ...(foaie.stiluri || []).map((x) => x[2]));
  const maxC = Math.max(...foaie.aoa.map((x) => x.length - 1), ...(foaie.stiluri || []).map((x) => x[3]));
  ws["!ref"] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: maxR, c: maxC } });
  if (foaie.inaltimi) { const rows = []; Object.entries(foaie.inaltimi).forEach(([r, h]) => { rows[+r] = { hpt: h }; }); ws["!rows"] = rows; }
  XLSX.utils.book_append_sheet(wb, ws, nume);
}

// ── citirea Excel-ului cu fractii (o foaie pe cod: „16 02 14”, „20 01 36”) ──
const eNumarSerial = (v) => typeof v === "number" && v > 20000 && v < 80000;
const lunaDinCelula = (v) => {
  if (eNumarSerial(v)) { const d = new Date(Math.round((v - 25569) * 86400000)); return `${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`; }
  return lunaDinData(v);
};
const normText = (x) => faraDiacr(x).toUpperCase().replace(/\s+/g, " ").trim();

export function citesteFractii(XLSX, buffer, numeFisier = "") {
  const wb = XLSX.read(buffer, { type: "array" });
  const foi = [], avertismente = [], luniInput = new Map();
  for (const nume of wb.SheetNames) {
    if (!/^\d{2}\s?\d{2}\s?\d{2}\s*\*?$/.test(nume.trim())) continue;
    const cod = formatCod(nume);
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[nume], { header: 1, defval: "", raw: true });
    // luna: din datele achizitiilor (INPUT) ale foii
    const iIn = rows.findIndex((x) => normText(x[0]) === "DATA" && normText(x[1]).startsWith("FURNIZOR"));
    if (iIn >= 0) for (let i = iIn + 1; i < rows.length; i++) {
      if (normText(rows[i][3]).startsWith("TOTAL INPUT")) break;
      const l = lunaDinCelula(rows[i][0]);
      if (l) luniInput.set(l, (luniInput.get(l) || 0) + 1);
    }
    const iOut = rows.findIndex((x) => normText(x[0]) === "COD FRACTIE");
    if (iOut < 0) { avertismente.push(`Foaia „${nume}”: nu am gasit tabelul cu antetul „Cod Fractie”, deci a fost ignorata.`); continue; }
    const fractii = [];
    let declarat = null;
    for (let i = iOut + 1; i < rows.length; i++) {
      const x = rows[i];
      if (normText(x[1]).startsWith("TOTAL OUTPUT") || normText(x[0]).startsWith("TOTAL OUTPUT")) { declarat = numar(x[2]); break; }
      if (normText(x[0]).startsWith("---")) break;
      const den = String(x[1] ?? "").trim();
      if (!den && String(x[0] ?? "").trim() === "") { if (fractii.length) break; continue; }
      if (!den) continue;
      fractii.push({ cod_fractie: formatCod(x[0]), den_fractie: den, kg: numar(x[2]), procent: numar(x[3]) });
    }
    if (!fractii.length) { avertismente.push(`Foaia „${nume}”: nu are nicio fractie sub antetul „Cod Fractie”.`); continue; }
    const suma = r2(fractii.reduce((s, f) => s + f.kg, 0));
    if (declarat !== null && Math.abs(suma - declarat) > 0.5) avertismente.push(`Foaia „${nume}”: suma fractiilor (${suma}) difera de TOTAL OUTPUT din fisier (${declarat}).`);
    if (declarat === null) avertismente.push(`Foaia „${nume}”: nu am gasit randul TOTAL OUTPUT; verifica daca toate fractiile au fost citite.`);
    foi.push({ cod, fractii, total: suma, declarat });
  }
  // luna: cea mai frecventa din datele achizitiilor; altfel din numele fisierului (ex: Contabilitate_2026-11.xlsx)
  let luna = [...luniInput.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "";
  if (!luna) { const m = String(numeFisier).match(/(20\d{2})[-_. ](\d{1,2})(?!\d)/); if (m) luna = lunaValida(`${m[2]}.${m[1]}`); }
  if (luniInput.size > 1) avertismente.push(`Datele din fisier se intind pe mai multe luni (${[...luniInput.keys()].join(", ")}); am ales ${luna}.`);
  return { luna, foi, avertismente };
}

// biblioteca Excel (aceeasi versiune ca in restul aplicatiei), incarcata la nevoie
export async function incarcaXLSX() {
  if (typeof window === "undefined") throw new Error("Biblioteca Excel se încarcă doar în browser.");
  if (window.XLSX) return window.XLSX;
  await new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
    s.onload = res;
    s.onerror = () => rej(new Error("Nu s-a putut încărca biblioteca Excel (verifică conexiunea la internet)."));
    document.head.appendChild(s);
  });
  return window.XLSX;
}

// la fel, dar cu xlsx-js-style (aceeasi biblioteca + culori, borduri, latimi); daca nu se poate incarca, raportul iese fara stiluri
export async function incarcaXLSXStil() {
  if (typeof window === "undefined") throw new Error("Biblioteca Excel se încarcă doar în browser.");
  if (window.XLSXStil) return window.XLSXStil;
  const initial = window.XLSX;
  try {
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js";
      s.onload = res;
      s.onerror = () => rej(new Error("stil"));
      document.head.appendChild(s);
    });
    window.XLSXStil = window.XLSX;
  } catch (e) { window.XLSXStil = null; }
  window.XLSX = initial; // restul aplicatiei foloseste in continuare biblioteca obisnuita
  return window.XLSXStil;
}
