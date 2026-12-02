import { useState, useRef } from "react";
import { useTabela, lipsaTabel } from "./hooks";
import { fmtKg } from "./constante";
import { citesteFractii, incarcaXLSX, numeLuna, numeLunaMare, lunaValida, comparaLuni } from "../centralizator";

// Import lunar al Excel-ului cu fractiile rezultate din tratare (o foaie pe cod: 16 02 14, 20 01 36), in ♻️ DEEE → 🔧 Dezmembrare.
// Fractiile se salveaza in tabelul fractii_tratare si apar in Rapoarte → Raport Complet, in foile „Fractii” si „Centralizator <Luna>”.
export default function ImportFractiiTratate({ sb, G, ui, currentUser, logAction, confirmDel }) {
  const fr = useTabela(sb, "fractii_tratare");
  const fisierRef = useRef();
  const [seCiteste, setSeCiteste] = useState(false);
  const lipsa = lipsaTabel(fr.eroare);
  const nl = String.fromCharCode(10);

  const importa = async (file) => {
    setSeCiteste(true);
    try {
      const XLSX = await incarcaXLSX();
      const rez = citesteFractii(XLSX, await file.arrayBuffer(), file.name);
      if (!rez.foi.length) {
        alert("Nu am găsit fracții în fișier." + (rez.avertismente.length ? nl + nl + rez.avertismente.join(nl) : "") + nl + nl + "Fișierul trebuie să aibă câte o foaie pe cod (ex: 16 02 14, 20 01 36), cu tabelul „Cod Fractie”.");
        return;
      }
      const rezumat = rez.foi.map((f) => `${f.cod}: ${f.fractii.length} fracții, ${fmtKg(f.total)} kg`).join(nl);
      const txt = window.prompt("Import fracții tratare" + nl + nl + rezumat + (rez.avertismente.length ? nl + nl + "⚠️ " + rez.avertismente.join(nl + "⚠️ ") : "") + nl + nl + "Luna acestor fracții (LL.AAAA):", rez.luna || "");
      if (txt === null) return;
      const luna = lunaValida(txt);
      if (!luna) { alert("Luna nu e validă. Scrie-o ca LL.AAAA, de exemplu 11.2026."); return; }
      const coduri = rez.foi.map((f) => f.cod);
      const existente = [...new Set(fr.rows.filter((f) => f.luna === luna && coduri.includes(f.cod_tratat)).map((f) => f.cod_tratat))];
      if (existente.length && !window.confirm(`Pentru ${numeLuna(luna)} există deja fracții importate (${existente.join(", ")}). Le înlocuiesc cu cele din „${file.name}”?`)) return;
      const lot = String(Date.now());
      const randuri = rez.foi.flatMap((f) => f.fractii.map((x, i) => ({ luna, cod_tratat: f.cod, ord: i, cod_fractie: x.cod_fractie, den_fractie: x.den_fractie, kg: x.kg, procent: x.procent, fisier: file.name, lot, importat_de: currentUser || "" })));
      for (let i = 0; i < randuri.length; i += 500) {
        const { error } = await sb.from("fractii_tratare").insert(randuri.slice(i, i + 500));
        if (error) {
          await sb.from("fractii_tratare").delete().eq("lot", lot); // nu las un import pe jumatate
          alert(error.code === "DEEE_CITIRE" ? error.message : lipsaTabel(error) ? "Lipsește tabelul pentru fracții. Rulează o singură dată supabase-fractii-tratare.sql în Supabase → SQL Editor." : "Eroare la salvare: " + error.message);
          return;
        }
      }
      // importul vechi (aceeasi luna, aceleasi coduri) se sterge abia dupa ce cel nou e salvat complet
      await sb.from("fractii_tratare").delete().eq("luna", luna).in("cod_tratat", coduri).neq("lot", lot);
      await fr.reload();
      logAction("add", "fractii_tratare", luna, { fisier: file.name, coduri: coduri.join(", "), fracții: randuri.length });
      alert(`✅ Am importat fracțiile pentru ${numeLuna(luna)}:` + nl + nl + rezumat + nl + nl + "Apar în Rapoarte → Raport Complet, în foile „Fractii” și „Centralizator”.");
    } catch (e) { alert("Eroare la citirea fișierului: " + e.message); }
    setSeCiteste(false);
  };

  const sterge = async (luna, cod) => {
    if (!confirmDel(`fracțiile ${cod} importate pentru ${numeLuna(luna)}`)) return;
    const { error } = await sb.from("fractii_tratare").delete().eq("luna", luna).eq("cod_tratat", cod);
    if (error) { alert("Eroare: " + error.message); return; }
    fr.setRows((p) => p.filter((f) => !(f.luna === luna && f.cod_tratat === cod)));
    logAction("delete", "fractii_tratare", luna, { cod });
  };

  const grupe = new Map();
  fr.rows.forEach((f) => {
    const k = f.luna + "|" + f.cod_tratat;
    const x = grupe.get(k) || { luna: f.luna, cod: f.cod_tratat, n: 0, kg: 0, fisier: f.fisier || "" };
    x.n++; x.kg += Number(f.kg) || 0; grupe.set(k, x);
  });
  const lista = [...grupe.values()].sort((a, b) => comparaLuni(b.luna, a.luna) || a.cod.localeCompare(b.cod));

  return (
    <div style={{ background: "#f0fdfa", border: "1px solid #5eead4", borderRadius: 10, padding: "10px 14px", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#0f766e" }}>📥 Fracții tratate (import lunar din Excel)</div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>
            Excel-ul cu fracțiile rezultate din tratare, câte o foaie pe cod (16 02 14, 20 01 36). Apar în Rapoarte → Raport Complet, în foaia „Fractii” și în „Centralizator”. Dacă imporți din nou aceeași lună, fracțiile vechi se înlocuiesc.
          </div>
        </div>
        <button onClick={() => fisierRef.current?.click()} disabled={seCiteste || lipsa} style={{ background: lipsa ? "#9ca3af" : "#0f766e", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", cursor: seCiteste ? "wait" : lipsa ? "default" : "pointer", fontSize: 12, fontWeight: 700 }}>
          {seCiteste ? "⏳ Se citește..." : "📤 Importă Excel fracții"}
        </button>
        <input ref={fisierRef} type="file" accept=".xlsx,.xls" style={{ display: "none" }} onChange={async (e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) await importa(file); }} />
      </div>
      {lipsa && <div style={{ marginTop: 8, fontSize: 12, color: "#92400e", background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 6, padding: "6px 10px" }}>Lipsește tabelul pentru fracții. Deschide Supabase → SQL Editor, lipește conținutul fișierului <b>supabase-fractii-tratare.sql</b> (din folderul proiectului) și apasă Run, o singură dată.</div>}
      {!lipsa && lista.length > 0 && (
        <div style={{ ...ui.TBL, marginTop: 10, maxHeight: 200 }}>
          <table style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead><tr>
              <th style={ui.th({ textAlign: "left" })}>Luna</th><th style={ui.th({ width: 90 })}>Cod tratat</th><th style={ui.th({ width: 80 })}>Fracții</th><th style={ui.th({ width: 120 })}>Total (kg)</th><th style={ui.th({ textAlign: "left" })}>Fișier</th><th style={ui.th({ width: 36 })}></th>
            </tr></thead>
            <tbody>{lista.map((x) => (
              <tr key={x.luna + x.cod}>
                <td style={ui.td({ fontWeight: 700 })}>{numeLunaMare(x.luna)}</td>
                <td style={ui.td({ textAlign: "center" })}>{x.cod}</td>
                <td style={ui.td({ textAlign: "center" })}>{x.n}</td>
                <td style={ui.td({ textAlign: "right", fontWeight: 700, color: G })}>{fmtKg(x.kg)}</td>
                <td style={ui.td({ fontSize: 11, color: "#64748b" })}>{x.fisier}</td>
                <td style={ui.td({ textAlign: "center", padding: 2 })}><button onClick={() => sterge(x.luna, x.cod)} title="Șterge acest import" style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {!lipsa && fr.incarcat && lista.length === 0 && <div style={{ marginTop: 8, fontSize: 11, color: "#94a3b8" }}>Nicio fracție importată încă.</div>}
    </div>
  );
}
