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

// ── foaia „Fractii” ───────────────────────────────────────────
const ordoneazaFractii = (fractii) => [...fractii].sort((a, b) => colat(a.cod_tratat, b.cod_tratat) || (numar(a.ord) - numar(b.ord)));
const codurileTratate = (fractii) => [...new Set(fractii.map((f) => f.cod_tratat))].sort(colat);

export function foaieFractii(luna, fractii) {
  const antet = ["Luna", "Cod tratat", "Cod Fractie", "Denumire Fractie", "Cantitate (kg)", "% din Dezmembrat"];
  const aoa = [antet], formate = [];
  const sortate = ordoneazaFractii(fractii);
  codurileTratate(sortate).forEach((cod, i) => {
    if (i) aoa.push([]);
    let total = 0;
    sortate.filter((f) => f.cod_tratat === cod).forEach((f) => {
      aoa.push([numeLuna(luna), cod, f.cod_fractie, f.den_fractie, numar(f.kg), numar(f.procent)]);
      formate.push([aoa.length - 1, 4, "#,##0.00"], [aoa.length - 1, 5, "0.00"]);
      total += numar(f.kg);
    });
    aoa.push([null, cod, null, "TOTAL OUTPUT", r2(total), null]);
    formate.push([aoa.length - 1, 4, "#,##0.00"]);
  });
  return { aoa, formate, cols: [16, 11, 13, 38, 16, 18] };
}

// ── foaia „Centralizator <Luna>” ──────────────────────────────
// Stanga (A-D): achizitiile lunii pe furnizor si cod. Dreapta (G-J): tratat, achizitii pe cod, livrari. Departe (L-P): fractiile rezultate.
export function construiesteCentralizator({ luna, achizitii, borderouri, pvuri, livrari, produse, fractii = [] }) {
  const grila = new Map();
  let maxR = 0, maxC = 0;
  const formate = [], merges = [];
  const pune = (r, c, v, z) => { grila.set(`${r},${c}`, v); if (z) formate.push([r, c, z]); maxR = Math.max(maxR, r); maxC = Math.max(maxC, c); };
  const KG = "#,##0.00", LEI = "#,##0.00", PRET = "0.0000";
  const pretMediu = (val, kg) => (kg ? val / kg : "");

  const ach = agrega(liniiAchizitii({ luna, achizitii, borderouri, pvuri, produse }), colat);
  const liv = agrega(liniiLivrari({ luna, livrari }), colat);
  const numeLunaMica = LUNI_RO[+luna.split(".")[0] - 1];

  // stanga: LUNA / FURNIZOR / COD
  ["LUNA/FURNIZOR/COD", "Total Kg", "Total Achizitie", "Pret Mediu"].forEach((t, c) => pune(0, c, t));
  pune(1, 0, numeLunaMica); pune(1, 1, r2(ach.kg), KG); pune(1, 2, r2(ach.val), LEI); if (ach.kg) pune(1, 3, pretMediu(ach.val, ach.kg), PRET);
  let r = 2;
  ach.grupuri.forEach((g) => {
    pune(r++, 0, g.nume);
    g.subs.forEach((s) => { pune(r, 0, s.nume); pune(r, 1, r2(s.kg), KG); pune(r, 2, r2(s.val), LEI); if (s.kg) pune(r, 3, pretMediu(s.val, s.kg), PRET); r++; });
  });

  // dreapta sus: Tratat
  const coduri = codurileTratate(fractii);
  const pretCod = (cod) => { const s = ach.subs.find((x) => x.nume === cod); return s && s.kg ? s.val / s.kg : null; };
  ["Tratat", "Total Kg", "Total Valoare", "Pret Mediu"].forEach((t, i) => pune(0, 6 + i, t));
  let q = 1, totTratat = 0, totValTratat = 0;
  coduri.forEach((cod) => {
    const kg = r2(fractii.filter((f) => f.cod_tratat === cod).reduce((s, f) => s + numar(f.kg), 0));
    const pret = pretCod(cod);
    pune(q, 6, cod); pune(q, 7, kg, KG);
    if (pret !== null) { pune(q, 8, r2(kg * pret), LEI); pune(q, 9, pret, PRET); totValTratat += r2(kg * pret); }
    totTratat += kg; q++;
  });
  if (coduri.length) { pune(q, 6, "TOTAL"); pune(q, 7, r2(totTratat), KG); pune(q, 8, r2(totValTratat), LEI); q++; }
  pune(q++, 6, coduri.length ? "Valoare = kg tratat x pretul mediu de achizitie al codului, in luna respectiva." : "Nu sunt fractii importate pentru aceasta luna.");
  q++;

  // dreapta mijloc: achizitii pe cod
  ["Achizitii pe cod", "Total Kg", "Total Achizitie", "Pret Mediu"].forEach((t, i) => pune(q, 6 + i, t)); q++;
  ach.subs.forEach((s) => { pune(q, 6, s.nume); pune(q, 7, r2(s.kg), KG); pune(q, 8, r2(s.val), LEI); if (s.kg) pune(q, 9, pretMediu(s.val, s.kg), PRET); q++; });
  pune(q, 6, "TOTAL"); pune(q, 7, r2(ach.kg), KG); pune(q, 8, r2(ach.val), LEI); if (ach.kg) pune(q, 9, pretMediu(ach.val, ach.kg), PRET); q += 2;

  // dreapta jos: livrari pe client si produs
  ["Livrari: CLIENT/PRODUS", "Total Kg", "Total Livrari", "Pret Mediu"].forEach((t, i) => pune(q, 6 + i, t)); q++;
  pune(q, 6, numeLunaMica); pune(q, 7, r2(liv.kg), KG); pune(q, 8, r2(liv.val), LEI); if (liv.kg) pune(q, 9, pretMediu(liv.val, liv.kg), PRET); q++;
  liv.grupuri.forEach((g) => {
    pune(q++, 6, g.nume);
    g.subs.forEach((s) => { pune(q, 6, s.nume); pune(q, 7, r2(s.kg), KG); pune(q, 8, r2(s.val), LEI); if (s.kg) pune(q, 9, pretMediu(s.val, s.kg), PRET); q++; });
  });

  // departe: fractiile din tratare, cate un bloc pe cod
  const sortate = ordoneazaFractii(fractii);
  let f = 0;
  coduri.forEach((cod) => {
    const start = f;
    ["Cod Fractie", "Denumire Fractie", "Cantitate (kg)", "% din Dezmembrat"].forEach((t, i) => pune(f, 12 + i, t)); f++;
    let total = 0;
    sortate.filter((x) => x.cod_tratat === cod).forEach((x) => {
      pune(f, 12, x.cod_fractie); pune(f, 13, x.den_fractie); pune(f, 14, numar(x.kg), KG); pune(f, 15, numar(x.procent), "0.00");
      total += numar(x.kg); f++;
    });
    pune(f, 13, "TOTAL OUTPUT"); pune(f, 14, r2(total), KG);
    pune(start, 11, cod);
    merges.push({ s: { r: start, c: 11 }, e: { r: f, c: 11 } });
    f += 3;
  });

  const aoa = [];
  for (let i = 0; i <= maxR; i++) { const rand = []; for (let c = 0; c <= maxC; c++) rand.push(grila.has(`${i},${c}`) ? grila.get(`${i},${c}`) : null); aoa.push(rand); }
  const cols = [40, 14, 17, 13, 3, 3, 40, 14, 17, 13, 3, 11, 13, 38, 16, 18];
  return {
    aoa, formate, merges, cols,
    rezumat: { kgAchizitii: r2(ach.kg), valAchizitii: r2(ach.val), kgLivrari: r2(liv.kg), valLivrari: r2(liv.val), tratat: coduri.map((c) => [c, r2(fractii.filter((x) => x.cod_tratat === c).reduce((s, x) => s + numar(x.kg), 0))]) },
  };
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
