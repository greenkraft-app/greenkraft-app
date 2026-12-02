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
    .forEach((c) => linii.push({ sursa: "Achizitii", nume: String(c.furn ?? "").trim(), sub: codDeseu(c.produs, produse), kg: numar(c.cant), val: numar(c.cant) * numar(c.pret) }));
  bLuna.forEach((b) => linii.push({ sursa: "Borderou PF", nume: String(b.furnizor ?? "").trim(), sub: codDeseu(b.denumire, produse), kg: numar(b.cantitate), val: numar(b.cantitate) * numar(b.pu) }));
  pvuri.filter((p) => lunaDinData(p.data) === luna).forEach((p) => (p.materiale || []).filter((m) => m.den).forEach((m) =>
    linii.push({ sursa: "PV titlu gratuit", nume: String(p.client_denumire ?? "").trim(), sub: m.cod ? formatCod(m.cod) : codDeseu(m.den, produse), kg: numar(m.cant), val: 0 })));
  return linii.filter((l) => l.kg || l.val).map((l) => ({ ...l, sub: l.sub || "Fara cod" }));
}

export function liniiLivrari({ luna, livrari = [] }) {
  return livrari
    .filter((r) => String(r.nr ?? "").trim() && lunaDinData(r.data) === luna)
    .map((r) => ({ nume: String(r.client ?? "").trim(), sub: String(r.produs ?? "").trim() || "(fara produs)", kg: numar(r.cant), val: numar(r.cant) * numar(r.pret) }))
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
// Sus: titlu. Stanga (A-D): achizitiile lunii pe furnizor si cod. Dreapta (G-J): tratat, achizitii pe cod, livrari. Departe (L-P): fractiile rezultate.
const DECALAJ = 3; // randuri deasupra tabelelor: titlu, subtitlu, rand liber

export function construiesteCentralizator({ luna, achizitii, borderouri, pvuri, livrari, produse, fractii = [] }) {
  const grila = new Map();
  let maxR = 0, maxC = 0;
  const formate = [], merges = [], stiluri = [], inaltimi = {};
  const pune = (r, c, v, z) => { const rr = r + DECALAJ; grila.set(`${rr},${c}`, v); if (z) formate.push([rr, c, z]); maxR = Math.max(maxR, rr); maxC = Math.max(maxC, c); };
  const stil = (r1, c1, r2, c2, nume) => stiluri.push([r1 + DECALAJ, c1, r2 + DECALAJ, c2, nume]);
  const KG = "#,##0.00", LEI = "#,##0.00", PRET = "0.0000";
  const pretMediu = (val, kg) => (kg ? val / kg : "");

  const ach = agrega(liniiAchizitii({ luna, achizitii, borderouri, pvuri, produse }), colat);
  const liv = agrega(liniiLivrari({ luna, livrari }), colat);
  const numeLunaMica = LUNI_RO[+luna.split(".")[0] - 1];
  const coduri = codurileTratate(fractii);

  // titlu
  grila.set("0,0", `CENTRALIZATOR ${numeLuna(luna).toUpperCase()}`);
  grila.set("1,0", "Achizitii (cu Nr. doc., borderouri Persoane Fizice, PV titlu gratuit), cantitati tratate si livrari. Valori in lei, cantitati in kg.");
  maxC = 15;
  merges.push({ s: { r: 0, c: 0 }, e: { r: 0, c: 15 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 15 } });
  stiluri.push([0, 0, 0, 15, "titlu"], [1, 0, 1, 15, "subtitlu"]);
  inaltimi[0] = 30; inaltimi[2] = 8;

  // stanga: LUNA / FURNIZOR / COD
  ["LUNA / FURNIZOR / COD", "Total Kg", "Total Achizitie", "Pret Mediu"].forEach((t, c) => pune(0, c, t));
  stil(0, 0, 0, 0, "antetS"); stil(0, 1, 0, 3, "antet");
  pune(1, 0, numeLunaMica.toUpperCase()); pune(1, 1, r2(ach.kg), KG); pune(1, 2, r2(ach.val), LEI); if (ach.kg) pune(1, 3, pretMediu(ach.val, ach.kg), PRET);
  stil(1, 0, 1, 0, "total"); stil(1, 1, 1, 3, "totalNum");
  let r = 2;
  ach.grupuri.forEach((g) => {
    const gKg = g.subs.reduce((s, x) => s + x.kg, 0), gVal = g.subs.reduce((s, x) => s + x.val, 0);
    pune(r, 0, g.nume); pune(r, 1, r2(gKg), KG); pune(r, 2, r2(gVal), LEI); if (gKg) pune(r, 3, pretMediu(gVal, gKg), PRET);
    stil(r, 0, r, 0, "grup"); stil(r, 1, r, 3, "grupNum"); r++;
    g.subs.forEach((s) => {
      pune(r, 0, s.nume); pune(r, 1, r2(s.kg), KG); pune(r, 2, r2(s.val), LEI); if (s.kg) pune(r, 3, pretMediu(s.val, s.kg), PRET);
      stil(r, 0, r, 0, "cod"); stil(r, 1, r, 3, "num"); r++;
    });
  });

  // dreapta sus: Tratat
  const pretCod = (cod) => { const s = ach.subs.find((x) => x.nume === cod); return s && s.kg ? s.val / s.kg : null; };
  ["TRATAT", "Total Kg", "Total Valoare", "Pret Mediu"].forEach((t, i) => pune(0, 6 + i, t));
  stil(0, 6, 0, 6, "antetS"); stil(0, 7, 0, 9, "antet");
  let q = 1, totTratat = 0, totValTratat = 0;
  coduri.forEach((cod) => {
    const kg = r2(fractii.filter((f) => f.cod_tratat === cod).reduce((s, f) => s + numar(f.kg), 0));
    const pret = pretCod(cod);
    pune(q, 6, cod); pune(q, 7, kg, KG);
    if (pret !== null) { pune(q, 8, r2(kg * pret), LEI); pune(q, 9, pret, PRET); totValTratat += r2(kg * pret); }
    stil(q, 6, q, 6, "txt"); stil(q, 7, q, 9, "num");
    totTratat += kg; q++;
  });
  if (coduri.length) { pune(q, 6, "TOTAL"); pune(q, 7, r2(totTratat), KG); pune(q, 8, r2(totValTratat), LEI); stil(q, 6, q, 6, "total"); stil(q, 7, q, 9, "totalNum"); q++; }
  pune(q, 6, coduri.length ? "Valoare = kg tratat x pretul mediu de achizitie al codului, in luna respectiva." : "Nu sunt fractii importate pentru aceasta luna.");
  stil(q, 6, q, 9, "nota"); merges.push({ s: { r: q + DECALAJ, c: 6 }, e: { r: q + DECALAJ, c: 9 } });
  q += 2;

  // dreapta mijloc: achizitii pe cod
  ["ACHIZITII PE COD", "Total Kg", "Total Achizitie", "Pret Mediu"].forEach((t, i) => pune(q, 6 + i, t));
  stil(q, 6, q, 6, "antetS"); stil(q, 7, q, 9, "antet"); q++;
  ach.subs.forEach((s) => { pune(q, 6, s.nume); pune(q, 7, r2(s.kg), KG); pune(q, 8, r2(s.val), LEI); if (s.kg) pune(q, 9, pretMediu(s.val, s.kg), PRET); stil(q, 6, q, 6, "txt"); stil(q, 7, q, 9, "num"); q++; });
  pune(q, 6, "TOTAL"); pune(q, 7, r2(ach.kg), KG); pune(q, 8, r2(ach.val), LEI); if (ach.kg) pune(q, 9, pretMediu(ach.val, ach.kg), PRET);
  stil(q, 6, q, 6, "total"); stil(q, 7, q, 9, "totalNum"); q += 2;

  // dreapta jos: livrari pe client si produs
  ["LIVRARI: CLIENT / PRODUS", "Total Kg", "Total Livrari", "Pret Mediu"].forEach((t, i) => pune(q, 6 + i, t));
  stil(q, 6, q, 6, "antetS"); stil(q, 7, q, 9, "antet"); q++;
  pune(q, 6, numeLunaMica.toUpperCase()); pune(q, 7, r2(liv.kg), KG); pune(q, 8, r2(liv.val), LEI); if (liv.kg) pune(q, 9, pretMediu(liv.val, liv.kg), PRET);
  stil(q, 6, q, 6, "total"); stil(q, 7, q, 9, "totalNum"); q++;
  liv.grupuri.forEach((g) => {
    const gKg = g.subs.reduce((s, x) => s + x.kg, 0), gVal = g.subs.reduce((s, x) => s + x.val, 0);
    pune(q, 6, g.nume); pune(q, 7, r2(gKg), KG); pune(q, 8, r2(gVal), LEI); if (gKg) pune(q, 9, pretMediu(gVal, gKg), PRET);
    stil(q, 6, q, 6, "grup"); stil(q, 7, q, 9, "grupNum"); q++;
    g.subs.forEach((s) => {
      pune(q, 6, s.nume); pune(q, 7, r2(s.kg), KG); pune(q, 8, r2(s.val), LEI); if (s.kg) pune(q, 9, pretMediu(s.val, s.kg), PRET);
      stil(q, 6, q, 6, "cod"); stil(q, 7, q, 9, "num"); q++;
    });
  });

  // departe: fractiile din tratare, cate un bloc pe cod
  const sortate = ordoneazaFractii(fractii);
  let f = 0;
  coduri.forEach((cod) => {
    const start = f;
    ["Cod Fractie", "Denumire Fractie", "Cantitate (kg)", "% din Dezmembrat"].forEach((t, i) => pune(f, 12 + i, t));
    stil(f, 12, f, 15, "antet"); f++;
    let total = 0;
    sortate.filter((x) => x.cod_tratat === cod).forEach((x) => {
      pune(f, 12, x.cod_fractie); pune(f, 13, x.den_fractie); pune(f, 14, numar(x.kg), KG); pune(f, 15, numar(x.procent), "0.00");
      stil(f, 12, f, 12, "txtC"); stil(f, 13, f, 13, "txt"); stil(f, 14, f, 15, "num");
      total += numar(x.kg); f++;
    });
    pune(f, 13, "TOTAL OUTPUT"); pune(f, 14, r2(total), KG);
    stil(f, 12, f, 13, "total"); stil(f, 14, f, 15, "totalNum");
    pune(start, 11, cod);
    stil(start, 11, f, 11, "codBloc");
    merges.push({ s: { r: start + DECALAJ, c: 11 }, e: { r: f + DECALAJ, c: 11 } });
    f += 2;
  });

  const aoa = [];
  for (let i = 0; i <= maxR; i++) { const rand = []; for (let c = 0; c <= maxC; c++) rand.push(grila.has(`${i},${c}`) ? grila.get(`${i},${c}`) : null); aoa.push(rand); }
  const cols = [42, 15, 18, 14, 3, 3, 42, 15, 18, 14, 3, 12, 14, 38, 17, 19];
  return {
    aoa, formate, merges, cols, stiluri, inaltimi,
    rezumat: { kgAchizitii: r2(ach.kg), valAchizitii: r2(ach.val), kgLivrari: r2(liv.kg), valLivrari: r2(liv.val), tratat: coduri.map((c) => [c, r2(fractii.filter((x) => x.cod_tratat === c).reduce((s, x) => s + numar(x.kg), 0))]) },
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
