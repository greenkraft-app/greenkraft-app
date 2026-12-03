import { useState, useEffect, useRef, Fragment } from "react";
import { createClient } from "@supabase/supabase-js";
import Deee from "./deee/Deee";
import { borderouEAchizitie, construiesteCentralizator, foaieFractii, adaugaFoaie, incarcaXLSXStil, comparaLuni, numeLunaMare } from "./centralizator";

// ── Supabase client ───────────────────────────────────────────
const sb = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// ── Constants ─────────────────────────────────────────────────
const G = "#047857";
const PRODUSE_LIST = [
  { den: "DESEURI DE AMBALAJE DIN CARTON-COD 15 01 01", cod: "15 01 01", cod_art: "000001" },
  { den: "DESEURI DE AMBALAJE DIN PLASTIC (AFARA DE PET)-COD 15 01 02", cod: "15 01 02", cod_art: "000002" },
  { den: "DESEURI DE AMBALAJE DIN PET-COD 15 01 02", cod: "15 01 02", cod_art: "000003" },
  { den: "DESEURI DE AMBALAJE DIN LEMN-COD 15 01 03", cod: "15 01 03", cod_art: "000004" },
  { den: "DESEURI DE AMBALAJE DIN ALUMINIU-COD 15 01 04", cod: "15 01 04", cod_art: "000005" },
  { den: "DESEURI DE AMBALAJE DIN STICLA-COD 15 01 07", cod: "15 01 07", cod_art: "000008" },
  { den: "DESEURI DE AMBALAJE FOLIE TRANSPARENTA-COD 15 01 02", cod: "15 01 02", cod_art: "000010" },
  { den: "DESEURI DE AMBALAJE DIN CARTON - COD 15 01 01", cod: "15 01 01", cod_art: "000016" },
  { den: "DESEURI DE AMBALAJE DIN PLASTIC (AFARA DE PET)-COD 15 01 02", cod: "15 01 02", cod_art: "000017" },
  { den: "DESEURI DE AMBALAJE DIN PET - COD 15 01 02", cod: "15 01 02", cod_art: "000018" },
  { den: "DESEURI DE AMBALAJE DIN LEMN - COD 15 01 03", cod: "15 01 03", cod_art: "000019" },
  { den: "DESEURI DE AMBALAJE DIN ALUMINIU - COD 15 01 04", cod: "15 01 04", cod_art: "000020" },
  { den: "DESEURI DE AMBALAJE DIN OTEL - COD 15 01 04", cod: "15 01 04", cod_art: "000021" },
  { den: "DESEURI DE AMBALAJE DIN STICLA - COD 15 01 07", cod: "15 01 07", cod_art: "000023" },
  { den: "DESEURI DE AMBALAJE FOLIE TRANSPARENTA - COD 15 01 02", cod: "15 01 02", cod_art: "000024" },
  { den: "DESEURI DE AMBALAJE PP - COD 15 01 02", cod: "15 01 02", cod_art: "000025" },
  { den: "DESEURI DE AMBALAJE PE - COD 15 01 02", cod: "15 01 02", cod_art: "000026" },
  { den: "DESEURI DE AMBALAJE DIN PET-COD 15 01 02-FARA TRASABILITATE", cod: "15 01 02", cod_art: "000049" },
  { den: "DESEURI DE AMBALAJE DIN CARTON-COD 15 01 01-FARA TRASABILITA", cod: "15 01 01", cod_art: "000050" },
  { den: "DESEURI DE AMBALAJE DIN ALUMINIU-COD 15 01 04-FARA TRASABILI", cod: "15 01 04", cod_art: "000051" },
  { den: "DESEURI DE AMBALAJE DIN STICLA-COD 15 01 07-FARA TRASABILITA", cod: "15 01 07", cod_art: "000052" },
  { den: "DESEURI DE AMBALAJE PP-COD 15 01 02-FARA TRASABILITATE", cod: "15 01 02", cod_art: "000053" },
  { den: "DESEURI DE AMBALAJE PE-COD 15 01 02-FARA TRASABILITATE", cod: "15 01 02", cod_art: "000054" },
  { den: "DESEURI HARTIE -COD 20 01 01", cod: "20 01 01", cod_art: "000055" },
  { den: "FIER DESEURI - COD 17 04 05", cod: "17 04 05", cod_art: "000056" },
  { den: "CUPRU DESEURI  - COD 17 04 01", cod: "17 04 01", cod_art: "000057" },
  { den: "ALUMINIU DESEURI - COD 17 04 02", cod: "17 04 02", cod_art: "000058" },
  { den: "INOX DESEURI - COD 17 04 05", cod: "17 04 05", cod_art: "000059" },
  { den: "ALAMA DESEURI - COD 17 04 01", cod: "17 04 01", cod_art: "000061" },
  { den: "DESEURI DE AMBALAJE DIN PET ALBASTRU - COD 15 01 02", cod: "15 01 02", cod_art: "000078" },
  { den: "DESEURI DE AMBALAJE DIN PET TRANSPARENT - COD 15 01 02", cod: "15 01 02", cod_art: "000079" },
  { den: "DESEURI DE AMBALAJE DIN PET MARO - COD 15 01 02", cod: "15 01 02", cod_art: "000080" },
  { den: "DESEURI DE AMBALAJE DIN PET VERDE - COD 15 01 02", cod: "15 01 02", cod_art: "000081" },
  { den: "DESEURI DE AMBALAJE DIN HDPE - COD 15 01 02", cod: "15 01 02", cod_art: "000128" },
  { den: "DESEURI DE AMBALAJE DIN HDPE SUFLARE < 5L- COD 15 01 02", cod: "15 01 02", cod_art: "000132" },
  { den: "DESEURI DE AMBALAJE DIN HDPE SUFLARE > 5L- COD 15 01 02", cod: "15 01 02", cod_art: "000133" },
  { den: "DESEURI DE AMBALAJE DIN PP SUFLARE - COD 15 01 02", cod: "15 01 02", cod_art: "000134" },
  { den: "DESEURI DE AMBALAJE DIN PET FLORAL - COD 15 01 02", cod: "15 01 02", cod_art: "000135" },
  { den: "DESEU DEEE COD 160214", cod: "16 02 14", cod_art: "000163" },
  { den: "DESEURI DE AMBALAJE DIN FOLIE COLOR - COD 15 01 02", cod: "15 01 02", cod_art: "000174" },
  { den: "FIER DESEURI - COD 16 01 17", cod: "16 01 17", cod_art: "000188" },
  { den: "CARTON GOFRAT PENTRU AMBALARE - CUTIE 4KG", cod: "", cod_art: "000189" },
  { den: "FOLIE CU BULE 50 GR/MP - 0,30 M LATIME X 100 M", cod: "", cod_art: "000190" },
  { den: "HARTIE ALBA COPIATOR A4,80G/MP,CLASA A. DOUBLE A PREMIUM", cod: "", cod_art: "000191" },
  { den: "DESEURI DE AMBALAJE DIN PET MIXT - COD 15 01 02", cod: "15 01 02", cod_art: "000192" },
  { den: "DESEURI DE AMBALAJE DIN PET MIXT BALOTAT - COD 15 01 02", cod: "15 01 02", cod_art: "000193" },
  { den: "DESEURI DE AMBALAJE DIN PET T/V/A BALOTAT - COD 15 01 02", cod: "15 01 02", cod_art: "000194" },
  { den: "DESEURI DE AMBALAJE DIN PET ALBASTRU BALOTAT - COD 15 01 02", cod: "15 01 02", cod_art: "000195" },
  { den: "DESEURI DE AMBALAJE DIN PET VERDE BALOTAT - COD 15 01 02", cod: "15 01 02", cod_art: "000196" },
  { den: "DESEURI DE AMBALAJE DIN PET MARO BALOTAT - COD 15 01 02", cod: "15 01 02", cod_art: "000197" },
  { den: "DESEURI DE AMBALAJE DIN PET TRANSPARENT BALOTAT - COD 15 01", cod: "", cod_art: "000198" },
  { den: "DESEURI LEMN - COD 20 01 38", cod: "20 01 38", cod_art: "000218" },
  { den: "EUROPALETI", cod: "", cod_art: "000219" },
  { den: "DESEURI DE AMBALAJE DIN RAFIE-COD 15 01 02", cod: "15 01 02", cod_art: "000239" },
  { den: "DESEU BATERII DBA MIXT - COD 16 06 05", cod: "16 06 05", cod_art: "000261" },
  { den: "DESEURI CABLURI CUPRU-COD 17 04 11", cod: "17 04 11", cod_art: "000276" },
  { den: "DESEURI CABLURI ALUMINIU-COD 17 04 11", cod: "17 04 11", cod_art: "000277" },
  { den: "CUPRU DIN DESEU DE CABLURI-COD 17 04 01", cod: "17 04 01", cod_art: "000279" },
  { den: "ALUMINIU DIN DESEU DE CABLURI -COD 17 04 02", cod: "17 04 02", cod_art: "000280" },
  { den: "DESEU PLASTIC AMESTEC DIN CABLU", cod: "", cod_art: "000281" },
  { den: "DESEURI DE ULEI SI GRASIMI COMESTIBILE - COD 20 01 25", cod: "20 01 25", cod_art: "000299" },
  { den: "EUROPALET ALB", cod: "", cod_art: "000333" },
  { den: "EUROPALET NEGRU", cod: "", cod_art: "000334" },
  { den: "NONEUROPALET", cod: "", cod_art: "000335" },
  { den: "DESEU ACUMULATORI  - COD 16 06 01", cod: "16 06 01", cod_art: "000336" },
  { den: "DESEU MATERIALE PLASTICE - COD 16 01 19", cod: "16 01 19", cod_art: "000337" },
  { den: "DESEU FIER DIN DEEE-COD 16 02 16", cod: "16 02 16", cod_art: "000362" },
  { den: "DESEU DEEE-COD 16 02 14", cod: "16 02 14", cod_art: "000363" },
  { den: "DESEU DEEE-COD 20 01 36", cod: "20 01 36", cod_art: "000364" },
  { den: "DESEU VSU PROVENITE DIN CASARE  AUTO", cod: "", cod_art: "000393" },
  { den: "APARAT PT.INGRIJIRE PAR SI INGRIJIRE CORPORALA-COD: 16 02 14", cod: "16 02 14", cod_art: "000395" },
  { den: "APARAT PT.INGRIJIRE PAR SI INGRIJIRE CORPORALA-COD: 20 01 36", cod: "20 01 36", cod_art: "000396" },
  { den: "APARAT RADIO-COD: 16 02 14", cod: "16 02 14", cod_art: "000397" },
  { den: "APARAT RADIO-COD: 20 01 36", cod: "20 01 36", cod_art: "000398" },
  { den: "APARATE DE PRAJIT PAINE-COD: 20 01 36", cod: "20 01 36", cod_art: "000399" },
  { den: "ASPIRATOR-COD: 16 02 14", cod: "16 02 14", cod_art: "000400" },
  { den: "ASPIRATOR-COD: 20 01 36", cod: "20 01 36", cod_art: "000401" },
  { den: "AUTOMATE CU MONEDE DE MARI DIMENSIUNI-COD: 20 01 36", cod: "20 01 36", cod_art: "000402" },
  { den: "CUPTOR CU MICROUNDE-COD: 16 02 14", cod: "16 02 14", cod_art: "000404" },
  { den: "CUPTOR CU MICROUNDE-COD: 20 01 36", cod: "20 01 36", cod_art: "000405" },
  { den: "FIARE DE CALCAT-COD: 20 01 36", cod: "20 01 36", cod_art: "000410" },
  { den: "FIERBATOARE DE APA-COD: 20 01 36", cod: "20 01 36", cod_art: "000411" },
  { den: "IMPRIMANTE MARI-COD: 16 02 14", cod: "16 02 14", cod_art: "000412" },
  { den: "IMPRIMANTE MARI-COD: 20 01 36", cod: "20 01 36", cod_art: "000413" },
  { den: "IMPRIMANTE MICI-COD: 16 02 14", cod: "16 02 14", cod_art: "000414" },
  { den: "IMPRIMANTE MICI-COD: 20 01 36", cod: "20 01 36", cod_art: "000415" },
  { den: "JUCARII-COD: 20 01 36", cod: "20 01 36", cod_art: "000416" },
  { den: "MASINA DE SPALAT RUFE-COD: 16 02 14", cod: "16 02 14", cod_art: "000417" },
  { den: "MASINA DE SPALAT RUFE-COD: 20 01 36", cod: "20 01 36", cod_art: "000418" },
  { den: "MASINA DE SPALAT VASE-COD: 16 02 14", cod: "16 02 14", cod_art: "000419" },
  { den: "MASINA DE SPALAT VASE-COD: 20 01 36", cod: "20 01 36", cod_art: "000420" },
  { den: "MASINA DE USCAT RUFE-COD: 16 02 14", cod: "16 02 14", cod_art: "000421" },
  { den: "MASINI DE GATIT-COD: 16 02 14", cod: "16 02 14", cod_art: "000423" },
  { den: "MASINI DE GATIT-COD: 20 01 36", cod: "20 01 36", cod_art: "000424" },
  { den: "SOBE ELECTRICE-COD: 16 02 14", cod: "16 02 14", cod_art: "000427" },
  { den: "SOBE ELECTRICE-COD: 20 01 36", cod: "20 01 36", cod_art: "000428" },
  { den: "TELEFOANE-COD: 20 01 36", cod: "20 01 36", cod_art: "000429" },
  { den: "UNELTE ELECTRICE & ELECTRONICE MICI DIMENSIUNI-COD: 20 01 36", cod: "20 01 36", cod_art: "000431" },
  { den: "UNITATE CENTRALA PC-COD: 16 02 14", cod: "16 02 14", cod_art: "000432" },
  { den: "VENTILATOARE-COD: 16 02 14", cod: "16 02 14", cod_art: "000435" },
  { den: "VENTILATOARE-COD: 20 01 36", cod: "20 01 36", cod_art: "000436" },
  { den: "CONDENSATORI-COD: 16 02 15*", cod: "16 02 15*", cod_art: "000438" },
  { den: "ALUMINIU- DEZMEMBRARE MANUALA-COD: 16 02 16", cod: "16 02 16", cod_art: "000439" },
  { den: "COMPONENTE ELECTRONICE-COD: 16 02 16", cod: "16 02 16", cod_art: "000440" },
  { den: "CUPRU - DEZMEMBRARE MANUALA-COD: 16 02 16", cod: "16 02 16", cod_art: "000441" },
  { den: "FIER - DEZMEMBRARE MANUALA-COD: 16 02 16", cod: "16 02 16", cod_art: "000442" },
  { den: "PLACI CU CIRCUITE IMPRIMATE-COD: 16 02 16", cod: "16 02 16", cod_art: "000443" },
  { den: "PLASTIC NESORTAT-COD: 16 02 16", cod: "16 02 16", cod_art: "000444" },
  { den: "STICLA-COD: 16 02 16", cod: "16 02 16", cod_art: "000445" },
  { den: "SURSE ALIMENTARE-COD: 16 02 16", cod: "16 02 16", cod_art: "000446" },
  { den: "ALTE BATERII-COD: 16 06 05", cod: "16 06 05", cod_art: "000447" },
  { den: "BETON-COD: 19 12 12", cod: "19 12 12", cod_art: "000448" },
  { den: "IMPURITATI FARA COMPUSI PERICULOSI-COD: 19 12 12", cod: "19 12 12", cod_art: "000449" },
  { den: "CARTUSE, TONERE-COD: 08 03 18", cod: "08 03 18", cod_art: "000450" },
  { den: "CAUCIUC-COD: 16 02 16", cod: "16 02 16", cod_art: "000452" },
  { den: "MOTOARE/TRANSFORMATOARE-COD: 16 02 16", cod: "16 02 16", cod_art: "000453" },
  { den: "VATA MINERALA-COD: 19 12 12", cod: "19 12 12", cod_art: "000454" },
  { den: "HDD/SSD-COD: 16 02 16", cod: "16 02 16", cod_art: "000455" },
  { den: "UNELTE ELECTRICE & ELECTRONICE MICI DIMENSIUNI-COD: 16 02 14", cod: "16 02 14", cod_art: "000459" },
  { den: "ECRANE-COD: 16 02 14", cod: "16 02 14", cod_art: "000460" },
  { den: "MONITOARE-COD: 16 02 14", cod: "16 02 14", cod_art: "000461" },
  { den: "TELEFOANE-COD: 16 02 14", cod: "16 02 14", cod_art: "000462" },
  { den: "TELEVIZOARE-COD: 16 02 14", cod: "16 02 14", cod_art: "000463" },
  { den: "CALCULATOARE MICI PORTABILE-COD: 16 02 14", cod: "16 02 14", cod_art: "000464" },
  { den: "CALCULATOARE PORTABILE-COD: 16 02 14", cod: "16 02 14", cod_art: "000465" },
  { den: "CALCULATOARE PORTABILE-COD: 20 01 36", cod: "20 01 36", cod_art: "000466" },
  { den: "CALCULATOARE PERSONALE-COD: 20 01 36", cod: "20 01 36", cod_art: "000467" },
  { den: "USCATOARE DE HAINE-COD: 20 01 36", cod: "20 01 36", cod_art: "000468" },
  { den: "APARATE VIDEO-COD: 20 01 36", cod: "20 01 36", cod_art: "000469" },
  { den: "ALTELE-COD: 20 01 36", cod: "20 01 36", cod_art: "000470" },
  { den: "ALTELE-COD: 16 02 14", cod: "16 02 14", cod_art: "000477" },
  { den: "INOX - DEZMEMBRARE MANUALA-COD: 16 02 16", cod: "16 02 16", cod_art: "000478" },
  { den: "CALCULATOARE MICI PORTABILE-COD: 20 01 36", cod: "20 01 36", cod_art: "000479" },
  { den: "TELEVIZOARE-COD: 20 01 36", cod: "20 01 36", cod_art: "000480" },
  { den: "MONITOARE-COD: 20 01 36", cod: "20 01 36", cod_art: "000481" },
  { den: "CALCULATOARE DE BUZUNAR-COD: 20 01 36", cod: "20 01 36", cod_art: "000484" },
  { den: "GPS-COD: 16 02 14", cod: "16 02 14", cod_art: "000485" },
  { den: "CALCULATOARE PERSONALE-COD: 16 02 14", cod: "16 02 14", cod_art: "000487" },
  { den: "FIARE DE CALCAT-COD: 16 02 14", cod: "16 02 14", cod_art: "000505" },
  { den: "CALCULATOARE MARI-COD: 16 02 14", cod: "16 02 14", cod_art: "000506" },
  { den: "CALCULATOARE MARI-COD: 20 01 36", cod: "20 01 36", cod_art: "000507" },
  { den: "ECHIPAMENTE DE AER CONDITIONAT-COD: 16 02 14", cod: "16 02 14", cod_art: "000508" },
  { den: "ECHIPAMENTE DE AER CONDITIONAT-COD: 20 01 36", cod: "20 01 36", cod_art: "000509" },
  { den: "ECHIPAMENTE DE DEZUMIDIFICARE-COD: 16 02 14", cod: "16 02 14", cod_art: "000510" },
  { den: "ECHIPAMENTE DE DEZUMIDIFICARE-COD: 20 01 36", cod: "20 01 36", cod_art: "000511" },
  { den: "RADIATOARE CU ULEI-COD: 16 02 14", cod: "16 02 14", cod_art: "000512" },
  { den: "RADIATOARE CU ULEI-COD: 20 01 36", cod: "20 01 36", cod_art: "000513" },
  { den: "APARATE DE PRAJIT PAINE-COD: 16 02 14", cod: "16 02 14", cod_art: "000514" },
  { den: "FIERBATOARE DE APA-COD: 16 02 14", cod: "16 02 14", cod_art: "000515" },
  { den: "GRANULA LDPE RECICLAT", cod: "", cod_art: "000517" },
  { den: "MATERIAL ABSORBANT-COD: 19 12 04", cod: "19 12 04", cod_art: "000526" },
  { den: "SPUMA POLIUTERMICA-COD: 16 02 16", cod: "16 02 16", cod_art: "000527" },
  { den: "VENTILATOARE-COD: 16 02 16", cod: "16 02 16", cod_art: "000528" },
  { den: "DESEU FIER DIN DEEE-COD 19 12 02", cod: "19 12 02", cod_art: "000533" },
  { den: "POMPE DRC 80-400", cod: "", cod_art: "000535" },
  { den: "POMPE MV 253", cod: "", cod_art: "000536" },
  { den: "POMPE NC 200", cod: "", cod_art: "000537" },
  { den: "DESEURI HARTIE-COD 20 01 01", cod: "20 01 01", cod_art: "000538" },
  { den: "FIER DESEURI -COD 17 04 05", cod: "17 04 05", cod_art: "000539" },
  { den: "CUPRU DESEURI -COD 17 04 01", cod: "17 04 01", cod_art: "000540" },
  { den: "ALUMINIU DESEURI -COD 17 04 02", cod: "17 04 02", cod_art: "000541" },
  { den: "INOX DESEURI-COD 17 04 05", cod: "17 04 05", cod_art: "000542" },
  { den: "DESEURI DE AMBALAJE DIN HDPE-COD 15 01 02", cod: "15 01 02", cod_art: "000543" },
  { den: "DESEU DEEE COD 16 02 14", cod: "16 02 14", cod_art: "000544" },
  { den: "DESEURI DE AMBALAJE DIN FOLIE COLOR-COD 15 01 02", cod: "15 01 02", cod_art: "000545" },
  { den: "FIER DESEURI-COD 16 01 17", cod: "16 01 17", cod_art: "000546" },
  { den: "DESEU FIER DIN DEEE - COD 16 02 16", cod: "16 02 16", cod_art: "000547" },
  { den: "DESEU FIER DIN DEEE - COD 19 12 02", cod: "19 12 02", cod_art: "000548" },
  { den: "GRANULA LDPE  RECICLAT", cod: "", cod_art: "000549" },
];
const PRODUSE = PRODUSE_LIST.map((p) => p.den);
const ACHITAT_DE_OPT = ["Alex","Maria","Ion","Andrei","Nea Costel"];
const CLIENTI = ["ROMRECYCLING","CRILELMAR SRL","GREENTECH","METALROM","RECYCLE PRO","Altul"];
const CATEGORIE_COL = ["Curte","Deee","Diverse","Altele"];
const COL_COLORS = { Curte: "#c6efce", Deee: "#bdd7ee", Diverse: "#fff2cc", Altele: "#fce4d6" };
const CATEGORIE_CH = ["Diverse","Taxe","Salarii","Utilități","Transport","Combustibil","Altele"];
const DECONT_CAT = ["Marfă","Salarii","Furnizor","Combustibil","Taxe","Comisioane","Altele"];
const GREENKRAFT_OPT = ["Deee","Greenkraft"];
// ── Liste predefinite Tichete Cantar (din aplicatia veche, curatate) ──
const TIC_DELEGATI = ["ANDREI ALEXANDRU","BALESCU DUMITRU","BALTAC CONSTANTIN","BARBU DANIEL","BARBU LIVIU","BERCU MARIAN","BERCUCI NICOLAE","BOGDAN STEFAN COSMIN","BUDU MIHAI","CALIN RAZVAN","CARCEI IONUT","CIMPOIERU VIOREL","CIORTAN FLORIN","CIUCA SORIN DANIEL","COSTEA DANIEL MIHAI","DAN VARGATU","DEATCU MARIN","DINU DANUT","DINU TITI","DONDOE EMIL","DUMITRACHE CORNEL","DUMITRU MARIUS","FLOREA ION","FLOREA STEFAN","FLORESCU VASILE","FODOROIU MARIAN","GAGU TRAIAN","GANA MIHAI","GAULEA MARIAN","GHERGHILESCU CIPRIAN","GORE GEORGIAN","GRIGORE EUGEN","ILIE VASILE","ION BOGDAN","IORDACHE NICUSOR","IORGA IONEL","LAZAR FLORIN","MARADIN ANDREI","MARCU NELUS","MARINICA NICOLAIE","MATEI MARIAN","MAZILU FLORIN","MIHAI BOGDANEL","MIHAI CRISTIAN","MIHAI DORIAN","MIINEA VALENTIN (BALBI)","MITICA CORNELIU","MOCANU MARIUS","MORARU CONSTANTIN","NEAGU NICOLAE","NICOLAE CONSTANTIN","NISTOR CATALIN GEORGE","OLARU VIOREL","OPRESCU ION","PATRICHI GICA","PAUN GEORGE","PETRE DUMITRU","PINTILIE SILVIU","PITIGOI DUMITRU","PLAIASU IONEL","POROINEANU VALENTIN","PUSCASU CLAUDIU","RADU IULIAN","RADUCANU MARIUS","ROSU SORIN","RUBEI DORIAN","SAMOILA FLORIN DANIEL","SANDEL","SANDU IULIAN GABRIEL","SANDU ROMEO","SCARLAT MARIAN","SERBAN GIANI","SMARANDA ALIN","STAICU DANUT VIRGIL","STANCIU MARIAN ALEXANDRU","STATE NICUSOR","STEREA FLORIN GABRIEL","TANASE ALEXANDRU","TARZIU VASILE","TELEASA MIHAI","TOADER CATALIN","TUDOR IONUT","URDA VOICU","VENTRI CLAUDIU","VICA MARCEL","VISAN ADRIAN","ZICA ZISU CATALIN"];
const TIC_TRANSPORTATORI = ["GREEN KRAFT SRL","AUTO HOFF TECHNOLOGY SRL","AWR GREEN POINT SRL","BEFIN SRL","BRAVA EVE SRL","CIUCA SORIN DANIEL","COSTEA DANIEL MIHAI","COSTELO SPEED SRL","DIMAR SRL","DINU TITI","DOM & LUK SRL","DSE WEST TRANS SOLUTIONS SRL","ECO METAL COLECT SRL","ECOSAL SERV DOBROESTI SRL","ECOSFERA COLECT SRL","EUROPE WASTE MANAGEMENT SRL","FRANCESCA WEN TRUCK SRL","GABIONEL MARFURI TRANS SRL","GREEN PACK SRL","GREEN RESPO RECYCLING SRL","GREENWEEE INTERNATIONAL SA","IULIAN","MANY SPEED TRANS SRL","MARADIN ANDREI","MARCU DRAGOS IANIS SRL","MARILU EXPRESS SRL","MARIMAR BEST SPEDITION SRL","MEGA ACTIV SRL","METAL TURAL SRL","MITICA CORNELIU","ND CORNELIO SRL","OGLEJA GROUP TRANS SRL","OMEGA MET CONSTRUCT SRL","PATRIKI TRANS LOGISTIC SRL","PAVIS DENIS AUTO SRL","PRO AUTO COLLINI SRL","RADU IULIAN","RALEX TRANZIT SRL","REMAT BUCURESTI SUD SA","REMAT ECO METAL SRL","RFC CLAUS INTER TRANS SRL","RNC IDEAL LOGISTIC INT SRL","RODI DOR SPEED SRL","ROMCARBON SA","ROMRECYCLING SRL","SANDEL","SD STEELMET SRL","SILPIN EUROTRANS SRL","SKY DAA TRANS SRL","SORGETI SRL","STAICU TRANS SRL","STEP ONE AGRO SRL","TD TYA CONCEPT TRANS SRL","TEH 2001 SERVICE SRL","TRANS TIMIABI LEVI SRL","YASMI MAR LOGISTIC SRL","YULIAF TRANS SRL","ZERO WASTE CONCEPT SRL"];
const TIC_MASINI = ["34GF2212","B06SUN","B113CKM","B131RRY","B150YRS","B158RSA","B16GPC B07GPC","B170RHO","B199DAR","B204EMC","B223RHO","B232MDI","B23RRY","B305ATU IL05DBJ","B305ATU IL30DBJ","B35ATU IL33DBJ","B35RRY","B580MST IF17HJH","B707MCI","B750MIT","B80LUY","B82DYR","B898EST DJ64EST","B900WIP","B90JTR","B90LUY","BZ04MCD","BZ05AST","BZ10JNN","BZ16LPP","BZ21UTE","BZ26SKY","BZ28SKY","BZ29AKM","BZ33TIA","BZ41MDI","BZ46MDI","BZ52MCD","BZ52RNC","BZ65CST","BZ75KAT","BZ76MAZ","CL02DCS CL24DCS","CL23BYA CL23SAF","CT88RFC","DB11ULB DB11UCN","DB17WEN DB20WEN","DB24BFN","DB89PST DB90PST","DJ21STH","DJ36EST","DJ56EST","DJ87EST","GR26PKV GR30PKV","GR88ECS","IF03JFJ","IF057673","IF06EMC","IF06TRE","IF11UYK","IF12VXT","IF15DSW","IF20KFT","IF31RAL","IF35WSD","IF39WSD","IF43EVE","IF44WTW B02WIA","IF49ECS","IF50LAF","IF55KFT","IF71EXA","IF81PDA","IF85PDA","IF88HLP","IF88KFT","IF90RRY","IF95WTW","IL04DBJ TR32MAS","IL41VAN","IL41VAN IL14VAN","IL41VAN IL18VAN","IL99BRV IL05DBJ","IL99BRV IL30DBJ","MH09TOX MH80TOX","MH24LTC","PH76MMR","PH93MRD","PH94TAS PH85TRS","SB17PMY CT19XKR","TL05FWU","TR32MAS IL04DBJ"];
const TIC_CLIENTI = ["GREEN KRAFT SRL","AWR GREEN POINT SRL","BALAN VASILE","BALTAC CONSTANTIN","BURLACU PAVEL-ANDREI","CALIN GHEORGHE-BOGDAN","CAN PACK RECYCLING SRL","CASE CALDUROASE SRL","CIUCA SORIN-DANIEL","COSTEA DANIEL-MIHAI","COTAN CODRIN","DGASPC IALOMITA","DINU IORDAN","ECO METAL COLECT","ECOFRIEND RECYCLING","ECOSAL SERV DOBROESTI","ECOVOL ILFOV SA","EDIL MAR NORD EST SRL","EUROPE WASTE MANAGEMENT","EVEREST","FUTURE INSPIRED TRAINING SRL","GENERAL CONCRETE CERNAVODA SRL","GHEORGHE CRISTINA-MIRELA","GLINTA LUCIAN","GREEN CITY VOLUNTARI SA","GREEN KRAFT SRL / ENVIRON","GREENWEEE INTERNATIONAL SA","INCD-IBA BUCURESTI","LUCICA","MANOLACHE MARCEL","MARADIN ANDREI","MORARU DORIN-CLAUDIU","OMEGA MET CONSTRUCT","PAS SERVICE SRL","PAUZA DE DULCE SRL","PERCA RAZVAN-FLORIN","POP CONSTANTIN-LIVIU","PREMIUM STORE SRL","REMAT BUCURESTI","REMAT BUCURESTI SUD","REMAT ECO METAL SRL","RETURO SISTEM SA","ROCK STAR CONSTRUCT","ROMCARBON SA","ROMRECYCLING SRL","RUS ELECTRONIC RECYCLING","SANDU MARIAN","SD STEELMET SRL","SERVICE CICLOP SA","STANCIU MARIAN-ALEXANDRU","STOICA GEORGE-ALEXANDRU","STOOK CONCEPT SRL","TAURUS TEHNOLOGII MEDIU","TEH 2001 SERVICE SRL","TEHNO INVEST BALKAN","TEMPOS SERV","TEO TODICA","TOPORAN FLORIN","TOTAL PRO ACHIZITII SRL","VIRSARU MARIAN-AUREL","WASTE RECYCLING INVESTMENT SRL","WOWSTEP CONCEPT SRL","ZUHUR IMPORT SRL"];

// ── Categorii deseuri Anexa 3 (formular incarcare-descarcare HG 1061/2008) ──
const ANEXA3_SERII = ["GK", "GKF", "KFT"];
// Identitate proprie GREEN KRAFT SRL - nu exista ca firma in Persoane Juridice, dar apare des ca transportator/expeditor/destinatar in Anexa 3
const GREEN_KRAFT_IDENTITATE = {
  cui: "36191378", reg_com: "J23/2426/2016",
  adresa: "Sos. de centura dreapta 18A, Afumați, Jud. Ilfov",
  aut_mediu: "233/22.12.2021", aut_mediu_revizuita: "27.11.2025", aut_mediu_expira: "Viza anuala",
};
const ANEXA3_FIRME = ["GREEN KRAFT SRL","AWR GREEN POINT SRL","CRILELMAR SRL","ECO ADN SRL","ECO METAL COLECT SRL","ECONOMAT SECTOR 5","ECOVOL ILFOV SA","EUROPE WASTE MANAGEMENT SRL","FUTURE INSPIRED TRAINING SRL","GENERAL CONCRETE CERNAVODA SRL","GREEN PACK SRL","INCD - IBA BUCHAREST","IONESCU IONUT-MADALIN","LACTALIS LOGISTIC SRL","MOTION & TECHNIK SRL","PAUZA DE DULCE SRL","PREMIUM STORE SRL","REMAT ECO METAL SRL","REMAT ILFOV SRL","REMATHOLDING CO. SRL","RER ECOLOGIC SERVICE BUCURESTI REBU SA","ROMRECYCLING SRL","RUS ELECTRONIC RECYCLING SRL","SALUBRITAS SA","SERVICE CICLOP SA 2025","STEP ONE AGRO SRL","TAURUS TEHNOLOGII MEDIU SRL","TEH 2001 SERVICE SRL","TEMPOS SERV SRL","WASTE RECYCLING INVESTMENT SRL"];
const LUNI = ["Ian","Feb","Mar","Apr","Mai","Iun","Iul","Aug","Sep","Oct","Nov","Dec"];
const SERII = ["GK","GKR"];
const CAT_PAROLE = ["Email","Bancă","Card","Platformă","WiFi","Altele"];
// Ziua de la care ținem registrul de casă pe zile. Tot ce e mai vechi intră într-un
// singur sold de pornire, pentru că plățile de dinainte nu erau legate de o zi anume.
const REGISTRU_CASA_START = "12.10.2026";
// Registru documente: fiecare tip are propria numerotare (nr. de inregistrare). Randurile vechi, fara tip, sunt contracte.
const DOC_TIPURI = [
  { tip: "Contract", ico: "📃", plural: "Contracte", c: "#1565c0", bg: "#e3f2fd" },
  { tip: "Adeverință", ico: "🧾", plural: "Adeverințe", c: "#6a1b9a", bg: "#f3e5f5" },
  { tip: "Alt document", ico: "📎", plural: "Alte documente", c: "#e65100", bg: "#fff3e0" },
];
const docTip = (r) => (DOC_TIPURI.some((t) => t.tip === r.tip) ? r.tip : "Contract");
// Sectiunea AUTO: tipurile de documente ale unui vehicul, fiecare cu data expirarii.
const AUTO_DOC_TIPURI = [
  { tip: "RCA", ico: "🛡️", c: "#1565c0", bg: "#e3f2fd" },
  { tip: "Rovinietă", ico: "🛣️", c: "#2e7d32", bg: "#e8f5e9" },
  { tip: "ITP", ico: "🔧", c: "#e65100", bg: "#fff3e0" },
  { tip: "CASCO", ico: "🚘", c: "#6a1b9a", bg: "#f3e5f5" },
  { tip: "Licență transport", ico: "📜", c: "#00695c", bg: "#e0f2f1" },
  { tip: "Copie conformă", ico: "📄", c: "#455a64", bg: "#eceff1" },
  { tip: "Tahograf", ico: "⏱️", c: "#ad1457", bg: "#fce4ec" },
  { tip: "Asigurare CMR", ico: "🌍", c: "#4e342e", bg: "#efebe9" },
  { tip: "Altul", ico: "📎", c: "#546e7a", bg: "#f5f5f5" },
];
const AUTO_VEH_TIPURI = ["Camion", "Autoutilitară", "Autoturism", "Remorcă", "Utilaj"];
const AUTO_SQL_MSG = "Lipsesc tabelele pentru secțiunea Auto." + String.fromCharCode(10, 10) + "Deschide Supabase → SQL Editor, lipește tot conținutul fișierului supabase-auto.sql (din folderul proiectului) și apasă Run, o singură dată.";
const PIN_CORRECT = "336699";
const USER_PASSWORDS = { Catalin: "Kraft$8888", Alexandru: "310890", Mihai: "336699" };
// Login-ul ramane in localStorage pe fiecare telefon/calculator, deci nu poate fi sters de la distanta.
// Ca sa deconectezi toti userii: schimba aceasta valoare (orice text nou) si publica aplicatia — la urmatoarea
// deschidere/reincarcare, fiecare dispozitiv isi vede versiunea veche, sterge login-ul si cere din nou parola.
const SESSION_VERSION = "2026-10-16-1";

// ── PV constants ──────────────────────────────────────────────
const PV_MATERIALE = [
  { den: "Deseuri de ambalaje din carton", cod: "15 01 01" },
  { den: "Deseuri de ambalaje din lemn", cod: "15 01 03" },
  { den: "Deseuri de ambalaje din PET", cod: "15 01 02" },
  { den: "Deseuri de ambalaje din Aluminiu", cod: "15 01 04" },
  { den: "Deseuri de ambalaje folie color", cod: "15 01 02" },
  { den: "Deseuri de ambalaje din sticla", cod: "15 01 07" },
  { den: "Deseu Fier", cod: "17 04 05" },
  { den: "Deseu DEEE", cod: "16 02 14" },
  { den: "Deseu Aluminiu", cod: "17 04 02" },
  { den: "Deseu Cupru", cod: "17 04 01" },
  { den: "Deseu Inox", cod: "17 04 05" },
  { den: "Deseu Baterii DBA Mixt", cod: "16 06 05" },
];
const PV_DEN_OPTIONS = PV_MATERIALE.map(m => m.den);
const DELEGATI = ["Baltac Constantin", "Alex", "Sandel", "Ion", "Andrei", "Catalin Zica"];
const DESTINATII = ["Colectare", "Stocare temporară", "Tratare", "Valorificare", "Eliminare"];

// ── Helpers ───────────────────────────────────────────────────
const fmt = (v, dec = 2) => {
  if (v === "" || v === null || v === undefined || isNaN(v)) return "";
  return Number(v).toLocaleString("ro-RO", { minimumFractionDigits: dec, maximumFractionDigits: dec });
};
// Acceptă atât "457,89" (virgulă = zecimale, ca în RO) cât și "457.89" (punct = zecimale) cât și "1.234,56" (punct = mii, virgulă = zecimale)
const parseSuma = (s) => {
  if (!s) return 0;
  const str = String(s).trim();
  if (str.includes(",")) return parseFloat(str.replace(/\./g, "").replace(",", ".")) || 0;
  return parseFloat(str) || 0;
};
async function lookupAnaf(cui) {
  const clean = String(cui || "").replace(/\D/g, "");
  if (!clean) throw new Error("CUI invalid");
  const res = await fetch(`/api/anaf?cui=${clean}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Eroare la interogarea ANAF");
  return data;
}
// Normalizeaza o denumire de firma pentru a grupa variante ("ROMRECYCLING" / "ROMRECYCLING SRL")
const normFirma = (s) => String(s || "").toUpperCase().trim()
  .replace(/[.,]/g, "").replace(/\s+/g, " ")
  .replace(/\b(SRL-D|SRL|S R L|SA|S A|PFA|SNC|II)\b/g, "").trim();
// Dedupe o lista de denumiri: pastreaza cea mai completa varianta pentru fiecare firma
function dedupeFirme(names) {
  const groups = new Map();
  for (const n of names) {
    if (!n) continue;
    const key = normFirma(n);
    if (!key) continue;
    const cur = groups.get(key);
    if (!cur || n.trim().length > cur.trim().length) groups.set(key, n);
  }
  return [...groups.values()].sort();
}
const calcRow = (r, cost) => {
  const m = r.pv && r.pa ? +(r.pv - r.pa).toFixed(4) : 0;
  return { ...r, cost, marja: m, cant: m > 0 ? +(cost / m).toFixed(2) : 0 };
};
function today() {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
}
function litere(n) {
  n = Math.round(n || 0);
  const u = ["","unu","doi","trei","patru","cinci","șase","șapte","opt","nouă","zece","unsprezece","doisprezece","treisprezece","paisprezece","cincisprezece","șaisprezece","șaptesprezece","optsprezece","nouăsprezece"];
  const z = ["","","douăzeci","treizeci","patruzeci","cincizeci","șaizeci","șaptezeci","optzeci","nouăzeci"];
  const s = ["","una sută","două sute","trei sute","patru sute","cinci sute","șase sute","șapte sute","opt sute","nouă sute"];
  if (!n) return "zero";
  let p = [], rest = n;
  if (rest >= 1000) { const m = Math.floor(rest / 1000); p.push(m === 1 ? "o mie" : m === 2 ? "două mii" : fmt(m, 0) + " mii"); rest = rest % 1000; }
  const sv = Math.floor(rest / 100); if (sv) p.push(s[sv]); rest = rest % 100;
  if (rest < 20 && rest > 0) p.push(u[rest]);
  else { const zv = Math.floor(rest / 10), uv = rest % 10; if (zv) p.push(z[zv] + (uv ? " și " + u[uv] : "")); }
  return p.join(" ") || "zero";
}
const getNextNr = (serie, reg) => {
  const m = reg.filter((r) => r.serie === serie).map((r) => parseInt(r.nr) || 0);
  return m.length ? String(Math.max(...m) + 1) : serie === "GK" ? "18050" : "1";
};
// Stocurile pornesc curat de la 1 noiembrie 2026: tot ce e mai vechi nu se mai ia in calcul (nici ca stoc ramas).
const STOC_START = new Date(2026, 10, 1);
function calcStoc(miscari = []) {
  const map = {};
  miscari.forEach((m) => {
    const k = m.produs;
    if (!map[k]) map[k] = { produs: m.produs, cod: m.cod || "", cod_art: m.cod_art || "", cant: 0, val: 0, intrari: 0, iesiri: 0, data: m.data || "" };
    if (m.cod_art && !map[k].cod_art) map[k].cod_art = m.cod_art;
    if (m.tip === "intrare") { map[k].val += (parseSuma(m.cant) || 0) * (parseSuma(m.pu) || 0); map[k].cant += parseSuma(m.cant) || 0; map[k].intrari += parseSuma(m.cant) || 0; }
    else { map[k].cant -= parseSuma(m.cant) || 0; map[k].iesiri += parseSuma(m.cant) || 0; }
    if ((m.data || "") > (map[k].data || "")) map[k].data = m.data;
  });
  return Object.values(map).map((r) => ({ ...r, pm: r.intrari > 0 ? r.val / r.intrari : 0 }));
}

// ── Styles ────────────────────────────────────────────────────
// Antetul ramane lipit in susul tabelului cat timp derulezi prin randuri — altfel,
// pe tabelele de cateva mii de pixeli, nu mai stii ce coloana citesti.
const th = (x = {}) => ({ background: "#1f4d42", color: "#fff", padding: "7px 8px", border: "1px solid rgba(255,255,255,0.14)", fontWeight: 600, fontSize: 11, letterSpacing: 0.2, whiteSpace: "nowrap", textAlign: "center", position: "sticky", top: 0, zIndex: 3, ...x });
// Containerul unui tabel de date: derulare proprie, pe orizontala si pe verticala.
// Tabelele scurte nu sunt afectate — inaltimea maxima intra in joc doar cand e depasita.
const TBL = { overflowX: "auto", overflowY: "auto", maxHeight: "calc(100vh - 240px)", border: "1px solid #e2e8f0", borderRadius: 10 };
const td = (x = {}) => ({ padding: "4px 6px", border: "1px solid #e8edf1", fontSize: 12, background: "#fff", verticalAlign: "middle", ...x });
const inp = (x = {}) => ({ width: "100%", border: "none", outline: "none", fontSize: 12, background: "transparent", textAlign: "center", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", ...x });
// Pentru campuri numerice (cantitati, preturi): FARA ellipsis — o cifra trunchiata poate fi citita gresit
const inpNum = (x = {}) => ({ width: "100%", border: "none", outline: "none", fontSize: 12, background: "transparent", textAlign: "right", ...x });
const sel = (x = {}) => ({ border: "none", outline: "none", background: "transparent", fontSize: 12, width: "100%", cursor: "pointer", textAlign: "center", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", ...x });
const LSt = { fontSize: 11, fontWeight: 600, color: "#555", marginBottom: 2, display: "block" };
const IFS = { width: "100%", border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px", fontSize: 12, boxSizing: "border-box" };

// ── Date Input (with HTML5 calendar) ──────────────────────────
function DateInput({ value, onChange, style = {} }) {
  // Convert DD.MM.YYYY to YYYY-MM-DD for HTML date input
  const toIso = (s) => {
    if (!s) return "";
    const m = String(s).match(/^(\d{1,2})[.\/\-](\d{1,2})[.\/\-](\d{2,4})/);
    if (!m) return "";
    let y = parseInt(m[3]);
    if (y < 100) y += 2000;
    return `${y}-${String(parseInt(m[2])).padStart(2, "0")}-${String(parseInt(m[1])).padStart(2, "0")}`;
  };
  // Convert YYYY-MM-DD back to DD.MM.YYYY
  const fromIso = (s) => {
    if (!s) return "";
    const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return "";
    return `${m[3]}.${m[2]}.${m[1]}`;
  };
  // Cand scrii data de la tastatura, o tin aici si o trimit abia la iesirea din camp (sau la Enter). Trimisa dupa fiecare cifra,
  // anul era rescris in timp ce il tastai (2027 ajungea 0007), iar tabelele sortate dupa data mutau randul de sub cursor.
  const [ciorna, setCiorna] = useState(null);
  const tastat = useRef(false);
  const anIncomplet = (iso) => !!iso && Number(iso.split("-")[0]) < 1900;
  const trimite = (iso) => {
    setCiorna(null);
    if (anIncomplet(iso) || iso === toIso(value)) return; // an neterminat: ramane data dinainte
    onChange(fromIso(iso));
  };
  return (
    <input
      type="date"
      style={{ width: "100%", border: "1px solid transparent", borderRadius: 3, padding: "3px 5px", fontSize: 12, background: "transparent", outline: "none", fontFamily: "inherit", textAlign: "center", ...style }}
      value={ciorna ?? toIso(value)}
      onChange={(e) => { const iso = e.target.value; if (tastat.current || anIncomplet(iso)) setCiorna(iso); else trimite(iso); }}
      onKeyDown={(e) => { if (e.key === "Enter") { if (ciorna !== null) trimite(ciorna); } else if (e.key !== "Tab") tastat.current = true; }}
      onMouseDown={() => { tastat.current = false; }} // alegerea din calendar se salveaza imediat
      onBlur={() => { tastat.current = false; if (ciorna !== null) trimite(ciorna); }}
    />
  );
}

// ── Autocomplete ──────────────────────────────────────────────
// Varianta "stricta": foloseste <datalist> nativ din browser (nu o lista desenata de noi),
// deci pozitionarea e mereu corecta — browserul se ocupa de asta, nu JS-ul nostru.
// Permite cautare prin tastare (dupa nume SAU cod), dar NU accepta text care nu se
// potriveste exact cu o valoare din lista — la iesirea din camp, revine silentios la
// ultima valoare valida daca nu ai selectat ceva real din listă.
let acStrictSeq = 0;
function ACStrict({ value, onChange, options, placeholder = "", style, strict = false }) {
  const idRef = useRef(null);
  if (!idRef.current) idRef.current = "dl-" + (++acStrictSeq);
  const [q, setQ] = useState(value || "");
  const scrie = useRef(false);
  const timer = useRef(null);
  // valoarea din afara se preia doar cand nu ai cursorul in camp, altfel o salvare
  // venita de la server ti-ar inlocui textul din mijlocul scrisului
  useEffect(() => { if (!scrie.current) setQ(value || ""); }, [value]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const findExact = (text) => options.find((o) => o.toLowerCase() === (text || "").toLowerCase());
  return (
    <>
      <input
        list={idRef.current}
        value={q}
        placeholder={placeholder}
        style={style || inp({ textAlign: "center" })}
        onFocus={() => { scrie.current = true; }}
        onChange={(e) => {
          const text = e.target.value;
          setQ(text);
          clearTimeout(timer.current);
          // asteptam o clipa dupa ce te-ai oprit din scris: altfel fiecare tasta
          // actualiza starea intregii aplicatii si o redesena
          if (!strict) { timer.current = setTimeout(() => onChange(text), 200); return; } // liber: orice text tastat se propaga (poti adauga valori noi)
          const exact = findExact(text);
          if (exact) timer.current = setTimeout(() => onChange(exact), 200); // strict: propagam DOAR la potrivire exacta (auto-fill CodSAGA etc.)
        }}
        onBlur={() => {
          scrie.current = false;
          clearTimeout(timer.current);
          if (!strict) { if (q !== (value || "")) onChange(q); return; }
          const exact = findExact(q);
          if (exact) { if (exact !== q) setQ(exact); }
          else {
            if (q.trim() && q !== (value || "")) {
              alert("„" + q.trim() + "\" nu este înregistrat ca partener.\n\nAdaugă-l mai întâi în Variabile → Parteneri, apoi va apărea aici în sugestii.");
            }
            setQ(value || ""); // strict + text invalid -> revenim
          }
        }}
      />
      <datalist id={idRef.current}>
        {[...new Set(options)].map((o) => <option key={o} value={o} />)}
      </datalist>
    </>
  );
}
// ── Filtru cu selecție multiplă (checkbox-uri într-un dropdown) ─
function MultiSelectFilter({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useEffect(() => {
    const onDocClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);
  useEffect(() => { if (!open) setQ(""); }, [open]);
  const toggle = (opt) => onChange(value.includes(opt) ? value.filter((v) => v !== opt) : [...value, opt]);
  const label = value.length === 0 ? placeholder : value.length === 1 ? value[0] : `${value.length} produse selectate`;
  const filteredOptions = q ? options.filter((o) => o.toLowerCase().includes(q.toLowerCase())) : options;
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12, background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, maxWidth: 200 }}
      >
        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
        <span style={{ fontSize: 9, color: "#777" }}>▾</span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "100%", left: 0, marginTop: 2, background: "#fff", border: "1px solid #ccc", borderRadius: 6, boxShadow: "0 4px 14px rgba(0,0,0,.15)", zIndex: 50, maxHeight: 300, overflowY: "auto", minWidth: 220, padding: 6 }}>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 Caută..."
            style={{ width: "100%", boxSizing: "border-box", border: "1px solid #ccc", borderRadius: 4, padding: "4px 6px", fontSize: 12, marginBottom: 4 }}
          />
          {value.length > 0 && (
            <div onClick={() => onChange([])} style={{ padding: "4px 6px", fontSize: 11, color: "#e53935", cursor: "pointer", fontWeight: 600, borderBottom: "1px solid #eee", marginBottom: 4 }}>
              ✕ Deselectează tot
            </div>
          )}
          {filteredOptions.map((o) => (
            <label key={o} style={{ display: "flex", alignItems: "center", gap: 6, padding: "3px 6px", fontSize: 12, cursor: "pointer", borderRadius: 4 }}>
              <input type="checkbox" checked={value.includes(o)} onChange={() => toggle(o)} style={{ cursor: "pointer" }} />
              {o}
            </label>
          ))}
          {filteredOptions.length === 0 && <div style={{ fontSize: 11, color: "#999", padding: "3px 6px" }}>—</div>}
        </div>
      )}
    </div>
  );
}
// ── Retineri borderou ─────────────────────────────────────────
// Deseurile din gospodaria proprie sunt scutite de impozitul pe venit de 10%; taxa de mediu de 2% se retine mereu.
const calcRetineri = (v, sursa) => {
  const imp = sursa === "gospodarie" ? 0 : Math.round(v * 0.1);
  const tax = Math.round(v * 0.02);
  return { imp, tax, rest: v - imp - tax };
};
// Registrul nu retine sursa; o deducem din valoarea neta salvata (la gospodarie lipseste impozitul de 10%).
const sursaDinValoare = (v, valoare) => {
  const net = parseSuma(valoare);
  if (!v || !net) return "alte";
  const netGosp = Math.round(calcRetineri(v, "gospodarie").rest);
  const netAlte = Math.round(calcRetineri(v, "alte").rest);
  return netGosp !== netAlte && Math.abs(net - netGosp) < 1 ? "gospodarie" : "alte";
};
const sursaDinRegistru = (rows) => {
  for (const r of rows) {
    const v = (parseSuma(r.cantitate) || 0) * (parseSuma(r.pu) || 0);
    if (v) return sursaDinValoare(v, r.valoare);
  }
  return "alte";
};

// ── Borderou Print ────────────────────────────────────────────
function BordPrint({ b }) {
  const tot = b.produse.reduce((s, p) => s + (parseSuma(p.cant) || 0) * (parseSuma(p.pret) || 0), 0);
  const { imp, tax, rest } = calcRetineri(tot, b.sursa);
  const tS = { width: "100%", borderCollapse: "collapse", margin: "8px 0", fontSize: 11 };
  const thP = (x = {}) => ({ border: "1px solid #000", padding: "4px 6px", fontWeight: "bold", textAlign: "center", background: "#f5f5f5", ...x });
  const tdP = (x = {}) => ({ border: "1px solid #000", padding: "4px 6px", textAlign: "center", ...x });
  return (
    <div style={{ fontFamily: "Times New Roman,serif", fontSize: 11, color: "#000", background: "#fff", padding: "18px 24px", maxWidth: 760, margin: "0 auto", lineHeight: 1.5 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <div><div style={{ fontWeight: "bold", fontSize: 13 }}>S.C. GREEN KRAFT S.R.L.</div><div>CUI:36191378</div><div>Nr. Reg Comert: J23/2426/2016</div></div>
        <div style={{ textAlign: "right", fontSize: 10 }}><div>Autorizatie Mediu : 233/22.12.2021</div><div>Soseaua de centura dreapta 18A, Afumați</div><div>Judeţul Ilfov, cod postal 770110</div></div>
      </div>
      <div style={{ textAlign: "center", margin: "8px 0" }}>
        <div style={{ fontSize: 18, fontWeight: "bold", fontStyle: "italic" }}>BORDEROU</div>
        <div style={{ fontSize: 12, fontStyle: "italic" }}>De achizitie deseuri</div>
        <div style={{ fontSize: 12, fontWeight: "bold" }}>Seria {b.serie} Nr. {b.nr} din data de {b.data}</div>
      </div>
      <div style={{ margin: "8px 0", fontSize: 11 }}>S-au primit de la (detinator) <strong>{b.det.toUpperCase()}</strong>, domiciliat{b.det.toLowerCase().endsWith("a") ? "a" : ""} in localitatea <strong>{b.dom}</strong>, legitimat{b.det.toLowerCase().endsWith("a") ? "a" : ""} cu C.I. Seria <strong>{b.ci_s}</strong>, nr. <strong>{b.ci_n}</strong>, eliberata de <strong>{b.ci_e}</strong> <strong>{b.ci_v}</strong>, CNP <strong>{b.cnp}</strong>, cu mijloc de transport <strong>{b.trans}</strong>,</div>
      <div style={{ fontSize: 11, marginBottom: 4 }}>următoarele materiale deseuri:</div>
      <table style={tS}>
        <thead>
          <tr><th style={thP({ textAlign: "left" })}>Denumire deseu</th><th style={thP()}>Cod HG 856</th><th style={thP()}>U/M</th><th style={thP()}>Cant.(Kg)</th><th style={thP()}>Pret (Lei/Kg)</th><th style={thP()}>Valoare (Lei)</th></tr>
          <tr>{["1","2","","","","5=3x4"].map((h, i) => <td key={i} style={tdP({ fontSize: 10, background: "#f9f9f9" })}>{h}</td>)}</tr>
        </thead>
        <tbody>
          {b.produse.map((p, i) => { const v = parseSuma(p.cant) * parseSuma(p.pret); return (<tr key={i}><td style={tdP({ textAlign: "left" })}>{p.den.toUpperCase()}</td><td style={tdP()}>{p.cod}</td><td style={tdP()}>KG</td><td style={tdP()}>{p.cant || ""}</td><td style={tdP()}>{p.pret || ""}</td><td style={tdP()}>{v > 0 ? fmt(v) : ""}</td></tr>); })}
          {Array(Math.max(0, 5 - b.produse.length)).fill(0).map((_, i) => <tr key={"e" + i}><td style={{ ...tdP(), height: 18 }} colSpan={6}>&nbsp;</td></tr>)}
        </tbody>
      </table>
      <table style={{ ...tS, width: "55%", marginLeft: "auto" }}>
        <tbody>
          <tr><td style={{ border: "1px solid #000", padding: "3px 6px", fontWeight: "bold" }}>TOTAL</td><td style={{ border: "1px solid #000", padding: "3px 6px", textAlign: "right", fontWeight: "bold" }}>{fmt(tot)}</td></tr>
          <tr><td style={{ border: "1px solid #000", padding: "3px 6px" }}>Impozit pe venit 10%</td><td style={{ border: "1px solid #000", padding: "3px 6px", textAlign: "right" }}>{imp}</td></tr>
          <tr><td style={{ border: "1px solid #000", padding: "3px 6px" }}>Taxa mediu OUG 196/2005 2%</td><td style={{ border: "1px solid #000", padding: "3px 6px", textAlign: "right" }}>{fmt(tax)}</td></tr>
          <tr style={{ background: "#f0f0f0" }}><td style={{ border: "1px solid #000", padding: "3px 6px", fontWeight: "bold" }}>REST DE PLATA</td><td style={{ border: "1px solid #000", padding: "3px 6px", textAlign: "right", fontWeight: "bold", fontSize: 14 }}>{fmt(rest)}</td></tr>
        </tbody>
      </table>
      <div style={{ margin: "8px 0", fontSize: 11 }}>Se achita suma de <strong>{Math.round(rest)} Lei</strong>, adica (<em>{litere(Math.round(rest))} lei</em>) reprezentand contravaloarea deseurilor achizitionate cu chitanta nr. {b.nr}, sau la termen de maximum 3 zile lucratoare de la data prezentei, prin virament bancar in contul detinatorului nr. ______________________________, deschis la ______________________________.</div>
      <div style={{ fontSize: 10, margin: "6px 0", lineHeight: 1.6 }}>
        <p style={{ margin: "0 0 5px" }}>{b.sursa === "gospodarie" ? "Contributia" : "Impozitul pe venit de 10% si contributia"} de 2% la Administratia Fondului pentru Mediu (conf. Ordonantei de urgenta a Guvernului nr. 196/2005 privind Fondul pentru mediu, aprobata cu modificari si completari prin Legea nr. 105/2006, cu modificarile si completarile ulterioare) din contravaloarea deseurilor predate, {b.sursa === "gospodarie" ? "a fost retinuta" : "au fost retinute"} la sursa din valoarea bruta.</p>
        <p style={{ margin: "0 0 5px" }}>Imi exprim acordul cu privire la utilizarea si prelucrarea datelor mele cu caracter personal de catre societatea GREEN KRAFT S.R.L. Sunt informat de catre beneficiar- ca aceste date vor fi tratate confidential, in conformitate cu prevederile Regulamentului (UE) 2016/679 privind protectia persoanelor fizice in ceea ce priveste prelucrarea datelor cu caracter personal si privind libera circulatie a acestor date.</p>
        <p style={{ margin: "0" }}>Datele dumneavoastra personale sunt prelucrate de societatea GREEN KRAFT S.R.L. in conformitate cu Regulamentul (UE) 2016/679 privind protectia persoanelor fizice in ceea ce priveste prelucrarea datelor cu caracter personal si privind libera circulatie a acestor date in scopul completarii si transmiterii declaratiilor si raportarilor legale.</p>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 11 }}>
        <div style={{ textAlign: "center" }}><div>Am primit,</div><div style={{ marginTop: 6, width: 60, height: 60, border: "1px dashed #bbb", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#bbb", fontSize: 9, margin: "6px auto 0" }}>ștampilă</div></div>
        <div style={{ flex: 1, paddingLeft: 20 }}>
          <div style={{ fontWeight: "bold" }}>Detinator de deseuri-persoana fizica.</div>
          <div>1. Cunosc faptul ca falsul in declaratii constituie infractiune si se pedepseste conform Codului penal.</div>
          <div>2. Declar pe proprie raspundere ca deseurile pe care le predau provin din</div>
          <div style={{ paddingLeft: 14 }}>a) Gospodărie proprie [{b.sursa === "gospodarie" ? " X" : " "}]</div>
          <div style={{ paddingLeft: 14 }}>b) Alte surse [{b.sursa === "alte" ? " X" : " "}]</div>
          <div style={{ marginTop: 8 }}>Nume si prenume (detinator): <strong>{b.det}</strong></div>
          <div style={{ marginTop: 6 }}>Semnatura __________________</div>
        </div>
      </div>
    </div>
  );
}

// ── Formularul Anexa 3 (HTML) ─────────────────────────────────
// Un singur aranjament in pagina pentru Anexa 3, folosit si din sectiunea Anexa 3, si la printul din PV.
function anexa3Html(a3, liniiDoc, trInfo, expInfo, destInfo) {
  // la mai multe deseuri, fiecare rand are aceeasi inaltime in ambele coloane, ca greutatea sa stea in dreptul deseului
  const rand = "margin-top:4px;" + (liniiDoc.length > 1 ? "min-height:32px;" : "");
  const catTxt = liniiDoc.map((l) => "<div style=\"" + rand + "\">" + (l.categorie || "") + "</div>").join("");
  const kgTxt = liniiDoc.map((l) => "<div style=\"" + rand + "font-weight:bold;\">" + (!l.laDescarcare && l.kilograme != null ? fmt(l.kilograme) + " Kg" : "* se cantareste la descarcare") + "</div>").join("");
  const destRows = DESTINATII.map((d) =>
    "<div style=\"font-size:10px;\">" + d + " " + (a3.descriere_destinatie === d ? "\u25cf" : "\u25cb") + "</div>"
  ).join("");
  const trCuiRegCom = [a3.transportator_cui || trInfo.cui, trInfo.reg_com].filter(Boolean).join(", ");
  const expCuiRegCom = [a3.expeditor_cui || expInfo.cui, expInfo.reg_com].filter(Boolean).join(", ");
  const destCuiRegCom = [a3.destinatar_cui || destInfo.cui, destInfo.reg_com].filter(Boolean).join(", ");
  const trAdresa = a3.transportator_adresa || trInfo.adresa || "";
  const expAdresa = a3.expeditor_adresa || expInfo.adresa || "";
  const destAdresa = a3.destinatar_adresa || destInfo.adresa || "";
  const expAutMediu = a3.expeditor_aut_mediu || expInfo.aut_mediu || "";
  const expAutRevizuita = a3.expeditor_aut_revizuita || expInfo.aut_mediu_revizuita || "";
  const destAutMediu = a3.destinatar_aut_mediu || destInfo.aut_mediu || "";
  const destAutRevizuita = a3.destinatar_aut_revizuita || destInfo.aut_mediu_revizuita || "";
  // Randul Incarcare/Descarcare e acum despartit in 2 randuri reale de tabel (cu chenar intre ele, ca in
  // formularul fizic), asa ca fiecare celula isi ia inaltimea din propriul continut — pozitionarea absoluta
  // (folosita cand totul statea intr-un singur rand, inalt cat toata pagina) ar face continutul sa se
  // reverse peste randul urmator, pentru ca un element position:absolute nu-si mai calculeaza inaltimea
  // parintelui. Asezare normala, de sus in jos, cu spatiu moderat intre campuri.
  const cellFill = (groups) => "<div style=\"padding:6px;display:flex;flex-direction:column;gap:18px;\">" + groups.map((g) => "<div>" + g + "</div>").join("") + "</div>";

  const col1 = cellFill([
    "<div>Date de identificare:</div><div><strong>" + (a3.transportator || "") + "</strong></div>" + (trCuiRegCom ? "<div>" + trCuiRegCom + "</div>" : "") + (trAdresa ? "<div>" + trAdresa + "</div>" : ""),
    "<div>Date de identificare delegat</div><div>si nr. inmatriculare mijloc de transport</div>" + (a3.delegat_nume ? "<div><strong>" + a3.delegat_nume + "</strong></div>" : "") + (a3.delegat_ci ? "<div>CI " + a3.delegat_ci + "</div>" : "") + (a3.delegat_auto ? "<div><strong>" + a3.delegat_auto + "</strong></div>" : ""),
    "<div>Licenta de transport marfuri nepericuloase nr.</div><div>" + (a3.licenta || "nu e cazul") + "</div>",
    "<div>Data la care expira licenta de transport marfuri nepericuloase</div><div>" + (a3.licenta_expira || "") + "</div>",
    "<div>Semnatura</div>",
  ]);
  const col5a = cellFill([
    "<div style=\"text-align:center;font-weight:bold;\">INCARCAREA</div>" +
      "<div>Date de identificare expeditor</div>" +
      "<div style=\"font-weight:bold;font-style:italic;\">" + (a3.expeditor || "").toUpperCase() + "</div>" +
      (expCuiRegCom ? "<div>" + expCuiRegCom + "</div>" : "") +
      "<div>" + expAdresa + "</div>",
    "<div>Autorizatie de mediu nr. " + expAutMediu + "</div>" +
      "<div>Revizuita " + (expAutRevizuita || "") + "</div>",
    "<div>Data la care expira autorizatia de mediu</div>" +
      "<div>Viza anuala</div>",
    "<div style=\"text-align:center;\">Semnatura si stampila</div>",
  ]);
  const col5b = cellFill([
    "<div style=\"text-align:center;font-weight:bold;\">DESCARCAREA</div>" +
      "<div>Date identificare destinatar</div>" +
      "<div style=\"font-weight:bold;font-style:italic;\">" + (a3.destinatar || "").toUpperCase() + "</div>" +
      (destCuiRegCom ? "<div>" + destCuiRegCom + "</div>" : "") +
      "<div>" + destAdresa + "</div>",
    "<div>Autorizatie de mediu nr. " + destAutMediu + "</div>" +
      "<div>Revizuita " + (destAutRevizuita || "") + "</div>",
    "<div>Data la care expira autorizatia de mediu</div>" +
      "<div>Viza anuala</div>",
    "<div style=\"text-align:center;\">Semnatura si stampila</div>",
  ]);
  const html =
    "<div style=\"font-family:'Times New Roman',serif;font-size:12px;color:#000;background:#fff;\">" +
      "<div style=\"padding:10px 16px;width:100%;min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;\">" +
        "<div style=\"text-align:center;font-size:14px;font-weight:bold;text-decoration:underline;\">ANEXA Nr. 3</div>" +
        "<div style=\"text-align:center;font-weight:bold;text-decoration:underline;\">Formular de incarcare " + "\u2013" + " descarcare</div>" +
        "<div style=\"text-align:center;margin-bottom:14px;font-weight:bold;text-decoration:underline;\">deseuri nepericuloase</div>" +
        "<table style=\"width:100%;flex:1;border-collapse:collapse;border:1px solid #000;font-size:11px;table-layout:fixed;\">" +
          "<thead><tr><th colspan=\"5\" style=\"border:1px solid #000;padding:4px 6px;text-align:left;font-weight:normal;\">Serie si numar &nbsp;&nbsp;&nbsp; " + (a3.serie || "") + " &nbsp;&nbsp;&nbsp; " + a3.numar + "</th></tr>" +
          "<tr style=\"background:#fff;\">" +
            "<th style=\"border:1px solid #000;padding:6px;width:29%;\">Date de identificare transportator</th>" +
            "<th style=\"border:1px solid #000;padding:6px;width:11%;\">Data</th>" +
            "<th style=\"border:1px solid #000;padding:6px;width:15%;\">Caracteristici deseuri</th>" +
            "<th style=\"border:1px solid #000;padding:6px;width:9%;\">Cantitate</th>" +
            "<th style=\"border:1px solid #000;padding:6px;width:36%;\">Date privind punctul de lucru*) unde se efectueaza:</th>" +
          "</tr></thead>" +
          "<tbody>" +
            "<tr>" +
              "<td rowspan=\"2\" style=\"border:1px solid #000;vertical-align:top;line-height:1.6;\">" + col1 + "</td>" +
              "<td style=\"border:1px solid #000;padding:6px;vertical-align:top;\"><div>Incarcare</div><div style=\"margin-top:4px;\"><strong>" + (a3.data_incarcare || "") + "</strong></div></td>" +
              "<td style=\"border:1px solid #000;padding:6px;vertical-align:top;line-height:1.4;\"><div style=\"font-size:10px;\">Categorii deseuri</div>" + catTxt + "</td>" +
              "<td style=\"border:1px solid #000;padding:6px;vertical-align:top;text-align:center;line-height:1.4;\"><div style=\"font-size:10px;\">Kilograme</div>" + kgTxt + "</td>" +
              "<td style=\"border:1px solid #000;vertical-align:top;line-height:1.6;\">" + col5a + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style=\"border:1px solid #000;padding:6px;vertical-align:top;\"><div>Descarcare</div><div style=\"margin-top:4px;\"><strong>" + (a3.data_descarcare || "") + "</strong></div></td>" +
              "<td style=\"border:1px solid #000;padding:6px;vertical-align:top;line-height:1.4;\"><div style=\"font-size:10px;\">Categorii deseuri</div>" + catTxt + "<div style=\"margin-top:14px;font-weight:bold;\">Descriere destinatie:</div>" + destRows + "</td>" +
              "<td style=\"border:1px solid #000;\"></td>" +
              "<td style=\"border:1px solid #000;vertical-align:top;line-height:1.6;\">" + col5b + "</td>" +
            "</tr>" +
          "</tbody>" +
        "</table>" +
      "</div>" +
    "</div>";
  return html;
}

// Bifa „se cântărește la descărcare”: în editor e pv._laDesc, iar la salvare se păstrează pe materiale
// (coloana existentă), deci nu e nevoie de o coloană nouă în baza de date.
const cantarireLaDescarcare = (pv) => !!(pv._laDesc || (pv.materiale || []).some((m) => m.la_descarcare));

// Pagina a doua a unui PV: aceleasi date, asezate exact ca in sectiunea Anexa 3.
function anexa3DinPV(pv) {
  // textele ajung direct in HTML, deci caracterele speciale trebuie neutralizate
  const t = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const gk = "GREEN KRAFT S.R.L.";
  const a3 = {
    serie: t(pv.serie), numar: t(pv.nr_anexa),
    transportator: gk, delegat_nume: t(pv.delegat), delegat_auto: t(pv.nr_masina),
    licenta: t(pv.licenta), licenta_expira: t(pv.licenta_exp),
    data_incarcare: t(pv.data), data_descarcare: t(pv.data), descriere_destinatie: pv.destinatie,
    expeditor: t(pv.client_denumire), expeditor_cui: t(pv.client_cui),
    expeditor_adresa: t(pv.adresa_incarcare || pv.client_adresa), expeditor_aut_mediu: t(pv.client_autorizatie),
    destinatar: gk,
  };
  const laDescarcare = cantarireLaDescarcare(pv);
  const linii = (pv.materiale || []).filter((m) => m.den).map((m) => ({ categorie: t(m.den), kilograme: m.cant ? parseSuma(m.cant) : null, laDescarcare }));
  return anexa3Html(a3, linii, GREEN_KRAFT_IDENTITATE, { reg_com: t(pv.client_reg_com) }, GREEN_KRAFT_IDENTITATE);
}

// ── PV Print (2 pages) ────────────────────────────────────────
function PVPrint({ pv }) {
  const tS = { width: "100%", borderCollapse: "collapse", fontSize: 11 };
  const pageBreak = { pageBreakAfter: "always", breakAfter: "page" };
  return (
    <div style={{ fontFamily: "Times New Roman,serif", fontSize: 11, color: "#000", background: "#fff" }}>
      {/* PAGE 1 — Proces Verbal */}
      <div style={{ padding: "49px 59px", maxWidth: 800, margin: "0 auto", ...pageBreak }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 16, fontWeight: "bold" }}>PROCES VERBAL DE PREDARE –PRIMIRE</div>
          <div style={{ fontSize: 13, fontWeight: "bold", marginTop: 5 }}>Serie {pv.serie} nr. {pv.nr_pv} din data: {pv.data}</div>
        </div>
        <div style={{ marginBottom: 12, lineHeight: 1.6 }}>Incheiat intre:</div>
        <div style={{ marginBottom: 12, lineHeight: 1.6 }}>
          <strong>Societatea GREENKRAFT S.R.L.</strong> cu sediul in Soseaua de centura dreapta 18A, Afumați, inregistrata la Registrul Comertului sub nr. J23/2426/2016, CUI 36191378, reprezentata legal prin Catalin Zica, in calitate de <strong>COLECTOR/PRESTATOR</strong>,
        </div>
        <div style={{ textAlign: "center", margin: "8px 0" }}>și</div>
        <div style={{ marginBottom: 12, lineHeight: 1.6 }}>
          <strong>Societatea {pv.client_denumire?.toUpperCase()}</strong>, cu sediul social în {pv.client_adresa}, Judetul {pv.client_judet}, având Cod fiscal {pv.client_cui}, înregistrată la Oficiul National al Registrului Comertului sub nr. {pv.client_reg_com}, reprezentată de {pv.client_reprezentant || "_____"}, în calitate de <strong>BENEFICIAR</strong>,
        </div>
        <div style={{ marginBottom: 6 }}>Am procedat la predarea, respectiv la primirea urmatoarelor categorii de deseuri de ambalaje:</div>
        <div style={{ fontWeight: "bold", marginBottom: 4, paddingLeft: 10 }}>Denumire</div>
        <table style={tS}>
          <tbody>
            {pv.materiale?.filter(m => m.den).map((m, i) => (
              <tr key={i}>
                <td style={{ padding: "3px 8px", borderBottom: "1px dotted #999" }}>{m.den}</td>
                <td style={{ padding: "3px 8px", borderBottom: "1px dotted #999", textAlign: "right", whiteSpace: "nowrap" }}>{!m.cant && cantarireLaDescarcare(pv) ? "se cantareste la descarcare" : `${m.cant || 0} kg`}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ margin: "16px 0", fontSize: 11 }}>Deseurile de ambalaje din prezentul proces verbal au fost predate cu titlu gratuit (nu se factureaza), in vederea colectarii si reciclarii /valorificarii.</div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40, fontSize: 11 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "bold" }}>Am predat,</div>
            <div style={{ fontWeight: "bold" }}>{pv.client_denumire?.toUpperCase()}</div>
            <div style={{ fontSize: 10, marginTop: 30 }}>(stampila si semnatura)</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontWeight: "bold" }}>Am primit,</div>
            <div style={{ fontWeight: "bold" }}>GREENKRAFT SRL</div>
            <div style={{ fontSize: 10, marginTop: 30 }}>(stampila si semnatura)</div>
          </div>
        </div>
      </div>

      {/* PAGE 2 — Anexa 3, cu acelasi aranjament ca in sectiunea Anexa 3 */}
      <div dangerouslySetInnerHTML={{ __html: anexa3DinPV(pv) }} />
    </div>
  );
}

// ── Supabase realtime helper ──────────────────────────────────
// Campurile modificate care inca nu s-au salvat in baza de date. Datele venite de la
// server nu au voie sa le suprascrie — altfel ce ai scris in ultima secunda dispare
// sau se amesteca, pentru ca raspunsul serverului e mai vechi decat ce tastezi acum.
const editariInCurs = new Map(); // "tabela:id:camp" -> valoare

const pastreazaEditariRand = (tabela, rand) => {
  if (!editariInCurs.size || !rand || rand.id == null) return rand;
  const prefix = `${tabela}:${rand.id}:`;
  let out = rand;
  editariInCurs.forEach((val, cheie) => {
    if (!cheie.startsWith(prefix)) return;
    if (out === rand) out = { ...rand };
    out[cheie.slice(prefix.length)] = val;
  });
  return out;
};
const pastreazaEditarile = (tabela, randuri) =>
  editariInCurs.size ? randuri.map((r) => pastreazaEditariRand(tabela, r)) : randuri;

// Doua randuri care arata la fel. Daca schimbarea primita e deja pe ecran (cazul
// obisnuit: propria ta salvare, care s-a aplicat local inainte sa plece la server),
// pastram acelasi obiect si React nu mai redeseneaza nimic.
const acelasiRand = (a, b) => {
  if (a === b) return true;
  if (!a || !b) return false;
  const chei = Object.keys(b);
  if (Object.keys(a).length !== chei.length) return false;
  return chei.every((k) => {
    if (a[k] === b[k]) return true;
    if (a[k] && b[k] && typeof a[k] === "object" && typeof b[k] === "object") {
      return JSON.stringify(a[k]) === JSON.stringify(b[k]);
    }
    return false;
  });
};

function useSupaTable(tableName, setFn) {
  useEffect(() => {
    let activ = true;
    // Baza de date trimite maxim 1000 de randuri odata. Fara paginare, un tabel peste 1000 de randuri (acum tichetele de cantar)
    // pierdea la reincarcarea paginii exact cele mai noi randuri: dispareau tichete, iar numerotarea se repeta.
    const PAGINA = 1000;
    const refetch = async () => {
      const toate = [];
      for (let de = 0; de < 200000; de += PAGINA) {
        let { data, error } = await sb.from(tableName).select("*").order("created_at", { ascending: true }).order("id", { ascending: true }).range(de, de + PAGINA - 1);
        if (error) ({ data, error } = await sb.from(tableName).select("*").order("created_at", { ascending: true }).range(de, de + PAGINA - 1)); // tabel fara coloana id
        if (error || !data) return; // la eroare pastram ce era deja pe ecran
        toate.push(...data);
        if (data.length < PAGINA) break;
      }
      if (activ) setFn(pastreazaEditarile(tableName, toate));
    };
    refetch();
    // O schimbare venita prin realtime se aplica DOAR pe randul ei. Inainte reincarcam
    // toata tabela la fiecare modificare, deci orice salvare (inclusiv a ta, in timp ce
    // scriai) inlocuia tot ce era pe ecran si redesena intreaga pagina.
    const ch = sb.channel(`${tableName}-rt`)
      .on("postgres_changes", { event: "*", schema: "public", table: tableName }, (payload) => {
        if (!activ) return;
        const { eventType } = payload;
        const nou = payload.new, vechi = payload.old;
        if (eventType === "DELETE") {
          if (vechi?.id == null) { refetch(); return; }
          setFn((p) => p.filter((r) => String(r.id) !== String(vechi.id)));
          return;
        }
        if (!nou || nou.id == null) { refetch(); return; }
        setFn((p) => {
          const i = p.findIndex((r) => String(r.id) === String(nou.id));
          if (i < 0) {
            // randul nou se aseaza la locul lui dupa created_at, ca sa fie aceeasi
            // ordine ca atunci cand se reincarca toata tabela
            const adaugat = pastreazaEditariRand(tableName, nou);
            const poz = p.findIndex((r) => String(r.created_at) > String(adaugat.created_at));
            return poz < 0 ? [...p, adaugat] : [...p.slice(0, poz), adaugat, ...p.slice(poz)];
          }
          const actualizat = pastreazaEditariRand(tableName, { ...p[i], ...nou });
          if (acelasiRand(p[i], actualizat)) return p; // nimic nou pe ecran
          const n = [...p];
          n[i] = actualizat;
          return n;
        });
      })
      .subscribe();
    // la revenirea pe pagina reluam tot, in caz ca s-au pierdut mesaje cat am fost plecati
    const onFocus = () => refetch();
    const onVisibility = () => { if (document.visibilityState === "visible") refetch(); };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      activ = false;
      sb.removeChannel(ch);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
}

// Campurile care au text netrimis inca. Se golesc inainte de orice apasare de pe
// pagina, ca un buton apasat imediat dupa scris sa lucreze cu ce ai tastat, nu cu
// valoarea dinainte. pointerdown/keydown se petrec inaintea lui click.
const campuriDeTrimis = new Set();
const trimiteCampurile = () => campuriDeTrimis.forEach((f) => f());
if (typeof document !== "undefined") {
  document.addEventListener("pointerdown", trimiteCampurile, true);
  document.addEventListener("mousedown", trimiteCampurile, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === "Tab") trimiteCampurile(); }, true);
}

// Arata ca o modificare s-a salvat. Dispare singur dupa cateva secunde, ca sa nu
// stea permanent pe ecran, dar ramane destul cat sa-l vezi.
function SemnSalvare({ inCurs, la }) {
  const [acum, setAcum] = useState(Date.now());
  useEffect(() => {
    if (!la) return;
    const t = setTimeout(() => setAcum(Date.now()), 2600);
    setAcum(Date.now());
    return () => clearTimeout(t);
  }, [la]);
  const proaspat = la && acum - la < 2500;
  if (!inCurs && !proaspat) return null;
  return (
    <div title={inCurs ? "Se salvează în baza de date" : "Toate modificările sunt salvate"} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.15)", borderRadius: 6, padding: "4px 10px", fontSize: 11, whiteSpace: "nowrap" }}>
      <span>{inCurs ? "⏳" : "✔"}</span>
      <span>{inCurs ? "Se salvează…" : "Salvat"}</span>
    </div>
  );
}

// Cine a adaugat inregistrarea — o linie mica sub data, ca sa nu ocupe o coloana
// proprie in fiecare tabel.
function AdaugatDe({ nume }) {
  if (!nume) return null;
  return (
    <div title={"Adăugat de " + nume} style={{ fontSize: 9, color: "#9e9e9e", textAlign: "center", marginTop: 1, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
      👤 {nume}
    </div>
  );
}

// Input care nu redeseneaza toata aplicatia la fiecare tasta: cat timp scrii in el isi
// tine singur textul, iar starea aplicatiei (si salvarea) se actualizeaza la scurt timp
// dupa ce te-ai oprit, sau cand iesi din camp. Primeste si trimite exact ca un <input>.
function FastInput({ value, onChange, delay = 200, onFocus, onBlur, ...rest }) {
  const [local, setLocal] = useState(value ?? "");
  const scrie = useRef(false);
  const timer = useRef(null);
  const trimiteRef = useRef(onChange);
  trimiteRef.current = onChange;

  // valoarea din afara se preia doar cand nu ai cursorul in camp
  useEffect(() => { if (!scrie.current) setLocal(value ?? ""); }, [value]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const propaga = (v) => trimiteRef.current?.({ target: { value: v } });

  // Daca scrii si apesi imediat pe un buton (Salveaza, Închide tichet...), apasarea
  // nu are voie sa prinda valoarea veche. Inainte de orice clic sau Enter de pe
  // pagina, campul isi trimite textul mai departe pe loc.
  const trimiteAcum = useRef(null);
  trimiteAcum.current = () => {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    propaga(local);
  };
  useEffect(() => {
    const f = () => trimiteAcum.current?.();
    campuriDeTrimis.add(f);
    return () => { campuriDeTrimis.delete(f); };
  }, []);

  return (
    <input
      {...rest}
      value={local}
      onChange={(e) => {
        const v = e.target.value;
        setLocal(v);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => { timer.current = null; propaga(v); }, delay);
      }}
      onFocus={(e) => { scrie.current = true; onFocus?.(e); }}
      onBlur={(e) => {
        scrie.current = false;
        clearTimeout(timer.current);
        timer.current = null;
        // comparatie slaba: campurile numerice se intorc ca numar (100), nu ca text ("100"),
        // si n-are rost sa mai salvam o data aceeasi valoare la iesirea din camp
        if (String(local) !== String(value ?? "")) propaga(local);
        onBlur?.(e);
      }}
    />
  );
}

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const printRef = useRef();
  const regPrintRef = useRef();
  const scanInputRef = useRef();
  const avizInputRef = useRef();
  const pvPrintRef = useRef();
  const debounce = useRef({});
  const auditFlushing = useRef(false);
  // Valoarea de DINAINTE a unui camp, retinuta la prima modificare dintr-o serie (se scrie litera cu litera, deci
  // salvarea are loc de mai multe ori) ca Istoricul sa arate "vechi → nou", nu doar valoarea noua.
  const inainteDeSalvare = useRef({});
  // Salvarea e tacuta si intarziata, deci fara un semn nu stii daca a prins.
  const [salvariInCurs, setSalvariInCurs] = useState(0);
  const [salvatLa, setSalvatLa] = useState(0);

  // Debounced save to Supabase
  const dbSave = (table, id, changes, before = null) => {
    if (!id) return;
    const key = `${table}-${id}`;
    if (before) Object.entries(before).forEach(([camp, val]) => {
      const k = `${table}:${id}:${camp}`;
      if (!(k in inainteDeSalvare.current)) inainteDeSalvare.current[k] = val ?? "";
    });
    // Marchez campul ca nesalvat inca, ca datele venite de la server sa nu-l suprascrie
    // cat timp mai scriu in el. Se sterge dupa ce salvarea a ajuns efectiv in baza.
    Object.entries(changes).forEach(([camp, val]) => editariInCurs.set(`${table}:${id}:${camp}`, val));
    clearTimeout(debounce.current[key]);
    debounce.current[key] = setTimeout(async () => {
      setSalvariInCurs((n) => n + 1);
      const { error } = await sb.from(table).update(changes).eq("id", id);
      setSalvariInCurs((n) => Math.max(0, n - 1));
      if (!error) setSalvatLa(Date.now());
      if (error && table === "livrari" && /apartine|suma_achitata/.test(error.message) && !window.__alertaColLivrari) {
        window.__alertaColLivrari = true;
        alert("Lipsesc coloanele noi din tabelul livrari, deci ce ai scris NU se salvează." + String.fromCharCode(10, 10) + "Deschide Supabase → SQL Editor și rulează o singură dată:" + String.fromCharCode(10, 10) + "alter table livrari add column if not exists apartine text not null default '';" + String.fromCharCode(10) + "alter table livrari add column if not exists suma_achitata text not null default '';");
      }
      Object.entries(changes).forEach(([camp, val]) => {
        const k = `${table}:${id}:${camp}`;
        // daca intre timp ai mai scris, valoarea noua e alta — o las marcata ca nesalvata
        if (editariInCurs.get(k) === val) editariInCurs.delete(k);
      });
      if (!error) {
        const inainte = {};
        Object.keys(changes).forEach((camp) => {
          const k = `${table}:${id}:${camp}`;
          if (k in inainteDeSalvare.current) { inainte[camp] = inainteDeSalvare.current[k]; delete inainteDeSalvare.current[k]; }
        });
        logAction("update", table, id, Object.keys(inainte).length ? { ...changes, _inainte: inainte } : changes);
      }
    }, 700);
  };

  // ── UI state ─────────────────────────────────────────────
  const [tab, setTab] = useState("dashboard");
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      if (localStorage.getItem("sessionVersion") !== SESSION_VERSION) {
        localStorage.removeItem("currentUser");
        localStorage.setItem("sessionVersion", SESSION_VERSION);
        return "";
      }
    } catch (e) {}
    return localStorage.getItem("currentUser") || "";
  });
  // Login (nume + parolă) — parola se verifică doar o dată; dupa aceea currentUser
  // ramane in localStorage si nu mai e ceruta din nou pe acel telefon/calculator.
  const [loginPendingUser, setLoginPendingUser] = useState(null);
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [backupLoading, setBackupLoading] = useState(false);
  const [auditLog, setAuditLog] = useState([]);
  // Cine a adăugat fiecare înregistrare. Îl luăm din istoric, care reține deja
  // utilizatorul la fiecare adăugare — altfel ar trebui o coloană nouă în fiecare
  // tabel. Înregistrările făcute înainte să existe istoricul rămân fără autor.
  const [adaugatDeMap, setAdaugatDeMap] = useState({});
  // Achizițiile și vânzările create automat la închiderea unui tichet de cântar nu trec
  // prin „+ Adaugă", deci nu lasă urmă în istoric — pentru ele luăm operatorul tichetului.
  const autor = (tabela, rand) => {
    if (!rand) return "";
    const dinIstoric = adaugatDeMap[`${tabela}:${rand.id}`];
    if (dinIstoric) return dinIstoric;
    if (tabela === "colectari") {
      const t = rand.tichet_id && ticheteList.find((x) => String(x.id) === String(rand.tichet_id));
      return (t && t.operator) || rand.agent || "";
    }
    if (tabela === "livrari") {
      // vânzarea din tichet nu reține id-ul lui; legătura se face prin aviz
      const t = rand.nr && ticheteList.find((x) => x.aviz && x.aviz === rand.nr);
      return (t && t.operator) || "";
    }
    return "";
  };
  const [showAutMediu, setShowAutMediu] = useState(false);
  // ── Cantar (Dini Argeo via Web Serial) ────────────────────
  const [scalePort, setScalePort] = useState(null);
  const [scaleReading, setScaleReading] = useState(null);
  const [scaleRawLine, setScaleRawLine] = useState("");
  const [scaleError, setScaleError] = useState("");
  const scaleReaderRef = useRef(null);
  const scaleActiveRef = useRef(false);
  const lastReadingRef = useRef(null);
  const [cantarLiveRows, setCantarLiveRows] = useState([]);
  const [, setLiveTick] = useState(0);
  const lastPushRef = useRef({ key: "", t: 0 });
  const [printQueue, setPrintQueue] = useState([]);
  const [printServer, setPrintServer] = useState(() => localStorage.getItem("gk_print_server") === "1");
  const printedJobsRef = useRef(new Set());

  const parseScaleLine = (line) => {
    if (!line || !line.trim()) return null;
    const upper = line.toUpperCase();
    let stable = !/\bUS\b/.test(upper);
    if (/\bOL\b/.test(upper)) return { value: 0, stable: false, overload: true, raw: line };

    // METHOD 1: Dini Argeo comma format: "1,ST,-3560,PT 3560," or "ST,GS,0.000"
    // The weight follows a status keyword (ST/US/GS/NT)
    const stMatch = line.match(/\b(ST|US|GS|NT)\b[,\s]*([+-]?\s*\d+(?:[.,]\d+)?)/i);
    if (stMatch) {
      const val = parseSuma(stMatch[2].replace(/\s+/g, "").replace(",", "."));
      if (!isNaN(val)) return { value: val, stable, raw: line };
    }

    // METHOD 2: number followed by "kg"
    let m = line.match(/([+-]?\s*\d+(?:[.,]\d+)?)\s*kg/i);
    if (m) {
      const val = parseSuma(m[1].replace(/\s+/g, "").replace(",", "."));
      if (!isNaN(val)) return { value: val, stable, raw: line };
    }

    // METHOD 3: any number with decimal
    m = line.match(/([+-]?\d+[.,]\d+)/);
    if (m) {
      const val = parseSuma(m[1].replace(",", "."));
      if (!isNaN(val)) return { value: val, stable, raw: line };
    }

    return null;
  };

  // Publica greutatea in Supabase (pentru telefoanele care nu au cantarul conectat). Deduplicat: aceeasi valoare cel mult o data la 10s.
  const publicaCantar = (r) => {
    if (!r) return;
    const key = `${r.value}|${r.stable}`;
    const now = Date.now();
    if (lastPushRef.current.key === key && now - lastPushRef.current.t < 10000) return;
    lastPushRef.current = { key, t: now };
    sb.from("cantar_live").upsert({ id: 1, value: r.value, stable: !!r.stable, updated_at: new Date().toISOString() }).then(() => {});
  };
  const startScaleReader = async (port) => {
    const decoder = new TextDecoder();
    let buffer = "";
    scaleActiveRef.current = true;
    while (port.readable && scaleActiveRef.current) {
      let reader;
      try {
        reader = port.readable.getReader();
        scaleReaderRef.current = reader;
        while (scaleActiveRef.current) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value);
          const lines = buffer.split(/[\r\n]+/);
          if (lines.length > 1) {
            for (let i = 0; i < lines.length - 1; i++) {
              const raw = lines[i].trim();
              const parsed = parseScaleLine(lines[i]);
              // Actualizam state-ul DOAR cand valoarea/stabilitatea se schimba efectiv,
              // altfel cantarul (care transmite continuu) redeseneaza aplicatia de mai
              // multe ori pe secunda si blocheaza lucrul in celelalte sectiuni.
              // Publicam si direct din fluxul cantarului, nu doar din cronometrul de mai jos: cand fereastra de pe PC e minimizata,
              // browserul incetineste cronometrele (la ~1/minut), iar telefonul vedea greutatea ca "veche". Max. o data la 1,5s.
              if (parsed && Date.now() - lastPushRef.current.t >= 1500) publicaCantar(parsed);
              if (parsed && (!lastReadingRef.current || lastReadingRef.current.value !== parsed.value || lastReadingRef.current.stable !== parsed.stable || lastReadingRef.current.overload !== parsed.overload)) {
                lastReadingRef.current = parsed;
                if (raw) setScaleRawLine(raw);
                setScaleReading(parsed);
              }
            }
            buffer = lines[lines.length - 1];
          }
        }
      } catch (e) {
        if (e.name !== "AbortError" && !scaleActiveRef.current) break;
      } finally {
        try { if (reader) reader.releaseLock(); } catch (e) {}
      }
      if (!scaleActiveRef.current) break;
    }
  };

  const connectScale = async () => {
    setScaleError("");
    try {
      if (!navigator.serial) {
        setScaleError("Browser-ul nu suportă cantar. Folosește Chrome sau Edge.");
        alert("Browser-ul nu suportă cantar. Folosește Chrome sau Edge.");
        return;
      }
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 9600, dataBits: 8, stopBits: 1, parity: "none" });
      setScalePort(port);
      startScaleReader(port);
      localStorage.setItem("scaleAutoConnect", "1");
    } catch (e) {
      if (e.name !== "NotFoundError") {
        setScaleError("Eroare: " + e.message);
        alert("Eroare conectare cantar: " + e.message);
      }
    }
  };

  // Non-blocking disconnect - UI updates immediately, cleanup happens async
  const disconnectScale = () => {
    const port = scalePort;
    const reader = scaleReaderRef.current;
    scaleActiveRef.current = false;
    scaleReaderRef.current = null;
    setScalePort(null);
    setScaleReading(null);
    setScaleRawLine("");
    lastReadingRef.current = null;
    localStorage.removeItem("scaleAutoConnect");
    // Cleanup in background, don't await
    (async () => {
      try { if (reader) await reader.cancel(); } catch (e) {}
      try { if (port) await port.close(); } catch (e) {}
    })();
  };

  // Auto-reconnect on page load if previously connected
  useEffect(() => {
    if (!navigator.serial || !localStorage.getItem("scaleAutoConnect")) return;
    (async () => {
      try {
        const ports = await navigator.serial.getPorts();
        if (ports.length > 0) {
          const port = ports[0];
          await port.open({ baudRate: 9600, dataBits: 8, stopBits: 1, parity: "none" });
          setScalePort(port);
          startScaleReader(port);
        }
      } catch (e) { console.warn("Scale auto-connect failed:", e); }
    })();
  }, []);

  const useScaleWeight = (callback) => {
    if (!scalePort) { alert("Cantarul nu e conectat. Click pe ⚖️ în header."); return; }
    if (!scaleReading) { alert("Aștept date de la cantar..."); return; }
    if (scaleReading.overload) { alert("Suprasarcină!"); return; }
    if (!scaleReading.stable) {
      if (!window.confirm(`Cântărire instabilă (${scaleReading.value} kg). Folosești această valoare?`)) return;
    }
    callback(scaleReading.value);
  };

  // ── Cantar Live Bridge: PC-ul cu cantarul publica greutatea in Supabase ──
  const scaleReadingRef = useRef(null);
  scaleReadingRef.current = scaleReading;
  useEffect(() => {
    if (!scalePort) return;
    const iv = setInterval(() => {
      // publicam la schimbare de valoare, dar minim o data la 10s (heartbeat ca sa ramana "fresh")
      publicaCantar(scaleReadingRef.current);
    }, 1500);
    return () => clearInterval(iv);
  }, [scalePort]);

  // Tick pentru verificarea prospetimii (doar cand suntem in tab-ul cantar)
  useEffect(() => {
    if (tab !== "cantar") return;
    const iv = setInterval(() => setLiveTick((t) => t + 1), 4000);
    return () => clearInterval(iv);
  }, [tab]);

  // "Proaspat" = am primit o actualizare in ultimele 30s. Ora de pe PC si ora telefonului pot diferi cu zeci de secunde, deci
  // nu ne bazam doar pe diferenta dintre ceasuri: notam si CAND am vazut noi ultima schimbare a lui updated_at (ceasul propriu).
  const liveVazutRef = useRef({ ua: null, t: 0, schimbata: false });
  const cantarLive = (() => {
    const r = cantarLiveRows[0];
    if (!r || !r.updated_at) return null;
    const v = liveVazutRef.current;
    if (v.ua !== r.updated_at) liveVazutRef.current = { ua: r.updated_at, t: Date.now(), schimbata: v.ua !== null };
    const dupaCeas = Date.now() - new Date(r.updated_at).getTime();
    const dupaPrimire = Date.now() - liveVazutRef.current.t;
    const fresh = dupaCeas < 30000 || (liveVazutRef.current.schimbata && dupaPrimire < 30000);
    return { value: r.value, stable: r.stable, age: liveVazutRef.current.schimbata ? Math.min(dupaCeas, dupaPrimire) : dupaCeas, fresh };
  })();

  const useLiveWeight = (callback) => {
    if (!cantarLive) { alert("Nu există date de la cântar."); return; }
    if (!cantarLive.fresh) { alert(`Datele de la cântar sunt vechi (${Math.round(cantarLive.age / 1000)}s). Verifică dacă aplicația e deschisă pe calculatorul cu cântarul și că fereastra nu e închisă.`); return; }
    if (!cantarLive.stable) {
      if (!window.confirm(`Cântărire instabilă (${cantarLive.value} kg). Folosești această valoare?`)) return;
    }
    callback(cantarLive.value);
  };
  // Un camp (FastInput) cu cursorul in el nu primeste valori de la un buton; pe telefon, apasarea unui buton nu-l scoate singura din
  // camp (ca pe calculator). Iesim noi din camp inainte de a pune valoarea, altfel greutatea din cantar nu apare / se pierde.
  const aplicaLaCamp = (fn) => { try { document.activeElement?.blur?.(); } catch (e) {} fn(); };
  // ── Helper: confirmation dialog for deletes ──────────────
  const confirmDel = (what) => window.confirm(`⚠️ Sigur vrei să ștergi ${what}?\n\nAcțiunea NU poate fi anulată.`);
  // ── Helper: caută o firmă după CUI la ANAF și completează un câmp ──
  const searchAnafInto = async (setter) => {
    const cui = window.prompt("Introdu CUI-ul firmei (fără RO):");
    if (!cui || !cui.trim()) return;
    try {
      const d = await lookupAnaf(cui);
      if (!window.confirm(`Firmă găsită la ANAF:\n\n${d.denumire}\n${d.adresa || ""}\n\nCompletez câmpul cu această denumire?`)) return;
      setter(d.denumire);
    } catch (e) {
      alert("Eroare: " + e.message);
    }
  };
  // ── Helper: audit log ─────────────────────────────────────
  // Istoricul trebuie sa nu piarda nimic: daca inserarea esueaza (retea picata, server), randul se pastreaza
  // in localStorage si se retrimite la urmatoarea actiune / la urmatoarea deschidere a aplicatiei, cu ora originala.
  const flushAuditQueue = async () => {
    if (auditFlushing.current) return;
    let q = [];
    try { q = JSON.parse(localStorage.getItem("auditQueue") || "[]"); } catch (e) { q = []; }
    if (!q.length) return;
    auditFlushing.current = true;
    try {
      const { error } = await sb.from("audit_log").insert(q);
      if (!error) { try { localStorage.removeItem("auditQueue"); } catch (e) {} }
    } catch (e) { /* ramane in coada */ } finally { auditFlushing.current = false; }
  };
  const logAction = async (action, entity, entityId, details = null) => {
    const row = {
      user_name: currentUser || "Anonim",
      action, entity,
      entity_id: String(entityId || ""),
      details
    };
    try {
      const { error } = await sb.from("audit_log").insert(row);
      if (error) throw error;
      flushAuditQueue();
    } catch (e) {
      console.warn("Audit log failed, retinut local pentru retrimitere:", e);
      try {
        const q = JSON.parse(localStorage.getItem("auditQueue") || "[]");
        q.push({ ...row, created_at: new Date().toISOString() });
        localStorage.setItem("auditQueue", JSON.stringify(q));
      } catch (e2) { /* localStorage indisponibil */ }
    }
  };
  useEffect(() => { flushAuditQueue(); }, []);
  // ── Helper: backup all data ───────────────────────────────
  // ── Task-uri functions ──
  const addTask = async (text, scadenta = "", prioritate = "normal") => {
    if (!text || !text.trim()) return;
    try {
      const { error } = await sb.from("taskuri").insert({ text: text.trim(), scadenta, prioritate, done: false, creat_de: currentUser });
      if (error) alert("Eroare: " + error.message);
      else logAction("add", "taskuri", "", { text: text.trim() });
    } catch (e) { alert("Eroare: " + e.message); }
  };
  const toggleTask = async (id, done) => {
    try { await sb.from("taskuri").update({ done: !done }).eq("id", id); logAction("update", "taskuri", id, { done: !done }); } catch (e) {}
  };
  const updTask = (id, field, value) => {
    setTaskuri((p) => p.map((t) => (t.id === id ? { ...t, [field]: value } : t)));
    const key = `task-${id}`;
    clearTimeout(debounce.current[key]);
    debounce.current[key] = setTimeout(async () => {
      try { await sb.from("taskuri").update({ [field]: value }).eq("id", id); logAction("update", "taskuri", id, { [field]: value }); } catch (e) {}
    }, 600);
  };
  const delTask = async (id) => {
    const t = taskuri.find((x) => x.id === id);
    try { await sb.from("taskuri").delete().eq("id", id); logAction("delete", "taskuri", id, t ? { text: t.text } : null); } catch (e) {}
  };

  const generateBackup = async () => {
    setBackupLoading(true);
    try {
      const tables = ['registru', 'procese_verbale', 'cheltuieli', 'colectari', 'livrari', 'datorii', 'avansuri', 'contracte', 'auto_vehicule', 'auto_documente', 'fractii_tratare', 'furnizori_pf', 'furnizori_pj', 'salariati', 'stoc_manual', 'parole', 'declaratii', 'audit_log'];
      const backup = { version: 1, app: "greenkraft-app", timestamp: new Date().toISOString(), generated_by: currentUser || "Anonim" };
      for (const t of tables) {
        try { const { data } = await sb.from(t).select("*"); backup[t] = data || []; }
        catch (e) { backup[t] = { error: e.message }; }
      }
      const json = JSON.stringify(backup, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      const ts = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-');
      link.download = `backup_greenkraft_${ts}.json`;
      link.click();
      await logAction("backup", "system", "", { tables: tables.length });
    } catch (e) { alert("Eroare backup: " + e.message); }
    setBackupLoading(false);
  };
  // Ctrl+K deschide căutarea de oriunde; Escape o închide.
  useEffect(() => {
    const t = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCautareDeschisa(true); }
      else if (e.key === "Escape") setCautareDeschisa(false);
    };
    window.addEventListener("keydown", t);
    return () => window.removeEventListener("keydown", t);
  }, []);
  // Ecranele lasate deschise zile intregi ruleaza versiunea veche pana se reincarca pagina. Din 2 in 2 minute si cand
  // revii pe fila, comparam fisierul JS incarcat cu cel de pe server; daca difera, apare butonul "Versiune noua".
  // Nu reincarcam singuri, ca sa nu pierdem ce se scrie in acel moment.
  const [versiuneNoua, setVersiuneNoua] = useState(false);
  useEffect(() => {
    const verifica = async () => {
      try {
        const curent = (Array.from(document.scripts).map((s) => s.src).join(" ").match(/\/assets\/index-[^\s/"']+\.js/) || [])[0];
        if (!curent) return; // dev server: nu exista fisier cu hash
        const r = await fetch("/?v=" + Date.now(), { cache: "no-store" });
        const noua = ((await r.text()).match(/\/assets\/index-[^\s/"']+\.js/) || [])[0];
        if (noua && noua !== curent) setVersiuneNoua(true);
      } catch (e) { /* offline: incercam la urmatoarea verificare */ }
    };
    const t = setInterval(verifica, 120000);
    const laRevenire = () => { if (document.visibilityState === "visible") verifica(); };
    document.addEventListener("visibilitychange", laRevenire);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", laRevenire); };
  }, []);
  // ── Load audit log ────────────────────────────────────────
  // Istoricul e vizibil doar pentru Alexandru: la ceilalti useri nici nu se descarca. Implicit ultimele 1000 de randuri;
  // "Incarca tot istoricul" aduce totul (pagini de cate 1000), ca sa se poata verifica orice modificare, oricat de veche.
  const esteAdminIstoric = currentUser === "Alexandru";
  const [auditComplet, setAuditComplet] = useState(false);
  const [auditAreMai, setAuditAreMai] = useState(false);
  const [auditUser, setAuditUser] = useState("");
  useEffect(() => {
    if (!esteAdminIstoric) { setAuditLog([]); setAuditAreMai(false); return; }
    let anulat = false;
    (async () => {
      const PAGE = 1000;
      let all = [], from = 0, ultimaPlina = false;
      while (!anulat) {
        const { data, error } = await sb.from("audit_log").select("*").order("created_at", { ascending: false }).range(from, from + PAGE - 1);
        if (error || !data) break;
        all = all.concat(data);
        ultimaPlina = data.length === PAGE;
        if (!auditComplet || !ultimaPlina) break;
        from += PAGE;
      }
      if (anulat) return;
      setAuditLog(all);
      setAuditAreMai(!auditComplet && ultimaPlina);
    })();
    return () => { anulat = true; };
  }, [currentUser, auditComplet]);
  const [avSubTab, setAvSubTab] = useState("avansuri"); // avansuri | casa | registru
  const [bordSubTab, setBordSubTab] = useState("editor");
  const [regPfMonth, setRegPfMonth] = useState("");
  const [regPfSearch, setRegPfSearch] = useState("");
  const [regPjMonth, setRegPjMonth] = useState("");
  const [regPjSearch, setRegPjSearch] = useState("");
  const [activeBord, setActiveBord] = useState(0);
  const [previewMode, setPreviewMode] = useState(false);
  const [detSearch, setDetSearch] = useState("");
  const [detOpen, setDetOpen] = useState(false);
  const [stocFilter, setStocFilter] = useState("");
  const [stocLuna, setStocLuna] = useState(() => { const d = new Date(); return `${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`; }); // "" = toate lunile de la 01.11.2026
  const [showMisc, setShowMisc] = useState(false);
  const [newM, setNewM] = useState({ data: today(), tip: "intrare", produs: "", cod: "", cant: "", pu: "", sursa: "" });
  const [selSal, setSelSal] = useState(null);
  const [concF, setConcF] = useState({ luna: 0, zile: 1 });
  const [costAl, setCostAl] = useState(86100);
  const [calRows, setCalRows] = useState([
    { material: "Fier", pa: 0.9, pv: 1.15 }, { material: "Aluminiu", pa: 5.5, pv: 7.5 },
    { material: "Cupru", pa: 35, pv: 40 }, { material: "Baterii", pa: 2.3, pv: 2.8 }, { material: "Deee", pa: 1.1, pv: 1.6 },
  ].map((r) => calcRow(r, 86100)));
  const [datFilter, setDatFilter] = useState("");
  const [datAchitat, setDatAchitat] = useState("");
  const [avTip, setAvTip] = useState("toate");
  const [avPers, setAvPers] = useState("");
  const [expandedAv, setExpandedAv] = useState(null); // id of expanded avans row
  const [ctSearch, setCtSearch] = useState("");
  const [ctTip, setCtTip] = useState(""); // "" = toate tipurile de documente
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [parolaCat, setParolaCat] = useState("toate");
  const [parolaSearch, setParolaSearch] = useState("");
  const [showParole, setShowParole] = useState({});
  const [parolaEdit, setParolaEdit] = useState(null);
  const [pfFilter, setPfFilter] = useState("");
  const [pjFilter, setPjFilter] = useState("");
  const [puncteModal, setPuncteModal] = useState(null); // { idx, adrese: [...] }
  const [matTipiceModal, setMatTipiceModal] = useState(null); // { idx, den, items: [{den,cod_art,min_kg,max_kg}] }
  const [delegatiModal, setDelegatiModal] = useState(null); // { tip: "PF"|"PJ", idx, den, items: [{nume,ci}] }
  const [masiniModal, setMasiniModal] = useState(null); // { tip: "PF"|"PJ", idx, den, items: [{auto,licenta,licenta_expira}] }
  // ── Filtre pentru Cheltuieli/Colectari/Livrari ───────────
  const [chSearch, setChSearch] = useState("");
  const [chDataDe, setChDataDe] = useState("");
  const [chDataPana, setChDataPana] = useState("");
  const [chCat, setChCat] = useState("");
  const [chAchitat, setChAchitat] = useState("");
  const [chAchDe, setChAchDe] = useState("");
  const [chMonth, setChMonth] = useState(() => { const d = new Date(); return `${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()}`; });
  const [colSearch, setColSearch] = useState("");
  const [colCat, setColCat] = useState("");
  const [colAchitat, setColAchitat] = useState("");
  const [colFurn, setColFurn] = useState("");
  const [colProdus, setColProdus] = useState([]);
  const [colMonth, setColMonth] = useState(() => { const d = new Date(); return `${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()}`; });
  const [colDataDe, setColDataDe] = useState("");
  const [colDataPana, setColDataPana] = useState("");
  const [colFaraNr, setColFaraNr] = useState(false); // true = ascunde achizitiile fara Nr. doc.
  const [livSearch, setLivSearch] = useState("");
  const [livClient, setLivClient] = useState("");
  const [livProdus, setLivProdus] = useState([]);
  const [livMonth, setLivMonth] = useState(() => { const d = new Date(); return `${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()}`; });
  const [livDataDe, setLivDataDe] = useState("");
  const [livDataPana, setLivDataPana] = useState("");
  const [livFact, setLivFact] = useState("");
  const [livInc, setLivInc] = useState("");
  const [livFaraNr, setLivFaraNr] = useState(false); // true = ascunde vanzarile fara Nr. doc.
  // ── Rapoarte state ────────────────────────────────────────
  const [rapDateStart, setRapDateStart] = useState("");
  const [rapDateEnd, setRapDateEnd] = useState("");
  const [rapLoading, setRapLoading] = useState(false);
  // Fractiile rezultate din tratare (importate in DEEE -> Dezmembrare) -> foile „Fractii” si „Centralizator <Luna>” din Raportul Complet
  const [fractiiTratare, setFractiiTratare] = useState([]);
  const [rapLunaCentr, setRapLunaCentr] = useState(""); // "" = ultima luna importata, "-" = fara Centralizator, altfel "MM.AAAA"
  // ── Trasabilitate state ───────────────────────────────────
  const [trasFilter, setTrasFilter] = useState("");
  const [trasMonth, setTrasMonth] = useState("");
  const [trasMode, setTrasMode] = useState("all"); // all / assigned / unassigned
  const [trasCompany, setTrasCompany] = useState("");
  const [trasGenLoading, setTrasGenLoading] = useState(false);
  const [trasNrInreg, setTrasNrInreg] = useState("");
  const [trasContract, setTrasContract] = useState("");
  const [trasFactura, setTrasFactura] = useState("");
  const [pdfBundle, setPdfBundle] = useState({ borderouri: [], pvuri: [] });
  const pdfBundleRef = useRef();
  // ── Import/Export state ──
  const [impTarget, setImpTarget] = useState("");
  const [impLoading, setImpLoading] = useState(false);
  const [impResult, setImpResult] = useState(null);
  const impFileRef = useRef();
  const [cuiSearch, setCuiSearch] = useState("");
  const [cuiLoading, setCuiLoading] = useState(false);
  const [cuiResult, setCuiResult] = useState(null);
  const [cuiErr, setCuiErr] = useState("");
  // ── Print from Registru ───────────────────────────────────
  const [printBord, setPrintBord] = useState(null);
  const [scanLoading, setScanLoading] = useState(false);
  // ── PV state ──────────────────────────────────────────────
  const [pvSubTab, setPvSubTab] = useState("editor");
  const [activePV, setActivePV] = useState(0);
  const [pvPreview, setPvPreview] = useState(false);
  const [pjSearchPV, setPjSearchPV] = useState("");
  const [pjOpenPV, setPjOpenPV] = useState(false);
  const [printPV, setPrintPV] = useState(null);

  // Borderouri (local only — saved to registru on submit)
  const newBord = (serie = "GK", reg = []) => ({
    serie, nr: getNextNr(serie, reg), data: today(),
    det: "", dom: "", ci_s: "", ci_n: "", ci_e: "", ci_v: "", cnp: "", trans: "Auto", sursa: "gospodarie",
    produse: [{ den: "", cod: "", cod_art: "", cant: "", pret: "" }],
  });
  const [borderouri, setBorderouri] = useState([newBord()]);
  // Cand editam un borderou deja emis: { serie, nr } al celui din registru, ca sa-l inlocuim la salvare
  const [editBord, setEditBord] = useState(null);
  // Generare automata de borderouri (parametri + lista propusa, inainte de salvare)
  const [autoCfg, setAutoCfg] = useState({ serie: "GK", data: today(), cate: 5, deseu: "", pret: "", cantMin: 300, cantMax: 500, pas: 20, sursa: "gospodarie" });
  const [autoRows, setAutoRows] = useState([]);
  const [autoSaving, setAutoSaving] = useState(false);
  const b = borderouri[activeBord] || newBord();
  const setB = (fn) => setBorderouri((p) => { const n = [...p]; n[activeBord] = fn(n[activeBord]); return n; });
  const updB = (f, v) => setB((b) => f === "serie" ? { ...b, serie: v, nr: getNextNr(v, registru) } : { ...b, [f]: v });
  const lastRegLen = useRef(0);
  const updP = (i, f, v) => setB((b) => { const ps = [...b.produse]; ps[i] = { ...ps[i], [f]: v }; if (f === "den") { const fd = produseList.find((p) => p.den === v); if (fd) { ps[i].cod = fd.cod; ps[i].cod_art = fd.cod_art; } } return { ...b, produse: ps }; });
  const bTot = b.produse.reduce((s, p) => s + (parseSuma(p.cant) || 0) * (parseSuma(p.pret) || 0), 0);
  const { imp: bImp, tax: bTax, rest: bRest } = calcRetineri(bTot, b.sursa);

  // ── Supabase-backed data ──────────────────────────────────
  const [registru, setRegistru] = useState([]);

  // Auto-update nr borderou when registru loads (only for empty/fresh borderou)
  useEffect(() => {
    if (registru.length === lastRegLen.current) return;
    lastRegLen.current = registru.length;
    if (registru.length === 0) return;
    setBorderouri(prev => {
      const cur = prev[0];
      if (!cur) return prev;
      const isEmpty = !cur.det && !cur.cnp && (!cur.produse || cur.produse.every(pr => !pr.den && !pr.cant));
      if (!isEmpty) return prev;
      const nextNr = getNextNr(cur.serie, registru);
      if (cur.nr === nextNr) return prev;
      const n = [...prev];
      n[0] = { ...cur, nr: nextNr };
      return n;
    });
  }, [registru.length]);
  const [chRows, setChRows] = useState([]);
  const [colRows, setColRows] = useState([]);
  const [livRows, setLivRows] = useState([]);
  const [datRows, setDatRows] = useState([]);
  const [avRows, setAvRows] = useState([]);
  const [ajCasa, setAjCasa] = useState(null); // { sold, motiv } - panou discret pentru ajustarea soldului din casa
  // Cine a adăugat fiecare achiziție, cheltuială, vânzare și depunere de bani.
  // Se reîncarcă odată cu lista respectivă, ca o înregistrare nouă să-și arate autorul imediat.
  useEffect(() => {
    (async () => {
      const { data } = await sb
        .from("audit_log")
        .select("entity,entity_id,user_name")
        .eq("action", "add")
        .in("entity", ["colectari", "cheltuieli", "livrari", "avansuri"]);
      if (!data) return;
      const m = {};
      data.forEach((r) => { if (r.entity_id) m[`${r.entity}:${r.entity_id}`] = r.user_name; });
      setAdaugatDeMap(m);
    })();
  }, [colRows.length, chRows.length, livRows.length, avRows.length]);
  const [contracte, setContracte] = useState([]);
  const [autoVeh, setAutoVeh] = useState([]);
  const [autoDoc, setAutoDoc] = useState([]);
  const [autoSub, setAutoSub] = useState("documente"); // documente | vehicule
  const [autoTip, setAutoTip] = useState("");
  const [autoMasina, setAutoMasina] = useState("");
  const [autoStare, setAutoStare] = useState(""); // "" | expirat | curand | valabil | arhivat
  const [autoSearch, setAutoSearch] = useState("");
  const [pfList, setPfList] = useState([]);
  const [pjList, setPjList] = useState([]);
  const [parole, setParole] = useState([]);
  const [salRows, setSalRows] = useState([]);
  const [manMisc, setManMisc] = useState([]);
  const [pvList, setPvList] = useState([]);
  const [produseLista, setProduseLista] = useState([]);
  const [taskuri, setTaskuri] = useState([]);
  const [delegatiList, setDelegatiList] = useState([]);
  const [masiniList, setMasiniList] = useState([]);
  const [varSubTab, setVarSubTab] = useState("produse"); // produse | delegati | parteneri
  const [parteneriSearch, setParteneriSearch] = useState("");
  const [ticheteList, setTicheteList] = useState([]);
  const [ticSubTab, setTicSubTab] = useState("nou"); // nou | deschise | gol | registru
  const [ticFilter, setTicFilter] = useState("");
  const [ticLuna, setTicLuna] = useState("");
  const [ticAzi, setTicAzi] = useState(false);
  const [ticDe, setTicDe] = useState(""); // interval de zile in Registru (DD.MM.YYYY); aceeasi zi in ambele = o singura zi
  const [ticPana, setTicPana] = useState("");
  const [ticTaraInput, setTicTaraInput] = useState({}); // { [id]: valoare }
  const [ticNou, setTicNou] = useState({ tip: "Intrare", prima: "plin", partener: "", partener_cui: "", client: "GREEN KRAFT SRL", transportator: "", transportator_cui: "", nr_masina: "", sofer: "", material: "", greutate: "", factura: "", aviz: "", obs: "" });
  const [ticEdit, setTicEdit] = useState(null); // { id, nr_tichet, factura, aviz, brut_la, tara_la, ora_intrare, ora_iesire }
  const [ticSaving, setTicSaving] = useState(false); // doar pentru UI (buton dezactivat/"Se salveaza...")
  const ticSavingRef = useRef(false); // garda reala: state-ul React nu se actualizeaza sincron, deci click-uri repetate in aceeasi bucla de evenimente ar citi tot valoarea veche si ar trece toate de "if (ticSaving) return" -- ref-ul se actualizeaza imediat
  const [anexa3List, setAnexa3List] = useState([]);
  const [a3SubTab, setA3SubTab] = useState("nou");
  const [a3Filter, setA3Filter] = useState("");
  // Căutare peste toate secțiunile. Se deschide cu butonul din antet sau cu Ctrl+K.
  const [cautareDeschisa, setCautareDeschisa] = useState(false);
  const [cautare, setCautare] = useState("");
  const [a3Luna, setA3Luna] = useState("");
  const [a3KgInput, setA3KgInput] = useState({});
  const [expandedA3, setExpandedA3] = useState(null); // id of expanded (editable) anexa3 row
  const [a3Nou, setA3Nou] = useState({
    serie: "GK", numar: "",
    transportator: "", data_incarcare: today(), delegat: null, masina: null,
    // un formular poate avea mai multe categorii de deseu, fiecare cu cantitatea ei
    linii: [{ categorie: "", kilograme: "" }], kg_cunoscut: true,
    expeditor: "", data_descarcare: today(), destinatar: "GREEN KRAFT SRL",
    descriere_destinatie: "Valorificare", obs: "",
  });

  useSupaTable("registru", setRegistru);
  useSupaTable("cheltuieli", setChRows);
  useSupaTable("colectari", setColRows);
  useSupaTable("livrari", setLivRows);
  useSupaTable("datorii", setDatRows);
  useSupaTable("avansuri", setAvRows);
  useSupaTable("contracte", setContracte);
  useSupaTable("auto_vehicule", setAutoVeh);
  useSupaTable("auto_documente", setAutoDoc);
  useSupaTable("furnizori_pf", setPfList);
  useSupaTable("furnizori_pj", setPjList);
  useSupaTable("salariati", setSalRows);
  useSupaTable("stoc_manual", setManMisc);
  useSupaTable("procese_verbale", setPvList);
  useSupaTable("produse", setProduseLista);
  useSupaTable("taskuri", setTaskuri);
  useSupaTable("delegati", setDelegatiList);
  useSupaTable("masini", setMasiniList);
  useSupaTable("tichete_cantar", setTicheteList);
  useSupaTable("cantar_live", setCantarLiveRows);
  useSupaTable("print_queue", setPrintQueue);
  useSupaTable("anexa3", setAnexa3List);
  useSupaTable("fractii_tratare", setFractiiTratare);

  // Effective produse list: from DB if loaded, else fallback to hardcoded constant
  const produseList = produseLista.length > 0 ? produseLista : PRODUSE_LIST;
  const PRODUSE_DYN = produseList.map(p => p.den);

  // Parole — map utilizator → user
  useEffect(() => {
    sb.from("parole").select("*").order("created_at", { ascending: true })
      .then(({ data }) => { if (data) setParole(data.map((r) => ({ ...r, user: r.utilizator }))); });
    const ch = sb.channel("parole-rt")
      .on("postgres_changes", { event: "*", schema: "public", table: "parole" },
        () => sb.from("parole").select("*").order("created_at", { ascending: true })
          .then(({ data }) => { if (data) setParole(data.map((r) => ({ ...r, user: r.utilizator }))); }))
      .subscribe();
    return () => sb.removeChannel(ch);
  }, []);

  // ── CRUD helpers ─────────────────────────────────────────
  const mkUpd = (rows, setRows, table) => (i, f, v) => {
    setRows((p) => { const n = [...p]; n[i] = { ...n[i], [f]: v }; return n; });
    dbSave(table, rows[i]?.id, { [f]: v }, { [f]: rows[i]?.[f] });
  };
  const mkDel = (setRows, table, label = "această înregistrare") => async (id) => {
    if (!confirmDel(label)) return;
    // Randul intreg se citeste din baza inainte de stergere si ramane in Istoric — cine sterge nu poate face datele sa dispara fara urma.
    let snapshot = null;
    try { const { data } = await sb.from(table).select("*").eq("id", id).maybeSingle(); snapshot = data || null; } catch (e) {}
    let removed = null;
    setRows((p) => { removed = p.find((r) => r.id === id) || null; return p.filter((r) => r.id !== id); });
    await sb.from(table).delete().eq("id", id);
    const r = snapshot || removed;
    await logAction("delete", table, id, r ? { denumire: r.denumire, den: r.den, nume: r.nume, data: r.data, _sters: r } : null);
  };

  // Cheltuieli
  const updCH = mkUpd(chRows, setChRows, "cheltuieli");
  const delCH = mkDel(setChRows, "cheltuieli", "această cheltuială");
  const addCH = async () => {
    const row = { data: today(), gk: "Deee", suma: "", cat: "Diverse", det: "", ach: "", ach_de: "", note: "" };
    const { data } = await sb.from("cheltuieli").insert(row).select();
    if (data) { setChRows((p) => [...p, data[0]]); logAction("add", "cheltuieli", data[0].id); }
  };

  // Colectari
  const updCOL = mkUpd(colRows, setColRows, "colectari");
  const delCOL = mkDel(setColRows, "colectari", "această achiziție");
  const addCOL = async () => {
    setColFaraNr(false); // randul nou nu are Nr. doc. inca; altfel ar disparea imediat din lista
    const row = { data: today(), agent: "", furn: "", nr_doc: "", cat: "Curte", produs: "", cant: 0, pret: 0, ach: "", ach_de: "", det: "" };
    const { data } = await sb.from("colectari").insert(row).select();
    if (data && data.length) { setColRows((p) => [...p, data[0]]); logAction("add", "colectari", data[0].id); }
  };

  // Bifa „Din casă": achiziția a fost plătită din banii aduși, deci se scade din
  // „Rămas în casă". Se salvează pe loc, nu cu întârziere ca restul câmpurilor —
  // e o sumă de bani, vrem să fie în baza de date în momentul bifării.
  const setOtrAchizitie = async (r, valoare) => {
    const vechi = r.otr || "";
    if (valoare && !String(r.nr_doc || "").trim()) { alert("Achizițiile fără Nr. doc. nu se pot aloca către un OTR. Completează mai întâi Nr. doc."); return; }
    setColRows((p) => p.map((x) => (x.id === r.id ? { ...x, otr: valoare } : x)));
    const { error } = await sb.from("colectari").update({ otr: valoare }).eq("id", r.id);
    if (error) {
      setColRows((p) => p.map((x) => (x.id === r.id ? { ...x, otr: vechi } : x)));
      alert(
        /otr/.test(error.message)
          ? "Lipsește coloana „otr” din tabelul colectari." + String.fromCharCode(10, 10) + "Deschide Supabase → SQL Editor și rulează o singură dată:" + String.fromCharCode(10, 10) + "alter table colectari add column otr text not null default '';"
          : "Eroare la salvare: " + error.message
      );
      return;
    }
    logAction("Alocare OTR", "colectari", r.id, { furnizor: r.furn, nr_doc: r.nr_doc, cant: r.cant, _inainte: vechi, otr: valoare });
  };
  const toggleDinCasa = async (r, valoare) => {
    setColRows((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: valoare } : x)));
    const { error } = await sb.from("colectari").update({ din_casa: valoare }).eq("id", r.id);
    if (error) {
      setColRows((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: !valoare } : x)));
      alert(
        /din_casa/.test(error.message)
          ? "Lipsește coloana „din_casa” din tabelul colectari.\n\nDeschide Supabase → SQL Editor și rulează o singură dată:\n\nalter table colectari add column din_casa boolean not null default false;"
          : "Eroare la salvare: " + error.message
      );
      return;
    }
    logAction(valoare ? "Plătit din casă" : "Anulat plata din casă", "colectari", r.id,
      { furnizor: r.furn, suma: (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0) });
  };

  // Aceeași bifă, pentru cheltuieli. Cele plătite prin bancă rămân nebifate.
  const toggleDinCasaCh = async (r, valoare) => {
    setChRows((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: valoare } : x)));
    const { error } = await sb.from("cheltuieli").update({ din_casa: valoare }).eq("id", r.id);
    if (error) {
      setChRows((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: !valoare } : x)));
      alert(
        /din_casa/.test(error.message)
          ? "Lipsește coloana „din_casa” din tabelul cheltuieli.\n\nDeschide Supabase → SQL Editor și rulează o singură dată:\n\nalter table cheltuieli add column din_casa boolean not null default false;"
          : "Eroare la salvare: " + error.message
      );
      return;
    }
    logAction(valoare ? "Plătit din casă" : "Anulat plata din casă", "cheltuieli", r.id,
      { detalii: r.det, suma: parseSuma(r.suma) || 0 });
  };

  // Aceeași bifă, pentru borderourile din Registru PF (valoarea = ce s-a plătit efectiv persoanei).
  const toggleDinCasaReg = async (r, valoare) => {
    setRegistru((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: valoare } : x)));
    const { error } = await sb.from("registru").update({ din_casa: valoare }).eq("id", r.id);
    if (error) {
      setRegistru((p) => p.map((x) => (x.id === r.id ? { ...x, din_casa: !valoare } : x)));
      alert(
        /din_casa/.test(error.message)
          ? "Lipsește coloana „din_casa” din tabelul registru." + String.fromCharCode(10, 10) + "Deschide Supabase → SQL Editor și rulează o singură dată:" + String.fromCharCode(10, 10) + "alter table registru add column din_casa boolean not null default false;"
          : "Eroare la salvare: " + error.message
      );
      return;
    }
    logAction(valoare ? "Plătit din casă" : "Anulat plata din casă", "registru", r.id,
      { borderou: `${r.serie} ${r.nr}`, furnizor: r.furnizor, suma: parseSuma(r.valoare) || 0 });
  };

  // ── Transfer catre WiseWeee (extensie Chrome) ──────────────
  const findTichetPentruColectare = (r) => {
    if (r.tichet_id) {
      const direct = ticheteList.find((t) => String(t.id) === String(r.tichet_id));
      if (direct) return direct;
    }
    if (!r.furn || !r.data) return null;
    const furnLC = r.furn.trim().toLowerCase();
    const candidati = ticheteList.filter((t) => (t.partener || "").trim().toLowerCase() === furnLC && t.data === r.data);
    if (!candidati.length) return null;
    return candidati.find((t) => t.status === "inchis") || candidati[0];
  };
  const extrageCodHG = (text) => {
    if (!text) return "";
    const m = text.match(/(\d{2})\s?(\d{2})\s?(\d{2})/);
    return m ? `${m[1]} ${m[2]} ${m[3]}` : "";
  };
  const [wwSent, setWwSent] = useState({}); // { [rowId]: timestamp } - feedback vizual dupa trimitere
  const trimiteWiseWeee = (r) => {
    const tichet = findTichetPentruColectare(r);
    const nrAuto = (tichet?.nr_masina || "").toUpperCase().replace(/\s+/g, "");
    const masinaProprie = masiniList.find((m) => (m.nr_auto || "").toUpperCase().replace(/\s+/g, "") === nrAuto);
    const masinaProprieFaraLicenta = !!masinaProprie && !masinaProprie.licenta;
    const payload = {
      source: "greenkraft",
      furnizor: r.furn || "",
      nr_document: r.nr_doc || "",
      cod_hg856: extrageCodHG(r.produs) || extrageCodHG(r.cat),
      greutate_kg: r.cant || "",
      data_colectare: r.data || "",
      nr_ticket_cantar: tichet?.nr_tichet || "",
      transportator: masinaProprie ? "GREEN KRAFT SRL" : (tichet?.transportator || tichet?.partener || ""),
      nr_auto: tichet?.nr_masina || "",
      sofer: tichet?.sofer || "",
      fara_licenta: masinaProprieFaraLicenta,
      observatii: `Generat automat din Greenkraft — ${r.produs || r.cat || ""}`,
    };
    window.postMessage({ type: "GK_TO_WISEWEEE", payload }, "*");
    setWwSent((p) => ({ ...p, [r.id]: Date.now() }));
    logAction("Trimitere", "WiseWeee", r.furn || "", `${payload.nr_document} • ${payload.greutate_kg} kg${tichet ? " • tichet #" + tichet.nr_tichet + " gasit automat" : " • fara tichet potrivit"}`);
  };

  // Livrari
  const updLIV = mkUpd(livRows, setLivRows, "livrari");
  const delLIV = mkDel(setLivRows, "livrari", "această vânzare");
  const addLIV = async () => {
    setLivFaraNr(false);
    const row = { data: today(), nr: "", client: "", produs: "", cant: 0, pret: 0, fact: "NU", inc: "NU", det: "RECEPTIE" }; // valori implicite la o vanzare noua
    const { data } = await sb.from("livrari").insert(row).select();
    if (data && data.length) { setLivRows((p) => [...p, data[0]]); logAction("add", "livrari", data[0].id); }
  };

  // Datorii
  const updDAT = mkUpd(datRows, setDatRows, "datorii");
  const delDAT = mkDel(setDatRows, "datorii", "această datorie");
  const addDAT = async () => {
    const row = { data: today(), nume: "", suma: "", det: "" };
    const { data } = await sb.from("datorii").insert(row).select();
    if (data) { setDatRows((p) => [...p, data[0]]); logAction("add", "datorii", data[0].id); }
  };

  // Avansuri
  const updAV = mkUpd(avRows, setAvRows, "avansuri");
  const delAV = mkDel(setAvRows, "avansuri", "acest avans/dividend");
  const addAV = async (tip) => {
    const row = { data: today(), catre: "", suma: "", tip, det: "", decont: [] };
    const { data } = await sb.from("avansuri").insert(row).select();
    if (data && data.length) { setAvRows((p) => [...p, data[0]]); logAction("add", "avansuri", data[0].id, { tip }); }
  };
  // Bani aduși în casă — folosește tot tabelul "avansuri", cu tip="bani_adus"
  const delBaniAdusi = mkDel(setAvRows, "avansuri", "această înregistrare de bani aduși");
  const addBaniAdusi = async () => {
    const row = { data: today(), catre: "", suma: "", tip: "bani_adus", det: "", decont: [], sold_anterior: null };
    const { data, error } = await sb.from("avansuri").insert(row).select();
    if (error) { alert("Eroare: " + error.message + "\n\nAsigură-te că există coloana \"sold_anterior\" (numeric) în tabelul avansuri din Supabase."); return; }
    if (data && data.length) { setAvRows((p) => [...p, data[0]]); logAction("add", "avansuri", data[0].id, { tip: "bani_adus" }); }
  };
  // Ajustare sold casa: se salveaza ca rand tip="ajustare_casa" in tabelul "avansuri" (suma = diferenta, cu semn).
  // Apare mereu in Registru de casa (coloana Ajustare) si in Istoric, cu motiv - controlul de editare e doar discret ascuns.
  const salveazaAjustareCasa = async () => {
    const dorit = parseSuma(ajCasa?.sold);
    const motiv = String(ajCasa?.motiv || "").trim();
    if (ajCasa?.sold === "" || ajCasa?.sold == null || isNaN(dorit)) { alert("Introduceți soldul dorit."); return; }
    if (!motiv) { alert("Scrieți motivul ajustării (rămâne în Registru de casă și în Istoric)."); return; }
    const diferenta = Math.round((dorit - ramasInCasaTotal) * 100) / 100;
    if (!diferenta) { setAjCasa(null); return; }
    if (!window.confirm(`Soldul din casă se schimbă de la ${fmt(ramasInCasaTotal)} la ${fmt(dorit)} lei (ajustare ${diferenta > 0 ? "+" : ""}${fmt(diferenta)} lei).\n\nMotiv: ${motiv}\n\nAjustarea apare în Registru de casă și în Istoric. Continuați?`)) return;
    const row = { data: today(), catre: currentUser || "", suma: String(diferenta), tip: "ajustare_casa", det: motiv, decont: [], sold_anterior: null };
    const { data, error } = await sb.from("avansuri").insert(row).select();
    if (error) { alert("Eroare: " + error.message); return; }
    if (data && data.length) {
      setAvRows((p) => [...p, data[0]]);
      logAction("Ajustare sold casă", "avansuri", data[0].id, { de_la: ramasInCasaTotal, la: dorit, diferenta, motiv });
    }
    setAjCasa(null);
  };
  // Decont items
  const addDecontItem = async (avansId) => {
    const av = avRows.find(a => a.id === avansId);
    if (!av) return;
    const newItem = { data: today(), suma: "", cat: "Marfă", det: "" };
    const newDecont = [...(av.decont || []), newItem];
    try {
      await sb.from("avansuri").update({ decont: newDecont }).eq("id", avansId);
      setAvRows(p => p.map(r => r.id === avansId ? { ...r, decont: newDecont } : r));
      logAction("update", "avansuri", avansId, { decont_adaugat: newItem });
    } catch (e) { alert("Eroare: " + e.message); }
  };
  const updDecontItem = async (avansId, idx, field, value) => {
    const av = avRows.find(a => a.id === avansId);
    if (!av) return;
    const newDecont = [...(av.decont || [])];
    newDecont[idx] = { ...newDecont[idx], [field]: value };
    try {
      await sb.from("avansuri").update({ decont: newDecont }).eq("id", avansId);
      setAvRows(p => p.map(r => r.id === avansId ? { ...r, decont: newDecont } : r));
      logAction("update", "avansuri", avansId, { decont_modificat: { idx, [field]: value } });
    } catch (e) { alert("Eroare: " + e.message); }
  };
  const delDecontItem = async (avansId, idx) => {
    if (!window.confirm("Ștergi această decontare?")) return;
    const av = avRows.find(a => a.id === avansId);
    if (!av) return;
    const newDecont = (av.decont || []).filter((_, i) => i !== idx);
    try {
      await sb.from("avansuri").update({ decont: newDecont }).eq("id", avansId);
      setAvRows(p => p.map(r => r.id === avansId ? { ...r, decont: newDecont } : r));
      logAction("update", "avansuri", avansId, { decont_sters: idx });
    } catch (e) { alert("Eroare: " + e.message); }
  };

  // Contracte
  const updCT = mkUpd(contracte, setContracte, "contracte");
  const delCT = mkDel(setContracte, "contracte", "acest document");
  // Numarul de inregistrare urmeaza numerotarea fiecarui tip (contractele au sirul lor, adeverintele pe al lor).
  const addCT = async (tip = "Contract") => {
    const maxNr = contracte.filter((r) => docTip(r) === tip).reduce((m, r) => Math.max(m, parseInt(r.nr) || 0), 0);
    const row = { nr: String(maxNr + 1), companie: "", data: today(), detalii: "", tip };
    const { data, error } = await sb.from("contracte").insert(row).select();
    if (error) {
      alert(/tip/.test(error.message)
        ? ["Lipsește coloana „tip” din tabelul contracte.", "", "Deschide Supabase → SQL Editor și rulează o singură dată:", "", "alter table contracte add column if not exists tip text not null default 'Contract';"].join(String.fromCharCode(10))
        : "Eroare: " + error.message);
      return;
    }
    if (data) { setContracte((p) => [...p, data[0]]); logAction("add", "contracte", data[0].id, { tip }); }
  };

  // AUTO: vehicule si documente
  const updAUV = mkUpd(autoVeh, setAutoVeh, "auto_vehicule");
  const delAUV = mkDel(setAutoVeh, "auto_vehicule", "acest vehicul");
  const updAD = mkUpd(autoDoc, setAutoDoc, "auto_documente");
  const delAD = mkDel(setAutoDoc, "auto_documente", "acest document");
  const arataEroareAuto = (error) => alert(/auto_|relation|schema cache|does not exist/i.test(error.message) ? AUTO_SQL_MSG : "Eroare: " + error.message);
  const addAUV = async (nr = "") => {
    const row = { nr, marca: "", tip: "Camion", vin: "", an: "", sofer: "", detalii: "", activ: true };
    const { data, error } = await sb.from("auto_vehicule").insert(row).select();
    if (error) { arataEroareAuto(error); return; }
    if (data) { setAutoVeh((p) => [...p, data[0]]); logAction("add", "auto_vehicule", data[0].id, { nr }); }
  };
  const addAD = async (tip = "RCA") => {
    const row = { tip, nr_masina: autoMasina || "", nr_doc: "", emitent: "", data_start: "", data_exp: "", valoare: "", achitat: "", detalii: "" };
    const { data, error } = await sb.from("auto_documente").insert(row).select();
    if (error) { arataEroareAuto(error); return; }
    if (data) { setAutoDoc((p) => [...p, data[0]]); logAction("add", "auto_documente", data[0].id, { tip, masina: row.nr_masina }); }
  };
  // Mașinile firmei care apar în tichetele de cântar ca transportate de GREEN KRAFT și nu sunt încă în listă
  const importaVehiculeDinTichete = async () => {
    const exista = new Set(autoVeh.map((v) => String(v.nr || "").replace(/\s+/g, "").toUpperCase()));
    const noi = [...new Set(ticheteList.filter((t) => /green\s*kraft/i.test(t.transportator || "") && t.nr_masina).map((t) => String(t.nr_masina).replace(/\s+/g, "").toUpperCase()))].filter((n) => !exista.has(n)).sort();
    if (!noi.length) { alert("Nu am găsit mașini noi în tichete (transportator GREEN KRAFT)."); return; }
    if (!window.confirm("Adaug " + noi.length + " mașini din tichetele de cântar (transportator GREEN KRAFT):" + String.fromCharCode(10, 10) + noi.join(", ") + String.fromCharCode(10, 10) + "Continui?")) return;
    const { data, error } = await sb.from("auto_vehicule").insert(noi.map((nr) => ({ nr, marca: "", tip: "Camion", vin: "", an: "", sofer: "", detalii: "", activ: true }))).select();
    if (error) { arataEroareAuto(error); return; }
    if (data) { setAutoVeh((p) => [...p, ...data]); logAction("add", "auto_vehicule", "import", { mașini: noi.join(", ") }); }
  };

  // Furnizori PF
  const updPF = mkUpd(pfList, setPfList, "furnizori_pf");
  const delPF = mkDel(setPfList, "furnizori_pf", "această persoană fizică");
  const addPF = async (denumirePrefill = "") => {
    const codes = pfList.map((f) => parseInt(f.cod) || 0);
    const cod = String((codes.length ? Math.max(...codes) : 0) + 1).padStart(5, "0");
    const row = { cod, denumire: denumirePrefill, cod_fiscal: "", analitic: `401.${cod}`, tara: "RO", judet: "", adresa: "", reg_com: "", inf_supl: "" };
    const { data } = await sb.from("furnizori_pf").insert(row).select();
    if (data) { setPfList((p) => [...p, data[0]]); logAction("add", "furnizori_pf", data[0].id, { denumire: denumirePrefill }); }
  };

  // Furnizori PJ
  const updPJ = mkUpd(pjList, setPjList, "furnizori_pj");
  const delPJ = mkDel(setPjList, "furnizori_pj", "această persoană juridică");
  const addPJ = async (denumirePrefill = "") => {
    const row = { cod: "", denumire: denumirePrefill, cod_fiscal: "", analitic: "", tara: "RO", judet: "B", adresa: "", cont_banca: "", banca: "", reg_com: "", grupa: "", tel: "" };
    const { data } = await sb.from("furnizori_pj").insert(row).select();
    if (data) { setPjList((p) => [...p, data[0]]); logAction("add", "furnizori_pj", data[0].id, { denumire: denumirePrefill }); }
  };

  // Parole
  const updPAR = (i, f, v) => {
    setParole((p) => { const n = [...p]; n[i] = { ...n[i], [f]: v }; return n; });
    const id = parole[i]?.id;
    if (id) dbSave("parole", id, { [f === "user" ? "utilizator" : f]: v });
  };
  const delPAR = mkDel(setParole, "parole", "această parolă");
  const addPAR = async () => {
    const row = { platforma: "", cat: "Platformă", utilizator: "", parola: "", note: "" };
    const { data } = await sb.from("parole").insert(row).select();
    if (data) { setParole((p) => [...p, { ...data[0], user: data[0].utilizator }]); logAction("add", "parole", data[0].id); }
  };

  // Salariati
  const updSAL = (i, f, v) => {
    setSalRows((p) => { const n = [...p]; n[i] = { ...n[i], [f]: v }; return n; });
    dbSave("salariati", salRows[i]?.id, { [f]: v }, { [f]: salRows[i]?.[f] });
  };
  const delSAL = mkDel(setSalRows, "salariati", "acest salariat");
  const addSAL = async () => {
    const row = { nume: "Nume Nou", functie: "", net: 0, taxe: 0, co: 21, ef: 0, conc: [] };
    const { data } = await sb.from("salariati").insert(row).select();
    if (data) { setSalRows((p) => [...p, data[0]]); logAction("add", "salariati", data[0].id); }
  };
  const delConc = async (si, ci) => {
    const row = salRows[si];
    const conc = row.conc.filter((_, j) => j !== ci);
    const ef = conc.reduce((s, x) => s + x.zile, 0);
    setSalRows((p) => { const n = [...p]; n[si] = { ...n[si], conc, ef }; return n; });
    await sb.from("salariati").update({ conc, ef }).eq("id", row.id);
    logAction("update", "salariati", row.id, { concediu_sters: row.conc[ci] });
  };
  const addConc = async (si) => {
    const row = salRows[si];
    const conc = [...row.conc, { luna: concF.luna, zile: parseInt(concF.zile) || 1 }];
    const ef = conc.reduce((s, x) => s + x.zile, 0);
    setSalRows((p) => { const n = [...p]; n[si] = { ...n[si], conc, ef }; return n; });
    await sb.from("salariati").update({ conc, ef }).eq("id", row.id);
    logAction("update", "salariati", row.id, { concediu_adaugat: conc[conc.length - 1] });
    setSelSal(null);
  };

  // Stoc manual
  const delManMisc = mkDel(setManMisc, "stoc_manual", "această mișcare manuală");
  const addManMisc = async () => {
    if (!newM.produs || !newM.cant) return;
    const fd = produseList.find((p) => p.den === newM.produs);
    const { otr: otrAles, ...baza } = newM; const alo = baza.tip === "alocare"; const otr = otrAles || "CNREE";
    const row = { ...baza, tip: alo ? "iesire" : baza.tip, sursa: alo ? `Alocare OTR ${otr}${baza.sursa ? " - " + baza.sursa : ""}` : baza.sursa, pu: alo ? "" : baza.pu, cod: baza.cod || fd?.cod || "" };
    const { data } = await sb.from("stoc_manual").insert(row).select();
    if (data) { setManMisc((p) => [...p, data[0]]); logAction("add", "stoc_manual", data[0].id, { produs: row.produs, cant: row.cant, tip: row.tip }); }
    setNewM({ data: today(), tip: "intrare", produs: "", cod: "", cant: "", pu: "", sursa: "", otr: "CNREE" });
  };

  // Incarca un borderou deja emis inapoi in editor. Registrul nu retine seria/nr. CI, mijlocul de
  // transport sau sursa, asa ca le completam din fisa persoanei fizice (dupa CNP), respectiv le
  // deducem din valoarea neta salvata.
  const editeazaRegistruBord = (serie, nr) => {
    const rows = registru.filter((r) => r.serie === serie && String(r.nr) === String(nr));
    if (!rows.length) return;
    const bord = bordDinRegistru(serie, nr, rows);
    setBorderouri((p) => { const n = [...p]; n[activeBord] = bord; return n; });
    setEditBord({ serie, nr: String(nr) });
    setDetSearch(bord.det);
    setPreviewMode(false);
    setBordSubTab("editor");
  };
  const renuntaEditBord = () => {
    setEditBord(null);
    setBorderouri((p) => { const n = [...p]; n[activeBord] = newBord(b.serie, registru); return n; });
    setDetSearch("");
  };

  // Salveaza borderou → registru (adauga unul nou sau inlocuieste liniile celui editat)
  const salveaza = async () => {
    const pr = b.produse.filter((p) => p.den && p.cant);
    if (!pr.length) { alert("Completați cel puțin un produs!"); return; }
    const vechi = editBord ? registru.filter(x => x.serie === editBord.serie && String(x.nr) === String(editBord.nr)) : [];
    const dejaExista = registru.some(x => x.serie === b.serie && String(x.nr) === String(b.nr)
      && !(editBord && x.serie === editBord.serie && String(x.nr) === String(editBord.nr)));
    if (dejaExista) { alert(`⚠️ Borderou ${b.serie} ${b.nr} există deja în Registru!`); return; }
    const newEntries = pr.map((p) => {
      const v = (parseSuma(p.cant) || 0) * (parseSuma(p.pret) || 0);
      const denumire = p.den.toUpperCase();
      // pastram trasabilitatea deja alocata liniei cu acelasi deseu
      const vechiRand = vechi.find(x => (x.denumire || "").toUpperCase() === denumire);
      return { serie: b.serie, nr: b.nr, data: b.data, furnizor: b.det, adresa: b.dom, cnp: b.cnp, denumire, cantitate: parseSuma(p.cant) || 0, pu: parseSuma(p.pret) || 0, valoare: Math.round(calcRetineri(v, b.sursa).rest), ...(vechiRand?.trasabilitate ? { trasabilitate: vechiRand.trasabilitate } : {}), ...(vechiRand?.din_casa ? { din_casa: true } : {}) };
    });
    if (editBord && vechi.length) {
      const { error: delErr } = await sb.from("registru").delete().in("id", vechi.map(x => x.id));
      if (delErr) { alert("❌ Eroare la actualizarea borderoului: " + delErr.message); return; }
    }
    const { data: ins, error } = await sb.from("registru").insert(newEntries).select();
    if (error) { alert("❌ Eroare salvare Borderou: " + error.message); return; }
    const idsVechi = new Set(vechi.map(x => x.id));
    if (ins) setRegistru(p => [...p.filter(x => !idsVechi.has(x.id)), ...ins]);
    logAction(editBord ? "update" : "add", "registru", `${b.serie} ${b.nr}`, { furnizor: b.det, linii: newEntries.length });
    alert(editBord ? `✅ Borderou ${b.serie} ${b.nr} actualizat!` : `✅ Borderou ${b.serie} ${b.nr} salvat!`);
    const updatedReg = [...registru.filter(x => !idsVechi.has(x.id)), ...(ins || newEntries)];
    setEditBord(null);
    setBorderouri(p => { const n = [...p]; n[activeBord] = newBord(b.serie, updatedReg); return n; });
    setDetSearch("");
    setBordSubTab("registru");
  };

  // ── Generare automata de borderouri ───────────────────────
  // Alege persoane fizice care nu au mai predat deseuri in luna respectiva (nici in registru, nici
  // in lotul curent), cu cantitati aleatorii multiplu de 20 intre pragurile alese.
  const genereazaBorderouri = () => {
    const { serie, data, cate, deseu, pret, cantMin, cantMax, pas } = autoCfg;
    const n = parseInt(cate) || 0;
    const min = parseSuma(cantMin), max = parseSuma(cantMax), step = parseSuma(pas) || 20;
    if (!data) { alert("Alege data borderourilor!"); return; }
    if (n < 1) { alert("Alege câte borderouri vrei să generezi!"); return; }
    if (!deseu) { alert("Alege tipul de deșeu!"); return; }
    if (!parseSuma(pret)) { alert("Completează prețul (lei/kg)!"); return; }
    const lo = Math.ceil(min / step), hi = Math.floor(max / step);
    if (!min || !max || hi < lo) { alert(`Intervalul de cantitate nu conține niciun multiplu de ${step}!`); return; }

    const luna = monthOf(data);
    const cnpFolosite = new Set(registru.filter(r => monthOf(r.data) === luna).map(r => (r.cnp || "").trim()).filter(Boolean));
    const numeFolosite = new Set(registru.filter(r => monthOf(r.data) === luna).map(r => (r.furnizor || "").trim().toUpperCase()).filter(Boolean));
    const disponibili = pfList.filter(f => f.denumire && f.cod_fiscal
      && !cnpFolosite.has(String(f.cod_fiscal).trim())
      && !numeFolosite.has(f.denumire.trim().toUpperCase()));
    if (!disponibili.length) { alert(`Nicio persoană fizică disponibilă în luna ${luna} — toate au deja borderouri.`); return; }

    // amestecam si luam primele n
    const pool = [...disponibili];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const alesi = pool.slice(0, n);
    const fd = produseList.find(p => p.den === deseu);
    const startNr = parseInt(getNextNr(serie, registru)) || 1;
    const rows = alesi.map((f, i) => {
      const cant = (lo + Math.floor(Math.random() * (hi - lo + 1))) * step;
      const v = cant * parseSuma(pret);
      return {
        serie, nr: String(startNr + i), data,
        det: f.denumire, dom: f.adresa || "", cnp: f.cod_fiscal || "",
        denumire: deseu.toUpperCase(), cod: fd?.cod || "",
        cant, pret: parseSuma(pret), valoare: Math.round(calcRetineri(v, autoCfg.sursa).rest),
      };
    });
    setAutoRows(rows);
    if (alesi.length < n) alert(`Am găsit doar ${alesi.length} persoane disponibile în luna ${luna} (din ${n} cerute).`);
  };
  const salveazaBorderouriGenerate = async () => {
    if (!autoRows.length) return;
    if (!window.confirm(`Salvezi ${autoRows.length} borderouri în Registru?`)) return;
    setAutoSaving(true);
    try {
      const entries = autoRows.map(r => ({
        serie: r.serie, nr: r.nr, data: r.data, furnizor: r.det, adresa: r.dom, cnp: r.cnp,
        denumire: r.denumire, cantitate: r.cant, pu: r.pret, valoare: r.valoare,
      }));
      const { data: ins, error } = await sb.from("registru").insert(entries).select();
      if (error) { alert("❌ Eroare la salvare: " + error.message); return; }
      if (ins) setRegistru(p => [...p, ...ins]);
      logAction("add", "registru", `${autoCfg.serie} ${autoRows[0].nr}-${autoRows[autoRows.length - 1].nr}`, { generate: autoRows.length, deseu: autoCfg.deseu });
      alert(`✅ ${autoRows.length} borderouri salvate!`);
      setAutoRows([]);
      setBordSubTab("registru");
    } catch (e) { alert("Eroare: " + e.message); }
    setAutoSaving(false);
  };

  const handlePrint = () => {
    const c = printRef.current.innerHTML;
    const w = window.open("", "_blank");
    w.document.write(`<html><head><title>Borderou ${b.serie} ${b.nr}</title><style>body{margin:0;padding:16px;font-family:'Times New Roman',serif;}</style></head><body>${c}</body></html>`);
    w.document.close(); w.focus(); w.print();
  };

  // ── Tichete Cantar helpers ────────────────────────────────
  const oraAcum = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
  const timestampAcum = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`; };
  // Extrage "HH:MM" dintr-un timestamp "DD.MM.YYYY HH:MM:SS" (sau orice text ce contine un HH:MM) —
  // folosit ca sa tina Ora intrare/iesire sincronizata cu Cantarit BRUT/TARA la, editate manual.
  const extractOra = (ts) => { const m = String(ts || "").match(/(\d{1,2}):(\d{2})/); return m ? `${m[1].padStart(2, "0")}:${m[2]}` : null; };
  // Ultima tara cântărită pentru o mașină. Tara unui camion e aproape mereu aceeași,
  // deci merită arătată când alegi mașina: o pui direct dacă vine gol, sau o folosești
  // ca verificare. Căutăm după numărul de înmatriculare, în tichetele care au tara.
  const ultimaTaraPentru = (nrAuto, exclusId) => {
    const auto = String(nrAuto || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!auto) return null;
    const potrivite = ticheteList.filter(
      (t) => String(t.id) !== String(exclusId)
        && String(t.nr_masina || "").toUpperCase().replace(/[^A-Z0-9]/g, "") === auto
        && t.tara != null && t.tara !== "" && parseSuma(t.tara) > 0
    );
    if (!potrivite.length) return null;
    const t = potrivite.sort((a, b) =>
      ((parseDateRO(b.data) || 0) - (parseDateRO(a.data) || 0))
      || ((parseInt(b.nr_tichet) || 0) - (parseInt(a.nr_tichet) || 0))
    )[0];
    return { tara: parseSuma(t.tara), data: t.data, nr: t.nr_tichet, partener: t.partener || "" };
  };

  // Un tichet de cantar nu se poate emite/inchide/printa daca vreun camp e necompletat — singurul optional e Factura.
  // (Observatiile sunt doar o nota libera, nu un camp al tichetului.) Intoarce lista campurilor lipsa.
  const campuriLipsaTichet = (t) => {
    const lipsa = [];
    const gol = (v) => !String(v ?? "").trim();
    if (gol(t.partener)) lipsa.push(t.tip === "Iesire" ? "Client" : "Furnizor");
    if (gol(t.transportator)) lipsa.push("Transportator");
    if (gol(t.nr_masina)) lipsa.push("Nr. auto");
    if (gol(t.sofer)) lipsa.push("Delegat (șofer)");
    if (gol(t.material)) lipsa.push("Material / Deșeu");
    if (gol(t.aviz)) lipsa.push("Aviz");
    return lipsa;
  };
  const alertaCampuriLipsa = (lipsa) => alert(["Tichetul nu poate fi emis — completați câmpurile obligatorii:", "", ...lipsa.map((x) => "• " + x), "", "(Singurul câmp opțional este Factura.)"].join(String.fromCharCode(10)));

  const getNextTichetNr = () => {
    const nrs = ticheteList.map((t) => parseInt(t.nr_tichet) || 0);
    const maxNr = nrs.length ? Math.max(...nrs) : 0;
    return String(Math.max(maxNr, 3377) + 1); // numerotare continua de la 3378 (preluata din sKala)
  };
  const salveazaTichet1 = async () => {
    if (ticSavingRef.current) return; // click dublu / apasat de mai multe ori inainte sa se reactualizeze ecranul -> ar crea acelasi nr_tichet de mai multe ori
    const lipsaNou = campuriLipsaTichet(ticNou);
    if (!ticNou.greutate || parseSuma(ticNou.greutate) <= 0) lipsaNou.push("Greutatea primei cântăriri");
    if (lipsaNou.length) { alertaCampuriLipsa(lipsaNou); return; }
    ticSavingRef.current = true;
    setTicSaving(true);
    try {
      const g = parseSuma(ticNou.greutate);
      const ePlin = ticNou.prima === "plin";
      const ts = timestampAcum();
      const row = {
        serie: "TC",
        nr_tichet: getNextTichetNr(),
        data: today(),
        ora_intrare: oraAcum(),
        ora_iesire: "",
        tip: ticNou.tip,
        partener: ticNou.partener,
        partener_cui: ticNou.partener_cui || "",
        client: ticNou.client || "GREEN KRAFT SRL",
        transportator: ticNou.transportator || "",
        transportator_cui: ticNou.transportator_cui || "",
        nr_masina: ticNou.nr_masina.toUpperCase(),
        sofer: ticNou.sofer || "",
        material: ticNou.material || "",
        brut: ePlin ? g : null,
        tara: ePlin ? null : g,
        brut_la: ePlin ? ts : "",
        tara_la: ePlin ? "" : ts,
        net: null,
        status: "deschis",
        operator: currentUser || "",
        factura: ticNou.factura || "",
        aviz: ticNou.aviz || "",
        obs: ticNou.obs || "",
      };
      const { data, error } = await sb.from("tichete_cantar").insert(row).select();
      if (error) { alert("Eroare la salvare: " + error.message); return; }
      if (data) setTicheteList((p) => [...p, data[0]]);
      // Sofer nou? Il salvam automat in tabela delegati
      if (row.sofer && !delegatiList.some((d) => d.nume?.toLowerCase() === row.sofer.toLowerCase())) {
        const { data: dNou } = await sb.from("delegati").insert({ nume: row.sofer, ci_serie: "", ci_numar: "", cnp: "" }).select();
        if (dNou) setDelegatiList((p) => [...p, dNou[0]]);
      }
      logAction("Creare", "Tichet cântar", row.serie + " " + row.nr_tichet, `${row.tip} • ${row.partener} • ${ePlin ? "BRUT" : "TARA"} ${g} kg`);
      setTicNou({ tip: "Intrare", prima: "plin", partener: "", partener_cui: "", client: "GREEN KRAFT SRL", transportator: "", transportator_cui: "", nr_masina: "", sofer: "", material: "", greutate: "", factura: "", aviz: "", obs: "" });
      setTicSubTab("deschise");
    } finally {
      ticSavingRef.current = false;
      setTicSaving(false);
    }
  };
  // Copiaza datele unui tichet vechi intr-un tichet nou (partener, transport, material) — fara greutati,
  // factura/aviz sau numar, care sunt specifice cantaririi curente.
  // Copiaza integral un tichet intr-unul nou: aceleasi date, aceleasi cantariri,
  // aceeasi factura/aviz/observatii. Noi sunt doar numarul tichetului, data si orele.
  // Daca tichetul copiat e inchis, se creeaza si achizitia/vanzarea, exact ca la
  // inchiderea unui tichet — altfel marfa ar aparea in registru, dar nu si in stoc.
  const copiazaTichet = async (t) => {
    if (ticSavingRef.current) return; // dublu-clic ar face doua tichete
    ticSavingRef.current = true;
    setTicSaving(true);
    try {
      const ts = timestampAcum();
      const row = {
        serie: t.serie || "TC",
        nr_tichet: getNextTichetNr(),
        data: today(),
        ora_intrare: oraAcum(),
        // ora de iesire se pune doar daca tichetul copiat o avea (adica era inchis)
        ora_iesire: t.ora_iesire ? oraAcum() : "",
        tip: t.tip || "Intrare",
        partener: t.partener || "", partener_cui: t.partener_cui || "",
        client: t.client || "GREEN KRAFT SRL",
        transportator: t.transportator || "", transportator_cui: t.transportator_cui || "",
        nr_masina: t.nr_masina || "", sofer: t.sofer || "", material: t.material || "",
        brut: t.brut ?? null, tara: t.tara ?? null, net: t.net ?? null,
        // "cantarit la" sunt data+ora, deci si ele sunt de acum
        brut_la: t.brut_la ? ts : "", tara_la: t.tara_la ? ts : "",
        status: t.status || "deschis",
        operator: currentUser || "",
        factura: t.factura || "", aviz: t.aviz || "", obs: t.obs || "",
      };
      const { data, error } = await sb.from("tichete_cantar").insert(row).select();
      if (error) { alert("Eroare la copiere: " + error.message); return; }
      const nou = data && data[0];
      if (nou) setTicheteList((p) => [...p, nou]);
      logAction("Copiere", "Tichet cântar", row.serie + " " + row.nr_tichet, `copiat după TC ${t.nr_tichet} • ${row.partener}${row.net != null ? ` • NET ${row.net} kg` : ""}`);

      let siAltceva = "";
      if (nou && row.status === "inchis" && row.net != null) {
        if (row.tip === "Intrare") { await creeazaAchizitieDinTichet(nou); siAltceva = "\n\nS-a creat și achiziția în 🚛 Achiziții."; }
        else if (row.tip === "Iesire") { await creeazaVanzareDinTichet(nou); siAltceva = "\n\nS-a creat și vânzarea în 📤 Vânzări."; }
      }
      setTicSubTab(row.status === "inchis" ? "registru" : row.status === "gol" ? "gol" : "deschise");
      alert(
        `✅ Tichetul TC ${t.nr_tichet} a fost copiat în TC ${row.nr_tichet}.\n\n` +
        `${row.tip} • ${row.partener || "—"}\n${row.material || "—"}\n` +
        (row.net != null ? `BRUT ${fmt(row.brut, 0)} − TARA ${fmt(row.tara, 0)} = NET ${fmt(row.net, 0)} kg\n` : "") +
        `${row.data} ${row.ora_intrare}` + siAltceva
      );
    } finally {
      ticSavingRef.current = false;
      setTicSaving(false);
    }
  };
  // Rezervă un număr de tichet fără date (pentru un tichet fizic completat mai târziu) — statusul "gol" îl ține în
  // afara fluxului normal deschis→închis (care presupune deja o primă cântărire), pana e completat din 📝 Rezervate.
  // Ora unui tichet gol nou NU e ora reala a rezervarii: primul tichet de azi primeste o ora in jur de 7:00, iar fiecare urmator vine dupa
  // cel mai tarziu tichet de azi, la 20–45 de minute distanta, cu secunde aleatorii (ex. 07:03:41, 07:34:12, 08:15:27).
  const oraTichetGol = () => {
    const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const azi = today();
    const minute = (t) => { const m = String(t || "").match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; };
    const deAzi = ticheteList.filter((t) => t.data === azi).map((t) => minute(t.ora_intrare)).filter((x) => x !== null);
    const start = 7 * 60 + alea(0, 10);
    const total = Math.min(deAzi.length ? Math.max(start, Math.max(...deAzi) + alea(20, 45)) : start, 23 * 60 + 58);
    const p = (n) => String(n).padStart(2, "0");
    const ora = `${p(Math.floor(total / 60))}:${p(total % 60)}`;
    return { ora, ts: `${azi} ${ora}:${p(alea(0, 59))}` };
  };
  const addTicBlank = async (tip) => {
    if (ticSavingRef.current) return;
    ticSavingRef.current = true;
    setTicSaving(true);
    try {
      const { ora, ts } = oraTichetGol();
      const row = {
        serie: "TC", nr_tichet: getNextTichetNr(), data: today(), ora_intrare: ora, ora_iesire: "",
        tip, partener: "", partener_cui: "", client: "GREEN KRAFT SRL", transportator: "", transportator_cui: "",
        nr_masina: "", sofer: "", material: "", brut: null, tara: null, net: null, brut_la: ts, tara_la: ts,
        status: "gol", operator: currentUser || "", factura: "", aviz: "", obs: "",
      };
      const { data, error } = await sb.from("tichete_cantar").insert(row).select();
      if (error) { alert("Eroare la salvare: " + error.message); return; }
      if (data) setTicheteList((p) => [...p, data[0]]);
      logAction("Rezervare", "Tichet cântar", row.serie + " " + row.nr_tichet, "tichet gol, de completat mai târziu");
      setTicSubTab("gol");
    } finally {
      ticSavingRef.current = false;
      setTicSaving(false);
    }
  };
  const inchideTichet = async (t) => {
    const lipsaInch = campuriLipsaTichet(t);
    if (lipsaInch.length) { alertaCampuriLipsa([...lipsaInch]); return; }
    const v = parseSuma(ticTaraInput[t.id]);
    if (!v || v <= 0) { alert("Introduceți greutatea celei de-a doua cântăriri!"); return; }
    const areBrut = t.brut != null && t.brut !== "";
    const ts = timestampAcum();
    let brutV, taraV, upd;
    if (areBrut) {
      brutV = parseSuma(t.brut); taraV = v;
      if (taraV >= brutV) { alert(`TARA (${taraV} kg) trebuie să fie mai mică decât BRUT (${brutV} kg)!`); return; }
      upd = { tara: taraV, tara_la: ts };
    } else {
      taraV = parseSuma(t.tara); brutV = v;
      if (brutV <= taraV) { alert(`BRUT (${brutV} kg) trebuie să fie mai mare decât TARA (${taraV} kg)!`); return; }
      upd = { brut: brutV, brut_la: ts };
    }
    const netV = Math.round((brutV - taraV) * 100) / 100;
    upd = { ...upd, net: netV, ora_iesire: oraAcum(), status: "inchis" };
    const { error } = await sb.from("tichete_cantar").update(upd).eq("id", t.id);
    if (error) { alert("Eroare: " + error.message); return; }
    setTicheteList((p) => p.map((x) => (x.id === t.id ? { ...x, ...upd } : x)));
    logAction("Închidere", "Tichet cântar", t.serie + " " + t.nr_tichet, `NET ${netV} kg`);
    setTicTaraInput((p) => { const n = { ...p }; delete n[t.id]; return n; });
    if (t.tip === "Intrare") await creeazaAchizitieDinTichet({ ...t, ...upd });
    else if (t.tip === "Iesire") await creeazaVanzareDinTichet({ ...t, ...upd });
  };
  // ── Creează automat o înregistrare în Achiziții pornind de la un tichet de cântar închis (tip Intrare) ──
  const creeazaAchizitieDinTichet = async (t) => {
    const row = {
      data: t.data, agent: t.operator || "", furn: t.partener || "",
      nr_doc: t.aviz || "",
      cat: "Curte", produs: t.material || "", cant: t.net || 0, pret: 0, ach: "", ach_de: "",
      tichet_id: String(t.id),
    };
    const { data, error } = await sb.from("colectari").insert(row).select();
    if (error) { alert("Tichetul a fost închis, dar înregistrarea automată în Achiziții a eșuat: " + error.message); return; }
    if (data && data.length) {
      setColRows((p) => [...p, data[0]]);
      // o trecem si in istoric, ca sa se stie cine a adaugat-o
      logAction("add", "colectari", data[0].id, { din_tichet: `${t.serie || "TC"} ${t.nr_tichet}`, furnizor: row.furn });
    }
  };
  // ── Creează automat o înregistrare în Vânzări pornind de la un tichet de cântar închis (tip Ieșire) ──
  // Legătura cu tichetul se face prin câmpul Aviz (regăsit atât în tichet cât și în Nr. doc. din Vânzări) — nu e nevoie de o coloană nouă în Supabase.
  const creeazaVanzareDinTichet = async (t) => {
    const row = {
      data: t.data, client: t.partener || "", nr: t.aviz || "",
      produs: t.material || "", cant: t.net || 0, pret: 0, fact: "NU", inc: "NU", det: "RECEPTIE", // valori implicite la o vanzare noua, ca la "+ Adaugă vânzare"
    };
    const { data, error } = await sb.from("livrari").insert(row).select();
    if (error) { alert("Tichetul a fost închis, dar înregistrarea automată în Vânzări a eșuat: " + error.message); return; }
    if (data && data.length) {
      setLivRows((p) => [...p, data[0]]);
      logAction("add", "livrari", data[0].id, { din_tichet: `${t.serie || "TC"} ${t.nr_tichet}`, client: row.client });
    }
  };
  const delTichet = async (t) => {
    const legataCol = colRows.find((r) => r.tichet_id === String(t.id));
    const legataLiv = t.aviz ? livRows.find((r) => r.nr === t.aviz) : null;
    const legata = legataCol || legataLiv;
    const ok = legata
      ? window.confirm(`⚠️ Sigur vrei să ștergi acest tichet de cântar?\n\nAcțiunea NU poate fi anulată.\n\nAtenție: acest tichet are o ${legataCol ? "achiziție" : "vânzare"} legată (creată automat în ${legataCol ? "Achiziții" : "Vânzări"}) — NU va fi ștearsă, rămâne acolo ca înregistrare independentă.`)
      : confirmDel("acest tichet de cântar");
    if (!ok) return;
    await sb.from("tichete_cantar").delete().eq("id", t.id);
    setTicheteList((p) => p.filter((x) => x.id !== t.id));
    logAction("Ștergere", "Tichet cântar", t.serie + " " + t.nr_tichet, { partener: t.partener, _sters: t });
  };
  const salveazaTicEdit = async () => {
    const brutV = parseSuma(ticEdit.brut);
    const taraV = parseSuma(ticEdit.tara);
    // Un tichet rezervat (fara nicio cantarire) poate ramane incomplet; orice tichet cu cantariri are nevoie de toate campurile.
    if (brutV > 0 || taraV > 0) { const lipsaEd = campuriLipsaTichet(ticEdit); if (lipsaEd.length) { alertaCampuriLipsa(lipsaEd); return; } }
    else if (!ticEdit.partener && ticEdit.status !== "gol") { alert("Furnizorul nu poate fi gol!"); return; }
    // Un tichet deschis are o singura cantarire — il putem corecta fara sa-l si inchidem.
    // Se inchide doar cand sunt completate ambele greutati.
    const ambele = brutV > 0 && taraV > 0;
    // Un tichet rezervat e doar un număr pus deoparte: trebuie să-l poți corecta
    // (inclusiv Tip IN/OUT) fără să fii obligat să treci o cântărire.
    const eRezervat = ticEdit.status === "gol";
    if (!ambele && !brutV && !taraV && !eRezervat) { alert("Completați cel puțin o cântărire (Brut sau Tara)!"); return; }
    if (!ambele && ticEdit.status === "inchis") { alert("Un tichet închis are nevoie și de Brut, și de Tara!"); return; }
    if (ambele && brutV <= taraV) { alert(`Brut (${brutV} kg) trebuie să fie mai mare decât Tara (${taraV} kg)!`); return; }
    const netV = ambele ? Math.round((brutV - taraV) * 100) / 100 : null;
    const statusNou = ambele ? "inchis" : (brutV || taraV) ? "deschis" : "gol";
    const f = pjList.find(x => x.denumire === ticEdit.partener) || pfList.find(x => x.denumire === ticEdit.partener);
    const orig = ticheteList.find((x) => x.id === ticEdit.id);
    const eraNeinchis = orig?.status !== "inchis"; // tichet gol sau deschis, completat acum pentru prima data
    const upd = {
      data: ticEdit.data || "",
      tip: ticEdit.tip,
      partener: ticEdit.partener, partener_cui: f?.cod_fiscal || "",
      transportator: ticEdit.transportator || "", transportator_cui: ticEdit.transportator_cui || "",
      nr_masina: (ticEdit.nr_masina || "").toUpperCase(), sofer: ticEdit.sofer || "", material: ticEdit.material || "",
      brut: brutV || null, tara: taraV || null, net: netV,
      factura: ticEdit.factura || "", aviz: ticEdit.aviz || "",
      brut_la: ticEdit.brut_la || "", tara_la: ticEdit.tara_la || "",
      ora_intrare: ticEdit.ora_intrare || "",
      ora_iesire: ambele ? (ticEdit.ora_iesire || oraAcum()) : (ticEdit.ora_iesire || ""),
      status: statusNou,
    };
    const { error } = await sb.from("tichete_cantar").update(upd).eq("id", ticEdit.id);
    if (error) { alert("Eroare: " + error.message); return; }
    setTicheteList((p) => p.map((x) => (x.id === ticEdit.id ? { ...x, ...upd } : x)));
    logAction("Editare", "Tichet cântar", "TC " + ticEdit.nr_tichet, ambele ? `NET recalculat: ${netV} kg` : statusNou === "gol" ? `rezervat • ${ticEdit.tip}` : "tichet deschis, actualizat");
    // Achizitia/vanzarea se creeaza sau se actualizeaza doar cand tichetul are NET (e inchis)
    if (!ambele) { setTicEdit(null); return; }
    if (ticEdit.tip === "Intrare") {
      const legata = colRows.find((r) => r.tichet_id === String(ticEdit.id));
      if (legata) {
        const colUpd = {
          furn: upd.partener, produs: upd.material, cant: netV,
          nr_doc: upd.aviz || "",
        };
        const { error: colErr } = await sb.from("colectari").update(colUpd).eq("id", legata.id);
        if (!colErr) setColRows((p) => p.map((r) => (r.id === legata.id ? { ...r, ...colUpd } : r)));
      } else if (eraNeinchis) {
        await creeazaAchizitieDinTichet({ ...orig, ...upd });
      }
    } else if (ticEdit.tip === "Iesire") {
      const avizVechi = orig?.aviz;
      const legata = avizVechi ? livRows.find((r) => r.nr === avizVechi) : null;
      if (legata) {
        const livUpd = {
          client: upd.partener, produs: upd.material, cant: netV,
          nr: upd.aviz || "",
        };
        const { error: livErr } = await sb.from("livrari").update(livUpd).eq("id", legata.id);
        if (!livErr) setLivRows((p) => p.map((r) => (r.id === legata.id ? { ...r, ...livUpd } : r)));
      } else if (eraNeinchis) {
        await creeazaVanzareDinTichet({ ...orig, ...upd });
      }
    }
    setTicEdit(null);
  };
  const buildTichetHTML = (t) => {
    const cuiClient = (t.client || "GREEN KRAFT SRL").toUpperCase().includes("GREEN KRAFT") ? "36191378" : "";
    const cuiTransp = t.transportator_cui || (() => { const tr = (t.transportator || "").toUpperCase(); if (!tr) return ""; if (tr.includes("GREEN KRAFT")) return "36191378"; const f = pjList.find(x => x.denumire?.toUpperCase() === tr) || pfList.find(x => x.denumire?.toUpperCase() === tr); return f?.cod_fiscal || ""; })();
    const cuiFurnizor = t.partener_cui || (() => { const pt = (t.partener || "").toUpperCase(); if (!pt) return ""; const f = pjList.find(x => x.denumire?.toUpperCase() === pt) || pfList.find(x => x.denumire?.toUpperCase() === pt); return f?.cod_fiscal || ""; })();
    const R = (lbl, val, lbl2, val2) => `<tr>
      <td style="padding:1.2mm 2.5mm;border:0.5px solid #bbb;background:#f4f4f4;font-weight:bold;width:22%;white-space:nowrap;">${lbl}</td>
      <td style="padding:1.2mm 2.5mm;border:0.5px solid #bbb;width:34%;">${val || "—"}</td>
      <td style="padding:1.2mm 2.5mm;border:0.5px solid #bbb;background:#f4f4f4;font-weight:bold;width:18%;white-space:nowrap;">${lbl2 || ""}</td>
      <td style="padding:1.2mm 2.5mm;border:0.5px solid #bbb;width:26%;">${lbl2 ? (val2 || "—") : ""}</td>
    </tr>`;
    const html = `
      <div style="font-family:Arial,sans-serif;font-size:9.5pt;color:#111;">
        <!-- Antet emitent -->
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #1d6f42;padding-bottom:2mm;margin-bottom:2mm;">
          <div>
            <div style="font-size:13pt;font-weight:bold;color:#1d6f42;">GREEN KRAFT S.R.L.</div>
            <div style="font-size:8pt;line-height:1.5;">CUI: RO 36191378 • Reg. Com.: J23/2426/2016<br/>Șos. de Centura Dreapta nr. 18A, com. Afumați, Jud. Ilfov<br/>Autorizație de Mediu nr. 233/22.12.2021 (rev. 27.11.2025)</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:13pt;font-weight:bold;letter-spacing:0.5px;">TICHET DE CÂNTAR</div>
            <div style="font-size:12pt;font-weight:bold;margin-top:1mm;">Seria ${t.serie} Nr. ${t.nr_tichet}</div>
            <div style="font-size:9pt;margin-top:1mm;">Data: <b>${t.data}</b></div>
            <div style="font-size:9pt;font-weight:bold;color:${t.tip === "Intrare" ? "#1d6f42" : "#bf360c"};">${t.tip === "Intrare" ? "▼ INTRARE — Recepție deșeuri" : "▲ IEȘIRE — Livrare deșeuri"}</div>
          </div>
        </div>
        <!-- Date partener / transport -->
        <table style="width:100%;border-collapse:collapse;font-size:9pt;">
          ${t.tip === "Iesire"
            // Iesire: Green Kraft e FURNIZORUL fractiei, iar partenerul (cel care o primeste si o plateste) e CLIENTUL
            ? R("Furnizor", "<b>" + (t.client || "GREEN KRAFT SRL").toUpperCase() + "</b>", "CUI", cuiClient) + R("Client", "<b>" + (t.partener || "").toUpperCase() + "</b>", "CUI/CNP", cuiFurnizor)
            : R("Furnizor", "<b>" + (t.partener || "").toUpperCase() + "</b>", "CUI/CNP", cuiFurnizor) + R("Client", "<b>" + (t.client || "GREEN KRAFT SRL").toUpperCase() + "</b>", "CUI", cuiClient)}
          ${R("Transportator", (t.transportator || "").toUpperCase(), "CUI", cuiTransp)}
          ${R("Nr. auto", "<b>" + (t.nr_masina || "") + "</b>", "Delegat", (t.sofer || "").toUpperCase())}
          ${R("Material / Deșeu", t.material, "Factura / Aviz", [t.factura, t.aviz].filter(Boolean).join(" / "))}
        </table>
        <!-- Cantariri -->
        <table style="width:100%;border-collapse:collapse;font-size:9.5pt;margin-top:2mm;">
          <tr style="background:#1d6f42;color:#fff;font-weight:bold;text-align:center;">
            <td style="padding:1.5mm;border:0.5px solid #1d6f42;width:25%;">Cântărire</td>
            <td style="padding:1.5mm;border:0.5px solid #1d6f42;width:30%;">Greutate</td>
            <td style="padding:1.5mm;border:0.5px solid #1d6f42;width:45%;">Data și ora cântăririi</td>
          </tr>
          <tr style="text-align:center;">
            <td style="padding:1.5mm;border:0.5px solid #bbb;font-weight:bold;">BRUT</td>
            <td style="padding:1.5mm;border:0.5px solid #bbb;font-size:10.5pt;">${t.brut != null ? fmt(t.brut) + " kg" : "—"}</td>
            <td style="padding:1.5mm;border:0.5px solid #bbb;">${t.brut_la || "—"}</td>
          </tr>
          <tr style="text-align:center;">
            <td style="padding:1.5mm;border:0.5px solid #bbb;font-weight:bold;">TARA</td>
            <td style="padding:1.5mm;border:0.5px solid #bbb;font-size:10.5pt;">${t.tara != null ? fmt(t.tara) + " kg" : "—"}</td>
            <td style="padding:1.5mm;border:0.5px solid #bbb;">${t.tara_la || "—"}</td>
          </tr>
          <tr style="text-align:center;background:#eef7f0;">
            <td style="padding:2mm;border:1.5px solid #1d6f42;font-weight:bold;font-size:10.5pt;">NET</td>
            <td style="padding:2mm;border:1.5px solid #1d6f42;font-weight:bold;font-size:13pt;" colspan="2">${t.net != null ? fmt(t.net) + " kg" : "—"}</td>
          </tr>
        </table>
        <!-- Identificare cantar -->
        <div style="font-size:8pt;color:#444;margin-top:2mm;border:0.5px solid #ccc;padding:1.2mm 2.5mm;background:#fafafa;">
          <b>Aparat de cântărit:</b> Dini Argeo DFW • Serie: 18360 • Tip cântărire: Statică • Clasa de exactitate: III • Locație: Șos. de Centura Dreapta nr. 18A, Afumați, IF
        </div>
        ${t.obs ? `<div style="font-size:8.5pt;margin-top:2mm;"><b>Observații:</b> ${t.obs}</div>` : ""}
        <!-- Semnatura + stampila -->
        <div style="display:flex;justify-content:flex-end;margin-top:1mm;font-size:9pt;">
          <div style="text-align:center;position:relative;width:62mm;height:34mm;">
            <div style="position:absolute;top:0;left:0;right:0;">Semnătura Operator,<br/><b>GREEN KRAFT SRL</b></div>
            <img src="${window.location.origin}/stampila.png" onerror="this.style.display='none'" style="position:absolute;top:6mm;left:16mm;transform:rotate(-3deg);width:30mm;" />
            <div style="position:absolute;bottom:0;left:0;right:0;">__________________</div>
          </div>
        </div>
      </div>`;
    return `<html><head><title>Tichet ${t.serie} ${t.nr_tichet}</title><style>html,body{margin:0;padding:0;} body{box-sizing:border-box;padding:4mm;max-width:150mm;} *{-webkit-print-color-adjust:exact !important;print-color-adjust:exact !important;} @page{size:A5 portrait;margin:5mm;} @media print{ body{page-break-after:avoid;} }</style></head><body>${html}<scr` + `ipt>window.onload=function(){setTimeout(function(){window.print();},300);};</scr` + `ipt></body></html>`;
  };
  const printTichet = (t) => {
    const lipsaP = campuriLipsaTichet(t);
    if (lipsaP.length) { alertaCampuriLipsa(lipsaP); return; }
    const w = window.open("", "_blank");
    w.document.write(buildTichetHTML(t));
    w.document.close(); w.focus();
  };
  const printTichetSilent = (t) => {
    // print prin iframe ascuns — functioneaza fara click (pt. coada de print de la birou)
    const fr = document.createElement("iframe");
    fr.style.position = "fixed"; fr.style.right = "-9999px"; fr.style.width = "1px"; fr.style.height = "1px";
    document.body.appendChild(fr);
    const doc = fr.contentWindow.document;
    doc.open();
    doc.write(buildTichetHTML(t).replace("window.print()", "parent.postMessage('gk-print-done','*'); window.print()"));
    doc.close();
    setTimeout(() => { try { document.body.removeChild(fr); } catch (e) {} }, 60000);
  };

  // ── Print Bridge: trimitere tichet la imprimanta de la birou ──
  const togglePrintServer = () => {
    const nv = !printServer;
    setPrintServer(nv);
    localStorage.setItem("gk_print_server", nv ? "1" : "0");
  };
  const trimiteLaPrint = async (t) => {
    const lipsaQ = campuriLipsaTichet(t);
    if (lipsaQ.length) { alertaCampuriLipsa(lipsaQ); return; }
    const { error } = await sb.from("print_queue").insert({ tichet_id: t.id, status: "pending", requested_by: currentUser || "" });
    if (error) { alert("Eroare la trimitere: " + error.message); return; }
    alert(`🖨️ Tichetul TC #${t.nr_tichet} a fost trimis la imprimanta de la birou.`);
  };
  // Procesare coada: doar pe calculatorul marcat ca server de print
  useEffect(() => {
    if (!printServer) return;
    const pending = printQueue.filter((j) => j.status === "pending" && (Date.now() - new Date(j.created_at).getTime()) < 10 * 60 * 1000);
    pending.forEach(async (job, idx) => {
      if (printedJobsRef.current.has(job.id)) return;
      printedJobsRef.current.add(job.id);
      const t = ticheteList.find((x) => x.id === job.tichet_id);
      await sb.from("print_queue").update({ status: t ? "printed" : "error" }).eq("id", job.id);
      if (t) setTimeout(() => printTichetSilent(t), idx * 4000); // 4s intre joburi multiple
    });
  }, [printQueue, printServer, ticheteList]);

  // ── PV (Proces Verbal) helpers ────────────────────────────
  const newPV = (lst = [], serie = "A") => {
    const filtered = lst.filter(p => p.serie === serie);
    const defaults = { A: 837, PV: 6585, GK: 0 };
    const maxNr = filtered.length ? Math.max(...filtered.map(p => parseInt(p.nr_pv) || 0)) : (defaults[serie] ?? 0);
    return {
      serie,
      nr_pv: String(maxNr + 1),
      nr_anexa: String(maxNr + 1),
      data: today(),
      client_id: "",
      client_denumire: "",
      client_adresa: "",
      client_cui: "",
      client_reg_com: "",
      client_judet: "",
      client_reprezentant: "",
      client_autorizatie: "",
      client_autorizatie_exp: "",
      delegat: "Baltac Constantin",
      nr_masina: "",
      licenta: "nu e cazul",
      licenta_exp: "",
      destinatie: "Valorificare",
      materiale: [{ den: "", cod: "", cod_art: "", cant: "" }],
    };
  };
  const [pvBorderouri, setPvBorderouri] = useState([newPV()]);
  const pv = pvBorderouri[activePV] || newPV();
  const setPV = (fn) => setPvBorderouri((p) => { const n = [...p]; n[activePV] = fn(n[activePV]); return n; });
  const updPV = (f, v) => setPV((p) => {
    if (f === "nr_pv") return { ...p, nr_pv: v, nr_anexa: v };
    if (f === "serie" && !p._editId) { // la un PV deja emis, numarul ramane cel scris de tine
      const filtered = pvList.filter(x => x.serie === v);
      const defaults = { A: 837, PV: 6585, GK: 0 };
      const maxNr = filtered.length ? Math.max(...filtered.map(x => parseInt(x.nr_pv) || 0)) : (defaults[v] ?? 0);
      const nextNr = String(maxNr + 1);
      return { ...p, serie: v, nr_pv: nextNr, nr_anexa: nextNr };
    }
    return { ...p, [f]: v };
  });
  const updPVMat = (i, f, v) => setPV((p) => {
    const ms = [...p.materiale];
    ms[i] = { ...ms[i], [f]: v };
    if (f === "den") { const fd = produseList.find((x) => x.den === v); if (fd) { ms[i].cod = fd.cod; ms[i].cod_art = fd.cod_art; } }
    return { ...p, materiale: ms };
  });

  const pjFiltPV = pjList.filter((f) => !pjSearchPV ? true : (f.denumire?.toLowerCase().includes(pjSearchPV.toLowerCase()) || f.cod_fiscal?.includes(pjSearchPV) || f.cod?.includes(pjSearchPV)));
  const fillPjPV = (f) => {
    // Generare materiale automate din mat_tipice
    const tipice = f.mat_tipice || [];
    const materialeAuto = tipice.length > 0
      ? tipice.map((t) => {
          const minV = parseSuma(t.min_kg) || 0;
          const maxV = parseSuma(t.max_kg) || 0;
          const cant = minV >= maxV ? (minV || "") : Math.round(minV + Math.random() * (maxV - minV));
          return { den: t.den || "", cod: "", cod_art: t.cod_art || "", cant: cant ? String(cant) : "" };
        })
      : [{ den: "", cod: "", cod_art: "", cant: "" }];
    setPV((p) => ({
      ...p,
      client_id: f.cod || "",
      client_denumire: f.denumire || "",
      client_adresa: f.adresa || "",
      client_cui: f.cod_fiscal || "",
      client_reg_com: f.reg_com || "",
      client_judet: f.judet || "",
      adresa_incarcare: f.adresa || "",
      materiale: p._editId ? p.materiale : materialeAuto,
    }));
    setPjSearchPV(f.denumire);
    setPjOpenPV(false);
  };

  // ── Editarea unui PV deja emis: se deschide in editor, ca borderou separat marcat cu _editId ──
  const editeazaPV = (id) => {
    const found = pvList.find((x) => x.id === id);
    if (!found) return;
    const deschis = pvBorderouri.findIndex((x) => x._editId === id);
    if (deschis >= 0) setActivePV(deschis);
    else {
      const mats = (found.materiale || []).map(({ la_descarcare, ...m }) => ({ ...m }));
      setPvBorderouri((p) => [...p, { ...found, materiale: mats.length ? mats : [{ den: "", cod: "", cod_art: "", cant: "" }], _editId: id, _laDesc: cantarireLaDescarcare(found), _original: found }]);
      setActivePV(pvBorderouri.length);
    }
    setPjSearchPV((deschis >= 0 ? pvBorderouri[deschis] : found).client_denumire || "");
    setPvPreview(false);
    setPvSubTab("editor");
  };
  const inchideEditarePV = () => {
    const ramase = pvBorderouri.filter((_, i) => i !== activePV);
    const lista = ramase.length ? ramase : [newPV(pvList)];
    setPvBorderouri(lista);
    setActivePV(0);
    setPjSearchPV(lista[0].client_denumire || "");
    setPvPreview(false);
    setPvSubTab("registru");
  };
  const salveazaModificariPV = async () => {
    const original = pv._original;
    const faraCant = pv.materiale.filter((m) => m.den && !String(m.cant ?? "").trim());
    if (!pv._laDesc && faraCant.length) { alert(`Completați cantitatea la: ${faraCant.map((m) => m.den).join(", ")} (sau ștergeți rândul cu ✕).`); return; }
    const mats = pv.materiale.filter((m) => m.den).map((m) => (pv._laDesc ? { ...m, la_descarcare: true } : m));
    if (!mats.length) { alert("PV-ul trebuie să aibă cel puțin un material!"); return; }
    if (!pv.client_denumire) { alert("Selectați o firmă (Pers. Juridică)!"); return; }
    if (!String(pv.nr_pv || "").trim()) { alert("Completați numărul PV!"); return; }
    if (pvList.some((x) => x.id !== pv._editId && x.serie === pv.serie && String(x.nr_pv) === String(pv.nr_pv))) { alert(`⚠️ PV ${pv.serie} ${pv.nr_pv} există deja!`); return; }
    // trimit doar campurile pe care le-ai schimbat, ca sa nu suprascriu altceva modificat intre timp
    const nou = Object.fromEntries(Object.entries({ ...pv, materiale: mats }).filter(([k]) => !k.startsWith("_") && k !== "id" && k !== "created_at"));
    const text = (v) => (v && typeof v === "object" ? JSON.stringify(v) : String(v ?? ""));
    const schimbate = Object.keys(nou).filter((k) => text(nou[k]) !== text(original[k]));
    if (!schimbate.length) { alert("Nu ați modificat nimic."); inchideEditarePV(); return; }
    const patch = Object.fromEntries(schimbate.map((k) => [k, nou[k]]));
    const { data, error } = await sb.from("procese_verbale").update(patch).eq("id", pv._editId).select();
    if (error) { alert("❌ Eroare la salvarea modificărilor: " + error.message); return; }
    if (!data || !data.length) { alert("❌ PV-ul nu mai există în baza de date (poate a fost șters). Nu am salvat nimic."); return; }
    setPvList((p) => p.map((x) => (x.id === pv._editId ? data[0] : x)));
    logAction("update", "procese_verbale", `${pv.serie} ${pv.nr_pv}`, { ...patch, _inainte: Object.fromEntries(schimbate.map((k) => [k, original[k] ?? ""])) });
    alert(`✅ PV ${pv.serie} ${pv.nr_pv} actualizat!`);
    inchideEditarePV();
  };

  const salveazaPV = async () => {
    if (pv._editId) { await salveazaModificariPV(); return; }
    const mats = pv._laDesc
      ? pv.materiale.filter((m) => m.den).map((m) => ({ ...m, la_descarcare: true }))
      : pv.materiale.filter((m) => m.den && m.cant);
    if (!mats.length) { alert(pv._laDesc ? "Alegeți cel puțin un material!" : "Completați cel puțin un material cu cantitate!"); return; }
    if (!pv.client_denumire) { alert("Selectați o firmă (Pers. Juridică)!"); return; }
    if (pvList.some(x => x.serie === pv.serie && String(x.nr_pv) === String(pv.nr_pv))) {
      alert(`⚠️ PV ${pv.serie} ${pv.nr_pv} există deja!`); return;
    }
    // Strip any "_" prefixed fields (UI-only state)
    const row = Object.fromEntries(Object.entries({ ...pv, materiale: mats }).filter(([k]) => !k.startsWith("_")));
    const { data: ins, error } = await sb.from("procese_verbale").insert(row).select();
    if (error) { alert("❌ Eroare salvare PV: " + error.message); return; }
    if (ins) setPvList(p => [...p, ins[0]]);
    logAction("add", "procese_verbale", `${pv.serie} ${pv.nr_pv}`, { client: pv.client_denumire });
    alert(`✅ PV ${pv.serie} ${pv.nr_pv} salvat!`);
    setPvBorderouri(p => { const n = [...p]; n[activePV] = newPV([...pvList, ...(ins || [row])], pv.serie); return n; });
    setPjSearchPV("");
    setPvSubTab("registru");
  };


  // ── Anexa 3 helpers ────────────────────────────────────────
  const a3FirmaInfo = (denumire) => {
    if ((denumire || "").toUpperCase().includes("GREEN KRAFT")) {
      const delegati = delegatiList.map((d) => ({ nume: d.nume || "", ci: [d.ci_serie, d.ci_numar].filter(Boolean).join(" ") }));
      const masini = masiniList.map((m) => ({ auto: m.nr_auto || "", licenta: m.licenta || "", licenta_expira: m.licenta_expira || "" }));
      return { ...GREEN_KRAFT_IDENTITATE, delegati, masini };
    }
    const f = pjList.find((x) => x.denumire === denumire) || pfList.find((x) => x.denumire === denumire);
    return f ? { cui: f.cod_fiscal || "", adresa: f.adresa || "", reg_com: f.reg_com || "", ...(f.anexa3 || {}) } : null;
  };
  const salveazaA3 = async () => {
    if (!a3Nou.serie || !a3Nou.numar) { alert("Completați Seria și Numărul (de pe carnetul fizic)!"); return; }
    if (!a3Nou.transportator) { alert("Selectați Transportatorul!"); return; }
    if (!a3Nou.expeditor) { alert("Selectați Expeditorul!"); return; }
    if (!a3Nou.destinatar) { alert("Selectați Destinatarul!"); return; }
    const linii = (a3Nou.linii || []).filter((l) => l.categorie);
    if (!linii.length) { alert("Selectați cel puțin o Categorie de deșeu!"); return; }
    if (anexa3List.some((x) => x.serie === a3Nou.serie && String(x.numar) === String(a3Nou.numar))) {
      alert("Anexa 3 seria " + a3Nou.serie + " nr. " + a3Nou.numar + " există deja!"); return;
    }
    const tr = a3FirmaInfo(a3Nou.transportator) || {};
    const exp = a3FirmaInfo(a3Nou.expeditor) || {};
    const dest = a3FirmaInfo(a3Nou.destinatar) || {};
    const del = a3Nou.delegat || {};
    const masina = a3Nou.masina || {};
    const kgCunoscut = a3Nou.kg_cunoscut;
    const comun = {
      serie: a3Nou.serie, numar: a3Nou.numar,
      transportator: a3Nou.transportator, transportator_cui: tr.cui || "",
      delegat_nume: del.nume || "", delegat_ci: del.ci || "", delegat_auto: masina.auto || "",
      licenta: masina.licenta || "", licenta_expira: masina.licenta_expira || "",
      data_incarcare: a3Nou.data_incarcare,
      expeditor: a3Nou.expeditor, expeditor_cui: exp.cui || "", expeditor_adresa: exp.adresa || "",
      expeditor_aut_mediu: exp.aut_mediu || "", expeditor_aut_revizuita: exp.aut_mediu_revizuita || "", expeditor_aut_expira: exp.aut_mediu_expira || "",
      data_descarcare: a3Nou.data_descarcare,
      destinatar: a3Nou.destinatar, destinatar_cui: dest.cui || "", destinatar_adresa: dest.adresa || "",
      destinatar_aut_mediu: dest.aut_mediu || "", destinatar_aut_revizuita: dest.aut_mediu_revizuita || "", destinatar_aut_expira: dest.aut_mediu_expira || "",
      descriere_destinatie: a3Nou.descriere_destinatie,
      operator: currentUser || "", obs: a3Nou.obs || "",
    };
    // cate un rand per categorie — randurile cu aceeasi serie+numar formeaza un singur formular
    const rows = linii.map((l) => ({
      ...comun,
      categorie: l.categorie,
      kilograme: kgCunoscut && l.kilograme !== "" ? parseSuma(l.kilograme) : null,
    }));
    const { data, error } = await sb.from("anexa3").insert(rows).select();
    if (error) { alert("Eroare la salvare: " + error.message); return; }
    if (data) setAnexa3List((p) => [...p, ...data]);
    const totalKg = rows.reduce((s, r) => s + (r.kilograme || 0), 0);
    logAction("Creare", "Anexa 3", comun.serie + " " + comun.numar, comun.transportator + " • " + rows.map(r => r.categorie).join(" + ") + (totalKg ? " • " + totalKg + " kg" : " • greutate in asteptare"));
    setA3Nou((p) => ({ ...p, numar: "", linii: [{ categorie: "", kilograme: "" }], obs: "", delegat: null, masina: null }));
    setA3SubTab(rows.some(r => r.kilograme == null) ? "asteptare" : "registru");
  };
  const completeazaA3Kg = async (a3) => {
    const v = parseSuma(a3KgInput[a3.id]);
    if (!v || v <= 0) { alert("Introduceți greutatea!"); return; }
    const { error } = await sb.from("anexa3").update({ kilograme: v }).eq("id", a3.id);
    if (error) { alert("Eroare: " + error.message); return; }
    setAnexa3List((p) => p.map((x) => (x.id === a3.id ? { ...x, kilograme: v } : x)));
    logAction("Completare greutate", "Anexa 3", a3.serie + " " + a3.numar, v + " kg");
    setA3KgInput((p) => { const n = { ...p }; delete n[a3.id]; return n; });
  };
  const delA3 = async (a3) => {
    const nrLinii = anexa3List.filter((x) => x.serie === a3.serie && String(x.numar) === String(a3.numar)).length;
    const ce = nrLinii > 1 ? `linia „${a3.categorie}" din Anexa 3 seria ${a3.serie} nr. ${a3.numar}` : `Anexa 3 seria ${a3.serie} nr. ${a3.numar}`;
    if (!confirmDel(ce)) return;
    await sb.from("anexa3").delete().eq("id", a3.id);
    setAnexa3List((p) => p.filter((x) => x.id !== a3.id));
    logAction("Ștergere", "Anexa 3", a3.serie + " " + a3.numar, { transportator: a3.transportator, _sters: a3 });
  };
  // Editare Anexa 3 dupa emitere — orice camp poate fi corectat ulterior
  const updA3 = mkUpd(anexa3List, setAnexa3List, "anexa3");
  // Liniile aceluiasi formular (serie+numar) impart datele documentului — o modificare pe una
  // dintre ele se aplica tuturor. Doar categoria si cantitatea raman per linie (updA3).
  const liniiA3 = (a3) => anexa3List.filter((x) => x.serie === a3.serie && String(x.numar) === String(a3.numar));
  const updA3Doc = (a3, field, value) => {
    const ids = liniiA3(a3).map((x) => x.id);
    setAnexa3List((p) => p.map((x) => (ids.includes(x.id) ? { ...x, [field]: value } : x)));
    ids.forEach((id) => dbSave("anexa3", id, { [field]: value }));
  };
  const updA3Firma = async (a3, rol, valoare) => {
    const info = a3FirmaInfo(valoare) || {};
    const patch = { [rol]: valoare };
    if (rol === "transportator") patch.transportator_cui = info.cui || "";
    else Object.assign(patch, { [rol + "_cui"]: info.cui || "", [rol + "_adresa"]: info.adresa || "", [rol + "_aut_mediu"]: info.aut_mediu || "", [rol + "_aut_revizuita"]: info.aut_mediu_revizuita || "", [rol + "_aut_expira"]: info.aut_mediu_expira || "" });
    const ids = liniiA3(a3).map((x) => x.id);
    setAnexa3List((p) => p.map((x) => (ids.includes(x.id) ? { ...x, ...patch } : x)));
    await sb.from("anexa3").update(patch).in("id", ids);
    logAction("Editare", "Anexa 3", a3.serie + " " + a3.numar, rol + " → " + valoare);
  };
  // Construieste continutul HTML al formularului Anexa 3 (fara <html>/<body> in jur) —
  // folosit atat la print (fereastra noua + window.print) cat si la exportul PDF de o pagina.
  const buildA3Html = (a3) => {
    // toate liniile formularului (aceeasi serie + numar), fiecare cu categoria si cantitatea ei
    const linii = anexa3List.filter((x) => x.serie === a3.serie && String(x.numar) === String(a3.numar));
    return anexa3Html(a3, linii.length ? linii : [a3], a3FirmaInfo(a3.transportator) || {}, a3FirmaInfo(a3.expeditor) || {}, a3FirmaInfo(a3.destinatar) || {});
  };

  const printA3 = (a3) => {
    const html = buildA3Html(a3);
    const w = window.open("", "_blank");
    w.document.write("<html><head><title>Anexa 3 " + a3.serie + " " + a3.numar + "</title><style>html,body{margin:0;height:100%;} @page{size:A4 portrait;margin:10mm;}</style></head><body>" + html + "<scr" + "ipt>window.onload=function(){setTimeout(function(){window.print();},300);};</scr" + "ipt></body></html>");
    w.document.close(); w.focus();
  };

  // ── Descarca Anexa 3 ca PDF de o singura pagina ────────────
  // Print-ul din browser (mai ales pe telefon) nu respecta mereu @page{size:A4}, iar continutul
  // poate depasi o pagina fizica si se imparte pe 2-3 pagini. NU modificam deloc HTML-ul/stilul
  // folosit la print (buildA3Html, neatins) — il randam, neschimbat, intr-un <iframe> care ARE
  // propriul lui viewport, cu dimensiuni fixe cat o pagina A4. Asa "min-height:100vh" din interior
  // se raporteaza la acel iframe (o "pagina"), nu la fereastra browserului — exact cum arata si la
  // print, dar cu inaltimea de referinta corecta, garantat pe o singura pagina.
  const loadPdfLibs = async () => {
    const load = (src) => new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    if (!window.html2canvas) await load("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
    if (!window.jspdf) await load("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    return { html2canvas: window.html2canvas, jsPDF: window.jspdf.jsPDF };
  };
  const [a3PdfLoading, setA3PdfLoading] = useState(null); // id-ul anexei 3 aflate in curs de export
  const downloadA3Pdf = async (a3) => {
    setA3PdfLoading(a3.id);
    try {
      const { html2canvas, jsPDF } = await loadPdfLibs();
      // Zona utila a paginii la print: A4 (210x297mm) minus marginile de 10mm din @page => 190x277mm.
      // O randam in px la 96dpi (cum mapeaza browserul px-ii la print), ca fonturile fixe in px
      // (11-12px) sa iasa la aceeasi marime fizica ca la print. Claritatea o dam din scale, nu din
      // marirea viewportului — altfel textul ar aparea de 2x mai mic fata de pagina.
      const MARGIN_MM = 10, CONTENT_W_MM = 190, CONTENT_H_MM = 277;
      const PX_PER_MM = 96 / 25.4;
      const W = Math.round(CONTENT_W_MM * PX_PER_MM), H = Math.round(CONTENT_H_MM * PX_PER_MM); // ~718 x 1047 px
      const iframe = document.createElement("iframe");
      iframe.style.cssText = `position:fixed;left:-99999px;top:0;width:${W}px;height:${H}px;border:none;`;
      document.body.appendChild(iframe);
      const html = buildA3Html(a3); // acelasi HTML, neschimbat, ca la Print
      iframe.contentDocument.open();
      iframe.contentDocument.write("<html><head><style>html,body{margin:0;overflow:hidden;}</style></head><body>" + html + "</body></html>");
      iframe.contentDocument.close();
      await new Promise((r) => setTimeout(r, 100)); // lasam iframe-ul sa-si calculeze layout-ul
      const canvas = await html2canvas(iframe.contentDocument.body, { width: W, height: H, windowWidth: W, windowHeight: H, scale: 3, backgroundColor: "#ffffff" });
      document.body.removeChild(iframe);
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", MARGIN_MM, MARGIN_MM, CONTENT_W_MM, CONTENT_H_MM);
      pdf.save(`Anexa3_${a3.serie || ""}${a3.numar || ""}.pdf`);
    } catch (e) { alert("Eroare la generarea PDF: " + e.message); }
    setA3PdfLoading(null);
  };

  const handlePrintPV = () => {
    setPrintPV(pv);
    setTimeout(() => {
      if (pvPrintRef.current) {
        const c = pvPrintRef.current.innerHTML;
        const w = window.open("", "_blank");
        w.document.write(`<html><head><title>PV ${pv.serie} ${pv.nr_pv}</title><style>html,body{margin:0;height:100%;font-family:'Times New Roman',serif;} @page{size:A4 portrait;margin:10mm;}</style></head><body>${c}</body></html>`);
        w.document.close(); w.focus(); w.print();
      }
    }, 150);
  };

  const printRegistruPV = (id) => {
    const found = pvList.find((p) => p.id === id);
    if (!found) return;
    setPrintPV(found);
    setTimeout(() => {
      if (pvPrintRef.current) {
        const c = pvPrintRef.current.innerHTML;
        const w = window.open("", "_blank");
        w.document.write(`<html><head><title>PV ${found.serie} ${found.nr_pv}</title><style>html,body{margin:0;height:100%;font-family:'Times New Roman',serif;} @page{size:A4 portrait;margin:10mm;}</style></head><body>${c}</body></html>`);
        w.document.close(); w.focus(); w.print();
      }
    }, 150);
  };

  // Corectează cantitatea unui material dintr-un PV deja salvat, direct în Registru PJ.
  // Materialele sunt o listă în același rând de PV, deci se salvează lista întreagă.
  const updPVCant = (pvId, matIdx, valoare) => {
    const pv = pvList.find((x) => x.id === pvId);
    if (!pv) return;
    const vechi = pv.materiale || [];
    const nou = vechi.map((m, i) => (i === matIdx ? { ...m, cant: valoare } : m));
    setPvList((p) => p.map((x) => (x.id === pvId ? { ...x, materiale: nou } : x)));
    dbSave("procese_verbale", pvId, { materiale: nou }, { materiale: vechi });
  };

  const delPV = async (id) => {
    if (!confirmDel("acest PV")) return;
    const pvSters = pvList.find(x => x.id === id) || null;
    setPvList(p => p.filter(x => x.id !== id));
    await sb.from("procese_verbale").delete().eq("id", id);
    await logAction("delete", "procese_verbale", id, pvSters ? { _sters: pvSters } : null);
  };

  // ── Excel Export (Rapoarte) ───────────────────────────────
  const parseDateRO = (s) => {
    if (!s) return null;
    const m = String(s).match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{2,4})/);
    if (!m) return null;
    const d = parseInt(m[1]), mo = parseInt(m[2]), y = parseInt(m[3]) < 100 ? 2000 + parseInt(m[3]) : parseInt(m[3]);
    return new Date(y, mo - 1, d);
  };
  // Filtru pe interval de zile (ex: 1-15 August), combinabil cu filtrul de luna existent - "de"/"pana" sunt string-uri DD.MM.YYYY (din DateInput), goale = fara limita in acea directie
  const inDateRange = (dataStr, de, pana) => {
    const d = parseDateRO(dataStr);
    if (!d) return true; // fara data pe rand -> nu excludem, doar celelalte filtre decid
    if (de && d < parseDateRO(de)) return false;
    if (pana && d > parseDateRO(pana)) return false;
    return true;
  };
  // Sort an array by 'data' field ascending (oldest first → newest last)
  const sortByDateAsc = (arr) => [...arr].sort((a, b) => {
    const da = parseDateRO(a.data);
    const db = parseDateRO(b.data);
    if (!da && !db) return 0;
    if (!da) return 1;
    if (!db) return -1;
    return da - db;
  });
  const inRange = (dateStr) => {
    if (!rapDateStart && !rapDateEnd) return true;
    const d = parseDateRO(dateStr);
    if (!d) return true;
    if (rapDateStart) { const s = parseDateRO(rapDateStart); if (s && d < s) return false; }
    if (rapDateEnd) { const e = parseDateRO(rapDateEnd); if (e && d > e) return false; }
    return true;
  };

  const RAP_HEADERS = ["Serie borderou/PV", "NrBorderou/PV", "Data", "Furnizor", "Adresa", "CNP/CUI", "Denumire", "CodSAGA", "Cantitate", "PU", "CodFSaga", "Trasabilitate", "Nr NIR", "Denumire Deseu", "Impozit 10%", "Taxa Mediu 2%", "Valoare"];
  const RAP_HEADERS_VANZARI = ["Nr. doc.", "Data", "Client", "Denumire", "CodSAGA", "Cantitate", "PU", "Valoare", "Facturat", "Încasat"];
  const RAP_HEADERS_TICHETE = ["Serie", "Nr. Tichet", "Data", "Tip", "Status", "Ora Intrare", "Ora Ieșire", "Partener", "CUI Partener", "Transportator", "CUI Transportator", "Nr. Mașină", "Șofer", "Material", "Brut (kg)", "Tara (kg)", "Net (kg)", "Factură", "Aviz", "Operator", "Observații"];
  const RAP_HEADERS_STOC = ["Deșeu", "Cod HG", "Cod SAGA", "Cant. Intrată (kg)", "Cant. Ieșită (kg)", "Stoc Rămas (kg)", "Preț Mediu (lei/kg)", "Valoare Stoc (lei)"];

  const pfRow = (r) => {
    const cant = parseSuma(r.cantitate) || 0;
    const pu = parseSuma(r.pu) || 0;
    const v = cant * pu;
    const { imp, tax } = calcRetineri(v, sursaDinValoare(v, r.valoare));
    const fd = produseList.find(p => p.den === r.denumire || p.den.toUpperCase() === r.denumire);
    const codSaga = fd?.cod_art || "";
    const denSaga = fd?.den || r.denumire || "";
    return [r.serie || "", r.nr || "", r.data || "", r.furnizor || "", r.adresa || "", r.cnp || "", denSaga, codSaga, cant, pu, "", "", "", r.denumire || "", imp, tax, parseSuma(r.valoare) || 0];
  };
  const buildPFRows = () => registru.filter(r => inRange(r.data)).map(pfRow);

  const buildPJRows = () => pvList.filter(p => inRange(p.data)).flatMap(p => {
    const mats = (p.materiale || []).filter(m => m.den);
    return mats.map(m => {
      const fd = produseList.find(x => x.den === m.den);
      const codSaga = m.cod_art || fd?.cod_art || "";
      const denSaga = fd?.den || m.den || "";
      return [p.serie || "", p.nr_pv || "", p.data || "", p.client_denumire || "", p.client_adresa || "", p.client_cui || "", denSaga, codSaga, parseSuma(m.cant) || 0, "", "", "", "", m.den || "", "", "", ""];
    });
  });

  // Un borderou (Registru PF) poate fi deja trecut manual in Achizitii: la nr. document apare "GK 18054" / "GK18054" / "18054", cu acelasi furnizor
  // (sau aceeasi data / cantitate). Acelea nu se mai aduc a doua oara in raport.
  // (regula de potrivire e in centralizator.js, ca sa o foloseasca la fel si Centralizatorul)
  const borderouInAchizitii = (b, achizitii) => achizitii.some((c) => borderouEAchizitie(b, c));
  // Raportul Achizitii = achizitiile cu nr. document + borderourile din Registru PF care nu sunt deja printre ele, in ordinea datei
  const buildColRows = () => {
    const achizitii = colRows.filter(r => r.nr_doc && inRange(r.data));
    const borderouri = registru.filter(r => inRange(r.data) && !borderouInAchizitii(r, achizitii)).map(pfRow);
    const dinAchizitii = achizitii.map(achizitieRow);
    const ts = (row) => { const d = parseDateRO(row[2]); return d ? d.getTime() : Infinity; };
    return [...dinAchizitii, ...borderouri].map((row, i) => ({ row, i })).sort((a, b) => ts(a.row) - ts(b.row) || a.i - b.i).map(x => x.row);
  };
  // Foaia „Achizitii Persoane Juridice” din Raportul Complet: doar achizitiile cu nr. document. Borderourile raman numai in foaia Registru PF,
  // deci si achizitiile care sunt de fapt un borderou trecut manual aici (GK 18054...) nu se mai repeta.
  const buildColRowsFaraBorderouri = () => {
    const borderouri = registru.filter(r => inRange(r.data));
    return colRows.filter(r => r.nr_doc && inRange(r.data) && !borderouri.some((b) => borderouEAchizitie(b, r))).map(achizitieRow)
      .map((row, i) => ({ row, i })).sort((a, b) => { const ts = (x) => { const d = parseDateRO(x[2]); return d ? d.getTime() : Infinity; }; return ts(a.row) - ts(b.row) || a.i - b.i; }).map(x => x.row);
  };
  const achizitieRow = (r) => {
    const cant = parseSuma(r.cant) || 0;
    const pu = parseSuma(r.pret) || 0;
    const v = cant * pu;
    const imp = Math.round(v * 0.1);
    const tax = Math.round(v * 0.02);
    const fd = produseList.find(p => p.den === r.produs);
    const codSaga = fd?.cod_art || "";
    const denSaga = fd?.den || r.produs || "";
    return [r.serie || "", r.nr_doc || "", r.data || "", r.furn || "", "", "", denSaga, codSaga, cant, pu, "", "", "", r.produs || "", imp, tax, v];
  };

  const buildLivRows = () => livRows.filter(r => r.nr && inRange(r.data)).map(r => {
    const cant = parseSuma(r.cant) || 0;
    const pu = parseSuma(r.pret) || 0;
    const v = cant * pu;
    const fd = produseList.find(p => p.den === r.produs);
    const codSaga = fd?.cod_art || "";
    const denSaga = fd?.den || r.produs || "";
    return [r.nr || "", r.data || "", r.client || "", denSaga, codSaga, cant, pu, v, r.fact || "", r.inc || ""];
  });

  const buildTicheteRows = () => ticheteList
    .filter(t => inRange(t.data))
    .slice()
    .sort((a, b) => (parseInt(a.nr_tichet) || 0) - (parseInt(b.nr_tichet) || 0))
    .map(t => [
      t.serie || "", t.nr_tichet || "", t.data || "", t.tip || "", t.status || "",
      t.ora_intrare || "", t.ora_iesire || "",
      t.partener || "", t.partener_cui || "", t.transportator || "", t.transportator_cui || "",
      t.nr_masina || "", t.sofer || "", t.material || "",
      parseSuma(t.brut) || "", parseSuma(t.tara) || "", parseSuma(t.net) || "",
      t.factura || "", t.aviz || "", t.operator || "", t.obs || "",
    ]);

  const buildStocRows = () => {
    const miscariFiltrate = getMiscari().filter(m => inRange(m.data));
    return calcStoc(miscariFiltrate)
      .slice()
      .sort((a, b) => (a.produs || "").localeCompare(b.produs || ""))
      .map(r => [
        r.produs || "", r.cod || "", r.cod_art || "",
        r.intrari || 0, r.iesiri || 0, r.cant || 0,
        r.pm ? Math.round(r.pm * 100) / 100 : 0,
        Math.round(Math.max(0, r.cant || 0) * (r.pm || 0)),
      ]);
  };

  const loadXLSX = async () => {
    if (window.XLSX) return window.XLSX;
    await new Promise((res) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
      s.onload = res;
      document.head.appendChild(s);
    });
    return window.XLSX;
  };

  // Importul fractiilor se face in DEEE -> Dezmembrare; cand deschizi Rapoartele reluam lista din baza, ca sa fie cea de acum
  useEffect(() => {
    if (tab !== "rapoarte") return;
    let activ = true;
    (async () => {
      const toate = [];
      for (let de = 0; de < 100000; de += 1000) {
        const { data, error } = await sb.from("fractii_tratare").select("*").order("created_at", { ascending: true }).order("id", { ascending: true }).range(de, de + 999);
        if (error || !data) return;
        toate.push(...data);
        if (data.length < 1000) break;
      }
      if (activ) setFractiiTratare(toate);
    })();
    return () => { activ = false; };
  }, [tab]);
  // Luna pentru foile „Fractii” si „Centralizator” din Raportul Complet: cele alese in lista, altfel ultima luna cu fractii importate
  const luniFractii = [...new Set(fractiiTratare.map((f) => f.luna))].sort((a, b) => comparaLuni(b, a));
  const lunaCentr = rapLunaCentr === "-" ? "" : (luniFractii.includes(rapLunaCentr) ? rapLunaCentr : (luniFractii[0] || ""));

  const exportExcel = async (type) => {
    setRapLoading(true);
    try {
      // Raportul Complet cu Centralizator foloseste biblioteca cu stiluri (tabele colorate); daca nu se incarca, iese la fel, dar fara culori
      const cuCentralizator = type === "all" && !!lunaCentr;
      const XLSX = (cuCentralizator && await incarcaXLSXStil()) || await loadXLSX();
      const wb = XLSX.utils.book_new();
      let fileName = "raport.xlsx";
      // primele foi: Centralizator <Luna>, apoi Fractii
      if (cuCentralizator) {
        const fr = fractiiTratare.filter((f) => f.luna === lunaCentr);
        adaugaFoaie(XLSX, wb, "Centralizator " + numeLunaMare(lunaCentr).split(" ")[0],
          construiesteCentralizator({ luna: lunaCentr, achizitii: colRows, borderouri: registru, pvuri: pvList, livrari: livRows, produse: produseList, fractii: fr }));
        adaugaFoaie(XLSX, wb, "Fractii", foaieFractii(lunaCentr, fr));
      }
      if (type === "pf" || type === "all") {
        const rows = buildPFRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS, ...rows]);
        ws["!cols"] = RAP_HEADERS.map(h => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, "Achizitii Persoane Fizice");
        if (type === "pf") fileName = `raport_PF_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "pj" || type === "all") {
        const rows = buildPJRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS, ...rows]);
        ws["!cols"] = RAP_HEADERS.map(h => ({ wch: Math.max(12, h.length + 2) }));
        // Excel nu accepta nume de foaie peste 31 de caractere, deci „Achizitii Persoane Juridice (titlu gratuit)” e prescurtat
        XLSX.utils.book_append_sheet(wb, ws, "Achizitii PJ (titlu gratuit)");
        if (type === "pj") fileName = `raport_PJ_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "col" || type === "all") {
        // Raportul Complet: fara borderouri (sunt in foaia Persoane Fizice). Exportul separat „Achizitii” le pastreaza, ca sa fie lista completa.
        const rows = type === "all" ? buildColRowsFaraBorderouri() : buildColRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS, ...rows]);
        ws["!cols"] = RAP_HEADERS.map(h => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, type === "all" ? "Achizitii Persoane Juridice" : "Achiziții");
        if (type === "col") fileName = `raport_Achizitii_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "liv" || type === "all") {
        const rows = buildLivRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS_VANZARI, ...rows]);
        ws["!cols"] = RAP_HEADERS_VANZARI.map(h => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, "Vânzări");
        if (type === "liv") fileName = `raport_Vanzari_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "tic" || type === "all") {
        const rows = buildTicheteRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS_TICHETE, ...rows]);
        ws["!cols"] = RAP_HEADERS_TICHETE.map(h => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, "Tichete Cântar");
        if (type === "tic") fileName = `raport_TicheteCantar_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "stoc" || type === "all") {
        const rows = buildStocRows();
        const ws = XLSX.utils.aoa_to_sheet([RAP_HEADERS_STOC, ...rows]);
        ws["!cols"] = RAP_HEADERS_STOC.map(h => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, "Stoc pe Deșeu");
        if (type === "stoc") fileName = `raport_Stoc_${today().replace(/\./g, "-")}.xlsx`;
      }
      if (type === "all") fileName = `raport_complet_${today().replace(/\./g, "-")}.xlsx`;
      XLSX.writeFile(wb, fileName);
    } catch (e) { alert("Eroare export: " + e.message); }
    setRapLoading(false);
  };

  // Export Excel strict pe ce e afisat dupa filtre (Achizitii / Vanzari): aceleasi coloane ca tabelul din aplicatie, plus un rand de total
  const exportFiltrat = async (tip, randuri) => {
    if (!randuri.length) { alert("Nu există înregistrări pentru filtrele alese."); return; }
    setRapLoading(true);
    try {
      const XLSX = await loadXLSX();
      let antet, linii, total, nume, foaie;
      if (tip === "col") {
        antet = ["Data", "Furnizor", "Nr. doc.", "Categorie", "Produs", "Cant.(kg)", "Preț", "Total (lei)", "Fără Imp.12%", "Achitat", "Achitat De", "Din casă", "OTR", "Detalii"];
        linii = randuri.map((r) => { const cant = parseSuma(r.cant) || 0, pret = parseSuma(r.pret) || 0, tot = cant * pret; return [r.data || "", r.furn || "", r.nr_doc || "", r.cat || "", r.produs || "", cant, pret, +tot.toFixed(2), tot ? +(tot * 0.88).toFixed(2) : 0, r.ach || "", r.ach_de || "", r.din_casa ? "Da" : "", r.otr || "", r.det || ""]; });
        total = ["TOTAL", "", "", "", "", linii.reduce((x, l) => x + l[5], 0), "", +linii.reduce((x, l) => x + l[7], 0).toFixed(2), +linii.reduce((x, l) => x + l[8], 0).toFixed(2), "", "", "", "", ""];
        nume = "Achizitii"; foaie = "Achiziții";
      } else {
        antet = ["Data", "Nr. doc.", "Client", "Produs", "Cant.(kg)", "Preț", "Total (lei)", "Facturat", "Încasat", "Detalii", "Aparține", "Suma achitată", "Rest de achitat"];
        linii = randuri.map((r) => { const cant = parseSuma(r.cant) || 0, pret = parseSuma(r.pret) || 0; const areS = String(r.suma_achitata || "").trim() !== ""; const plat = areS ? (parseSuma(r.suma_achitata) || 0) : ""; return [r.data || "", r.nr || "", r.client || "", r.produs || "", cant, pret, +(cant * pret).toFixed(2), r.fact || "", r.inc || "", r.det || "", r.apartine || "", plat, areS ? +(cant * pret - plat).toFixed(2) : ""]; });
        total = ["TOTAL", "", "", "", linii.reduce((x, l) => x + l[4], 0), "", +linii.reduce((x, l) => x + l[6], 0).toFixed(2), "", "", "", "", +linii.reduce((x, l) => x + (l[11] || 0), 0).toFixed(2), +linii.reduce((x, l) => x + (l[12] || 0), 0).toFixed(2)];
        nume = "Vanzari"; foaie = "Vânzări";
      }
      const ws = XLSX.utils.aoa_to_sheet([antet, ...linii, total]);
      ws["!cols"] = antet.map((h) => ({ wch: Math.max(12, h.length + 2) }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, foaie);
      XLSX.writeFile(wb, `${nume}_filtrat_${today().replace(/\./g, "-")}.xlsx`);
    } catch (e) { alert("Eroare export: " + e.message); }
    setRapLoading(false);
  };

  // ── Import/Export Schemas ────────────────────────────────
  const IMPORT_SCHEMAS = {
    registru_pf: {
      label: "📄 Registru PF (Borderouri)",
      table: "registru",
      color: "#1565c0",
      columns: [
        { excel: "Serie", field: "serie" },
        { excel: "Nr", field: "nr" },
        { excel: "Data", field: "data" },
        { excel: "Furnizor", field: "furnizor" },
        { excel: "Adresa", field: "adresa" },
        { excel: "CNP", field: "cnp" },
        { excel: "Denumire", field: "denumire" },
        { excel: "Cantitate (kg)", field: "cantitate", type: "number" },
        { excel: "Pret Unitar", field: "pu", type: "number" },
        { excel: "Trasabilitate", field: "trasabilitate" },
      ],
    },
    registru_pj: {
      label: "📋 Registru PJ (PV-uri)",
      table: "procese_verbale",
      color: "#e65100",
      isPV: true, // special handling - group by serie+nr
      columns: [
        { excel: "Serie", field: "serie" },
        { excel: "Nr PV", field: "nr_pv" },
        { excel: "Nr Anexa", field: "nr_anexa" },
        { excel: "Data", field: "data" },
        { excel: "Client Denumire", field: "client_denumire" },
        { excel: "Client CUI", field: "client_cui" },
        { excel: "Client Adresa", field: "client_adresa" },
        { excel: "Client Reg Com", field: "client_reg_com" },
        { excel: "Client Reprezentant", field: "client_reprezentant" },
        { excel: "Delegat", field: "delegat" },
        { excel: "Nr Masina", field: "nr_masina" },
        { excel: "Licenta", field: "licenta" },
        { excel: "Destinatie", field: "destinatie" },
        { excel: "Material Denumire", field: "_mat_den" },
        { excel: "Material Cod HG", field: "_mat_cod" },
        { excel: "Material Cod SAGA", field: "_mat_cod_art" },
        { excel: "Material Cantitate (kg)", field: "_mat_cant", type: "number" },
        { excel: "Trasabilitate", field: "trasabilitate" },
      ],
    },
    cheltuieli: {
      label: "💸 Cheltuieli",
      table: "cheltuieli",
      color: "#c62828",
      columns: [
        { excel: "Data", field: "data" },
        { excel: "GK/Deee", field: "gk" },
        { excel: "Total (lei)", field: "suma", type: "number" },
        { excel: "Categorie", field: "cat" },
        { excel: "Detalii", field: "det" },
        { excel: "Achitat", field: "ach" },
        { excel: "Achitat De", field: "ach_de" },
        { excel: "Note", field: "note" },
      ],
    },
    colectari: {
      label: "🚛 Achiziții",
      table: "colectari",
      color: "#059669",
      columns: [
        { excel: "Data", field: "data" },
        { excel: "Agent", field: "agent" },
        { excel: "Furnizor", field: "furn" },
        { excel: "Serie", field: "serie" },
        { excel: "Nr. Document", field: "nr_doc" },
        { excel: "Categorie", field: "cat" },
        { excel: "Produs", field: "produs" },
        { excel: "Cantitate (kg)", field: "cant", type: "number" },
        { excel: "Pret", field: "pret", type: "number" },
        { excel: "Achitat", field: "ach" },
        { excel: "Achitat De", field: "ach_de" },
        { excel: "Detalii", field: "det" },
      ],
    },
    livrari: {
      label: "📤 Vânzări",
      table: "livrari",
      color: "#6a1b9a",
      columns: [
        { excel: "Data", field: "data" },
        { excel: "Nr", field: "nr" },
        { excel: "Client", field: "client" },
        { excel: "Produs", field: "produs" },
        { excel: "Cantitate (kg)", field: "cant", type: "number" },
        { excel: "Pret", field: "pret", type: "number" },
        { excel: "Facturat", field: "fact" },
        { excel: "Incasat", field: "inc" },
        { excel: "Detalii", field: "det" },
      ],
    },
  };

  // Export template (empty Excel with headers)
  const exportTemplate = async (key) => {
    const schema = IMPORT_SCHEMAS[key];
    if (!schema) return;
    try {
      const XLSX = await loadXLSX();
      const headers = schema.columns.map(c => c.excel);
      const ws = XLSX.utils.aoa_to_sheet([headers]);
      ws["!cols"] = headers.map(h => ({ wch: Math.max(12, h.length + 4) }));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, schema.label.replace(/[^a-zA-Z0-9 ]/g, "").trim().slice(0, 30));
      XLSX.writeFile(wb, `Template_${key}_${today().replace(/\./g, "-")}.xlsx`);
    } catch (e) { alert("Eroare: " + e.message); }
  };

  // Import from Excel
  const importFromExcel = async (file, key) => {
    const schema = IMPORT_SCHEMAS[key];
    if (!schema) return;
    setImpLoading(true);
    setImpResult(null);
    try {
      const XLSX = await loadXLSX();
      const buffer = await file.arrayBuffer();
      const wb = XLSX.read(buffer, { type: "array", cellDates: true });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(ws, { defval: "", raw: true });
      if (rows.length === 0) {
        setImpResult({ success: false, message: "Fișierul e gol sau nu are header valid." });
        setImpLoading(false);
        return;
      }

      // Helper: convert various date formats to DD.MM.YYYY
      const toDateRO = (val) => {
        if (val instanceof Date) {
          return `${String(val.getDate()).padStart(2,"0")}.${String(val.getMonth()+1).padStart(2,"0")}.${val.getFullYear()}`;
        }
        if (typeof val === "number" && val > 25000 && val < 100000) {
          // Excel serial number
          const d = new Date(Math.round((val - 25569) * 86400 * 1000));
          return `${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()}`;
        }
        return String(val).trim();
      };

      const dateRe = /^\d{2}\.\d{2}\.\d{4}$/;
      const produseSet = new Set(produseList.map(p => p.den.toUpperCase()));

      // ── VALIDATION PASS ──
      const validationErrors = [];
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        // Skip totally empty rows
        const hasAny = Object.values(row).some(v => v !== "" && v !== null && v !== undefined);
        if (!hasAny) continue;

        for (const col of schema.columns) {
          let val = row[col.excel];
          if (val === undefined || val === "") continue;

          // Date validation
          if (col.field === "data") {
            const dStr = toDateRO(val);
            if (!dateRe.test(dStr)) {
              validationErrors.push(`Rândul ${i + 2} — coloana "${col.excel}": format invalid "${val}". Necesar: DD.MM.YYYY (ex: 15.05.2026)`);
            }
          }

          // Denumire validation (PF, PJ materiale, Colectari produs, Livrari produs)
          if ((col.field === "denumire" || col.field === "_mat_den" || col.field === "produs") && val) {
            const upper = String(val).toUpperCase().trim();
            if (!produseSet.has(upper)) {
              validationErrors.push(`Rândul ${i + 2} — denumire "${val}" nu există în lista de produse SAGA. Verifică ortografia.`);
            }
          }
        }
      }

      if (validationErrors.length > 0) {
        setImpResult({
          success: false,
          message: `❌ Import RESPINS — ${validationErrors.length} erori de validare. Corectează fișierul și încearcă din nou.`,
          errors: validationErrors.slice(0, 30)
        });
        setImpLoading(false);
        return;
      }

      // ── INSERT PASS ──
      let inserted = 0;
      let errors = [];

      if (schema.isPV) {
        // Special handling for PV - group rows by serie+nr_pv
        const pvMap = {};
        for (const row of rows) {
          const serie = row["Serie"] || "A";
          const nr = String(row["Nr PV"] || "").trim();
          if (!nr) continue;
          const key2 = `${serie}__${nr}`;
          if (!pvMap[key2]) {
            pvMap[key2] = {
              serie, nr_pv: nr,
              nr_anexa: String(row["Nr Anexa"] || nr).trim(),
              data: toDateRO(row["Data"]) || today(),
              client_denumire: String(row["Client Denumire"] || "").trim(),
              client_cui: String(row["Client CUI"] || "").trim(),
              client_adresa: String(row["Client Adresa"] || "").trim(),
              client_reg_com: String(row["Client Reg Com"] || "").trim(),
              client_reprezentant: String(row["Client Reprezentant"] || "").trim(),
              delegat: String(row["Delegat"] || "").trim(),
              nr_masina: String(row["Nr Masina"] || "").trim(),
              licenta: String(row["Licenta"] || "").trim(),
              destinatie: String(row["Destinatie"] || "Valorificare").trim(),
              trasabilitate: String(row["Trasabilitate"] || "").trim(),
              materiale: [],
            };
          }
          const matDen = row["Material Denumire"];
          if (matDen) {
            const denStr = String(matDen).trim();
            // Auto-fill Cod HG and Cod SAGA from produseList
            const fd = produseList.find(p => p.den.toUpperCase() === denStr.toUpperCase());
            pvMap[key2].materiale.push({
              den: fd?.den || denStr,
              cod: row["Material Cod HG"] || fd?.cod || "",
              cod_art: row["Material Cod SAGA"] || fd?.cod_art || "",
              cant: parseSuma(String(row["Material Cantitate (kg)"]).replace(/,/g, ".")) || 0,
            });
          }
        }
        for (const pv of Object.values(pvMap)) {
          try {
            const { error } = await sb.from(schema.table).insert(pv);
            if (error) errors.push(`PV ${pv.serie} #${pv.nr_pv}: ${error.message}`);
            else inserted++;
          } catch (e) { errors.push(`PV ${pv.serie} #${pv.nr_pv}: ${e.message}`); }
        }
      } else {
        // Standard row-by-row insert
        for (let i = 0; i < rows.length; i++) {
          const row = rows[i];
          const record = {};
          let hasData = false;
          for (const col of schema.columns) {
            let val = row[col.excel];
            if (val === undefined || val === "") { record[col.field] = col.type === "number" ? 0 : ""; continue; }
            if (col.field === "data") {
              val = toDateRO(val);
            } else if (col.type === "number") {
              val = parseSuma(String(val).replace(/,/g, ".")) || 0;
            } else {
              val = String(val).trim();
            }
            record[col.field] = val;
            if (val !== "" && val !== 0) hasData = true;
          }
          if (!hasData) continue;

          // ── AUTO-CALCULATE VALOARE for Registru PF ──
          if (key === "registru_pf") {
            const cant = parseSuma(record.cantitate) || 0;
            const pu = parseSuma(record.pu) || 0;
            const v = cant * pu;
            const imp = Math.round(v * 0.1);
            const tx = Math.round(v * 0.02);
            record.valoare = Math.round(v - imp - tx);
          }

          try {
            const { error } = await sb.from(schema.table).insert(record);
            if (error) errors.push(`Rândul ${i + 2}: ${error.message}`);
            else inserted++;
          } catch (e) { errors.push(`Rândul ${i + 2}: ${e.message}`); }
        }
      }

      await logAction("import", schema.table, "", { count: inserted });
      setImpResult({
        success: errors.length === 0,
        message: `${errors.length === 0 ? "✅" : "⚠️"} Import finalizat: ${inserted} înregistrări adăugate.${errors.length ? ` ${errors.length} erori la inserare.` : ""}`,
        errors: errors.slice(0, 10)
      });
    } catch (e) {
      setImpResult({ success: false, message: "Eroare la citire fișier: " + e.message });
    }
    setImpLoading(false);
  };

  // ── Trasabilitate functions ──────────────────────────────
  // Combined entries (PF + PJ)
  const getTrasEntries = () => {
    const pfEntries = registru.map(r => ({
      type: "PF", id: r.id, refId: r.id, serie: r.serie, nr: r.nr, data: r.data,
      furnizor: r.furnizor || "", cui_cnp: r.cnp || "", denumire: r.denumire || "",
      cant: parseSuma(r.cantitate) || 0, trasabilitate: r.trasabilitate || ""
    }));
    const pjEntries = pvList.flatMap(p => {
      const mats = (p.materiale || []).filter(m => m.den);
      return mats.map((m, mi) => ({
        type: "PJ", id: `${p.id}__${mi}`, refId: p.id, matIndex: mi,
        serie: p.serie, nr: p.nr_pv, data: p.data,
        furnizor: p.client_denumire || "", cui_cnp: p.client_cui || "", denumire: m.den || "",
        cant: parseSuma(m.cant) || 0, trasabilitate: p.trasabilitate || ""
      }));
    });
    return [...pfEntries, ...pjEntries];
  };

  const updTrasabilitate = async (entry, value) => {
    if (entry.type === "PF") {
      setRegistru(p => p.map(r => r.id === entry.refId ? { ...r, trasabilitate: value } : r));
      await sb.from("registru").update({ trasabilitate: value }).eq("id", entry.refId);
      logAction("update", "registru", entry.refId, { trasabilitate: value });
    } else {
      setPvList(p => p.map(x => x.id === entry.refId ? { ...x, trasabilitate: value } : x));
      await sb.from("procese_verbale").update({ trasabilitate: value }).eq("id", entry.refId);
      logAction("update", "procese_verbale", entry.refId, { trasabilitate: value });
    }
  };

  const monthOf = (dateStr) => {
    const d = parseDateRO(dateStr);
    if (!d) return "";
    return `${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`;
  };

  const trasEntries = getTrasEntries();
  const trasCompanies = [...new Set(trasEntries.map(e => e.trasabilitate).filter(Boolean))].sort();
  const trasMonthsList = [...new Set(trasEntries.map(e => monthOf(e.data)).filter(Boolean))].sort();

  const trasFiltered = trasEntries.filter(e => {
    if (trasMode === "assigned" && !e.trasabilitate) return false;
    if (trasMode === "unassigned" && e.trasabilitate) return false;
    if (trasFilter && !(e.furnizor?.toLowerCase().includes(trasFilter.toLowerCase()) || e.trasabilitate?.toLowerCase().includes(trasFilter.toLowerCase()) || e.denumire?.toLowerCase().includes(trasFilter.toLowerCase()))) return false;
    if (trasMonth && monthOf(e.data) !== trasMonth) return false;
    return true;
  });

  const LUNI_RO = ["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"];

  // ── Generator: Anexa de raportare (PDF A4) ───────────────
  const generateAnexaRaportare = () => {
    if (!trasCompany) { alert("Selectează firma!"); return; }
    if (!trasMonth) { alert("Selectează luna!"); return; }
    // Include both PF and PJ entries
    const entries = trasEntries.filter(e => e.trasabilitate === trasCompany && monthOf(e.data) === trasMonth);
    if (!entries.length) { alert("Nicio înregistrare găsită pentru firma și luna selectată!"); return; }

    const [mm, yyyy] = trasMonth.split(".");
    const lunaText = LUNI_RO[parseInt(mm) - 1].charAt(0).toUpperCase() + LUNI_RO[parseInt(mm) - 1].slice(1);

    // Group by material
    const byMat = {};
    entries.forEach(e => {
      const key = e.denumire;
      if (!byMat[key]) byMat[key] = [];
      byMat[key].push(e);
    });

    // Build rows HTML
    let nrCrt = 1;
    let totalGen = 0;
    let rowsHTML = "";
    Object.entries(byMat).forEach(([matName, items]) => {
      // Short material name
      const codMatch = matName.match(/COD[:\s\-]*(\d{2}\s*\d{2}\s*\d{2})/);
      const matShort = codMatch
        ? matName.replace(/-?\s*COD[\s\S]*$/i, '').trim() + ' - ' + codMatch[1]
        : matName;
      let matTotal = 0;
      items.forEach(item => {
        rowsHTML += `<tr>
          <td style="border:1px solid #000;padding:3px 5px;text-align:center;">${nrCrt++}</td>
          <td style="border:1px solid #000;padding:3px 5px;">${item.furnizor}</td>
          <td style="border:1px solid #000;padding:3px 5px;font-family:monospace;">${item.cui_cnp}</td>
          <td style="border:1px solid #000;padding:3px 5px;">${matShort}</td>
          <td style="border:1px solid #000;padding:3px 5px;text-align:right;">${item.cant}</td>
          <td style="border:1px solid #000;padding:3px 5px;">${item.nr}/${item.data}</td>
        </tr>`;
        matTotal += item.cant;
      });
      // Subtotal row - only show total, no material name in name column
      rowsHTML += `<tr style="background:#eee;">
        <td style="border:1px solid #000;padding:3px 5px;"></td>
        <td style="border:1px solid #000;padding:3px 5px;font-weight:bold;text-align:right;" colspan="3">Subtotal ${matShort}</td>
        <td style="border:1px solid #000;padding:3px 5px;text-align:right;font-weight:bold;">${matTotal}</td>
        <td style="border:1px solid #000;padding:3px 5px;"></td>
      </tr>`;
      totalGen += matTotal;
    });
    // TOTAL row
    rowsHTML += `<tr style="background:#ddd;">
      <td colspan="4" style="border:1px solid #000;padding:5px;font-weight:bold;text-align:center;">TOTAL</td>
      <td style="border:1px solid #000;padding:5px;text-align:right;font-weight:bold;">${totalGen}</td>
      <td style="border:1px solid #000;padding:5px;"></td>
    </tr>`;

    const dataDoc = `31-${mm}-${String(yyyy).slice(-2)}`;

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Anexa raportare ${trasCompany} ${trasMonth}</title>
<style>
@page { size: A4 portrait; margin: 10mm; }
body { font-family: 'Times New Roman', serif; font-size: 9pt; margin: 0; padding: 0; color: #000; }
.container { padding: 5mm; }
table { width: 100%; border-collapse: collapse; font-size: 8.5pt; }
th { border: 1px solid #000; padding: 4px 5px; background: #f0f0f0; font-weight: bold; }
</style></head>
<body>
<div class="container">
  <div style="text-align: right; font-weight: bold; font-size: 10pt; margin-bottom: 6px;">Anexa 4.1.A</div>
  <div style="text-align: center; font-weight: bold; font-size: 11pt; margin: 4px 0;">BORDEROU DE COLECTARE A DESEURILOR DE AMBALAJE DIN FLUX MUNICIPAL AL GREENKRAFT SRL</div>
  <div style="text-align: center; font-weight: bold; margin-bottom: 8px;">in luna ${lunaText} ${yyyy}</div>
  <div style="font-size: 8pt; margin-bottom: 8px;"><strong>Nota:</strong> cantitatile se raporteaza in kilograme</div>
  <table>
    <thead><tr>
      <th style="width: 30px;">Nr crt</th>
      <th>Nume si prenume / Firma</th>
      <th style="width: 95px;">CNP / CUI</th>
      <th style="width: 150px;">Tip material Deseu amb/Cod deseu *)</th>
      <th style="width: 70px;">Cantitate (kg)</th>
      <th style="width: 110px;">Nr si data document de colectare</th>
    </tr></thead>
    <tbody>${rowsHTML}</tbody>
  </table>
  <div style="font-size: 8pt; margin-top: 10px;"><strong>*) conf Anexa nr 2 din HG 856/2002 (Decizia 2014/955/UE)</strong></div>
  <div style="font-size: 8pt;"><strong>Din flux municipal = achizitie de la populatie</strong></div>
  <div style="font-size: 8pt;">Materialele compozite se incadreaza in functie de materialul preponderent</div>
  <div style="display: flex; justify-content: space-between; margin-top: 25px; font-size: 9pt;">
    <div>
      <div>${dataDoc}</div>
      <div style="margin-top: 4px;">Nume, Prenume, Functie</div>
      <div style="font-weight: bold;">MIHAI GANA</div>
      <div>Gestionar Depozit</div>
    </div>
    <div style="text-align: right;">Semnatura si stampila</div>
  </div>
</div>
</body></html>`;

    const w = window.open("", "_blank");
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };

  // ── Generator: Declaratia (PDF cu auto-increment) ────────
  const generateDeclaratia = async () => {
    if (!trasCompany) { alert("Selectează firma!"); return; }
    if (!trasMonth) { alert("Selectează luna!"); return; }
    const entries = trasEntries.filter(e => e.trasabilitate === trasCompany && monthOf(e.data) === trasMonth);
    if (!entries.length) { alert("Nicio înregistrare găsită!"); return; }

    setTrasGenLoading(true);
    try {
      // Group by material
      const byMat = {};
      entries.forEach(e => { byMat[e.denumire] = (byMat[e.denumire] || 0) + e.cant; });

      // Get next number from declaratii table
      const { data: maxData } = await sb.from("declaratii").select("numar").order("numar", { ascending: false }).limit(1);
      let nextNr = (maxData && maxData[0] && maxData[0].numar ? maxData[0].numar : (parseInt(trasNrInreg) || 0)) + 1;

      const [mm, yyyy] = trasMonth.split(".");
      const lunaText = LUNI_RO[parseInt(mm) - 1];
      const contract = trasContract || "ECO 17/01.07.2024";
      const factura = trasFactura || "GKF ____";
      const dataDecl = `31.${mm}.${yyyy}`;

      // Build one HTML with all declarations (page break between)
      let allDeclHTML = "";
      const insertsToSave = [];

      for (const [matName, totalCant] of Object.entries(byMat)) {
        const matCode = matName.match(/COD[:\s\-]*(\d{2}\s*\d{2}\s*\d{2})/);
        const matLine = matCode
          ? matName.replace(/-?\s*COD[\s\S]*$/i, '').trim().toUpperCase() + ` - COD ${matCode[1]}`
          : matName.toUpperCase();
        const nrInreg = `${nextNr}/${dataDecl}`;

        allDeclHTML += `<div style="page-break-after: always; padding: 20mm; font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.6;">
  <div style="text-align: right; font-weight: bold;">Nr. Inregistrare ${nrInreg}</div>
  <br/><br/>
  <div style="text-align: center; font-weight: bold; font-size: 14pt; text-decoration: underline;">DECLARATIE PE PROPRIA RASPUNDERE</div>
  <br/><br/>
  <p style="text-align: justify; text-indent: 30px;">Subsemnatul <strong>ZICA ZISU CATALIN</strong>, in calitate de administrator al Societatii <strong>GREENKRAFT SRL</strong>, cu sediul in Afumati, Ilfov, inregistrata la Registrul Comertului J23/2426/2016 cod fiscal RO3619138, autorizatie de mediu nr. 233/22.12.2021, declar pe propria raspundere urmatoarele: <strong>${matLine}</strong> in cantitate de <strong>${totalCant} kg</strong>, generate de persoane fizice si/sau de persoane juridice de pe de teritoriul Romaniei, predate in luna ${lunaText} ${yyyy}, in baza contractului <strong>${contract}</strong>, conform factura/facturi <strong>${factura}</strong>, nu au mai fost si nu vor fi utilizate si/sau raportate la realizarea obiectivelor de valorificare si reciclare conf. Legii 249/2015 catre alti agenti economici, astfel cum sunt stabilite de legislatia in vigoare privind gestionarea ambalajelor si deseurilor de ambalaje.</p>
  <br/>
  <p style="text-align: justify; text-indent: 30px;">Prezenta declarație este data azi ${dataDecl}, pe propria raspundere, cunoscand ca falsul in declaratii, uzul de fals și înșelăciunea sunt sancționate de legislatia in vigoare cu pedeapsa cu închisoarea.</p>
  <br/><br/>
  <div style="font-weight: bold;">GREENKRAFT SRL</div>
  <div>Prin reprezentant legal/administrator</div>
  <div>Nume si Prenume <strong>ZICA ZISU CATALIN</strong></div>
  <br/><br/>
  <div>Semnatura (Stampila)</div>
  <div>..............................</div>
</div>`;

        insertsToSave.push({
          numar: nextNr,
          data: dataDecl,
          trasabilitate: trasCompany,
          material: matLine,
          cantitate: totalCant,
          luna: trasMonth,
          contract,
          factura
        });
        nextNr++;
      }

      // Save to DB
      await sb.from("declaratii").insert(insertsToSave);
      logAction("add", "declaratii", trasCompany, { luna: trasMonth, numar: insertsToSave.length });

      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Declaratie ${trasCompany} ${trasMonth}</title>
<style>@page { size: A4 portrait; margin: 0; } body { margin: 0; }</style>
</head><body>${allDeclHTML}</body></html>`;

      const w = window.open("", "_blank");
      w.document.write(html);
      w.document.close();
      w.focus();
      setTimeout(() => w.print(), 300);
    } catch (e) { alert("Eroare: " + e.message); }
    setTrasGenLoading(false);
  };

  // ── Generator: PDF Toate Documentele ────────────────────
  const generatePDFToate = () => {
    if (!trasCompany) { alert("Selectează firma!"); return; }
    if (!trasMonth) { alert("Selectează luna!"); return; }

    // Find unique PF borderouri and PJ PVs
    const pfKeys = new Set();
    trasEntries.filter(e => e.trasabilitate === trasCompany && monthOf(e.data) === trasMonth && e.type === "PF").forEach(e => pfKeys.add(`${e.serie}__${e.nr}`));
    const pjIds = new Set();
    trasEntries.filter(e => e.trasabilitate === trasCompany && monthOf(e.data) === trasMonth && e.type === "PJ").forEach(e => pjIds.add(e.refId));

    if (pfKeys.size === 0 && pjIds.size === 0) { alert("Nicio înregistrare găsită!"); return; }

    // Build borderou objects
    const bordList = [];
    pfKeys.forEach(key => {
      const [serie, nr] = key.split("__");
      const rows = registru.filter(r => r.serie === serie && String(r.nr) === String(nr));
      if (!rows.length) return;
      const first = rows[0];
      bordList.push({
        serie, nr,
        data: first.data || "",
        det: first.furnizor || "",
        dom: first.adresa || "",
        ci_s: "", ci_n: "", ci_e: "", ci_v: "",
        cnp: first.cnp || "",
        trans: "Auto",
        sursa: sursaDinRegistru(rows),
        produse: rows.map(r => {
          const fd = produseList.find(p => p.den === r.denumire || p.den.toUpperCase() === r.denumire);
          return { den: r.denumire || "", cod: fd?.cod || "", cant: r.cantitate || "", pret: r.pu || "" };
        }),
      });
    });

    const pvDocs = [...pjIds].map(id => pvList.find(p => p.id === id)).filter(Boolean);

    // Set bundle state - components will render in hidden ref
    setPdfBundle({ borderouri: bordList, pvuri: pvDocs });

    setTimeout(() => {
      if (pdfBundleRef.current) {
        const c = pdfBundleRef.current.innerHTML;
        const w = window.open("", "_blank");
        w.document.write(`<html><head><title>Toate documentele - ${trasCompany} - ${trasMonth}</title><style>body{margin:0;padding:0;font-family:'Times New Roman',serif;} @page { size: A4; margin: 10mm; } @media print { .page-break-after { page-break-after: always; } }</style></head><body>${c}</body></html>`);
        w.document.close();
        w.focus();
        setTimeout(() => w.print(), 400);
      }
    }, 400);
  };

  // ── Print borderou din Registru ───────────────────────────
  // Reface borderoul din liniile lui de registru: sursa se deduce din valoarea neta, iar datele de
  // CI (care nu se salveaza in registru) se completeaza din fisa persoanei fizice, dupa CNP.
  const bordDinRegistru = (serie, nr, rows) => {
    const first = rows[0];
    const pf = pfList.find((f) => f.cod_fiscal && f.cod_fiscal === first.cnp);
    return {
      serie, nr: String(nr),
      data: first.data || "",
      det: first.furnizor || "",
      dom: first.adresa || "",
      ci_s: pf?.reg_com?.slice(0, 2) || "", ci_n: pf?.reg_com?.slice(2) || "",
      ci_e: pf?.inf_supl?.split("-")[0]?.trim() || "", ci_v: pf?.inf_supl?.split("-").slice(1).join("-").trim() || "",
      cnp: first.cnp || "",
      trans: "Auto",
      sursa: sursaDinRegistru(rows),
      produse: rows.map((r) => {
        const fd = produseList.find((p) => p.den === r.denumire || p.den.toUpperCase() === r.denumire);
        return {
          den: r.denumire || "",
          cod: fd?.cod || "",
          cant: r.cantitate || "",
          pret: r.pu || "",
        };
      }),
    };
  };
  // Printeaza dintr-o data toate borderourile din lista primita (ex. cele filtrate pe o luna),
  // fiecare pe pagina lui.
  const printBorderouriLista = (rows) => {
    const chei = [...new Set(rows.map((r) => `${r.serie}__${r.nr}`))];
    if (!chei.length) { alert("Nu există borderouri de printat pentru filtrele alese."); return; }
    if (chei.length > 40 && !window.confirm(`Se vor printa ${chei.length} borderouri. Continui?`)) return;
    const bordList = chei.map((k) => {
      const [serie, nr] = k.split("__");
      const grup = registru.filter((r) => r.serie === serie && String(r.nr) === String(nr));
      return grup.length ? bordDinRegistru(serie, nr, grup) : null;
    }).filter(Boolean).sort((a, b) => (parseInt(a.nr) || 0) - (parseInt(b.nr) || 0));
    setPdfBundle({ borderouri: bordList, pvuri: [] });
    setTimeout(() => {
      if (!pdfBundleRef.current) return;
      const c = pdfBundleRef.current.innerHTML;
      const w = window.open("", "_blank");
      w.document.write(`<html><head><title>Borderouri (${bordList.length})</title><style>body{margin:0;padding:0;font-family:'Times New Roman',serif;} @page{size:A4;margin:10mm;}</style></head><body>${c}</body></html>`);
      w.document.close(); w.focus();
      setTimeout(() => w.print(), 400);
    }, 400);
  };
  const printRegistruBord = (serie, nr) => {
    const rows = registru.filter((r) => r.serie === serie && String(r.nr) === String(nr));
    if (!rows.length) return;
    const bord = bordDinRegistru(serie, nr, rows);
    setPrintBord(bord);
    setTimeout(() => {
      if (regPrintRef.current) {
        const c = regPrintRef.current.innerHTML;
        const w = window.open("", "_blank");
        w.document.write(`<html><head><title>Borderou ${serie} ${nr}</title><style>body{margin:0;padding:16px;font-family:'Times New Roman',serif;}</style></head><body>${c}</body></html>`);
        w.document.close(); w.focus(); w.print();
      }
    }, 150);
  };

  // ── Preluare aviz FGO → Anexa 3 ───────────────────────────
  // Avizul se emite manual in FGO; de acolo ii descarcam PDF-ul si il citim aici,
  // ca sa nu mai rescriem datele in formularul Anexa 3.
  const incarcaPdfJs = async () => {
    if (window.pdfjsLib) return;
    await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = res;
      s.onerror = () => rej(new Error("Nu s-a putut încărca cititorul de PDF"));
      document.head.appendChild(s);
    });
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  };

  // Textul paginii, pe randuri (pdf.js da fragmente razlete; le grupam dupa pozitia pe verticala,
  // altfel se amesteca denumirea produsului cu cantitatea de pe alta coloana).
  const textPdfPeRanduri = async (pdf) => {
    const page = await pdf.getPage(1);
    const tc = await page.getTextContent();
    const randuri = new Map();
    tc.items.forEach((it) => {
      if (!String(it.str).trim()) return;
      const y = Math.round(it.transform[5]);
      const cheie = [...randuri.keys()].find((k) => Math.abs(k - y) <= 3);
      const k = cheie !== undefined ? cheie : y;
      if (!randuri.has(k)) randuri.set(k, []);
      randuri.get(k).push({ x: it.transform[4], w: it.width || 0, s: it.str });
    });
    // Intre fragmente departate pe orizontala punem " | ", ca sa se vada unde se
    // termina o coloana si incepe alta: altfel cantitatea "4 640" si preturile "0"
    // ajung lipite intr-un "4 640 0 0 0 0", din care nu se mai poate citi cantitatea.
    const PRAG_COLOANA = 6; // px intre sfarsitul unui fragment si inceputul urmatorului
    return [...randuri.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([, buc]) => {
        const sortate = buc.sort((a, b) => a.x - b.x);
        return sortate
          .map((b, i) => {
            if (i === 0) return b.s.trim();
            const prec = sortate[i - 1];
            return ((b.x - (prec.x + prec.w) > PRAG_COLOANA) ? " | " : " ") + b.s.trim();
          })
          .join("")
          .replace(/[ \t]+/g, " ")
          .trim();
      })
      .filter(Boolean)
      .join("\n");
  };

  // Delegatul (nume / serie+nr CI / nr auto) e scris pe randuri separate, intre
  // totalul avizului si "Intocmit de". Il citim din text, nu il lasam pe seama
  // modelului: pozitia e mereu aceeasi, iar un numar de masina ratat inseamna
  // o Anexa 3 incompleta.
  const RE_AUTO = /\b[A-Z]{1,2}\s?\d{2,3}\s?[A-Z]{3}\b/g;
  const RE_CI = /^[A-Z]{2}\s?\d{5,6}$/;
  const delegatDinText = (text) => {
    const linii = String(text || "").split("\n").map((l) => l.trim()).filter(Boolean);
    let iStart = -1;
    linii.forEach((l, i) => { if (/^TOTAL\b/i.test(l)) iStart = i; });
    let iEnd = linii.findIndex((l) => /Intocmit de/i.test(l));
    if (iEnd < 0) iEnd = linii.length;
    const fereastra = linii
      .slice(iStart + 1, iEnd)
      .filter((l) => !/^(Instructiuni|Banca|Total)\b/i.test(l) && !/IBAN/i.test(l) && !/^[\d\s|.,-]+$/.test(l));
    if (!fereastra.length) return null;
    const randAuto = fereastra.find((l) => (l.toUpperCase().match(RE_AUTO) || []).length > 0) || "";
    const auto = (randAuto.toUpperCase().match(RE_AUTO) || []).map((x) => x.replace(/\s+/g, "")).join(" ");
    const ci = fereastra.find((l) => l !== randAuto && RE_CI.test(l.toUpperCase().replace(/\s+/g, " ").trim())) || "";
    const nume = fereastra.find((l) => l !== randAuto && l !== ci && /[A-Za-z]{3}/.test(l) && !/^Actualizare/i.test(l)) || "";
    return { nume, ci, auto };
  };

  // "GREEN PACK S.R.L." si "GREEN PACK SRL" sunt aceeasi firma
  const normFirma = (s) => String(s || "").toUpperCase().replace(/\./g, "").replace(/[^A-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const doarCifre = (s) => String(s || "").replace(/\D/g, "");
  const gasesteFirma = (nume, cui, optiuni) => {
    const c = doarCifre(cui);
    if (c) {
      if (c === doarCifre(GREEN_KRAFT_IDENTITATE.cui)) return "GREEN KRAFT SRL";
      const dupaCui = [...pjList, ...pfList].find((f) => doarCifre(f.cod_fiscal) === c);
      if (dupaCui) return dupaCui.denumire;
    }
    const n = normFirma(nume);
    if (!n) return "";
    return optiuni.find((o) => normFirma(o) === n) || optiuni.find((o) => normFirma(o).startsWith(n) || n.startsWith(normFirma(o))) || "";
  };
  // "DESEURI MATERIALE PLASTICE - COD: 20 01 39" → produsul din Variabile → Produse.
  // In PDF denumirea se poate rupe pe doua randuri, asa ca ultima cifra a codului poate
  // lipsi ("...COD: 20 01"); de aceea incercam si potrivirea pe inceputul denumirii.
  const gasesteProdus = (denumire) => {
    const lista = PRODUSE_DYN;
    const n = normFirma(denumire);
    if (!n) return "";
    const exact = lista.find((p) => normFirma(p) === n);
    if (exact) return exact;
    const cod = String(denumire || "").match(/(\d{2})\s*(\d{2})\s*(\d{2})/);
    if (cod) {
      const codTxt = `${cod[1]} ${cod[2]} ${cod[3]}`;
      const dupaCod = lista.filter((p) => p.includes(codTxt));
      if (dupaCod.length === 1) return dupaCod[0];
      if (dupaCod.length > 1) {
        const cuvinte = n.split(" ").filter((w) => w.length > 3);
        return dupaCod.find((p) => cuvinte.every((w) => normFirma(p).includes(w))) || dupaCod[0];
      }
    }
    const prefix = lista.filter((p) => normFirma(p).startsWith(n));
    if (prefix.length === 1) return prefix[0];
    if (prefix.length > 1) return prefix.sort((a, b) => a.length - b.length)[0];
    return "";
  };
  // cantitatile din aviz vin ca "1 400" sau "1.400,5"
  const parseCant = (v) => {
    if (typeof v === "number") return v;
    const s = String(v || "").replace(/\s/g, "");
    return parseSuma(s);
  };

  const [avizLoading, setAvizLoading] = useState(false);
  const [avizRaport, setAvizRaport] = useState(null); // ce a reusit sa potriveasca si ce nu

  const preiaAvizFgo = async (file) => {
    if (!file) return;
    setAvizLoading(true);
    setAvizRaport(null);
    try {
      await incarcaPdfJs();
      const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      let text = await textPdfPeRanduri(pdf);
      let continut;
      if (text.replace(/\s/g, "").length > 120) {
        continut = [{ type: "text", text: `Acesta este textul unui aviz de însoțire a mărfii emis în FGO:\n\n${text}` }];
      } else {
        // aviz scanat, fara strat de text — il trimitem ca imagine
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width; canvas.height = viewport.height;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        continut = [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: canvas.toDataURL("image/jpeg", 0.85).split(",")[1] } }];
      }
      const intrebare = `Extrage datele avizului și returnează DOAR JSON valid, fără alt text:
{"aviz_serie":"ex GKF","aviz_numar":"ex 9004","data":"DD.MM.YYYY (data emiterii)",
"furnizor":{"denumire":"","cui":""},
"client":{"denumire":"","cui":""},
"delegat":{"nume":"","ci":"seria+nr CI","auto":"nr inmatriculare"},
"linii":[{"denumire":"denumirea exacta a produsului","um":"","cantitate":0}]}
Reguli:
- coloanele dintr-un rând sunt despărțite cu " | ". Rândul de produs are forma:
  nr | denumire | U.M. | Cant. | Preț unitar | Valoare | TVA | Total
  Exemplu: "1 | FIER DESEURI - COD 17 04 05 | BUC | 4 640 | 0 | 0 | 0 | 0" înseamnă cantitate 4640.
- cantitatea e TOT ce se află între separatoarele din coloana Cant., chiar dacă are spații
  (spațiul e separator de mii: "4 640" = 4640, "1 400" = 1400). Nu lua prețul sau TVA-ul drept cantitate.
- denumirea produsului se poate rupe pe două rânduri (ex. "...COD: 20 01" pe un rând și "39" pe următorul) — reconstituie-o întreagă
- delegatul, seria+nr CI și numărul de înmatriculare apar de obicei unul sub altul, spre finalul avizului
- dacă un câmp lipsește, pune ""`;

      const resp = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 1500, messages: [{ role: "user", content: [...continut, { type: "text", text: intrebare }] }] }),
      });
      const respText = await resp.text();
      if (!respText.trim()) throw new Error("Răspuns gol — verifică ANTHROPIC_API_KEY în Vercel");
      let data;
      try { data = JSON.parse(respText); } catch { throw new Error("Răspuns invalid: " + respText.slice(0, 150)); }
      if (data.error) throw new Error(JSON.stringify(data.error));
      const raw = data.content?.filter((c) => c.type === "text").map((c) => c.text).join("") || "";
      const curat = raw.replace(/```json|```/g, "").trim();
      const av = JSON.parse(curat.slice(curat.indexOf("{")));

      // completam din text ce a ratat modelul (ex. numarul de inmatriculare)
      const dinText = text ? delegatDinText(text) : null;
      if (dinText) {
        av.delegat = {
          nume: av.delegat?.nume || dinText.nume,
          ci: av.delegat?.ci || dinText.ci,
          auto: dinText.auto || av.delegat?.auto || "",
        };
      }
      aplicaAviz(av);
    } catch (e) {
      alert("Nu am putut citi avizul: " + e.message);
    }
    setAvizLoading(false);
  };

  // Datele unui aviz (din PDF sau trimise de extensie din FGO) → formularul Anexa 3.
  // Avizul venit din FGO e emis din contul nostru, deci expeditorul suntem noi.
  const aplicaAviz = (avIntrare) => {
      const av = avIntrare.furnizor ? avIntrare : { ...avIntrare, furnizor: { denumire: "GREEN KRAFT SRL", cui: GREEN_KRAFT_IDENTITATE.cui } };
      const optiuni = [...new Set([...ANEXA3_FIRME, ...pjList.map((f) => f.denumire), ...pfList.map((f) => f.denumire)].filter(Boolean))];
      const expeditor = gasesteFirma(av.furnizor?.denumire, av.furnizor?.cui, optiuni);
      const destinatar = gasesteFirma(av.client?.denumire, av.client?.cui, optiuni);
      // Transportatorul il aflam dupa numarul de inmatriculare, cautat in masinile
      // trecute pe fiecare partener (Variabile → Parteneri → Masini) — singurul loc
      // unde o masina e legata de o firma. Tabela `masini` e un fond comun, fara
      // firma, deci nu poate spune cine transporta.
      // Daca numarul nu e la niciun partener, lasam campul gol: un transportator
      // ghicit gresit strica Anexa 3.
      // Un camp poate contine doua numere (cap tractor + remorca), si in aviz si la
      // partener: "GR19WRX GR08ECO", "IF15DSW / IF16DSW". Le spargem si comparam
      // numar cu numar — e de ajuns ca unul singur sa fie al partenerului.
      const numereAuto = (x) => String(x || "").toUpperCase().split(/[^A-Z0-9-]+/)
        .map((t) => t.replace(/[^A-Z0-9]/g, "")).filter(Boolean);
      const auto = String(av.delegat?.auto || "").toUpperCase().trim();
      const numereAviz = numereAuto(auto);
      const potrivesteMasina = (m) => numereAuto(m.auto).some((n) => numereAviz.includes(n));
      const partenerCuMasina = numereAviz.length
        ? pjList.find((f) => (f.anexa3?.masini || []).some(potrivesteMasina))
        : null;
      const masinaGasita = partenerCuMasina
        ? (partenerCuMasina.anexa3.masini || []).find(potrivesteMasina)
        : null;
      const transportator = partenerCuMasina?.denumire || "";

      // Delegatul si masina sunt <select>-uri a caror valoare e chiar obiectul din lista
      // transportatorului, serializat. Trebuie sa luam obiectul DE ACOLO, nu unul construit
      // de noi: altfel difera ordinea cheilor si selectul ramane pe "— alege —".
      const infoTransp = transportator ? (a3FirmaInfo(transportator) || {}) : {};
      const delegatiTransp = infoTransp.delegati || [];
      const masiniTransp = infoTransp.masini || [];
      const delegatDinLista =
        delegatiTransp.find((d) => normFirma(d.nume) === normFirma(av.delegat?.nume)) ||
        (doarCifre(av.delegat?.ci) ? delegatiTransp.find((d) => doarCifre(d.ci) === doarCifre(av.delegat?.ci)) : null) ||
        null;
      const masinaDinLista = numereAviz.length ? masiniTransp.find(potrivesteMasina) : null;

      const linii = (av.linii || []).map((l) => ({
        categorie: gasesteProdus(l.denumire),
        kilograme: parseCant(l.cantitate) || "",
        original: l.denumire || "",
        // Anexa 3 se completeaza in kilograme; daca avizul are alta unitate
        // (in FGO unele articole sunt definite pe BUC), o semnalam ca sa fie verificata
        um: String(l.um || "").toUpperCase(),
      }));

      const dataAviz = av.data || today();
      setA3Nou((p) => ({
        ...p,
        // daca avizul numeste o firma pe care nu o gasim in Parteneri, golim campul:
        // o valoare ramasa de la formularul anterior ar parea corecta, desi nu e din aviz
        transportator: transportator || (auto ? "" : p.transportator),
        expeditor: av.furnizor?.denumire ? expeditor : p.expeditor,
        destinatar: av.client?.denumire ? destinatar : p.destinatar,
        // Anexa 3 se emite cu aceeasi serie si acelasi numar ca avizul
        serie: ANEXA3_SERII.includes(String(av.aviz_serie || "").toUpperCase()) ? String(av.aviz_serie).toUpperCase() : p.serie,
        numar: av.aviz_numar ? String(av.aviz_numar) : p.numar,
        data_incarcare: dataAviz, data_descarcare: dataAviz,
        delegat: delegatDinLista || (av.delegat?.nume ? { nume: av.delegat.nume, ci: av.delegat.ci || "" } : p.delegat),
        masina: masinaDinLista || (auto ? { auto, licenta: masinaGasita?.licenta || "", licenta_expira: masinaGasita?.licenta_expira || "" } : p.masina),
        linii: linii.length ? linii.map(({ categorie, kilograme }) => ({ categorie, kilograme: String(kilograme) })) : p.linii,
        kg_cunoscut: true,
        // inlocuim marcajul unui aviz incarcat anterior, ca sa nu se adune in Observatii
        obs: [String(p.obs || "").replace(/\s*•?\s*Aviz FGO [^•]*/g, "").trim(), `Aviz FGO ${[av.aviz_serie, av.aviz_numar].filter(Boolean).join(" ")}`].filter(Boolean).join(" • "),
      }));

      setAvizRaport({
        aviz: [av.aviz_serie, av.aviz_numar].filter(Boolean).join(" "),
        data: dataAviz,
        expeditor: { din: av.furnizor?.denumire || "", gasit: expeditor },
        destinatar: { din: av.client?.denumire || "", gasit: destinatar },
        transportator,
        delegat: av.delegat?.nume || "", auto,
        autoNecunoscut: !!auto && !partenerCuMasina,
        delegatNecunoscut: !!av.delegat?.nume && !delegatDinLista,
        linii,
      });
      setA3SubTab("nou");
      setPvSubTab("anexa3");
      setTab("pv");
  };

  // Avizele trimise din FGO de extensia Greenkraft. Primim doar mesaje de la
  // propria fereastra (content script-ul extensiei), nu din iframe-uri straine.
  const aplicaAvizRef = useRef(aplicaAviz);
  aplicaAvizRef.current = aplicaAviz;
  useEffect(() => {
    const onMesaj = (e) => {
      if (e.source !== window || e.origin !== window.location.origin) return;
      if (!e.data || e.data.type !== "FGO_AVIZ" || !e.data.payload) return;
      aplicaAvizRef.current(e.data.payload);
    };
    window.addEventListener("message", onMesaj);
    return () => window.removeEventListener("message", onMesaj);
  }, []);

  // ── Scanare Buletin ───────────────────────────────────────
  const scanBuletin = async (file) => {
    if (!file) return;
    setScanLoading(true);
    try {
      let base64, mediaType = "image/jpeg";

      if (file.type === "application/pdf") {
        if (!window.pdfjsLib) {
          await new Promise((res) => {
            const s = document.createElement("script");
            s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            s.onload = res;
            document.head.appendChild(s);
          });
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        }
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
        base64 = canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
      } else {
        base64 = await new Promise((res, rej) => {
          const img = new Image();
          const url = URL.createObjectURL(file);
          img.onload = () => {
            const maxW = 2000; // sub ~1500px literele mici (CNP, adresa) se citesc gresit
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement("canvas");
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            res(canvas.toDataURL("image/jpeg", 0.9).split(",")[1]);
          };
          img.onerror = () => rej(new Error("Nu pot deschide poza. Folosește o poză JPG/PNG (nu HEIC) sau un PDF."));
          img.src = url;
        });
      }

      // Trimite poza la citit. Modelul spune și cu câte grade trebuie rotită poza ca textul să fie drept.
      const cereScan = async (b64) => {
      const resp = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-5-5",
          max_tokens: 1000,
          messages: [{ role: "user", content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: b64 } },
            { type: "text", text: `Acesta este un buletin / carte de identitate românesc (poate fi doar fața, doar verso-ul sau ambele). Citește cu atenție, caracter cu caracter, și returnează DOAR un obiect JSON valid, fără alt text și fără markdown:
{"rotatie":0,"denumire":"NUME PRENUME","cod_fiscal":"CNP","judet":"XX","adresa":"adresa","reg_com":"SERIE NR","inf_supl":"text"}
Reguli:
- rotatie: cu câte grade în sens orar (0, 90, 180 sau 270) trebuie rotită poza ca textul buletinului să fie drept, pe orizontală, citibil normal. 0 dacă poza e deja corectă; 180 dacă e cu susul în jos.
- denumire: numele de familie, apoi prenumele (toate prenumele), exact cum sunt tipărite, cu diacriticele de pe document.
- cod_fiscal: CNP-ul, exact 13 cifre. Dacă se vede și zona MRZ (liniile cu <<<), verifică CNP-ul cu ea. Nu ghici: dacă o cifră nu se vede clar, pune "" la cod_fiscal.
- judet: codul de 2 litere al județului din domiciliu (ex. IF, CT, B pentru București).
- adresa: domiciliul complet (localitate, stradă, număr, bloc, scară, etaj, apartament, județ/sector), într-un singur șir.
- reg_com: seria și numărul buletinului fără spații, ex. IF123456.
- inf_supl: "Eliberat de <autoritate> - valabil DD.MM.YYYY".
- Câmpurile pe care nu le poți citi sigur rămân "" — nu inventa nimic.` }
          ]}]
        })
      });
      const respText = await resp.text();
      if (resp.status === 413) throw new Error("Poza e prea mare. Fă o poză cu rezoluție mai mică sau decupeaz-o.");
      if (!respText || respText.trim() === "") throw new Error("Raspuns gol - verifica ANTHROPIC_API_KEY in Vercel");
      let data;
      try { data = JSON.parse(respText); } catch { throw new Error("Răspuns invalid de la server (" + resp.status + "): " + respText.slice(0, 150)); }
      if (data.error) throw new Error(typeof data.error === "string" ? data.error : (data.error.message || JSON.stringify(data.error)));
      const text = data.content?.filter(c => c.type === "text").map(c => c.text).join("") || "";
      const jsonTxt = text.match(/\{[\s\S]*\}/);
      let parsed;
      try { parsed = JSON.parse(jsonTxt ? jsonTxt[0] : ""); } catch { throw new Error("Nu am putut citi buletinul. Fă o poză mai clară, cu tot buletinul în cadru, fără reflexii, și încearcă din nou."); }
      return parsed;
      };
      // Rotește poza (grade în sens orar) pe un canvas nou
      const rotesteImagine = (b64, grade) => new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => {
          const lateral = grade === 90 || grade === 270;
          const canvas = document.createElement("canvas");
          canvas.width = lateral ? img.height : img.width;
          canvas.height = lateral ? img.width : img.height;
          const ctx = canvas.getContext("2d");
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate((grade * Math.PI) / 180);
          ctx.drawImage(img, -img.width / 2, -img.height / 2);
          res(canvas.toDataURL("image/jpeg", 0.9).split(",")[1]);
        };
        img.onerror = () => rej(new Error("Nu am putut roti poza."));
        img.src = "data:image/jpeg;base64," + b64;
      });
      let parsed = await cereScan(base64);
      // Buletin scanat invers sau pe o parte: întorc poza cum trebuie și citesc din nou, o singură dată
      const gradeRot = ((parseInt(parsed.rotatie) || 0) % 360 + 360) % 360;
      if ([90, 180, 270].includes(gradeRot)) {
        base64 = await rotesteImagine(base64, gradeRot);
        parsed = await cereScan(base64);
      }
      parsed.cod_fiscal = String(parsed.cod_fiscal || "").replace(/\D/g, "");
      parsed.reg_com = String(parsed.reg_com || "").replace(/\s+/g, "").toUpperCase();
      parsed.judet = String(parsed.judet || "").trim().toUpperCase();
      parsed.denumire = String(parsed.denumire || "").trim();
      if (!parsed.denumire && !parsed.cod_fiscal) throw new Error("Nu am găsit date pe poză. Verifică să fie buletinul și să se vadă clar.");
      // CNP-ul are cifră de control: dacă nu se potrivește, o cifră a fost citită greșit — nu salvez pe nevăzute
      const cnpOk = (c) => { if (!/^\d{13}$/.test(c)) return false; const k = "279146358279"; let t = 0; for (let i = 0; i < 12; i++) t += (+c[i]) * (+k[i]); let r = t % 11; if (r === 10) r = 1; return r === +c[12]; };
      if (!cnpOk(parsed.cod_fiscal) && !window.confirm(`CNP-ul citit (${parsed.cod_fiscal || "lipsă"}) nu e valid — probabil o cifră a fost citită greșit.\n\nNume: ${parsed.denumire || "—"}\nAdresă: ${parsed.adresa || "—"}\n\nSalvezi oricum? (apoi poți corecta în tabel). Pentru o citire mai bună, refă poza.`)) { setScanLoading(false); return; }
      const dub = parsed.cod_fiscal && pfList.find(f => String(f.cod_fiscal || "").replace(/\D/g, "") === parsed.cod_fiscal);
      if (dub && !window.confirm(`${dub.denumire} cu acest CNP (${parsed.cod_fiscal}) există deja în Persoane Fizice. Adaug încă o dată?`)) { setScanLoading(false); return; }
      const codes = pfList.map(f => parseInt(f.cod) || 0);
      const cod = String((codes.length ? Math.max(...codes) : 0) + 1).padStart(5, "0");
      const row = { cod, denumire: parsed.denumire || "", cod_fiscal: parsed.cod_fiscal || "", analitic: `401.${cod}`, tara: "RO", judet: parsed.judet || "", adresa: parsed.adresa || "", reg_com: parsed.reg_com || "", inf_supl: parsed.inf_supl || "" };
      const { data: ins } = await sb.from("furnizori_pf").insert(row).select();
      if (ins) { setPfList(p => [...p, ins[0]]); logAction("add", "furnizori_pf", ins[0].id, { denumire: parsed.denumire, sursa: "scan CI" }); alert(`✅ ${parsed.denumire} adăugat cu succes!`); }
    } catch (e) { alert("Eroare la scanare: " + e.message); }
    setScanLoading(false);
  };

  // CUI search
  const searchCUI = async () => {
    const cui = cuiSearch.replace(/\D/g, "");
    if (!cui || cui.length < 4) { setCuiErr("CUI invalid."); return; }
    setCuiLoading(true); setCuiResult(null); setCuiErr("");
    try {
      const resp = await fetch("/api/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 800, tools: [{ type: "web_search_20250305", name: "web_search" }], messages: [{ role: "user", content: `Cauta pe termene.ro firma cu CUI ${cui} Romania. Returneaza DOAR JSON: {"denumire":"","cod_fiscal":"RO${cui}","adresa":"","reg_com":"","judet":"","tel":""}` }] }) });
      const data = await resp.json();
      if (data.error) throw new Error(JSON.stringify(data.error));
      const text = data.content?.filter((c) => c.type === "text").map((c) => c.text).join("") || "";
      try { const m = text.match(/\{[\s\S]*\}/); if (m) setCuiResult(JSON.parse(m[0])); else setCuiErr("Nu am găsit date pentru CUI-ul " + cui + "."); }
      catch (er) { setCuiErr("Eroare parsare: " + er.message); }
    } catch (e) { setCuiErr("Eroare: " + e.message); }
    setCuiLoading(false);
  };
  const importCUI = async () => {
    if (!cuiResult) return;
    const codes = pjList.map((f) => parseInt(f.cod) || 0);
    const cod = String((codes.length ? Math.max(...codes) : 0) + 1).padStart(5, "0");
    const row = { cod, denumire: cuiResult.denumire || "", cod_fiscal: cuiResult.cod_fiscal || "RO" + cuiSearch.replace(/\D/g, ""), analitic: `401.${cod}`, tara: "RO", judet: cuiResult.judet || "", adresa: cuiResult.adresa || "", cont_banca: "", banca: "", reg_com: cuiResult.reg_com || "", grupa: "", tel: cuiResult.tel || "" };
    const { data } = await sb.from("furnizori_pj").insert(row).select();
    if (data) { setPjList((p) => [...p, data[0]]); logAction("add", "furnizori_pj", data[0].id, { denumire: row.denumire, sursa: "cautare CUI" }); }
    setCuiResult(null); setCuiSearch("");
  };

  // Detinator fill from PF list
  const detFiltered = pfList.filter((f) => !detSearch ? true : (f.denumire?.toLowerCase().includes(detSearch.toLowerCase()) || f.cod_fiscal?.includes(detSearch) || f.cod?.includes(detSearch)));
  const fillDet = (f) => {
    setB((b) => ({ ...b, det: f.denumire, dom: f.adresa, ci_s: f.reg_com?.slice(0, 2) || "", ci_n: f.reg_com?.slice(2) || "", ci_e: f.inf_supl?.split("-")[0]?.trim() || "", ci_v: f.inf_supl?.split("-").slice(1).join("-").trim() || "", cnp: f.cod_fiscal || "" }));
    setDetSearch(f.denumire); setDetOpen(false);
  };

  // Stoc computed
  const getMiscari = () => {
    const r = [];
    colRows.forEach((x, i) => { if (!x.produs || !x.cant) return; const fd = produseList.find((p) => p.den === x.produs); r.push({ id: `col-${i}`, data: x.data, tip: "intrare", produs: x.produs, cod: fd?.cod || "", cod_art: fd?.cod_art || "", cant: parseSuma(x.cant) || 0, pu: parseSuma(x.pret) || 0, sursa: `Colectare${x.agent ? " - " + x.agent : ""}`, fara_doc: !String(x.nr_doc || "").trim(), orig: "PJ" });
      if (x.otr) r.push({ id: `col-otr-${i}`, data: x.data, tip: "iesire", produs: x.produs, cod: fd?.cod || "", cod_art: fd?.cod_art || "", cant: parseSuma(x.cant) || 0, pu: 0, sursa: `Alocare OTR ${x.otr} - achiziția ${x.nr_doc || ""} ${x.furn || ""}`.trim(), fara_doc: !String(x.nr_doc || "").trim(), otr: x.otr });
    });
    registru.forEach((x, i) => { if (!x.denumire || !x.cantitate) return; const fd = produseList.find((p) => p.den === x.denumire || p.den.toUpperCase() === x.denumire); r.push({ id: `bord-${i}`, data: x.data, tip: "intrare", produs: x.denumire, cod: fd?.cod || "", cod_art: fd?.cod_art || "", cant: parseSuma(x.cantitate) || 0, pu: parseSuma(x.pu) || 0, sursa: `Borderou ${x.serie} ${x.nr} - ${x.furnizor}`, orig: "PF" }); });
    livRows.forEach((x, i) => { if (!x.produs || !x.cant) return; const fd = produseList.find((p) => p.den === x.produs); r.push({ id: `liv-${i}`, data: x.data, tip: "iesire", produs: x.produs, cod: fd?.cod || "", cod_art: fd?.cod_art || "", cant: parseSuma(x.cant) || 0, pu: parseSuma(x.pret) || 0, sursa: `Livrare ${x.client || ""} ${x.nr ? "nr." + x.nr : ""}`.trim(), fara_doc: !String(x.nr || "").trim() }); });
    manMisc.forEach((m) => r.push({ ...m, otr: (String(m.sursa || "").match(/^Alocare OTR (\S+)/) || [])[1] || "" }));
    return r;
  };
  const miscari = getMiscari();
  // ── Stocuri: pornesc curat de la 01.11.2026; achizitiile si vanzarile FARA Nr. doc. nu se iau in calcul; filtru pe luna ──
  const lunaKey = (mm) => { const [m, y] = String(mm).split("."); return `${y}${m}`; };
  const primaZiLuna = (mm) => { const [m, y] = mm.split("."); return new Date(+y, +m - 1, 1); };
  const ultimaZiLuna = (mm) => { const [m, y] = mm.split("."); return new Date(+y, +m, 0, 23, 59, 59); };
  const miscariStoc = miscari.filter((m) => { if (m.fara_doc) return false; const d = parseDateRO(m.data); return !!d && d >= STOC_START; });
  const luniStoc = [...new Set([...miscariStoc.map((m) => monthOf(m.data)), monthOf(today())])].filter(Boolean).sort((a, b) => lunaKey(a).localeCompare(lunaKey(b)));
  const stocAg = calcStoc(miscariStoc); // cumulativ de la 01.11.2026 (il foloseste si Dashboard-ul)
  const miscariLuna = stocLuna ? miscariStoc.filter((m) => monthOf(m.data) === stocLuna) : miscariStoc;
  const stocLunar = calcStoc(miscariLuna);
  const stocPrec = stocLuna ? calcStoc(miscariStoc.filter((m) => parseDateRO(m.data) < primaZiLuna(stocLuna))) : [];
  const stocFinal = stocLuna ? calcStoc(miscariStoc.filter((m) => parseDateRO(m.data) <= ultimaZiLuna(stocLuna))) : stocAg;
  const pePrec = Object.fromEntries(stocPrec.map((r) => [r.produs, r.cant]));
  const peLuna = Object.fromEntries(stocLunar.map((r) => [r.produs, r]));
  const intrPF = {}, intrPJ = {}; // intrarile separate: borderouri persoane fizice (Registru) vs achizitii de la persoane juridice
  miscariLuna.forEach((m) => { if (m.tip !== "intrare") return; const t = m.orig === "PF" ? intrPF : intrPJ; t[m.produs] = (t[m.produs] || 0) + (m.cant || 0); });
  const alocOtr = {}; // marfa alocata catre OTR-uri (CNREE / RLG): iese din stoc, dar nu e vanzare
  miscariLuna.forEach((m) => { if (!m.otr) return; const t = alocOtr[m.produs] = alocOtr[m.produs] || {}; t[m.otr] = (t[m.otr] || 0) + (m.cant || 0); });
  const randuriStoc = stocFinal.map((r) => { const ao = alocOtr[r.produs] || {}; const aoTot = Object.values(ao).reduce((a, b) => a + b, 0); return { ...r, prec: pePrec[r.produs] || 0, intrariLuna: peLuna[r.produs]?.intrari || 0, iesiriLuna: peLuna[r.produs]?.iesiri || 0, alocOtr: aoTot, alocDet: Object.entries(ao).map(([k, v]) => `${k} ${fmt(v)}`).join(" • "), intrariPF: intrPF[r.produs] || 0, intrariPJ: intrPJ[r.produs] || 0 }; })
    .filter((r) => Math.abs(r.prec) > 0.0005 || r.intrariLuna > 0 || r.iesiriLuna > 0 || Math.abs(r.cant) > 0.0005);
  const stocFilt = randuriStoc.filter((r) => !stocFilter || r.produs.toLowerCase().includes(stocFilter.toLowerCase()) || r.cod.includes(stocFilter));
  const totStocVal = randuriStoc.reduce((s, r) => s + Math.max(0, r.cant) * r.pm, 0);
  const totStocKg = randuriStoc.reduce((s, r) => s + Math.max(0, r.cant), 0);
  const totPrecKg = randuriStoc.reduce((s, r) => s + Math.max(0, r.prec), 0);

  // Calculator
  const updCost = (v) => { const c = parseSuma(v) || 0; setCostAl(v); setCalRows((p) => p.map((r) => calcRow(r, c))); };
  const updCal = (i, f, v) => setCalRows((p) => { const n = [...p]; const u = { ...n[i], [f]: v }; const pa = parseSuma(u.pa) || 0, pv = parseSuma(u.pv) || 0, cost = parseSuma(u.cost) || 0; u.marja = pv && pa ? +(pv - pa).toFixed(4) : 0; u.cant = u.marja > 0 ? +(cost / u.marja).toFixed(2) : 0; n[i] = u; return n; });

  // Datorii computed
  const numeUnici = [...new Set(datRows.map((r) => r.nume))];
  const filtDat = sortByDateAsc(datRows.filter((r) => (!datFilter || r.nume === datFilter) && (!datAchitat || r.ach === datAchitat)));
  const totDat = filtDat.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const totDatAll = datRows.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const totDatNeachitat = datRows.filter((r) => r.ach !== "Da").reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const totDatAchitat = datRows.filter((r) => r.ach === "Da").reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);

  // Avansuri computed
  const filtAv = sortByDateAsc(avRows.filter((r) => r.tip !== "bani_adus" && r.tip !== "ajustare_casa" && (avTip === "toate" || r.tip === avTip) && (!avPers || r.catre === avPers)));
  const totAvans = avRows.filter((r) => r.tip === "avans").reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const totDiv = avRows.filter((r) => r.tip === "dividend").reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const persList = [...new Set(avRows.filter((r) => r.tip !== "ajustare_casa").map((r) => r.catre).filter(Boolean))];

  // Bani aduși în casă. Banii sunt un singur fond, nu legat de o depunere anume:
  // din el se scad achizițiile bifate „Din casă" în 🚛 Achiziții.
  const baniAdusiRows = sortByDateAsc(avRows.filter((r) => r.tip === "bani_adus"));
  const platitManual = (r) => (r.decont || []).reduce((s, d) => s + (parseSuma(d.suma) || 0), 0);
  // Plățile introduse manual înainte să existe bifa. Banii chiar au ieșit din casă,
  // deci rămân scăzuți, dar nu se mai pot adăuga sau modifica — istoric înghețat.
  const platiVechiTotal = baniAdusiRows.reduce((s, r) => s + platitManual(r), 0);
  const totalAdusInCasa = baniAdusiRows.reduce((s, r) => s + (parseSuma(r.suma) || 0) + (parseSuma(r.sold_anterior) || 0), 0);
  const valoareAchizitie = (r) => (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0);
  const achizitiiDinCasa = colRows.filter((r) => r.din_casa);
  const cheltuieliDinCasa = chRows.filter((r) => r.din_casa);
  const borderouriDinCasa = registru.filter((r) => r.din_casa);
  const totalBorderouriDinCasa = borderouriDinCasa.reduce((s, r) => s + (parseSuma(r.valoare) || 0), 0);
  const totalAchizitiiDinCasa = achizitiiDinCasa.reduce((s, r) => s + valoareAchizitie(r), 0);
  const totalCheltuieliDinCasa = cheltuieliDinCasa.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const cheltuitDinCasa = totalAchizitiiDinCasa + totalCheltuieliDinCasa + totalBorderouriDinCasa;
  // Afișat si in headerul aplicatiei pentru vizibilitate rapida.
  const ajustariCasa = sortByDateAsc(avRows.filter((r) => r.tip === "ajustare_casa"));
  const totalAjustariCasa = ajustariCasa.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0);
  const ramasInCasaTotal = totalAdusInCasa - platiVechiTotal - cheltuitDinCasa + totalAjustariCasa;

  // Registru de casă pe zile, ținut de la REGISTRU_CASA_START încoace. Tot ce s-a
  // întâmplat înainte intră într-un singur sold de pornire — nu reconstruim zi cu zi
  // istoricul vechi, pentru că plățile de atunci nu erau legate de o zi anume.
  // Registrul nu se salvează nicăieri: se recalculează din înregistrări, deci nu poate
  // rămâne în urmă dacă se corectează ceva mai târziu.
  const registruCasa = (() => {
    const start = parseDateRO(REGISTRU_CASA_START);
    const zile = new Map();
    let soldPornire = 0;
    const pune = (data, camp, val) => {
      if (!val) return;
      const d = parseDateRO(data);
      // fără dată sau mai veche decât ziua de pornire ⇒ intră în soldul de pornire
      if (!d || !start || d < start) { soldPornire += (camp === "adus" || camp === "ajustare") ? val : -val; return; }
      if (!zile.has(data)) zile.set(data, { adus: 0, platiVechi: 0, achizitii: 0, cheltuieli: 0, ajustare: 0 });
      zile.get(data)[camp] += val;
    };
    baniAdusiRows.forEach((r) => {
      pune(r.data, "adus", (parseSuma(r.suma) || 0) + (parseSuma(r.sold_anterior) || 0));
      // plățile vechi au data lor; dacă lipsește, le punem în ziua depunerii
      (r.decont || []).forEach((d) => pune(d.data || r.data, "platiVechi", parseSuma(d.suma) || 0));
    });
    achizitiiDinCasa.forEach((r) => pune(r.data, "achizitii", valoareAchizitie(r)));
    borderouriDinCasa.forEach((r) => pune(r.data, "achizitii", parseSuma(r.valoare) || 0)); // borderourile PF sunt tot achizitii
    cheltuieliDinCasa.forEach((r) => pune(r.data, "cheltuieli", parseSuma(r.suma) || 0));
    ajustariCasa.forEach((r) => pune(r.data, "ajustare", parseSuma(r.suma) || 0));
    let sold = soldPornire;
    const zileCuMiscari = [...zile.entries()]
      .sort((a, b) => (parseDateRO(a[0]) || 0) - (parseDateRO(b[0]) || 0))
      .map(([data, v]) => {
        const inceput = sold;
        const iesit = v.platiVechi + v.achizitii + v.cheltuieli;
        sold = inceput + v.adus + v.ajustare - iesit;
        return { data, inceput, ...v, iesit, ramas: sold };
      });
    return { soldPornire, zile: zileCuMiscari };
  })();
  const ziuaDeAzi = registruCasa.zile.find((z) => z.data === today())
    || { data: today(), inceput: ramasInCasaTotal, adus: 0, platiVechi: 0, achizitii: 0, cheltuieli: 0, ajustare: 0, iesit: 0, ramas: ramasInCasaTotal };

  // Rezultatele căutării globale: caut în tot ce are un nume, un număr sau un CUI.
  // Fiecare rezultat știe în ce secțiune duce și ce filtru să pună acolo.
  const rezultateCautare = (() => {
    const q = cautare.trim().toLowerCase();
    if (q.length < 2) return [];
    const contine = (...valori) => valori.some((v) => String(v || "").toLowerCase().includes(q));
    const out = [];
    const adauga = (grup, titlu, detaliu, mergi) => { if (out.length < 60) out.push({ grup, titlu, detaliu, mergi }); };

    ticheteList.filter((t) => contine(t.nr_tichet, t.nr_masina, t.partener, t.material, t.aviz)).slice(0, 12)
      .forEach((t) => adauga("⚖️ Tichete cântar", `TC ${t.nr_tichet} · ${t.partener || "—"}`,
        `${t.data || ""} · ${t.nr_masina || ""} · ${t.material || ""}`,
        () => { setTab("cantar"); setTicSubTab("registru"); setTicFilter(String(t.nr_tichet)); }));

    [...pjList, ...pfList].filter((f) => contine(f.denumire, f.cod_fiscal)).slice(0, 10)
      .forEach((f) => adauga("🏢 Parteneri", f.denumire || "—", f.cod_fiscal || "",
        () => { setTab("produse"); }));

    colRows.filter((r) => contine(r.furn, r.nr_doc, r.produs)).slice(0, 12)
      .forEach((r) => adauga("🚛 Achiziții", `${r.furn || "—"} · ${r.nr_doc || "fără doc."}`,
        `${r.data || ""} · ${r.produs || ""} · ${fmt((parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0))} lei`,
        () => { setTab("colectari"); setColMonth(""); setColSearch(r.furn || r.nr_doc || ""); }));

    livRows.filter((r) => contine(r.client, r.nr, r.produs)).slice(0, 12)
      .forEach((r) => adauga("📤 Vânzări", `${r.client || "—"} · ${r.nr || "fără nr."}`,
        `${r.data || ""} · ${r.produs || ""}`,
        () => { setTab("livrari"); setLivMonth(""); setLivSearch(r.client || r.nr || ""); }));

    chRows.filter((r) => contine(r.det, r.cat, r.note)).slice(0, 10)
      .forEach((r) => adauga("💸 Cheltuieli", `${r.det || r.cat || "—"} · ${fmt(parseSuma(r.suma) || 0)} lei`,
        `${r.data || ""} · ${r.cat || ""}`,
        () => { setTab("cheltuieli"); setChMonth(""); setChSearch(r.det || ""); }));

    anexa3List.filter((a) => contine(a.numar, a.serie, a.expeditor, a.destinatar, a.delegat_auto)).slice(0, 10)
      .forEach((a) => adauga("📜 Anexa 3", `${a.serie} ${a.numar} · ${a.destinatar || "—"}`,
        `${a.data_incarcare || ""} · ${a.categorie || ""}`,
        () => { setTab("pv"); setPvSubTab("anexa3"); setA3SubTab("registru"); setA3Filter(String(a.numar)); }));

    registru.filter((r) => contine(r.nr, r.serie, r.det, r.cnp)).slice(0, 10)
      .forEach((r) => adauga("📄 Borderouri", `${r.serie} ${r.nr} · ${r.det || "—"}`,
        `${r.data || ""} · ${r.denumire || ""}`,
        () => { setTab("borderou"); setBordSubTab("registru"); setRegPfSearch(String(r.nr)); }));

    return out;
  })();

  // Contracte computed
  // AUTO: pentru fiecare mașină și tip de document, ultimul document (cu expirarea cea mai îndepărtată) e cel valabil; restul sunt arhivă
  const autoAzi = parseDateRO(today());
  const autoZile = (r) => { const d = parseDateRO(r.data_exp); return d && autoAzi ? Math.round((d - autoAzi) / 86400000) : null; };
  const autoCheie = (r) => String(r.nr_masina || "").replace(/\s+/g, "").toUpperCase() + "|" + r.tip;
  const autoUltimul = (() => {
    const m = new Map();
    autoDoc.forEach((r) => { const k = autoCheie(r); const cur = m.get(k); if (!cur || (parseDateRO(r.data_exp) || 0) > (parseDateRO(cur.data_exp) || 0)) m.set(k, r); });
    return m;
  })();
  const autoEActual = (r) => autoUltimul.get(autoCheie(r)) === r;
  const autoStareDoc = (r) => {
    if (!autoEActual(r)) return "arhivat";
    const z = autoZile(r);
    return z == null ? "necompletat" : z < 0 ? "expirat" : z <= 30 ? "curand" : "valabil";
  };
  const autoCnt = (st) => autoDoc.filter((r) => autoStareDoc(r) === st).length;
  const nrAlerteAuto = autoCnt("expirat") + autoCnt("curand");
  const autoMasiniOpts = [...new Set([...autoVeh.map((v) => v.nr), ...autoDoc.map((d) => d.nr_masina)].filter(Boolean))].sort();
  const filtAD = autoDoc.filter((r) => {
    if (autoTip && r.tip !== autoTip) return false;
    if (autoMasina && String(r.nr_masina || "").replace(/\s+/g, "").toUpperCase() !== autoMasina.replace(/\s+/g, "").toUpperCase()) return false;
    if (autoStare ? autoStareDoc(r) !== autoStare : false) return false;
    if (autoSearch) { const q = autoSearch.toLowerCase(); if (![r.nr_masina, r.nr_doc, r.emitent, r.detalii, r.tip].some((v) => String(v || "").toLowerCase().includes(q))) return false; }
    return true;
  }).sort((a, b) => {
    const ea = autoEActual(a), eb = autoEActual(b);
    if (ea !== eb) return ea ? -1 : 1;
    return (autoZile(a) ?? -1e9) - (autoZile(b) ?? -1e9);
  });
  const filtCT = sortByDateAsc(contracte.filter((r) => (!ctTip || docTip(r) === ctTip) && (!ctSearch || r.companie?.toLowerCase().includes(ctSearch.toLowerCase()) || r.nr?.includes(ctSearch) || r.detalii?.toLowerCase().includes(ctSearch.toLowerCase()))));

  // Parole computed
  const filtParole = parole.filter((r) => {
    if (parolaCat !== "toate" && r.cat !== parolaCat) return false;
    if (parolaSearch && !(r.platforma?.toLowerCase().includes(parolaSearch.toLowerCase()) || r.user?.toLowerCase().includes(parolaSearch.toLowerCase()) || r.note?.toLowerCase().includes(parolaSearch.toLowerCase()))) return false;
    return true;
  });

  // PIN
  const checkPin = (pin) => {
    if (pin === PIN_CORRECT) { setPinUnlocked(true); setPinError(false); setPinInput(""); }
    else { setPinError(true); setPinInput(""); setTimeout(() => setPinError(false), 1500); }
  };

  // ── Dynamic option lists (predefined + values used) ────────
  const furnOptions = dedupeFirme([...pfList.map(f => f.denumire), ...pjList.map(f => f.denumire)]);
  const achitatOptions = [...new Set([...ACHITAT_DE_OPT, ...colRows.map(r => r.ach_de).filter(Boolean), ...chRows.map(r => r.ach_de).filter(Boolean), ...datRows.map(r => r.ach_de).filter(Boolean)])].sort();
  const clientOptions = dedupeFirme([...pfList.map(f => f.denumire), ...pjList.map(f => f.denumire)]);
  const clientFilterOptions = dedupeFirme(livRows.map(r => r.client).filter(Boolean));
  const livProdusFilterOptions = [...new Set(livRows.map(r => r.produs).filter(Boolean))].sort();

  // ── Render helpers ────────────────────────────────────────
  const tabSt = (name) => ({ padding: "7px 14px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, background: tab === name ? G : "transparent", color: tab === name ? "#fff" : "#475569", borderRadius: 8, marginRight: 4, whiteSpace: "nowrap", boxShadow: tab === name ? "0 2px 8px rgba(4,120,87,0.35)" : "none" });
  const subTabSt = (name) => ({ padding: "5px 13px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: bordSubTab === name ? `2px solid ${G}` : "2px solid transparent", background: bordSubTab === name ? "#f0faf4" : "transparent", color: bordSubTab === name ? G : "#666", marginRight: 3 });
  const SC = ({ label, value, c, bg }) => (<div style={{ flex: 1, minWidth: 120, background: bg, border: `1px solid ${c}2a`, borderRadius: 12, padding: "9px 14px", boxShadow: "0 1px 2px rgba(15,23,42,.05)" }}><div style={{ fontSize: 10, color: "#666", marginBottom: 1 }}>{label}</div><div style={{ fontSize: 14, fontWeight: 700, color: c }}>{value}</div></div>);
  const AddBtn = ({ onClick, label, color = G }) => (<button onClick={onClick} style={{ marginTop: 10, background: color, color: "#fff", border: "none", borderRadius: 6, padding: "7px 15px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{label}</button>);
  const IBox = (label, f, ph = "") => (<div style={{ marginBottom: 7 }}><label style={LSt}>{label}</label><FastInput style={IFS} value={b[f] || ""} onChange={(e) => updB(f, e.target.value)} placeholder={ph} /></div>);
  const regCols = [{ k: "serie", l: "Serie", w: 45 }, { k: "nr", l: "Nr", w: 65 }, { k: "data", l: "Data", w: 85 }, { k: "furnizor", l: "Furnizor", w: 150 }, { k: "cnp", l: "CNP", w: 110 }, { k: "denumire", l: "Denumire Deseu", w: 180 }, { k: "cantitate", l: "Cant.(kg)", w: 75 }, { k: "pu", l: "PU", w: 50 }, { k: "valoare", l: "Valoare", w: 65 }];

  // Group registru rows by serie+nr for print button display
  const bordGroupKeys = [...new Set(registru.map((r) => `${r.serie}__${r.nr}`))];

  return (
    <div style={{ fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif", background: "linear-gradient(180deg,#eef2f6 0%,#f6f8fa 320px)", minHeight: "100vh", padding: 14, color: "#1e293b" }}>

      {/* ── Tema moderna: font Inter, colturi rotunjite, umbre fine, focus discret ── */}
      <style>{`
        button, input, select, textarea { font-family: inherit; }
        table tbody tr td { transition: filter .1s ease; }
        table tbody tr:hover td { filter: brightness(0.965); }
        input:focus, select:focus, textarea:focus {
          background-color: #fff !important;
          box-shadow: 0 0 0 2px rgba(4,120,87,0.28);
          border-radius: 6px;
          outline: none;
        }
        select, input[type="date"] { border-radius: 6px; }
        button { transition: filter .15s ease, transform .08s ease, box-shadow .15s ease; }
        button:hover:not(:disabled) { filter: brightness(0.95); }
        button:active:not(:disabled) { transform: translateY(1px); }
        ::-webkit-scrollbar { height: 10px; width: 10px; }
        ::-webkit-scrollbar-track { background: #eef2f6; border-radius: 6px; }
        ::-webkit-scrollbar-thumb { background: #c3ccd6; border-radius: 6px; }
        ::-webkit-scrollbar-thumb:hover { background: #a3b0bd; }
      `}</style>

      {/* Login Modal — appears if no user selected */}
      {!currentUser && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(15,23,42,0.72)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999999 }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: 32, maxWidth: 380, width: "90%", boxShadow: "0 10px 40px rgba(0,0,0,0.3)", textAlign: "center" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginBottom: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 900, color: G, letterSpacing: -0.5 }}>Green</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: "#4caf50", letterSpacing: -0.5 }}>kraft</span>
            </div>
            {!loginPendingUser ? (
              <>
                <div style={{ fontSize: 13, color: "#666", marginBottom: 24 }}>Cine ești?</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {["Catalin", "Alexandru", "Mihai"].map(u => (
                    <button key={u} onClick={() => { setLoginPendingUser(u); setLoginPass(""); setLoginError(false); }} style={{ background: `linear-gradient(135deg,${G},#10b981)`, color: "#fff", border: "none", borderRadius: 8, padding: "12px 20px", cursor: "pointer", fontSize: 15, fontWeight: 700, transition: "transform .1s" }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
                      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                    >👤 {u}</button>
                  ))}
                </div>
                <div style={{ marginTop: 16, fontSize: 10, color: "#aaa" }}>Modificările tale vor fi înregistrate în istoric</div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#333", marginBottom: 20 }}>👤 {loginPendingUser}</div>
                <input
                  type="password"
                  autoFocus
                  autoComplete="current-password"
                  value={loginPass}
                  onChange={(e) => { setLoginPass(e.target.value); setLoginError(false); }}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    if (loginPass === USER_PASSWORDS[loginPendingUser]) { setCurrentUser(loginPendingUser); localStorage.setItem("currentUser", loginPendingUser); }
                    else setLoginError(true);
                  }}
                  placeholder="Parolă"
                  style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", border: `1.5px solid ${loginError ? "#e53935" : "#ccc"}`, borderRadius: 8, fontSize: 15, textAlign: "center", marginBottom: 10 }}
                />
                {loginError && <div style={{ color: "#e53935", fontSize: 12, fontWeight: 600, marginBottom: 10 }}>❌ Parolă greșită</div>}
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => setLoginPendingUser(null)} style={{ flex: 1, background: "#f5f5f5", color: "#555", border: "1px solid #ccc", borderRadius: 8, padding: "10px 16px", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>← Înapoi</button>
                  <button onClick={() => {
                    if (loginPass === USER_PASSWORDS[loginPendingUser]) { setCurrentUser(loginPendingUser); localStorage.setItem("currentUser", loginPendingUser); }
                    else setLoginError(true);
                  }} style={{ flex: 1, background: `linear-gradient(135deg,${G},#10b981)`, color: "#fff", border: "none", borderRadius: 8, padding: "10px 16px", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>Intră →</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hidden div for registru print */}
      <div ref={regPrintRef} style={{ display: "none" }}>
        {printBord && <BordPrint b={printBord} />}
      </div>

      {/* Hidden div for PV print */}
      <div ref={pvPrintRef} style={{ display: "none" }}>
        {(printPV || pv) && <PVPrint pv={printPV || pv} />}
      </div>

      {/* Hidden div for PDF bundle (toate documentele) */}
      <div ref={pdfBundleRef} style={{ display: "none" }}>
        {pdfBundle.borderouri.map((b, i) => (
          <div key={`b-${i}`} style={{ pageBreakAfter: "always" }}>
            <BordPrint b={b} />
          </div>
        ))}
        {pdfBundle.pvuri.map((p, i) => (
          <div key={`p-${i}`}>
            <PVPrint pv={p} />
          </div>
        ))}
      </div>

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg,#064e3b,${G},#059669)`, color: "#fff", borderRadius: "16px 16px 0 0", padding: "12px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, boxShadow: "0 4px 16px rgba(6,78,59,0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: "#e8f5e9", letterSpacing: -0.5 }}>Green</span>
            <span style={{ fontSize: 22, fontWeight: 900, color: "#4caf50", letterSpacing: -0.5 }}>kraft</span>
          </div>
          <div style={{ borderLeft: "1px solid rgba(255,255,255,0.2)", paddingLeft: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.9 }}>Tablou de Bord</div>
            <div style={{ fontSize: 10, opacity: 0.65 }}>S.C. GREEN KRAFT S.R.L. • CUI: 36191378</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 6, fontSize: 11, opacity: 0.8 }}><span>📍 Afumați, Jud. Ilfov</span><span onClick={() => setShowAutMediu(true)} title="Deschide Autorizația de Mediu" style={{ cursor: "pointer", textDecoration: "underline dotted", textUnderlineOffset: 3 }}>📋 Aut. Mediu: 233/22.12.2021</span></div>
          <div onClick={() => setTab("avansuri")} title="Vezi detalii în Avansuri & Dividende" style={{ display: "flex", alignItems: "center", gap: 5, background: ramasInCasaTotal < 0 ? "rgba(198,40,40,0.35)" : "rgba(255,255,255,0.15)", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>
            <span style={{ fontSize: 11 }}>💰 Rămas în casă:</span>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{fmt(ramasInCasaTotal)} lei</span>
          </div>
          {/* Ziua de azi: cu cât am început și cu cât am rămas */}
          <div onClick={() => setTab("avansuri")} title={`Astăzi ${ziuaDeAzi.data}\nÎnceput de zi: ${fmt(ziuaDeAzi.inceput)} lei\nBani aduși: ${fmt(ziuaDeAzi.adus)} lei\nAchiziții din casă: ${fmt(ziuaDeAzi.achizitii)} lei\nCheltuieli din casă: ${fmt(ziuaDeAzi.cheltuieli)} lei\nRămas: ${fmt(ziuaDeAzi.ramas)} lei`} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.15)", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>
            <span style={{ fontSize: 11 }}>📅 Azi:</span>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{fmt(ziuaDeAzi.inceput)}</span>
            <span style={{ fontSize: 11, opacity: 0.75 }}>→</span>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{fmt(ziuaDeAzi.ramas)}</span>
            {ziuaDeAzi.iesit > 0 && <span style={{ fontSize: 10, opacity: 0.8 }}>(−{fmt(ziuaDeAzi.iesit)})</span>}
            {ziuaDeAzi.adus > 0 && <span style={{ fontSize: 10, opacity: 0.8 }}>(+{fmt(ziuaDeAzi.adus)})</span>}
          </div>
          <button onClick={() => setCautareDeschisa(true)} title="Caută în toată aplicația (Ctrl+K)" style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "#fff", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 11 }}>
            <span>🔍</span><span>Caută</span><span style={{ opacity: 0.6, fontSize: 10 }}>Ctrl+K</span>
          </button>
          {/* Semn discret ca modificarile au ajuns in baza de date */}
          <SemnSalvare inCurs={salvariInCurs} la={salvatLa} />
          {versiuneNoua && <button onClick={() => window.location.reload()} title="S-a publicat o versiune nouă a aplicației" style={{ background: "#ffeb3b", color: "#333", border: "none", borderRadius: 6, padding: "5px 10px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>🔄 Versiune nouă — Reîncarcă</button>}
          <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(255,255,255,0.15)", borderRadius: 6, padding: "4px 10px" }}>
            <span style={{ fontSize: 11 }}>👤</span>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{currentUser || "—"}</span>
            <button onClick={() => { if (window.confirm("Schimbi user-ul?")) { localStorage.removeItem("currentUser"); setCurrentUser(""); setLoginPendingUser(null); setLoginPass(""); setLoginError(false); } }} title="Schimbă user" style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: 10, marginLeft: 4, opacity: 0.7 }}>🔄</button>
          </div>
          <button onClick={generateBackup} disabled={backupLoading} title="Descarcă backup JSON" style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", borderRadius: 6, padding: "4px 10px", cursor: backupLoading ? "wait" : "pointer", fontSize: 11, fontWeight: 600 }}>{backupLoading ? "⏳" : "💾 Backup"}</button>
        </div>
      </div>

      {/* Modal Autorizatie Mediu */}
      {showAutMediu && (
        <div onClick={() => setShowAutMediu(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,900px)", height: "min(96vh,850px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.4)", overflow: "hidden" }}>
            <div style={{ background: `linear-gradient(135deg,#064e3b,${G})`, color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>📋 Autorizație de Mediu nr. 233/22.12.2021</div>
                <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>GREEN KRAFT S.R.L. • Revizuire (3) la data de 27.11.2025</div>
              </div>
              <button onClick={() => setShowAutMediu(false)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 18, lineHeight: 1 }}>✕</button>
            </div>
            <iframe
              src="/autorizatie-mediu.pdf"
              title="Autorizatie Mediu"
              style={{ flex: 1, border: "none", width: "100%" }}
            />
            <div style={{ padding: "8px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: "#666", flexShrink: 0 }}>
              <span>Directia Judeteana de Mediu Ilfov • Emisa: 22.12.2021</span>
              <a href="/autorizatie-mediu.pdf" download="Autorizatie_Mediu_233_GreenKraft_2025.pdf" style={{ color: G, fontWeight: 600, textDecoration: "none", fontSize: 12 }}>⬇️ Descarcă PDF</a>
            </div>
          </div>
        </div>
      )}

      {/* Modal Puncte de Lucru */}
      {puncteModal && (
        <div onClick={() => setPuncteModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,520px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            {/* Header modal */}
            <div style={{ background: "linear-gradient(135deg,#0d47a1,#1565c0)", color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>📍 Puncte de Lucru</div>
                <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>Adrese suplimentare de ridicare</div>
              </div>
              <button onClick={() => setPuncteModal(null)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            {/* Lista adrese */}
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 8, maxHeight: 360, overflowY: "auto" }}>
              {puncteModal.adrese.length === 0 && (
                <div style={{ color: "#999", fontSize: 12, textAlign: "center", padding: "20px 0" }}>Nicio adresă adăugată încă.</div>
              )}
              {puncteModal.adrese.map((adresa, ai) => (
                <div key={ai} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "#999", minWidth: 18, textAlign: "right" }}>{ai + 1}.</span>
                  <FastInput
                    autoFocus={ai === puncteModal.adrese.length - 1}
                    style={{ flex: 1, padding: "6px 8px", border: "1px solid #bbdefb", borderRadius: 5, fontSize: 13, outline: "none" }}
                    value={adresa}
                    onChange={(e) => {
                      const nou = [...puncteModal.adrese];
                      nou[ai] = e.target.value;
                      setPuncteModal((p) => ({ ...p, adrese: nou }));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const nou = [...puncteModal.adrese];
                        nou.splice(ai + 1, 0, "");
                        setPuncteModal((p) => ({ ...p, adrese: nou }));
                      }
                    }}
                    placeholder={`Adresa ${ai + 1}...`}
                  />
                  <button onClick={() => { const nou = puncteModal.adrese.filter((_, j) => j !== ai); setPuncteModal((p) => ({ ...p, adrese: nou })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16, padding: "0 4px" }} title="Șterge">✕</button>
                </div>
              ))}
              {/* Buton adaugare rand nou */}
              <button onClick={() => setPuncteModal((p) => ({ ...p, adrese: [...p.adrese, ""] }))} style={{ marginTop: 4, padding: "6px 12px", border: "2px dashed #90caf9", borderRadius: 6, background: "#e3f2fd", color: "#1565c0", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                + Adaugă adresă nouă
              </button>
            </div>
            {/* Footer */}
            <div style={{ padding: "10px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => setPuncteModal(null)} style={{ padding: "6px 16px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 13 }}>Anulează</button>
              <button onClick={() => {
                const adreseCurate = puncteModal.adrese.map((s) => s.trim()).filter(Boolean);
                updPJ(puncteModal.idx, "puncte_lucru", adreseCurate);
                setPuncteModal(null);
              }} style={{ padding: "6px 20px", border: "none", borderRadius: 6, background: "#1565c0", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✔ Salvează</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Materiale Tipice per firma PJ */}
      {matTipiceModal && (
        <div onClick={() => setMatTipiceModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,640px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            {/* Header */}
            <div style={{ background: "linear-gradient(135deg,#bf360c,#e65100)", color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>🗂️ Materiale Tipice</div>
                <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>{matTipiceModal.den} — auto-completare la selectare în Editor PV</div>
              </div>
              <button onClick={() => setMatTipiceModal(null)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            {/* Explicatie */}
            <div style={{ background: "#fff8e1", borderBottom: "1px solid #ffe082", padding: "8px 18px", fontSize: 11, color: "#795548" }}>
              💡 Când selectezi această firmă în <strong>Editor PV</strong>, materialele de mai jos se vor completa automat cu cantități aleatoare între <strong>Min</strong> și <strong>Max</strong> kg.
            </div>
            {/* Tabel materiale */}
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 0, maxHeight: 380, overflowY: "auto" }}>
              {matTipiceModal.items.length === 0 && (
                <div style={{ color: "#999", fontSize: 12, textAlign: "center", padding: "20px 0" }}>Niciun material tipic adăugat. Apasă „+ Adaugă material" mai jos.</div>
              )}
              {matTipiceModal.items.length > 0 && (
                <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: 8 }}>
                  <thead>
                    <tr style={{ background: "#e65100", color: "#fff" }}>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "40%" }}>Denumire Material</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "18%" }}>CodSAGA</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "14%" }}>Min (kg)</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "14%" }}>Max (kg)</th>
                      <th style={{ padding: "6px 4px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "14%" }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {matTipiceModal.items.map((it, ai) => (
                      <tr key={ai} style={{ background: ai % 2 === 0 ? "#fff" : "#fff8f5" }}>
                        <td style={{ padding: "4px 6px" }}>
                          <ACStrict
                            value={it.den}
                            options={PRODUSE_DYN}
                            placeholder="Selectează material..."
                            style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }}
                            onChange={(v) => {
                              const nou = [...matTipiceModal.items];
                              const prod = (produseLista.length > 0 ? produseLista : PRODUSE_LIST).find(p => p.den === v);
                              nou[ai] = { ...nou[ai], den: v, cod_art: prod?.cod_art || nou[ai].cod_art || "" };
                              setMatTipiceModal(p => ({ ...p, items: nou }));
                            }}
                          />
                        </td>
                        <td style={{ padding: "4px 6px" }}>
                          <FastInput
                            style={{ width: "100%", padding: "4px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }}
                            value={it.cod_art || ""}
                            onChange={(e) => { const nou = [...matTipiceModal.items]; nou[ai] = { ...nou[ai], cod_art: e.target.value }; setMatTipiceModal(p => ({ ...p, items: nou })); }}
                            placeholder="ex: 001"
                          />
                        </td>
                        <td style={{ padding: "4px 6px" }}>
                          <FastInput
                            style={{ width: "100%", padding: "4px 6px", border: "1px solid #a5d6a7", borderRadius: 4, fontSize: 12, textAlign: "center", background: "#f1f8e9", boxSizing: "border-box" }}
                            type="text" inputMode="decimal"
                            value={it.min_kg || ""}
                            onChange={(e) => { const nou = [...matTipiceModal.items]; nou[ai] = { ...nou[ai], min_kg: e.target.value }; setMatTipiceModal(p => ({ ...p, items: nou })); }}
                            placeholder="0"
                          />
                        </td>
                        <td style={{ padding: "4px 6px" }}>
                          <FastInput
                            style={{ width: "100%", padding: "4px 6px", border: "1px solid #ef9a9a", borderRadius: 4, fontSize: 12, textAlign: "center", background: "#fce4ec", boxSizing: "border-box" }}
                            type="text" inputMode="decimal"
                            value={it.max_kg || ""}
                            onChange={(e) => { const nou = [...matTipiceModal.items]; nou[ai] = { ...nou[ai], max_kg: e.target.value }; setMatTipiceModal(p => ({ ...p, items: nou })); }}
                            placeholder="0"
                          />
                        </td>
                        <td style={{ padding: "4px 4px", textAlign: "center" }}>
                          <button onClick={() => { const nou = matTipiceModal.items.filter((_, j) => j !== ai); setMatTipiceModal(p => ({ ...p, items: nou })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }} title="Șterge">✕</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <button onClick={() => setMatTipiceModal(p => ({ ...p, items: [...p.items, { den: "", cod_art: "", min_kg: "", max_kg: "" }] }))} style={{ padding: "6px 14px", border: "2px dashed #ffcc80", borderRadius: 6, background: "#fff8e1", color: "#e65100", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                + Adaugă material
              </button>
            </div>
            {/* Footer */}
            <div style={{ padding: "10px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#888" }}>{matTipiceModal.items.filter(i => i.den).length} material(e) configurate</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setMatTipiceModal(null)} style={{ padding: "6px 16px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 13 }}>Anulează</button>
                <button onClick={() => {
                  const curate = matTipiceModal.items.filter(i => i.den).map(i => ({ den: i.den, cod_art: i.cod_art || "", min_kg: parseSuma(i.min_kg) || 0, max_kg: parseSuma(i.max_kg) || 0 }));
                  updPJ(matTipiceModal.idx, "mat_tipice", curate);
                  setMatTipiceModal(null);
                }} style={{ padding: "6px 20px", border: "none", borderRadius: 6, background: "#e65100", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✔ Salvează</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {delegatiModal && (
        <div onClick={() => setDelegatiModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,560px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg,#4a148c,#6a1b9a)", color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>🧑 Delegați (șoferi)</div>
                <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>{delegatiModal.den} — de ales pe Anexa 3 la fiecare transport</div>
              </div>
              <button onClick={() => setDelegatiModal(null)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <div style={{ background: "#fff8e1", borderBottom: "1px solid #ffe082", padding: "8px 18px", fontSize: 11, color: "#795548" }}>
              💡 O firmă poate avea mai mulți delegați. Mașina și licența de transport (legate de vehicul, nu de șofer) se configurează separat, din 🚛 Mașini.
            </div>
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 0, maxHeight: 420, overflowY: "auto" }}>
              {delegatiModal.items.length === 0 && (
                <div style={{ color: "#999", fontSize: 12, textAlign: "center", padding: "20px 0" }}>Niciun delegat adăugat. Apasă „+ Adaugă delegat" mai jos.</div>
              )}
              {delegatiModal.items.length > 0 && (
                <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: 8 }}>
                  <thead>
                    <tr style={{ background: "#6a1b9a", color: "#fff" }}>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "55%" }}>Nume delegat</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "35%" }}>CI</th>
                      <th style={{ padding: "6px 4px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "10%" }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {delegatiModal.items.map((it, ai) => (
                      <tr key={ai} style={{ background: ai % 2 === 0 ? "#fff" : "#faf5ff" }}>
                        <td style={{ padding: "4px 6px" }}><FastInput style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }} value={it.nume || ""} onChange={(e) => { const nou = [...delegatiModal.items]; nou[ai] = { ...nou[ai], nume: e.target.value }; setDelegatiModal((p) => ({ ...p, items: nou })); }} placeholder="Nume Prenume" /></td>
                        <td style={{ padding: "4px 6px" }}><FastInput style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }} value={it.ci || ""} onChange={(e) => { const nou = [...delegatiModal.items]; nou[ai] = { ...nou[ai], ci: e.target.value }; setDelegatiModal((p) => ({ ...p, items: nou })); }} placeholder="ex: IF687666" /></td>
                        <td style={{ padding: "4px 4px", textAlign: "center" }}><button onClick={() => { const nou = delegatiModal.items.filter((_, j) => j !== ai); setDelegatiModal((p) => ({ ...p, items: nou })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }} title="Șterge">✕</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <button onClick={() => setDelegatiModal((p) => ({ ...p, items: [...p.items, { nume: "", ci: "" }] }))} style={{ padding: "6px 14px", border: "2px dashed #ce93d8", borderRadius: 6, background: "#faf5ff", color: "#6a1b9a", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                + Adaugă delegat
              </button>
            </div>
            <div style={{ padding: "10px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#888" }}>{delegatiModal.items.filter((i) => i.nume).length} delegat(i) configurat(i)</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setDelegatiModal(null)} style={{ padding: "6px 16px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 13 }}>Anulează</button>
                <button onClick={() => {
                  const upd = delegatiModal.tip === "PF" ? updPF : updPJ;
                  const lista = delegatiModal.tip === "PF" ? pfList : pjList;
                  const curent = lista[delegatiModal.idx]?.anexa3 || {};
                  const curate = delegatiModal.items.filter((i) => i.nume).map((i) => ({ nume: i.nume || "", ci: i.ci || "" }));
                  upd(delegatiModal.idx, "anexa3", { ...curent, delegati: curate });
                  setDelegatiModal(null);
                }} style={{ padding: "6px 20px", border: "none", borderRadius: 6, background: "#6a1b9a", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✔ Salvează</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {masiniModal && (
        <div onClick={() => setMasiniModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,640px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg,#004d40,#00695c)", color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>🚛 Mașini</div>
                <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>{masiniModal.den} — de ales pe Anexa 3 la fiecare transport</div>
              </div>
              <button onClick={() => setMasiniModal(null)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <div style={{ background: "#e0f2f1", borderBottom: "1px solid #80cbc4", padding: "8px 18px", fontSize: 11, color: "#00695c" }}>
              💡 Licența de transport e legată de mașină, nu de șofer — fiecare vehicul poate avea licența lui. La Anexa 3, alegerea numărului de înmatriculare completează automat licența și data de expirare.
            </div>
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 0, maxHeight: 420, overflowY: "auto" }}>
              {masiniModal.items.length === 0 && (
                <div style={{ color: "#999", fontSize: 12, textAlign: "center", padding: "20px 0" }}>Nicio mașină adăugată. Apasă „+ Adaugă mașină" mai jos.</div>
              )}
              {masiniModal.items.length > 0 && (
                <table style={{ borderCollapse: "collapse", width: "100%", marginBottom: 8 }}>
                  <thead>
                    <tr style={{ background: "#00695c", color: "#fff" }}>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "26%" }}>Nr. înmatriculare</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "37%" }}>Licență transport nr.</th>
                      <th style={{ padding: "6px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "27%" }}>Licență expiră</th>
                      <th style={{ padding: "6px 4px", textAlign: "center", fontSize: 11, fontWeight: 700, width: "10%" }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {masiniModal.items.map((it, ai) => (
                      <tr key={ai} style={{ background: ai % 2 === 0 ? "#fff" : "#e0f2f1" }}>
                        <td style={{ padding: "4px 6px" }}><FastInput style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box", textTransform: "uppercase" }} value={it.auto || ""} onChange={(e) => { const nou = [...masiniModal.items]; nou[ai] = { ...nou[ai], auto: e.target.value }; setMasiniModal((p) => ({ ...p, items: nou })); }} placeholder="ex: IF55KFT" /></td>
                        <td style={{ padding: "4px 6px" }}><FastInput style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }} value={it.licenta || ""} onChange={(e) => { const nou = [...masiniModal.items]; nou[ai] = { ...nou[ai], licenta: e.target.value }; setMasiniModal((p) => ({ ...p, items: nou })); }} placeholder="nu e cazul" /></td>
                        <td style={{ padding: "4px 6px" }}><FastInput style={{ width: "100%", padding: "5px 6px", border: "1px solid #ddd", borderRadius: 4, fontSize: 12, textAlign: "center", boxSizing: "border-box" }} value={it.licenta_expira || ""} onChange={(e) => { const nou = [...masiniModal.items]; nou[ai] = { ...nou[ai], licenta_expira: e.target.value }; setMasiniModal((p) => ({ ...p, items: nou })); }} placeholder="DD.MM.YYYY" /></td>
                        <td style={{ padding: "4px 4px", textAlign: "center" }}><button onClick={() => { const nou = masiniModal.items.filter((_, j) => j !== ai); setMasiniModal((p) => ({ ...p, items: nou })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }} title="Șterge">✕</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <button onClick={() => setMasiniModal((p) => ({ ...p, items: [...p.items, { auto: "", licenta: "", licenta_expira: "" }] }))} style={{ padding: "6px 14px", border: "2px dashed #80cbc4", borderRadius: 6, background: "#e0f2f1", color: "#00695c", cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                + Adaugă mașină
              </button>
            </div>
            <div style={{ padding: "10px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#888" }}>{masiniModal.items.filter((i) => i.auto).length} mașină/mașini configurate</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setMasiniModal(null)} style={{ padding: "6px 16px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 13 }}>Anulează</button>
                <button onClick={() => {
                  const upd = masiniModal.tip === "PF" ? updPF : updPJ;
                  const lista = masiniModal.tip === "PF" ? pfList : pjList;
                  const curent = lista[masiniModal.idx]?.anexa3 || {};
                  const curate = masiniModal.items.filter((i) => i.auto).map((i) => ({ auto: (i.auto || "").toUpperCase(), licenta: i.licenta || "", licenta_expira: i.licenta_expira || "" }));
                  upd(masiniModal.idx, "anexa3", { ...curent, masini: curate });
                  setMasiniModal(null);
                }} style={{ padding: "6px 20px", border: "none", borderRadius: 6, background: "#00695c", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✔ Salvează</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Editare Tichet (factura/aviz/ore) */}
      {cautareDeschisa && (
        <div onClick={() => setCautareDeschisa(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 99999, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "8vh 16px 16px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 12, width: "min(96vw, 680px)", maxHeight: "78vh", display: "flex", flexDirection: "column", boxShadow: "0 12px 48px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            <div style={{ padding: 14, borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🔍</span>
              <input
                autoFocus
                value={cautare}
                onChange={(e) => setCautare(e.target.value)}
                placeholder="Caută tichet, furnizor, nr. auto, aviz, CUI, borderou…"
                style={{ flex: 1, minWidth: 0, border: "none", outline: "none", fontSize: 16, padding: "4px 2px" }}
              />
              <button onClick={() => setCautareDeschisa(false)} style={{ background: "#f3f3f3", border: "1px solid #ddd", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 12 }}>Esc</button>
            </div>
            <div style={{ overflowY: "auto", padding: 8 }}>
              {cautare.trim().length < 2 && (
                <div style={{ padding: 28, textAlign: "center", color: "#aaa", fontSize: 13 }}>
                  Scrie cel puțin două caractere.<br />
                  <span style={{ fontSize: 11 }}>Caută în tichete, parteneri, achiziții, vânzări, cheltuieli, Anexa 3 și borderouri.</span>
                </div>
              )}
              {cautare.trim().length >= 2 && rezultateCautare.length === 0 && (
                <div style={{ padding: 28, textAlign: "center", color: "#aaa", fontSize: 13 }}>Nimic găsit pentru „{cautare}".</div>
              )}
              {[...new Set(rezultateCautare.map((r) => r.grup))].map((grup) => (
                <div key={grup} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#888", padding: "4px 8px", textTransform: "uppercase", letterSpacing: 0.4 }}>{grup}</div>
                  {rezultateCautare.filter((r) => r.grup === grup).map((r, i) => (
                    <div
                      key={i}
                      onClick={() => { r.mergi(); setCautareDeschisa(false); }}
                      style={{ padding: "8px 10px", borderRadius: 7, cursor: "pointer", display: "flex", flexDirection: "column", gap: 1 }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f1f8f3")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{r.titlu}</div>
                      <div style={{ fontSize: 11, color: "#888" }}>{r.detaliu}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {ticEdit && (
        <div onClick={() => setTicEdit(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 10, width: "min(96vw,440px)", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
            <div style={{ background: `linear-gradient(135deg,#064e3b,${G})`, color: "#fff", padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>✏️ Editare Tichet TC #{ticEdit.nr_tichet}</div>
              <button onClick={() => setTicEdit(null)} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: 16 }}>✕</button>
            </div>
            <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10, maxHeight: "70vh", overflowY: "auto" }}>
              {/* Tipul se poate schimba pe orice tichet, nu doar pe cele rezervate. */}
              {true && (
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Tip</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => setTicEdit((p) => ({ ...p, tip: "Intrare" }))} style={{ flex: 1, padding: "7px", border: `1.5px solid ${G}`, borderRadius: 5, background: ticEdit.tip === "Intrare" ? G : "#fff", color: ticEdit.tip === "Intrare" ? "#fff" : G, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>▼ Intrare</button>
                    <button onClick={() => setTicEdit((p) => ({ ...p, tip: "Iesire" }))} style={{ flex: 1, padding: "7px", border: "1.5px solid #bf360c", borderRadius: 5, background: ticEdit.tip === "Iesire" ? "#bf360c" : "#fff", color: ticEdit.tip === "Iesire" ? "#fff" : "#bf360c", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>▲ Ieșire</button>
                  </div>
                  {ticEdit.status === "inchis" && (
                    <div style={{ fontSize: 10, color: "#e65100", marginTop: 4, lineHeight: 1.3 }}>
                      ⚠️ Tichetul e închis și are deja {ticEdit.tip === "Intrare" ? "o achiziție" : "o vânzare"} creată. Schimbarea tipului nu o mută singură — corecteaz-o în secțiunea respectivă.
                    </div>
                  )}
                </div>
              )}
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Data (apare pe tichetul printat și în registru)</label><DateInput value={ticEdit.data} onChange={(v) => setTicEdit((p) => ({ ...p, data: v }))} style={{ border: "1px solid #ccc" }} /></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>{ticEdit.tip === "Iesire" ? "Client (cine primește marfa)" : "Furnizor"}</label><div style={{ border: "1px solid #ccc", borderRadius: 5, padding: "2px 4px" }}><ACStrict value={ticEdit.partener} options={[...new Set([...pfList.map(f => f.denumire), ...pjList.map(f => f.denumire)].filter(Boolean))]} placeholder="Caută partener înregistrat..." strict onChange={(v) => setTicEdit((p) => {
                if (p.partener === v) return p;
                // Furnizor schimbat: completam din ultimul lui tichet transportatorul, masina, soferul si materialul (ce lipseste acolo ramane cum era)
                const lc = (x) => String(x || "").trim().toLowerCase();
                const ultim = ticheteList.filter((t) => t.id !== p.id && t.nr_masina && lc(t.partener) === lc(v))
                  .sort((a, b) => (parseInt(b.nr_tichet) || 0) - (parseInt(a.nr_tichet) || 0))[0];
                if (!ultim) return { ...p, partener: v };
                return {
                  ...p, partener: v,
                  transportator: ultim.transportator || p.transportator, transportator_cui: ultim.transportator ? (ultim.transportator_cui || "") : p.transportator_cui,
                  nr_masina: ultim.nr_masina || p.nr_masina, sofer: ultim.sofer || p.sofer, material: ultim.material || p.material,
                };
              })} /></div></div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Transportator <span style={{ color: "#c62828" }}>*</span></label><div style={{ border: "1px solid #ccc", borderRadius: 5, padding: "2px 4px" }}><ACStrict value={ticEdit.transportator} options={[...new Set(["GREEN KRAFT SRL", ...pfList.map(f => f.denumire), ...pjList.map(f => f.denumire)].filter(Boolean))]} placeholder="noi / PF / PJ" strict onChange={(v) => { const f = pjList.find(x => x.denumire === v) || pfList.find(x => x.denumire === v); const cui = v.toUpperCase().includes("GREEN KRAFT") ? "36191378" : (f?.cod_fiscal || ""); setTicEdit((p) => {
                if (p.transportator === v) return p;
                const baza = { ...p, transportator: v, transportator_cui: cui };
                // Transportator schimbat: aducem masina si soferul din ultimul tichet al perechii furnizor + transportator;
                // daca perechea n-are istoric, din ultimul tichet al transportatorului (la orice furnizor).
                const lc = (x) => String(x || "").trim().toLowerCase();
                const dupaNr = (a, b) => (parseInt(b.nr_tichet) || 0) - (parseInt(a.nr_tichet) || 0);
                const alteTichete = ticheteList.filter((t) => t.id !== p.id && t.nr_masina && lc(t.transportator) === lc(v));
                const pereche = lc(p.partener) ? alteTichete.filter((t) => lc(t.partener) === lc(p.partener)).sort(dupaNr)[0] : null;
                const ultim = pereche || [...alteTichete].sort(dupaNr)[0];
                if (!ultim) return baza;
                return { ...baza, nr_masina: ultim.nr_masina, sofer: ultim.sofer || p.sofer, material: p.material || ultim.material || "" };
              }); }} /></div></div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Mașină <span style={{ color: "#c62828" }}>*</span></label><div style={{ border: "1px solid #ccc", borderRadius: 5, padding: "2px 4px" }}><ACStrict value={ticEdit.nr_masina} options={[...new Set([...TIC_MASINI, ...ticheteList.map(t => t.nr_masina)].filter(Boolean))].sort()} placeholder="IF55KFT" onChange={(v) => setTicEdit((p) => ({ ...p, nr_masina: v.toUpperCase() }))} /></div></div>
                <div style={{ flex: 1.4 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Șofer <span style={{ color: "#c62828" }}>*</span></label><div style={{ border: "1px solid #ccc", borderRadius: 5, padding: "2px 4px" }}><ACStrict value={ticEdit.sofer} options={[...new Set([...TIC_DELEGATI, ...delegatiList.map(d => (d.nume || "").toUpperCase()), ...ticheteList.map(t => (t.sofer || "").toUpperCase())].filter(Boolean))].sort()} placeholder="alege sau scrie nou" onChange={(v) => setTicEdit((p) => ({ ...p, sofer: v }))} /></div></div>
              </div>
              <div><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Material / Deșeu <span style={{ color: "#c62828" }}>*</span></label><div style={{ border: "1px solid #ccc", borderRadius: 5, padding: "2px 4px" }}><ACStrict value={ticEdit.material} options={PRODUSE_DYN} placeholder="Selectează..." style={{ width: "100%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 5, fontSize: 13, boxSizing: "border-box" }} onChange={(v) => setTicEdit((p) => ({ ...p, material: v }))} /></div></div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 700, color: G }}>Brut (kg)</label><FastInput style={{ width: "100%", padding: "7px 8px", border: `1.5px solid ${G}`, borderRadius: 5, fontSize: 14, fontWeight: 700, textAlign: "right", boxSizing: "border-box", fontFamily: "monospace" }} type="text" inputMode="decimal" value={ticEdit.brut} onChange={(e) => setTicEdit((p) => ({ ...p, brut: e.target.value }))} /></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 700, color: "#e65100" }}>Tara (kg)</label><FastInput style={{ width: "100%", padding: "7px 8px", border: "1.5px solid #ffa726", borderRadius: 5, fontSize: 14, fontWeight: 700, textAlign: "right", boxSizing: "border-box", fontFamily: "monospace" }} type="text" inputMode="decimal" value={ticEdit.tara} onChange={(e) => setTicEdit((p) => ({ ...p, tara: e.target.value }))} /></div>
                <div style={{ flex: 1, textAlign: "center", background: "#eef7f0", border: `1.5px solid ${G}`, borderRadius: 5, padding: "5px 4px" }}>
                  <div style={{ fontSize: 10, color: "#777" }}>NET (auto)</div>
                  {(() => {
                    const b = parseSuma(ticEdit.brut), tr = parseSuma(ticEdit.tara);
                    if (!b || !tr) return <div style={{ fontSize: 14, fontWeight: 700, color: "#bbb" }}>—</div>;
                    if (b <= tr) return <div style={{ fontSize: 11, fontWeight: 700, color: "#c62828" }}>Brut ≤ Tara!</div>;
                    return <div style={{ fontSize: 15, fontWeight: 700, color: G, fontFamily: "monospace" }}>{fmt(Math.round((b - tr) * 100) / 100)}</div>;
                  })()}
                </div>
              </div>
              {/* Ultima Tara pentru furnizorul + transportatorul alesi (la aceeasi masina, daca e aleasa) — se poate prelua cu un click */}
              {(() => {
                if (!ticEdit.partener || !ticEdit.transportator) return null;
                const n = (x) => String(x || "").trim().toLowerCase();
                const perechea = ticheteList.filter((t) => t.id !== ticEdit.id && t.tara != null && t.tara !== "" && parseSuma(t.tara) > 0
                  && n(t.partener) === n(ticEdit.partener) && n(t.transportator) === n(ticEdit.transportator));
                const dupaNr = (a, b) => (parseInt(b.nr_tichet) || 0) - (parseInt(a.nr_tichet) || 0);
                const aceeasiMasina = ticEdit.nr_masina ? perechea.filter((t) => n(t.nr_masina) === n(ticEdit.nr_masina)).sort(dupaNr)[0] : null;
                const ultima = aceeasiMasina || [...perechea].sort(dupaNr)[0];
                if (!ultima) return <div style={{ fontSize: 11, color: "#999" }}>Nu există o Tară anterioară pentru acest furnizor și transportator.</div>;
                return (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff8e1", border: "1px solid #ffe082", borderRadius: 6, padding: "6px 10px", fontSize: 11, flexWrap: "wrap" }}>
                    <span style={{ color: "#555" }}>Ultima Tară:</span>
                    <strong style={{ fontFamily: "monospace", fontSize: 14, color: "#e65100" }}>{fmt(parseSuma(ultima.tara))} kg</strong>
                    <span style={{ color: "#888" }}>TC #{ultima.nr_tichet} • {ultima.data}{ultima.nr_masina ? ` • ${ultima.nr_masina}` : ""}{aceeasiMasina ? " (aceeași mașină)" : ""}</span>
                    <button onClick={() => aplicaLaCamp(() => setTicEdit((p) => ({ ...p, tara: String(ultima.tara) })))} style={{ marginLeft: "auto", background: "#fff", border: "1px solid #ffa726", color: "#e65100", borderRadius: 5, padding: "3px 10px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>Folosește</button>
                  </div>
                );
              })()}
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Factura</label><FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 5, fontSize: 13, boxSizing: "border-box" }} value={ticEdit.factura} onChange={(e) => setTicEdit((p) => ({ ...p, factura: e.target.value }))} /></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Aviz <span style={{ color: "#c62828" }}>*</span></label><FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 5, fontSize: 13, boxSizing: "border-box" }} value={ticEdit.aviz} onChange={(e) => setTicEdit((p) => ({ ...p, aviz: e.target.value }))} /></div>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: "#6a1b9a" }}>⚖️ Cântărit BRUT la</label>
                <FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ce93d8", borderRadius: 5, fontSize: 13, fontFamily: "monospace", boxSizing: "border-box" }} value={ticEdit.brut_la} onChange={(e) => { const v = e.target.value; const ora = extractOra(v); setTicEdit((p) => { if (!ora) return { ...p, brut_la: v }; const oraField = p.tip === "Iesire" ? "ora_iesire" : "ora_intrare"; return { ...p, brut_la: v, [oraField]: ora }; }); }} placeholder="DD.MM.YYYY HH:MM:SS" />
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: "#6a1b9a" }}>⚖️ Cântărit TARA la</label>
                <FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ce93d8", borderRadius: 5, fontSize: 13, fontFamily: "monospace", boxSizing: "border-box" }} value={ticEdit.tara_la} onChange={(e) => { const v = e.target.value; const ora = extractOra(v); setTicEdit((p) => { if (!ora) return { ...p, tara_la: v }; const oraField = p.tip === "Iesire" ? "ora_intrare" : "ora_iesire"; return { ...p, tara_la: v, [oraField]: ora }; }); }} placeholder="DD.MM.YYYY HH:MM:SS" />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Ora intrare</label><FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 5, fontSize: 13, fontFamily: "monospace", boxSizing: "border-box" }} value={ticEdit.ora_intrare} onChange={(e) => setTicEdit((p) => ({ ...p, ora_intrare: e.target.value }))} placeholder="HH:MM" /></div>
                <div style={{ flex: 1 }}><label style={{ fontSize: 11, fontWeight: 600, color: "#555" }}>Ora ieșire</label><FastInput style={{ width: "100%", padding: "6px 8px", border: "1px solid #ccc", borderRadius: 5, fontSize: 13, fontFamily: "monospace", boxSizing: "border-box" }} value={ticEdit.ora_iesire} onChange={(e) => setTicEdit((p) => ({ ...p, ora_iesire: e.target.value }))} placeholder="HH:MM" /></div>
              </div>
              <div style={{ fontSize: 10, color: "#999" }}>💡 Orele de cântărire apar pe tichetul printat la „Cantarit la". Format: 10.12.2025 15:48:03</div>
            </div>
            <div style={{ padding: "10px 18px", background: "#f5f5f5", borderTop: "1px solid #ddd", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button onClick={() => setTicEdit(null)} style={{ padding: "6px 16px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 13 }}>Anulează</button>
              <button onClick={salveazaTicEdit} style={{ padding: "6px 20px", border: "none", borderRadius: 6, background: G, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>✔ Salvează</button>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", background: "#fff", padding: "8px 10px", borderLeft: "1px solid #e2e8f0", borderRight: "1px solid #e2e8f0", borderBottom: "1px solid #eef2f6", overflowX: "auto" }}>
        {[["dashboard","🏠 Dashboard"],["borderou","📄 Borderouri"],["pv","📋 PV & Anexa 3"],["cheltuieli","💸 Cheltuieli"],["colectari","🚛 Achiziții"],["livrari","📤 Vânzări"],["cantar","⚖️ Tichete Cântar"],["stoc","📦 Stocuri"],["produse","🛠️ Variabile"],["salariati","👷 Salariați"],["datorii","💳 Datorii"],["avansuri","💵 Avansuri & Dividende"],["contracte","🗂️ Registru documente"],["auto","🚗 Auto" + (nrAlerteAuto ? ` ⚠️${nrAlerteAuto}` : "")],["deee","♻️ DEEE"],["parole","🔐 Parole"],["rapoarte","📊 Rapoarte"],["trasabilitate","🔄 Trasabilitate"],["audit","🕘 Istoric"]].filter(([k]) => k !== "audit" || esteAdminIstoric).map(([k, l]) => (
          <button key={k} style={tabSt(k)} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderTop: "none", borderRadius: "0 0 16px 16px", padding: 16, boxShadow: "0 8px 24px rgba(15,23,42,.07)" }}>

        {/* ══ DASHBOARD (ACASĂ) ══ */}
        {tab === "dashboard" && (() => {
          // Compute stats
          const now = new Date();
          const curMonth = `${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;
          const isCurMonth = (d) => monthOf(d) === curMonth;
          const todayStr = today();
          const isToday = (d) => d === todayStr;

          const bordToday = registru.filter(r => isToday(r.data));
          const bordMonth = registru.filter(r => isCurMonth(r.data));
          const pvToday = pvList.filter(p => isToday(p.data));
          const pvMonth = pvList.filter(p => isCurMonth(p.data));
          const colToday = colRows.filter(c => isToday(c.data));
          const chMonth = chRows.filter(c => isCurMonth(c.data));
          const colMonth = colRows.filter(c => isCurMonth(c.data));
          const livMonth = livRows.filter(l => isCurMonth(l.data));

          // BORDEROURI luna curentă
          const bordCountMonth = new Set(bordMonth.map(r => `${r.serie}__${r.nr}`)).size; // unique borderouri
          const bordKgMonth = bordMonth.reduce((s, r) => s + (parseSuma(r.cantitate) || 0), 0);
          const bordValMonth = bordMonth.reduce((s, r) => s + (parseSuma(r.cantitate) || 0) * (parseSuma(r.pu) || 0), 0);

          // PV luna curentă
          const pvKgMonth = pvMonth.reduce((s, p) => s + (p.materiale || []).reduce((ss, m) => ss + (parseSuma(m.cant) || 0), 0), 0);

          // COLECTARI luna curentă
          const colValMonth = colMonth.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0);
          const colValAchitat = colMonth.filter(r => r.ach === "Da").reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0);
          const colValNeachitat = colMonth.filter(r => r.ach === "Nu").reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0);

          // TOP 3 FURNIZORI (cantitate achiziționată) luna curentă
          const furnizoriMap = new Map();
          colMonth.forEach((r) => {
            if (!r.furn) return;
            furnizoriMap.set(r.furn, (furnizoriMap.get(r.furn) || 0) + parseSuma(r.cant));
          });
          const topFurnizoriMonth = [...furnizoriMap.entries()]
            .map(([furn, cant]) => ({ furn, cant }))
            .sort((a, b) => b.cant - a.cant)
            .slice(0, 3);

          // LIVRARI luna curentă
          const livValMonth = livMonth.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0);

          // CHELTUIELI luna curentă
          const chTotalMonth = chMonth.reduce((s, c) => s + (parseSuma(c.suma) || 0), 0);

          // SITUATIE LUNA = Vânzări - (Achiziții + Cheltuieli)
          const profitMonth = livValMonth - colValMonth - chTotalMonth;
          const isProfit = profitMonth >= 0;

          const totStocKg = stocAg.reduce((s, r) => s + Math.max(0, r.cant), 0);
          const stocNegativ = stocAg.filter(r => r.cant < 0).length;

          // Alerts
          const allTrasEntries = getTrasEntries();
          const trasNealocate = allTrasEntries.filter(e => !e.trasabilitate);
          const cheltNeach = chRows.filter(c => c.ach !== "Da").length;
          const datUnpaid = datRows.filter(d => d.stat !== "Achitată").length;
          const taskuriPending = taskuri.filter(t => !t.done);

          // Recent activity
          const recentActivity = auditLog.slice(0, 10);

          return (
            <div>
              {/* Welcome */}
              <div style={{ background: `linear-gradient(135deg,#064e3b,${G},#10b981)`, color: "#fff", borderRadius: 10, padding: "16px 20px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>👋 Bună{currentUser ? `, ${currentUser}` : ""}!</div>
                  <div style={{ fontSize: 12, opacity: 0.9 }}>{new Date().toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button onClick={() => setTab("borderou")} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Borderou nou</button>
                  <button onClick={() => setTab("pv")} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ PV nou</button>
                  <button onClick={() => setTab("cheltuieli")} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "#fff", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Cheltuială</button>
                </div>
              </div>

              {/* Stats Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12, marginBottom: 16 }}>
                {/* BORDEROURI */}
                <div style={{ background: "#fff", border: "2px solid #1565c0", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600 }}>📄 BORDEROURI — luna asta</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#1565c0", lineHeight: 1.2 }}>{bordCountMonth}</div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>📦 <strong>{fmt(bordKgMonth)} kg</strong></div>
                  <div style={{ fontSize: 11, color: "#555" }}>💰 <strong>{fmt(bordValMonth)} lei</strong></div>
                </div>
                {/* PV-URI */}
                <div style={{ background: "#fff", border: "2px solid #e65100", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600 }}>📋 PV-URI — luna asta</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#e65100", lineHeight: 1.2 }}>{pvMonth.length}</div>
                  <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>📦 <strong>{fmt(pvKgMonth)} kg</strong></div>
                </div>
                {/* COLECTARI */}
                <div style={{ background: "#fff", border: "2px solid #059669", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600 }}>🚛 COLECTĂRI — luna asta</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#059669", lineHeight: 1.2 }}>{fmt(colValMonth)} lei</div>
                  <div style={{ fontSize: 11, color: G, marginTop: 4 }}>✅ Achitat: <strong>{fmt(colValAchitat)} lei</strong></div>
                  <div style={{ fontSize: 11, color: "#c62828" }}>⏳ Neachitat: <strong>{fmt(colValNeachitat)} lei</strong></div>
                </div>
                {/* LIVRARI */}
                <div style={{ background: "#fff", border: "2px solid #6a1b9a", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600 }}>📤 LIVRĂRI — luna asta</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#6a1b9a", lineHeight: 1.2 }}>{fmt(livValMonth)} lei</div>
                  <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>{livMonth.length} livrări</div>
                </div>
                {/* CHELTUIELI */}
                <div style={{ background: "#fff", border: "2px solid #c62828", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6, fontWeight: 600 }}>💸 CHELTUIELI — luna asta</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#c62828", lineHeight: 1.2 }}>{fmt(chTotalMonth)} lei</div>
                  <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>{chMonth.length} înregistrări</div>
                </div>
              </div>

              {/* TOP 3 FURNIZORI (cantitate) */}
              <div style={{ background: "#fff", border: "2px solid #059669", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#059669", marginBottom: 10 }}>🏆 Top 3 Furnizori (Cantitate) — luna asta</div>
                {topFurnizoriMonth.length === 0 ? (
                  <div style={{ fontSize: 12, color: "#999", padding: "6px 0" }}>Nicio achiziție înregistrată luna asta.</div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12 }}>
                    {topFurnizoriMonth.map((r, i) => (
                      <div key={r.furn} style={{ display: "flex", alignItems: "center", gap: 10, background: "#f0faf4", border: "1px solid #c8e6c9", borderRadius: 8, padding: "8px 12px" }}>
                        <div style={{ fontSize: 18, fontWeight: 800, color: ["#ffb300", "#9e9e9e", "#a1887f"][i] }}>#{i + 1}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: "#333", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={r.furn}>{r.furn}</div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#059669" }}>{fmt(r.cant)} kg</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SITUATIE PROFIT/PIERDERE */}
              <div style={{ background: isProfit ? "linear-gradient(135deg,#e8f5e9,#c8e6c9)" : "linear-gradient(135deg,#ffebee,#ffcdd2)", border: `2px solid ${isProfit ? G : "#c62828"}`, borderRadius: 10, padding: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: isProfit ? G : "#c62828", marginBottom: 10 }}>{isProfit ? "📈 SITUAȚIE LUNĂ — Profit" : "📉 SITUAȚIE LUNĂ — Pierdere"}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, alignItems: "center" }}>
                  <div style={{ background: "rgba(255,255,255,0.7)", borderRadius: 6, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: "#666" }}>📤 Vânzări</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#6a1b9a" }}>+{fmt(livValMonth)} lei</div>
                  </div>
                  <div style={{ fontSize: 18, color: "#888", textAlign: "center", fontWeight: 700 }}>−</div>
                  <div style={{ background: "rgba(255,255,255,0.7)", borderRadius: 6, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: "#666" }}>🚛 Achiziții</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#059669" }}>−{fmt(colValMonth)} lei</div>
                  </div>
                  <div style={{ fontSize: 18, color: "#888", textAlign: "center", fontWeight: 700 }}>−</div>
                  <div style={{ background: "rgba(255,255,255,0.7)", borderRadius: 6, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: "#666" }}>💸 Cheltuieli</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#c62828" }}>−{fmt(chTotalMonth)} lei</div>
                  </div>
                  <div style={{ fontSize: 18, color: "#888", textAlign: "center", fontWeight: 700 }}>=</div>
                  <div style={{ background: isProfit ? G : "#c62828", color: "#fff", borderRadius: 6, padding: "10px 14px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, opacity: 0.9 }}>{isProfit ? "PROFIT" : "PIERDERE"}</div>
                    <div style={{ fontSize: 18, fontWeight: 800 }}>{isProfit ? "+" : ""}{fmt(profitMonth)} lei</div>
                  </div>
                </div>
              </div>

              {/* Task-uri */}
              <div style={{ background: "#fff", border: "2px solid #1565c0", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1565c0", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span>✅ Task-uri / De făcut</span>
                  <span style={{ fontSize: 11, color: "#888", fontWeight: 400 }}>{taskuri.filter(t => !t.done).length} active • {taskuri.filter(t => t.done).length} terminate</span>
                </div>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  <input id="newTaskInput" type="text" placeholder="Scrie un task nou..." style={{ flex: "1 1 200px", border: "1px solid #ccc", borderRadius: 6, padding: "7px 10px", fontSize: 13 }} onKeyDown={(e) => { if (e.key === "Enter" && e.target.value.trim()) { const scad = document.getElementById("newTaskScad")?.value || ""; const prio = document.getElementById("newTaskPrio")?.value || "normal"; addTask(e.target.value, scad, prio); e.target.value = ""; if (document.getElementById("newTaskScad")) document.getElementById("newTaskScad").value = ""; } }} />
                  <input id="newTaskScad" type="date" title="Scadență (opțional)" style={{ border: "1px solid #ccc", borderRadius: 6, padding: "7px 10px", fontSize: 13 }} />
                  <select id="newTaskPrio" style={{ border: "1px solid #ccc", borderRadius: 6, padding: "7px 10px", fontSize: 13 }}>
                    <option value="normal">Normal</option>
                    <option value="urgent">🔴 Urgent</option>
                  </select>
                  <button onClick={() => { const inp = document.getElementById("newTaskInput"); if (inp?.value.trim()) { const scadEl = document.getElementById("newTaskScad"); const prioEl = document.getElementById("newTaskPrio"); const scad = scadEl?.value ? scadEl.value.split("-").reverse().join(".") : ""; addTask(inp.value, scad, prioEl?.value || "normal"); inp.value = ""; if (scadEl) scadEl.value = ""; } }} style={{ background: G, color: "#fff", border: "none", borderRadius: 6, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Adaugă</button>
                </div>
                {taskuri.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 16, color: "#aaa", fontSize: 13 }}>Niciun task încă. Adaugă unul mai sus 👆</div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {[...taskuri].sort((a, b) => (a.done === b.done ? 0 : a.done ? 1 : -1)).map((t) => (
                      <div key={t.id} style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6, padding: "5px 8px", background: t.done ? "#f5f5f5" : t.prioritate === "urgent" ? "#fff5f5" : "#f8fbff", border: `1px solid ${t.done ? "#e0e0e0" : t.prioritate === "urgent" ? "#ffcdd2" : "#bbdefb"}`, borderRadius: 6 }}>
                        <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id, t.done)} style={{ cursor: "pointer", width: 16, height: 16, flexShrink: 0 }} title="Bifează ca terminat" />
                        <select value={t.prioritate || "normal"} onChange={(e) => updTask(t.id, "prioritate", e.target.value)} title="Prioritate" style={{ border: "none", outline: "none", background: "transparent", cursor: "pointer", fontSize: 13, flexShrink: 0, width: 26 }}>
                          <option value="normal">⚪</option>
                          <option value="urgent">🔴</option>
                        </select>
                        <FastInput
                          value={t.text || ""}
                          onChange={(e) => updTask(t.id, "text", e.target.value)}
                          title={t.text || undefined}
                          style={{ flex: 1, minWidth: 70, border: "1px solid transparent", outline: "none", background: "transparent", borderRadius: 4, padding: "3px 5px", fontSize: 13, textDecoration: t.done ? "line-through" : "none", color: t.done ? "#aaa" : "#333", textOverflow: "ellipsis" }}
                          onFocus={(e) => (e.target.style.border = "1px solid #90caf9")}
                          onBlur={(e) => (e.target.style.border = "1px solid transparent")}
                        />
                        <DateInput value={t.scadenta || ""} onChange={(v) => updTask(t.id, "scadenta", v)} style={{ width: 108, flexShrink: 0, fontSize: 11, color: "#888", border: "1px solid transparent", background: "#fff" }} />
                        {t.creat_de && <span style={{ fontSize: 10, color: "#bbb", flexShrink: 0 }} title="Creat de">— {t.creat_de}</span>}
                        <button onClick={() => delTask(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13, flexShrink: 0 }} title="Șterge task">✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Alerts + Recent Activity */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 16 }}>
                {/* Alerts */}
                <div style={{ background: "#fff", border: "1px solid #ffcdd2", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#c62828", marginBottom: 10 }}>🔔 Necesită atenție</div>
                  {trasNealocate.length === 0 && cheltNeach === 0 && datUnpaid === 0 && stocNegativ === 0 ? (
                    <div style={{ textAlign: "center", padding: 20, color: G, fontSize: 13 }}>✅ Totul e în ordine!</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {trasNealocate.length > 0 && (
                        <div onClick={() => setTab("trasabilitate")} style={{ background: "#fff3e0", border: "1px solid #ffcc80", borderRadius: 6, padding: "8px 10px", cursor: "pointer", fontSize: 12 }}>
                          <strong style={{ color: "#e65100" }}>🔄 {trasNealocate.length} intrări fără trasabilitate</strong>
                          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Click pentru a aloca firma →</div>
                        </div>
                      )}
                      {cheltNeach > 0 && (
                        <div onClick={() => setTab("cheltuieli")} style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 6, padding: "8px 10px", cursor: "pointer", fontSize: 12 }}>
                          <strong style={{ color: "#f57f17" }}>💸 {cheltNeach} cheltuieli neachitate</strong>
                          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Click pentru a vedea →</div>
                        </div>
                      )}
                      {datUnpaid > 0 && (
                        <div onClick={() => setTab("datorii")} style={{ background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 6, padding: "8px 10px", cursor: "pointer", fontSize: 12 }}>
                          <strong style={{ color: "#c62828" }}>💳 {datUnpaid} datorii neachitate</strong>
                          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Click pentru a vedea →</div>
                        </div>
                      )}
                      {stocNegativ > 0 && (
                        <div onClick={() => setTab("stoc")} style={{ background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 6, padding: "8px 10px", cursor: "pointer", fontSize: 12 }}>
                          <strong style={{ color: "#c62828" }}>⚠️ {stocNegativ} produse cu stoc negativ</strong>
                          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>Click pentru a vedea →</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Recent Activity — doar pentru Alexandru */}
                {esteAdminIstoric && <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#333", marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
                    <span>🕘 Activitate recentă</span>
                    <button onClick={() => setTab("audit")} style={{ background: "none", border: "none", color: G, cursor: "pointer", fontSize: 11, fontWeight: 600 }}>Vezi tot →</button>
                  </div>
                  {recentActivity.length === 0 ? (
                    <div style={{ textAlign: "center", padding: 20, color: "#888", fontSize: 12 }}>Nicio activitate înregistrată</div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 280, overflowY: "auto" }}>
                      {recentActivity.map((a, i) => {
                        const dt = new Date(a.created_at);
                        const tDelta = Math.floor((Date.now() - dt.getTime()) / 1000);
                        const ago = tDelta < 60 ? "acum câteva sec." : tDelta < 3600 ? `${Math.floor(tDelta / 60)} min` : tDelta < 86400 ? `${Math.floor(tDelta / 3600)} ore` : `${Math.floor(tDelta / 86400)} zile`;
                        const iconColor = a.action === "delete" ? "#c62828" : a.action === "create" || a.action === "insert" ? G : "#1565c0";
                        const icon = a.action === "delete" ? "🗑️" : a.action === "create" || a.action === "insert" ? "➕" : a.action === "update" ? "✏️" : "💾";
                        return (
                          <div key={i} style={{ display: "flex", gap: 8, padding: "5px 0", borderBottom: i < recentActivity.length - 1 ? "1px solid #f0f0f0" : "none", fontSize: 11 }}>
                            <div style={{ fontSize: 14 }}>{icon}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div><strong style={{ color: iconColor }}>{a.user_name}</strong> a {a.action === "delete" ? "șters" : a.action === "create" || a.action === "insert" ? "adăugat" : "modificat"} în <em>{a.entity}</em></div>
                              <div style={{ color: "#888", fontSize: 10 }}>acum {ago}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>}
              </div>
            </div>
          );
        })()}

        {/* ══ AUDIT LOG (ISTORIC) — doar Alexandru ══ */}
        {tab === "audit" && esteAdminIstoric && (() => {
          const logVizibil = auditUser ? auditLog.filter((a) => a.user_name === auditUser) : auditLog;
          // vechi → nou pentru editari, continutul intreg pentru stergeri; restul ca pana acum
          const detaliiText = (d) => {
            if (d == null) return "";
            if (typeof d !== "object") return String(d);
            const { _inainte, _sters, ...rest } = d;
            const parti = [];
            if (_inainte) Object.entries(rest).forEach(([k, v]) => parti.push(`${k}: ${JSON.stringify(_inainte[k] ?? "")} → ${JSON.stringify(v)}`));
            else if (Object.keys(rest).length) parti.push(JSON.stringify(rest));
            if (_sters) parti.push("ȘTERS: " + JSON.stringify(_sters));
            return parti.join(" • ");
          };
          return (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
              <SC label="Total acțiuni" value={logVizibil.length + (auditAreMai ? " (ultimele " + auditLog.length + ")" : "")} c="#333" bg="#f5f5f5" />
              <SC label="Ștergeri" value={logVizibil.filter(a => a.action === "delete").length + " buc."} c="#c62828" bg="#ffebee" />
              <SC label="Modificări" value={logVizibil.filter(a => a.action === "update").length + " buc."} c="#1565c0" bg="#e3f2fd" />
              <select value={auditUser} onChange={(e) => setAuditUser(e.target.value)} style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 5, fontSize: 12 }}>
                <option value="">Toți userii</option>
                {["Catalin", "Mihai", "Alexandru"].map((u) => <option key={u} value={u}>{u} ({auditLog.filter((a) => a.user_name === u).length})</option>)}
              </select>
              {auditAreMai && <button onClick={() => setAuditComplet(true)} style={{ padding: "6px 12px", border: `1px solid ${G}`, borderRadius: 5, background: "#fff", color: G, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Încarcă tot istoricul</button>}
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 700 }}>
                <thead><tr>
                  <th style={th({ background: "#455a64", width: 140 })}>Dată/Ora</th>
                  <th style={th({ background: "#455a64", width: 100 })}>User</th>
                  <th style={th({ background: "#455a64", width: 90 })}>Acțiune</th>
                  <th style={th({ background: "#455a64", width: 130 })}>Entitate</th>
                  <th style={th({ background: "#455a64" })}>ID / Detalii</th>
                </tr></thead>
                <tbody>
                  {logVizibil.length === 0 && <tr><td colSpan={5} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Nicio activitate înregistrată.</td></tr>}
                  {logVizibil.map((a, i) => {
                    const dt = new Date(a.created_at);
                    const dtStr = `${String(dt.getDate()).padStart(2, "0")}.${String(dt.getMonth() + 1).padStart(2, "0")}.${dt.getFullYear()} ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
                    const actColor = a.action === "delete" ? "#c62828" : a.action === "create" || a.action === "insert" ? G : a.action === "backup" ? "#6a1b9a" : "#1565c0";
                    return (
                      <tr key={a.id || i} style={{ background: a.user_name === "Catalin" || a.user_name === "Mihai" ? "#fff8e1" : i % 2 === 0 ? "#fff" : "#f8f9fa" }}>
                        <td style={td({ fontFamily: "monospace", fontSize: 11 })}>{dtStr}</td>
                        <td style={td({ fontWeight: 600 })}>{a.user_name || "—"}</td>
                        <td style={td({ textAlign: "center" })}><span style={{ background: actColor, color: "#fff", padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, textTransform: "uppercase" }}>{a.action}</span></td>
                        <td style={td({ fontFamily: "monospace", fontSize: 11 })}>{a.entity}</td>
                        <td style={td({ fontSize: 11, color: "#666", wordBreak: "break-word" })}>{a.entity_id}{a.details ? " • " + detaliiText(a.details) : ""}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          );
        })()}

        {/* ══ DEEE (echipamente electrice si electronice) ══ */}
        {tab === "deee" && <Deee sb={sb} G={G} ui={{ th, td, TBL }} currentUser={currentUser} useri={Object.keys(USER_PASSWORDS)} logAction={logAction} confirmDel={confirmDel} pfList={pfList} pjList={pjList} ticheteList={ticheteList} />}

        {/* ══ BORDEROURI ══ */}
        {tab === "borderou" && (
          <div>
            <div style={{ display: "flex", borderBottom: "2px solid #e0e0e0", marginBottom: 12, flexWrap: "wrap", gap: 2 }}>
              <button style={subTabSt("editor")} onClick={() => setBordSubTab("editor")}>✏️ Editor PF</button>
              <button style={subTabSt("registru")} onClick={() => setBordSubTab("registru")}>📋 Registru PF <span style={{ marginLeft: 4, background: "#e53935", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{registru.length}</span></button>
              <button style={subTabSt("auto")} onClick={() => setBordSubTab("auto")}>⚙️ Generare automată</button>
              <button style={subTabSt("pf")} onClick={() => setBordSubTab("pf")}>👤 Pers. Fizice <span style={{ marginLeft: 4, background: "#1565c0", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{pfList.length}</span></button>
            </div>

            {bordSubTab === "editor" && (
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 12, alignItems: "center", flexWrap: "wrap" }}>
                  {borderouri.map((_, i) => (<button key={i} onClick={() => { setActiveBord(i); setPreviewMode(false); setDetSearch(borderouri[i].det || ""); }} style={{ padding: "4px 12px", border: `2px solid ${activeBord === i ? G : "#ccc"}`, borderRadius: 20, background: activeBord === i ? G : "#fff", color: activeBord === i ? "#fff" : "#555", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{borderouri[i].serie} #{borderouri[i].nr || "nou"}</button>))}
                  <button onClick={() => { setBorderouri((p) => [...p, newBord("GK", registru)]); setActiveBord(borderouri.length); setPreviewMode(false); setDetSearch(""); }} style={{ padding: "4px 12px", border: "2px dashed #aaa", borderRadius: 20, background: "#f9f9f9", color: "#666", cursor: "pointer", fontSize: 12 }}>+ Borderou nou</button>
                  <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                    <button onClick={salveaza} style={{ padding: "6px 14px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{editBord ? "💾 Salvează modificările" : "💾 Salvează"}</button>
                    <button onClick={() => setPreviewMode((p) => !p)} style={{ padding: "6px 14px", background: previewMode ? "#1565c0" : G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{previewMode ? "✏️ Editare" : "👁️ Preview"}</button>
                    {previewMode && <button onClick={handlePrint} style={{ padding: "6px 14px", background: "#333", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>🖨️ Print</button>}
                  </div>
                </div>
                {editBord && (
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 8, padding: "8px 12px", marginBottom: 10, fontSize: 12, color: "#e65100", fontWeight: 600 }}>
                    <span>✏️ Editezi borderoul {editBord.serie} {editBord.nr} (deja emis) — la salvare înlocuiește liniile din Registru.</span>
                    <button onClick={renuntaEditBord} style={{ marginLeft: "auto", background: "#fff", border: "1px solid #e65100", color: "#e65100", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>✕ Renunță</button>
                  </div>
                )}
                {!previewMode && (
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    <div style={{ flex: "0 0 296px", minWidth: 256 }}>
                      <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                        <div style={{ fontWeight: 700, color: G, marginBottom: 8, fontSize: 12 }}>📋 Date Borderou</div>
                        <div style={{ display: "flex", gap: 8 }}>
                          <div style={{ flex: "0 0 85px" }}><label style={LSt}>Seria</label><select style={{ ...IFS, fontWeight: 700, color: G }} value={b.serie} onChange={(e) => updB("serie", e.target.value)}>{SERII.map((s) => <option key={s}>{s}</option>)}</select></div>
                          <div style={{ flex: 1 }}><label style={LSt}>Nr.</label><FastInput style={{ ...IFS, fontWeight: 700, color: "#1565c0" }} value={b.nr} onChange={(e) => updB("nr", e.target.value)} /></div>
                        </div>
                        <div style={{ marginTop: 8 }}><label style={LSt}>Data</label><DateInput value={b.data || ""} onChange={(v) => updB("data", v)} style={IFS} /></div>
                      </div>
                      <div style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 8, padding: 12 }}>
                        <div style={{ fontWeight: 700, color: "#1565c0", marginBottom: 8, fontSize: 12 }}>👤 Date Deținător</div>
                        <div style={{ marginBottom: 8, position: "relative" }}>
                          <label style={LSt}>Caută în Furnizori Pers. Fizice</label>
                          <FastInput style={{ ...IFS, borderColor: "#1565c0" }} value={detSearch} onChange={(e) => { setDetSearch(e.target.value); setDetOpen(true); }} onFocus={() => setDetOpen(true)} onBlur={() => setTimeout(() => setDetOpen(false), 200)} placeholder="Tastează nume, CNP sau cod..." />
                          {detOpen && detFiltered.length > 0 && (
                            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 999, background: "#fff", border: "1px solid #1565c0", borderRadius: 6, boxShadow: "0 4px 16px rgba(0,0,0,.15)", maxHeight: 180, overflowY: "auto" }}>
                              {detFiltered.map((f, fi) => (<div key={fi} onMouseDown={() => fillDet(f)} style={{ padding: "6px 10px", fontSize: 12, cursor: "pointer", borderBottom: "1px solid #e3f2fd", display: "flex", gap: 8, alignItems: "center" }} onMouseEnter={(e) => (e.currentTarget.style.background = "#e3f2fd")} onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}><span style={{ background: "#1565c0", color: "#fff", borderRadius: 4, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{f.cod}</span><span style={{ fontWeight: 600, flex: 1 }}>{f.denumire}</span><span style={{ color: "#888", fontSize: 10 }}>{f.cod_fiscal}</span></div>))}
                            </div>
                          )}
                          {b.det && <div style={{ marginTop: 4, background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, padding: "4px 10px", fontSize: 11, color: "#1565c0", display: "flex", gap: 6, alignItems: "center", justifyContent: "space-between" }}><span>✅ <strong>{b.det}</strong> — {b.cnp}</span><button onMouseDown={() => { setDetSearch(""); setB((b) => ({ ...b, det: "", dom: "", ci_s: "", ci_n: "", ci_e: "", ci_v: "", cnp: "" })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 12, padding: 0 }}>✕</button></div>}
                        </div>
                        {IBox("Nume complet", "det")}{IBox("Domiciliu / Adresă", "dom")}
                        <div style={{ display: "flex", gap: 6 }}><div style={{ flex: "0 0 68px" }}>{IBox("CI Seria", "ci_s", "IZ")}</div><div style={{ flex: 1 }}>{IBox("CI Nr.", "ci_n", "030452")}</div></div>
                        {IBox("Eliberată de", "ci_e")}{IBox("Valabilitate CI", "ci_v")}{IBox("CNP", "cnp")}
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Mijloc transport</label><select style={IFS} value={b.trans} onChange={(e) => updB("trans", e.target.value)}><option>Auto</option><option>Pietonal</option><option>Bicicletă</option></select></div>
                        <div><label style={LSt}>Sursa deșeurilor</label>
                          <div style={{ display: "flex", gap: 12, fontSize: 12 }}>
                            <label style={{ cursor: "pointer" }}><input type="radio" name="sursa" value="gospodarie" checked={b.sursa === "gospodarie"} onChange={(e) => updB("sursa", e.target.value)} /> Gospodărie</label>
                            <label style={{ cursor: "pointer" }}><input type="radio" name="sursa" value="alte" checked={b.sursa === "alte"} onChange={(e) => updB("sursa", e.target.value)} /> Alte surse</label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ flex: 1, minWidth: 260 }}>
                      <div style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                        <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 8, fontSize: 12 }}>📦 Produse / Deșeuri</div>
                        <div style={{ overflowX: "auto" }}>
                        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 340 }}>
                          <thead><tr><th style={th({ background: "#e65100", minWidth: 170 })}>Denumire</th><th style={th({ width: 85, background: "#e65100" })}>CodSAGA</th><th style={th({ width: 96, background: "#e65100" })}>Cant.(kg)</th><th style={th({ width: 68, background: "#e65100" })}>Preț</th><th style={th({ width: 72, background: "#e65100" })}>Valoare</th><th style={th({ width: 26, background: "#e65100" })}></th></tr></thead>
                          <tbody>{b.produse.map((p, i) => { const v = parseSuma(p.cant) * parseSuma(p.pret); return (<tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fffde7" }}><td style={td()}><ACStrict value={p.den} options={PRODUSE_DYN} placeholder="Selectează..." onChange={(v) => updP(i, "den", v)} /></td><td style={td()}><FastInput style={inp({ textAlign: "center" })} value={p.cod_art || ""} onChange={(e) => updP(i, "cod_art", e.target.value)} /></td><td style={td()}><div style={{ display: "flex", gap: 2, alignItems: "center" }}><FastInput style={inpNum({ textAlign: "right", minWidth: 34 })} type="text" inputMode="decimal" value={p.cant} onChange={(e) => updP(i, "cant", e.target.value)} />{scalePort && <button onClick={() => useScaleWeight(v => updP(i, "cant", v))} title="Citește din cantar" style={{ background: scaleReading?.stable ? "#e8f5e9" : "#fff8e1", border: "1px solid #ccc", borderRadius: 3, padding: "1px 3px", cursor: "pointer", fontSize: 10, flexShrink: 0 }}>⚖️</button>}</div></td><td style={td()}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={p.pret} onChange={(e) => updP(i, "pret", e.target.value)} /></td><td style={td({ textAlign: "right", fontWeight: 600, background: "#fff8e1" })}>{v > 0 ? fmt(v) : "—"}</td><td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => setB((b) => ({ ...b, produse: b.produse.filter((_, j) => j !== i) }))} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                        </table>
                        </div>
                        <button onClick={() => setB((b) => ({ ...b, produse: [...b.produse, { den: "", cod: "", cod_art: "", cant: "", pret: "" }] }))} style={{ marginTop: 6, background: "#e65100", color: "#fff", border: "none", borderRadius: 4, padding: "5px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>+ Adaugă produs</button>
                      </div>
                      <div style={{ background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: 8, padding: 12 }}>
                        <div style={{ fontWeight: 700, color: "#6a1b9a", marginBottom: 8, fontSize: 12 }}>💰 Calcule Automate</div>
                        {[["Total brut", fmt(bTot) + " lei", "#333"], ["Impozit venit 10%", fmt(bImp) + " lei", "#c62828"], ["Taxa mediu 2%", fmt(bTax) + " lei", "#c62828"]].map(([l, v, c]) => (<div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "4px 8px", borderBottom: "1px solid #e1bee7", fontSize: 13 }}><span>{l}</span><span style={{ fontWeight: 600, color: c }}>{v}</span></div>))}
                        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px", background: "#6a1b9a", borderRadius: 4, marginTop: 6, color: "#fff" }}><span style={{ fontWeight: 700, fontSize: 14 }}>REST DE PLATĂ</span><span style={{ fontWeight: 700, fontSize: 16 }}>{fmt(bRest)} lei</span></div>
                      </div>
                    </div>
                  </div>
                )}
                {previewMode && (<div style={{ overflowX: "auto" }}><div ref={printRef} style={{ border: "1px solid #ccc", borderRadius: 4, padding: 8, background: "#fff", minWidth: "fit-content" }}><BordPrint b={b} /></div></div>)}
              </div>
            )}

            {bordSubTab === "registru" && (() => {
              const regPfMonths = [...new Set(registru.map(r => monthOf(r.data)).filter(Boolean))].sort().reverse();
              const filteredReg = registru.filter(r => {
                if (regPfMonth && monthOf(r.data) !== regPfMonth) return false;
                if (regPfSearch) {
                  const q = regPfSearch.toLowerCase();
                  if (!(r.furnizor?.toLowerCase().includes(q) || r.cnp?.includes(q) || r.denumire?.toLowerCase().includes(q) || String(r.nr).includes(q))) return false;
                }
                return true;
              });
              return (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <SC label="Total" value={filteredReg.length + " / " + registru.length + " buc."} c={G} bg="#e8f5e9" />
                  <SC label="Cant." value={fmt(filteredReg.reduce((s, r) => s + (parseSuma(r.cantitate) || 0), 0)) + " kg"} c="#1565c0" bg="#e3f2fd" />
                  <SC label="Valoare" value={fmt(filteredReg.reduce((s, r) => s + (parseSuma(r.valoare) || 0), 0)) + " lei"} c="#6a1b9a" bg="#f3e5f5" />
                  <SC label="Taxa mediu 2%" value={fmt(filteredReg.reduce((s, r) => s + calcRetineri((parseSuma(r.cantitate) || 0) * (parseSuma(r.pu) || 0), "gospodarie").tax, 0)) + " lei"} c="#c62828" bg="#ffebee" />
                  <button onClick={() => setBordSubTab("editor")} style={{ marginLeft: "auto", padding: "6px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Borderou nou</button>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <select value={regPfMonth} onChange={(e) => setRegPfMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 130 }}>
                    <option value="">📅 Toate lunile</option>
                    {regPfMonths.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <FastInput type="text" placeholder="🔍 Caută furnizor, CNP, nr, denumire..." value={regPfSearch} onChange={(e) => setRegPfSearch(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 280, flex: 1 }} />
                  {(regPfMonth || regPfSearch) && <button onClick={() => { setRegPfMonth(""); setRegPfSearch(""); }} style={{ background: "#fff", border: "1px solid #c62828", color: "#c62828", borderRadius: 6, padding: "5px 12px", cursor: "pointer", fontSize: 12 }}>✕ Resetează</button>}
                  {(() => {
                    const nrBorderouri = new Set(filteredReg.map(r => `${r.serie}__${r.nr}`)).size;
                    return (
                      <button onClick={() => printBorderouriLista(filteredReg)} disabled={!nrBorderouri} title="Printează toate borderourile filtrate, fiecare pe pagina lui" style={{ marginLeft: "auto", background: nrBorderouri ? "#1565c0" : "#ccc", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: nrBorderouri ? "pointer" : "not-allowed", fontSize: 12, fontWeight: 600 }}>🖨️ Printează {nrBorderouri} borderouri</button>
                    );
                  })()}
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 800 }}>
                    <thead><tr>{[{ l: "", w: 28 }, ...regCols, { l: "Din casă", w: 62 }, { l: "🖨️ Print", w: 70 }, { l: "✏️", w: 40 }, { l: "", w: 30 }].map((c, i) => <th key={i} style={{ ...th({ background: G }), width: c.w }}>{c.l}</th>)}</tr></thead>
                    <tbody>{sortByDateAsc(filteredReg).map((r, i, sortedReg) => {
                      const rowBg = i % 2 === 0 ? "#fff" : "#f7faf8";
                      // Show print button only on first row of each serie+nr group
                      const key = `${r.serie}__${r.nr}`;
                      const isFirstInGroup = sortedReg.findIndex((x) => x.serie === r.serie && String(x.nr) === String(r.nr)) === i;
                      const groupSize = sortedReg.filter((x) => x.serie === r.serie && String(x.nr) === String(r.nr)).length;
                      return (
                        <tr key={r.id || i} style={{ background: rowBg }}>
                          <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 133}</td>
                          {regCols.map((c) => (<td key={c.k} style={td({ background: c.k === "valoare" ? "#e8f5e9" : rowBg, textAlign: ["cantitate", "pu", "valoare"].includes(c.k) ? "right" : "left", fontWeight: c.k === "valoare" || c.k === "nr" ? 600 : 400, color: c.k === "valoare" ? G : "#333", whiteSpace: "nowrap", maxWidth: c.w + 20, overflow: "hidden", textOverflow: "ellipsis" })}>{["cantitate", "pu", "valoare"].includes(c.k) ? fmt(r[c.k]) : r[c.k]}</td>))}
                          <td style={td({ textAlign: "center", background: r.din_casa ? "#b2ebf2" : rowBg })} title={r.din_casa ? `Se scade din casă: ${fmt(parseSuma(r.valoare) || 0)} lei` : "Bifează dacă ai plătit din banii aduși în casă"}><input type="checkbox" checked={!!r.din_casa} onChange={(e) => toggleDinCasaReg(r, e.target.checked)} style={{ cursor: "pointer", width: 16, height: 16 }} /></td>
                          <td style={td({ textAlign: "center", padding: 3 })}>
                            {isFirstInGroup && (
                              <button
                                onClick={() => printRegistruBord(r.serie, r.nr)}
                                title={`Printează borderou ${r.serie} ${r.nr}`}
                                style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, cursor: "pointer", color: "#1565c0", fontSize: 11, fontWeight: 700, padding: "2px 8px", whiteSpace: "nowrap" }}
                                onMouseEnter={(e) => { e.currentTarget.style.background = "#1565c0"; e.currentTarget.style.color = "#fff"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.background = "#e3f2fd"; e.currentTarget.style.color = "#1565c0"; }}
                              >🖨️ {groupSize > 1 ? `(${groupSize})` : ""}</button>
                            )}
                          </td>
                          <td style={td({ textAlign: "center", padding: 3 })}>
                            {isFirstInGroup && (
                              <button
                                onClick={() => editeazaRegistruBord(r.serie, r.nr)}
                                title={`Editează borderou ${r.serie} ${r.nr}`}
                                style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 4, cursor: "pointer", color: "#e65100", fontSize: 11, fontWeight: 700, padding: "2px 8px" }}
                              >✏️</button>
                            )}
                          </td>
                          <td style={td({ textAlign: "center", padding: 3 })}><button onClick={async () => { if (!confirmDel("acest borderou")) return; await sb.from("registru").delete().eq("id", r.id); setRegistru(p => p.filter(x => x.id !== r.id)); await logAction("delete", "registru", r.id, { _sters: r }); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                        </tr>
                      );
                    })}</tbody>
                    <tfoot><tr style={{ background: G, color: "#fff" }}><td></td><td colSpan={6} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(filteredReg.reduce((s, r) => s + (parseSuma(r.cantitate) || 0), 0))}</td><td></td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(filteredReg.reduce((s, r) => s + (parseSuma(r.valoare) || 0), 0))}</td><td style={{ padding: "4px 6px", textAlign: "right" }} title="Total borderouri bifate „Din casă” — se scad din banii aduși în casă"><div style={{ fontSize: 9, opacity: 0.85, lineHeight: 1.1 }}>bifate</div><div style={{ fontWeight: 700, fontSize: 12 }}>{fmt(filteredReg.filter((r) => r.din_casa).reduce((s, r) => s + (parseSuma(r.valoare) || 0), 0))}</div></td><td></td><td></td><td></td></tr></tfoot>
                  </table>
                </div>
              </div>
              );
            })()}

            {bordSubTab === "auto" && (() => {
              const luna = monthOf(autoCfg.data);
              const folositi = new Set(registru.filter(r => monthOf(r.data) === luna).map(r => (r.cnp || "").trim()).filter(Boolean));
              const disponibili = pfList.filter(f => f.denumire && f.cod_fiscal && !folositi.has(String(f.cod_fiscal).trim())).length;
              const totalKg = autoRows.reduce((s, r) => s + r.cant, 0);
              const totalVal = autoRows.reduce((s, r) => s + r.valoare, 0);
              const fld = { ...IFS, marginTop: 2 };
              return (
                <div>
                  <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 8, padding: 14, marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, color: G, marginBottom: 10, fontSize: 13 }}>⚙️ Generare automată borderouri</div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-start" }}>
                      <div style={{ flex: "0 0 80px" }}><label style={LSt}>Seria</label><select style={{ ...fld, fontWeight: 700, color: G }} value={autoCfg.serie} onChange={(e) => setAutoCfg(p => ({ ...p, serie: e.target.value }))}>{SERII.map(s => <option key={s}>{s}</option>)}</select></div>
                      <div style={{ flex: "0 0 150px" }}><label style={LSt}>Data emiterii</label><DateInput value={autoCfg.data} onChange={(v) => setAutoCfg(p => ({ ...p, data: v }))} style={fld} /></div>
                      <div style={{ flex: "0 0 110px" }}><label style={LSt}>Câte borderouri</label><FastInput type="number" min="1" style={fld} value={autoCfg.cate} onChange={(e) => setAutoCfg(p => ({ ...p, cate: e.target.value }))} /></div>
                      <div style={{ flex: "1 1 240px", minWidth: 200 }}><label style={LSt}>Deșeu</label><div style={{ border: "1px solid #ccc", borderRadius: 4, padding: "2px 4px", background: "#fff" }}><ACStrict value={autoCfg.deseu} options={PRODUSE_DYN} placeholder="Selectează deșeul..." onChange={(v) => setAutoCfg(p => ({ ...p, deseu: v }))} /></div></div>
                      <div style={{ flex: "0 0 110px" }}><label style={LSt}>Preț (lei/kg)</label><FastInput style={fld} inputMode="decimal" value={autoCfg.pret} onChange={(e) => setAutoCfg(p => ({ ...p, pret: e.target.value }))} placeholder="0,80" /></div>
                      <div style={{ flex: "0 0 100px" }}><label style={LSt}>Cant. min</label><FastInput style={fld} inputMode="decimal" value={autoCfg.cantMin} onChange={(e) => setAutoCfg(p => ({ ...p, cantMin: e.target.value }))} /></div>
                      <div style={{ flex: "0 0 100px" }}><label style={LSt}>Cant. max</label><FastInput style={fld} inputMode="decimal" value={autoCfg.cantMax} onChange={(e) => setAutoCfg(p => ({ ...p, cantMax: e.target.value }))} /></div>
                      <div style={{ flex: "0 0 100px" }}><label style={LSt}>Multiplu de</label><FastInput style={fld} inputMode="numeric" value={autoCfg.pas} onChange={(e) => setAutoCfg(p => ({ ...p, pas: e.target.value }))} /></div>
                      <div style={{ flex: "0 0 170px" }}><label style={LSt}>Sursa deșeurilor</label>
                        <div style={{ display: "flex", gap: 10, fontSize: 12, marginTop: 6 }}>
                          <label style={{ cursor: "pointer" }}><input type="radio" name="autoSursa" value="gospodarie" checked={autoCfg.sursa === "gospodarie"} onChange={(e) => setAutoCfg(p => ({ ...p, sursa: e.target.value }))} /> Gospodărie</label>
                          <label style={{ cursor: "pointer" }}><input type="radio" name="autoSursa" value="alte" checked={autoCfg.sursa === "alte"} onChange={(e) => setAutoCfg(p => ({ ...p, sursa: e.target.value }))} /> Alte surse</label>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12, flexWrap: "wrap" }}>
                      <button onClick={genereazaBorderouri} style={{ padding: "7px 16px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>🎲 Generează</button>
                      {autoRows.length > 0 && <button onClick={() => setAutoRows([])} style={{ padding: "7px 14px", background: "#fff", border: "1px solid #c62828", color: "#c62828", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕ Golește lista</button>}
                      <span style={{ fontSize: 11, color: "#666" }}>Persoane disponibile în {luna || "luna aleasă"}: <strong style={{ color: disponibili ? G : "#c62828" }}>{disponibili}</strong> (nu se repetă nimeni în aceeași lună)</span>
                    </div>
                  </div>

                  {autoRows.length > 0 && (
                    <div>
                      <div style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                        <SC label="Borderouri" value={autoRows.length + " buc."} c={G} bg="#e8f5e9" />
                        <SC label="Total cant." value={fmt(totalKg) + " kg"} c="#1565c0" bg="#e3f2fd" />
                        <SC label="Total de plată" value={fmt(totalVal) + " lei"} c="#6a1b9a" bg="#f3e5f5" />
                        <button onClick={salveazaBorderouriGenerate} disabled={autoSaving} style={{ marginLeft: "auto", padding: "7px 16px", background: autoSaving ? "#ccc" : "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: autoSaving ? "wait" : "pointer", fontSize: 12, fontWeight: 700 }}>{autoSaving ? "⏳ Salvez..." : `💾 Salvează ${autoRows.length} borderouri`}</button>
                      </div>
                      <div style={TBL}>
                        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 760 }}>
                          <thead><tr>{["#", "Serie", "Nr", "Data", "Deținător", "CNP", "Deșeu", "Cant.(kg)", "PU", "De plată", ""].map((h, i) => <th key={i} style={th({ background: G })}>{h}</th>)}</tr></thead>
                          <tbody>
                            {autoRows.map((r, i) => (
                              <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f7faf8" }}>
                                <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                                <td style={td({ textAlign: "center", fontWeight: 600 })}>{r.serie}</td>
                                <td style={td({ textAlign: "center", fontWeight: 600, color: "#1565c0" })}>{r.nr}</td>
                                <td style={td({ textAlign: "center" })}>{r.data}</td>
                                <td style={td({ fontWeight: 600 })}>{r.det}</td>
                                <td style={td({ textAlign: "center", fontFamily: "monospace", fontSize: 11 })}>{r.cnp}</td>
                                <td style={td({ fontSize: 11 })}>{r.denumire}</td>
                                <td style={td({ textAlign: "right", fontWeight: 700 })}>{fmt(r.cant)}</td>
                                <td style={td({ textAlign: "right" })}>{fmt(r.pret)}</td>
                                <td style={td({ textAlign: "right", fontWeight: 700, background: "#e8f5e9", color: G })}>{fmt(r.valoare)}</td>
                                <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => setAutoRows(p => p.filter((_, j) => j !== i))} title="Scoate din listă" style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div style={{ marginTop: 8, fontSize: 11, color: "#666" }}>💡 Verifică lista înainte de salvare. Poți scoate rânduri cu ✕ sau genera din nou pentru alte persoane/cantități.</div>
                    </div>
                  )}
                </div>
              );
            })()}

            {bordSubTab === "pf" && (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <SC label="Total" value={pfList.length + " pers."} c="#1565c0" bg="#e3f2fd" />
                  <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <FastInput value={pfFilter} onChange={(e) => setPfFilter(e.target.value)} placeholder="🔍 Caută..." style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, width: 180 }} />
                    <button onClick={() => addPF()} style={{ padding: "6px 12px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Adaugă</button>
                    <button onClick={() => scanInputRef.current.click()} disabled={scanLoading} style={{ padding: "6px 12px", background: scanLoading ? "#ccc" : "#1565c0", color: "#fff", border: "none", borderRadius: 6, cursor: scanLoading ? "wait" : "pointer", fontSize: 12, fontWeight: 600 }}>{scanLoading ? "⏳ Scanez..." : "📷 Scanează Buletin"}</button>
                    <input ref={scanInputRef} type="file" accept="image/*,.pdf" style={{ display: "none" }} onChange={(e) => { if (e.target.files[0]) scanBuletin(e.target.files[0]); e.target.value = ""; }} />
                  </div>
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 860 }}>
                    <thead><tr><th style={th({ width: 28, background: "#1565c0" })}></th>{[{ l: "Cod", w: 60 }, { l: "Denumire", w: 175 }, { l: "CNP", w: 125 }, { l: "Analitic", w: 85 }, { l: "Jud.", w: 48 }, { l: "Adresa", w: 185 }, { l: "CI", w: 85 }, { l: "Inf.Supl.", w: 175 }].map((c) => <th key={c.l} style={{ ...th({ background: "#1565c0" }), width: c.w }}>{c.l}</th>)}<th style={th({ background: "#1565c0", width: 30 })}></th></tr></thead>
                    <tbody>{pfList.filter((r) => !pfFilter || r.denumire?.toLowerCase().includes(pfFilter.toLowerCase()) || r.cod?.includes(pfFilter) || r.cod_fiscal?.includes(pfFilter)).map((r, i) => { const rowBg = i % 2 === 0 ? "#fff" : "#f0f4ff"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td><td style={td({ background: "#e3f2fd", fontWeight: 700, color: "#1565c0", textAlign: "center" })}><FastInput style={inp({ textAlign: "center", fontWeight: 700, color: "#1565c0" })} value={r.cod || ""} onChange={(e) => updPF(i, "cod", e.target.value)} /></td><td style={td({ fontWeight: 600 })}><FastInput style={inp({ fontWeight: 600 })} value={r.denumire || ""} onChange={(e) => updPF(i, "denumire", e.target.value)} /></td><td style={td({ background: "#fff8e1" })}><FastInput style={inp({ fontFamily: "monospace", fontSize: 11 })} value={r.cod_fiscal || ""} onChange={(e) => updPF(i, "cod_fiscal", e.target.value)} /></td><td style={td()}><FastInput style={inp({ fontSize: 11 })} value={r.analitic || ""} onChange={(e) => updPF(i, "analitic", e.target.value)} /></td><td style={td({ background: "#e8f5e9", textAlign: "center", fontWeight: 600, color: G })}><FastInput style={inp({ textAlign: "center", fontWeight: 600, color: G })} value={r.judet || ""} onChange={(e) => updPF(i, "judet", e.target.value)} /></td><td style={td({ fontSize: 11 })}><FastInput style={inp({ fontSize: 11 })} value={r.adresa || ""} onChange={(e) => updPF(i, "adresa", e.target.value)} /></td><td style={td({ fontFamily: "monospace", fontSize: 11 })}><FastInput style={inp({ fontFamily: "monospace", fontSize: 11 })} value={r.reg_com || ""} onChange={(e) => updPF(i, "reg_com", e.target.value)} /></td><td style={td({ fontSize: 11 })}><FastInput style={inp({ fontSize: 11 })} value={r.inf_supl || ""} onChange={(e) => updPF(i, "inf_supl", e.target.value)} /></td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delPF(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ══ PV & ANEXA 3 ══ */}
        {tab === "pv" && (
          <div>
            <div style={{ display: "flex", borderBottom: "2px solid #e0e0e0", marginBottom: 12, flexWrap: "wrap", gap: 2 }}>
              <button style={{ padding: "5px 13px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: pvSubTab === "editor" ? `2px solid ${G}` : "2px solid transparent", background: pvSubTab === "editor" ? "#f0faf4" : "transparent", color: pvSubTab === "editor" ? G : "#666", marginRight: 3 }} onClick={() => setPvSubTab("editor")}>✏️ Editor PV</button>
              <button style={{ padding: "5px 13px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: pvSubTab === "registru" ? `2px solid ${G}` : "2px solid transparent", background: pvSubTab === "registru" ? "#f0faf4" : "transparent", color: pvSubTab === "registru" ? G : "#666", marginRight: 3 }} onClick={() => setPvSubTab("registru")}>📋 Registru PJ <span style={{ marginLeft: 4, background: "#e65100", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{pvList.length}</span></button>
              <button style={{ padding: "5px 13px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: pvSubTab === "pj" ? `2px solid ${G}` : "2px solid transparent", background: pvSubTab === "pj" ? "#f0faf4" : "transparent", color: pvSubTab === "pj" ? G : "#666", marginRight: 3 }} onClick={() => setPvSubTab("pj")}>🏢 Pers. Juridice <span style={{ marginLeft: 4, background: "#e65100", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{pjList.length}</span></button>
              <button style={{ padding: "5px 13px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: pvSubTab === "anexa3" ? `2px solid ${G}` : "2px solid transparent", background: pvSubTab === "anexa3" ? "#f0faf4" : "transparent", color: pvSubTab === "anexa3" ? G : "#666", marginRight: 3 }} onClick={() => setPvSubTab("anexa3")}>📜 Anexa 3 <span style={{ marginLeft: 4, background: "#6a1b9a", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{anexa3List.length}</span></button>
            </div>

            {pvSubTab === "editor" && (
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 12, alignItems: "center", flexWrap: "wrap" }}>
                  {pvBorderouri.map((_, i) => (<button key={i} onClick={() => { setActivePV(i); setPvPreview(false); setPjSearchPV(pvBorderouri[i].client_denumire || ""); }} style={{ padding: "4px 12px", border: `2px solid ${activePV === i ? "#e65100" : "#ccc"}`, borderRadius: 20, background: activePV === i ? "#e65100" : "#fff", color: activePV === i ? "#fff" : "#555", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{pvBorderouri[i]._editId ? "✏️ " : ""}{pvBorderouri[i].serie} #{pvBorderouri[i].nr_pv || "nou"}</button>))}
                  <button onClick={() => { setPvBorderouri((p) => [...p, newPV(pvList)]); setActivePV(pvBorderouri.length); setPvPreview(false); setPjSearchPV(""); }} style={{ padding: "4px 12px", border: "2px dashed #aaa", borderRadius: 20, background: "#f9f9f9", color: "#666", cursor: "pointer", fontSize: 12 }}>+ PV nou</button>
                  <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                    <button onClick={salveazaPV} style={{ padding: "6px 14px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{pv._editId ? "💾 Salvează modificările" : "💾 Salvează"}</button>
                    {pv._editId && <button onClick={inchideEditarePV} style={{ padding: "6px 14px", background: "#fff", color: "#c62828", border: "1px solid #c62828", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>✕ Renunță</button>}
                    <button onClick={() => setPvPreview((p) => !p)} style={{ padding: "6px 14px", background: pvPreview ? "#1565c0" : G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{pvPreview ? "✏️ Editare" : "👁️ Preview"}</button>
                    {pvPreview && <button onClick={handlePrintPV} style={{ padding: "6px 14px", background: "#333", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>🖨️ Print</button>}
                  </div>
                </div>

                {pv._editId && <div style={{ marginBottom: 12, background: "#fffbeb", border: "1px solid #fcd34d", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#92400e" }}>✏️ Editezi PV-ul deja emis <b>{pv._original.serie} {pv._original.nr_pv}</b> din {pv._original.data}. Modificările se salvează doar când apeși „Salvează modificările”. După salvare, printează-l din nou dacă ai nevoie de hârtia actualizată.</div>}

                {!pvPreview && (
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    <div style={{ flex: "0 0 320px", minWidth: 280 }}>
                      <div style={{ background: "#fff3e0", border: "1px solid #ffcc80", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                        <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 8, fontSize: 12 }}>📋 Date PV</div>
                        <div style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                          <div style={{ flex: "0 0 80px" }}><label style={LSt}>Serie</label><select style={{ ...IFS, fontWeight: 700, color: "#e65100", textAlign: "center" }} value={pv.serie} onChange={(e) => updPV("serie", e.target.value)}><option value="A">A</option><option value="GK">GK</option><option value="PV">PV</option></select></div>
                          <div style={{ flex: 1 }}><label style={LSt}>Nr. PV</label><FastInput style={{ ...IFS, fontWeight: 700, color: "#1565c0" }} value={pv.nr_pv} onChange={(e) => updPV("nr_pv", e.target.value)} /></div>
                          <div style={{ flex: 1 }}><label style={LSt}>Nr. Anexa 3</label><FastInput style={{ ...IFS, fontWeight: 700, color: "#1565c0" }} value={pv.nr_anexa} onChange={(e) => updPV("nr_anexa", e.target.value)} /></div>
                        </div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Data</label><DateInput style={IFS} value={pv.data} onChange={(v) => updPV("data", v)} /></div>
                      </div>

                      <div style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                        <div style={{ fontWeight: 700, color: "#1565c0", marginBottom: 8, fontSize: 12 }}>🏢 Beneficiar (din Pers. Juridice)</div>
                        <div style={{ marginBottom: 8, position: "relative" }}>
                          <label style={LSt}>Caută firmă</label>
                          <FastInput style={{ ...IFS, borderColor: "#1565c0" }} value={pjSearchPV} onChange={(e) => { setPjSearchPV(e.target.value); setPjOpenPV(true); }} onFocus={() => setPjOpenPV(true)} onBlur={() => setTimeout(() => setPjOpenPV(false), 200)} placeholder="Tastează nume, CUI sau cod..." />
                          {pjOpenPV && pjFiltPV.length > 0 && (
                            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 999, background: "#fff", border: "1px solid #1565c0", borderRadius: 6, boxShadow: "0 4px 16px rgba(0,0,0,.15)", maxHeight: 180, overflowY: "auto" }}>
                              {pjFiltPV.map((f, fi) => (<div key={fi} onMouseDown={() => fillPjPV(f)} style={{ padding: "6px 10px", fontSize: 12, cursor: "pointer", borderBottom: "1px solid #e3f2fd", display: "flex", gap: 8, alignItems: "center" }} onMouseEnter={(e) => (e.currentTarget.style.background = "#e3f2fd")} onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}><span style={{ background: "#1565c0", color: "#fff", borderRadius: 4, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{f.cod}</span><span style={{ fontWeight: 600, flex: 1 }}>{f.denumire}</span><span style={{ color: "#888", fontSize: 10 }}>{f.cod_fiscal}</span></div>))}
                            </div>
                          )}
                          {pv.client_denumire && <div style={{ marginTop: 4, background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, padding: "4px 10px", fontSize: 11, color: "#1565c0", display: "flex", gap: 6, alignItems: "center", justifyContent: "space-between" }}><span>✅ <strong>{pv.client_denumire}</strong> — {pv.client_cui}</span><button onMouseDown={() => { setPjSearchPV(""); setPV((p) => ({ ...p, client_id: "", client_denumire: "", client_adresa: "", client_cui: "", client_reg_com: "", client_judet: "" })); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 12, padding: 0 }}>✕</button></div>}
                        </div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Reprezentant</label><FastInput style={IFS} value={pv.client_reprezentant || ""} onChange={(e) => updPV("client_reprezentant", e.target.value)} placeholder="Nume reprezentant..." /></div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Autorizație Mediu nr.</label><FastInput style={IFS} value={pv.client_autorizatie || ""} onChange={(e) => updPV("client_autorizatie", e.target.value)} /></div>
                        <div><label style={LSt}>Autorizație Mediu — valabilă până</label><FastInput style={IFS} value={pv.client_autorizatie_exp || ""} onChange={(e) => updPV("client_autorizatie_exp", e.target.value)} placeholder="DD.MM.YYYY" /></div>
                        {(() => {
                          // Find selected client and check for puncte_lucru
                          const selClient = pjList.find(f => f.denumire === pv.client_denumire);
                          const punctele = selClient?.puncte_lucru || [];
                          if (punctele.length === 0) return null;
                          const opts = [selClient.adresa || pv.client_adresa, ...punctele];
                          return (
                            <div style={{ marginTop: 7 }}>
                              <label style={LSt}>📍 Adresa Încărcare (Anexa 3)</label>
                              <select style={{ ...IFS, fontWeight: 600, color: "#1565c0" }} value={pv.adresa_incarcare || (selClient.adresa || pv.client_adresa)} onChange={(e) => updPV("adresa_incarcare", e.target.value)}>
                                {opts.map((adr, ai) => <option key={ai} value={adr}>{ai === 0 ? "🏢 Sediu social — " : `📍 Punct ${ai} — `}{adr}</option>)}
                              </select>
                              <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>Clientul are {punctele.length} {punctele.length === 1 ? "punct" : "puncte"} de lucru suplimentare. Alege de unde s-a făcut încărcarea.</div>
                            </div>
                          );
                        })()}
                      </div>

                      <div style={{ background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: 8, padding: 12 }}>
                        <div style={{ fontWeight: 700, color: "#6a1b9a", marginBottom: 8, fontSize: 12 }}>🚚 Transport</div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Delegat (Șofer)</label>
                          <select style={IFS} value={pv.delegat || ""} onChange={(e) => updPV("delegat", e.target.value)}>
                            <option value="">— alege —</option>
                            {delegatiList.map((d) => <option key={d.id} value={d.nume}>{d.nume}</option>)}
                            {delegatiList.length === 0 && DELEGATI.map((d) => <option key={d}>{d}</option>)}
                          </select>
                          {delegatiList.length === 0 && <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>💡 Adaugă delegați în Variabile → Delegați</div>}
                        </div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Nr. înmatriculare mijloc transport</label><FastInput style={IFS} value={pv.nr_masina || ""} onChange={(e) => updPV("nr_masina", e.target.value)} placeholder="ex: IF55KFT" /></div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Licență transport</label><FastInput style={IFS} value={pv.licenta || ""} onChange={(e) => updPV("licenta", e.target.value)} /></div>
                        <div style={{ marginBottom: 7 }}><label style={LSt}>Expirare licență</label><FastInput style={IFS} value={pv.licenta_exp || ""} onChange={(e) => updPV("licenta_exp", e.target.value)} placeholder="DD.MM.YYYY" /></div>
                        <div><label style={LSt}>Descriere destinație</label>
                          <select style={{ ...IFS, fontWeight: 700, color: "#6a1b9a" }} value={pv.destinatie || ""} onChange={(e) => updPV("destinatie", e.target.value)}>
                            <option value="">— alege —</option>
                            {DESTINATII.map((d) => <option key={d}>{d}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div style={{ flex: 1, minWidth: 320 }}>
                      <div style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 8, padding: 12 }}>
                        <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 8, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span>📦 Materiale / Deșeuri</span>
                          {(() => {
                            const selC = pjList.find(f => f.denumire === pv.client_denumire);
                            if (!selC?.mat_tipice?.length) return null;
                            return (
                              <button onClick={() => {
                                const tipice = selC.mat_tipice || [];
                                const materialeNoi = tipice.map((t) => {
                                  const minV = parseSuma(t.min_kg) || 0;
                                  const maxV = parseSuma(t.max_kg) || 0;
                                  const cant = minV >= maxV ? (minV || "") : Math.round(minV + Math.random() * (maxV - minV));
                                  return { den: t.den || "", cod: "", cod_art: t.cod_art || "", cant: cant ? String(cant) : "" };
                                });
                                setPV(p => ({ ...p, materiale: materialeNoi }));
                              }} title="Regenerează cantități random din intervalele setate" style={{ background: "#fff8e1", border: "1px solid #ffa726", borderRadius: 5, padding: "2px 8px", cursor: "pointer", fontSize: 10, color: "#e65100", fontWeight: 600 }}>🎲 Regenerează kg</button>
                            );
                          })()}
                        </div>
                        <div style={{ overflowX: "auto" }}>
                        <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 340 }}>
                          <thead><tr><th style={th({ background: "#e65100", minWidth: 200 })}>Denumire</th><th style={th({ width: 85, background: "#e65100" })}>CodSAGA</th><th style={th({ width: 96, background: "#e65100" })}>Cant.(kg)</th><th style={th({ width: 26, background: "#e65100" })}></th></tr></thead>
                          <tbody>{pv.materiale.map((m, i) => (
                            <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fffde7" }}>
                              <td style={td()}><ACStrict value={m.den} options={PRODUSE_DYN} placeholder="Selectează..." onChange={(v) => updPVMat(i, "den", v)} /></td>
                              <td style={td()}><FastInput style={inp({ textAlign: "center" })} value={m.cod_art || ""} onChange={(e) => updPVMat(i, "cod_art", e.target.value)} /></td>
                              <td style={td()}><div style={{ display: "flex", gap: 2, alignItems: "center" }}><FastInput style={inpNum({ textAlign: "right", minWidth: 34 })} type="text" inputMode="decimal" value={m.cant} onChange={(e) => updPVMat(i, "cant", e.target.value)} />{scalePort && <button onClick={() => useScaleWeight(v => updPVMat(i, "cant", v))} title="Citește din cantar" style={{ background: scaleReading?.stable ? "#e8f5e9" : "#fff8e1", border: "1px solid #ccc", borderRadius: 3, padding: "1px 3px", cursor: "pointer", fontSize: 10, flexShrink: 0 }}>⚖️</button>}</div></td>
                              <td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => setPV((p) => ({ ...p, materiale: p.materiale.filter((_, j) => j !== i) }))} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                            </tr>
                          ))}</tbody>
                        </table>
                        </div>
                        <button onClick={() => setPV((p) => ({ ...p, materiale: [...p.materiale, { den: "", cod: "", cod_art: "", cant: "" }] }))} style={{ marginTop: 6, background: "#e65100", color: "#fff", border: "none", borderRadius: 4, padding: "5px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>+ Adaugă material</button>
                        <label style={{ display: "flex", alignItems: "flex-start", gap: 8, marginTop: 10, padding: "8px 10px", background: pv._laDesc ? "#ffe0b2" : "#fff", border: "1px solid #ffa726", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600, color: "#e65100" }}>
                          <input type="checkbox" checked={!!pv._laDesc} onChange={(e) => updPV("_laDesc", e.target.checked)} style={{ cursor: "pointer", marginTop: 2 }} />
                          <span>⚖️ Se cântărește la descărcare
                            <span style={{ display: "block", fontWeight: 400, fontSize: 11, color: "#777" }}>Pe Anexa 3, în locul greutății de la Încărcare apare „* se cantareste la descarcare”. Cantitatea poate rămâne goală și se completează apoi în Registru PJ.</span>
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {pvPreview && (
                  <div style={{ overflowX: "auto" }}>
                    <div style={{ border: "1px solid #ccc", borderRadius: 4, padding: 8, background: "#fff", minWidth: "fit-content" }}>
                      <PVPrint pv={pv} />
                    </div>
                  </div>
                )}
              </div>
            )}

            {pvSubTab === "registru" && (() => {
              const regPjMonths = [...new Set(pvList.map(p => monthOf(p.data)).filter(Boolean))].sort().reverse();
              const filteredPV = pvList.filter(p => {
                if (regPjMonth && monthOf(p.data) !== regPjMonth) return false;
                if (regPjSearch) {
                  const q = regPjSearch.toLowerCase();
                  const matMatch = (p.materiale || []).some(m => m.den?.toLowerCase().includes(q));
                  if (!(p.client_denumire?.toLowerCase().includes(q) || p.client_cui?.includes(q) || String(p.nr_pv).includes(q) || matMatch)) return false;
                }
                return true;
              });
              const totKgFilt = filteredPV.reduce((s, p) => s + (p.materiale || []).reduce((ss, m) => ss + (parseSuma(m.cant) || 0), 0), 0);
              return (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <SC label="Total PV-uri" value={filteredPV.length + " / " + pvList.length + " buc."} c="#e65100" bg="#fff3e0" />
                  <SC label="Total Cant." value={fmt(totKgFilt) + " kg"} c="#1565c0" bg="#e3f2fd" />
                  <button onClick={() => setPvSubTab("editor")} style={{ marginLeft: "auto", padding: "6px 14px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ PV nou</button>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <select value={regPjMonth} onChange={(e) => setRegPjMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 130 }}>
                    <option value="">📅 Toate lunile</option>
                    {regPjMonths.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <FastInput type="text" placeholder="🔍 Caută client, CUI, nr PV, denumire material..." value={regPjSearch} onChange={(e) => setRegPjSearch(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 280, flex: 1 }} />
                  {(regPjMonth || regPjSearch) && <button onClick={() => { setRegPjMonth(""); setRegPjSearch(""); }} style={{ background: "#fff", border: "1px solid #c62828", color: "#c62828", borderRadius: 6, padding: "5px 12px", cursor: "pointer", fontSize: 12 }}>✕ Resetează</button>}
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 800 }}>
                    <thead><tr>
                      <th style={th({ background: "#e65100", width: 28 })}></th>
                      <th style={th({ background: "#e65100", width: 50 })}>Serie</th>
                      <th style={th({ background: "#e65100", width: 65 })}>Nr</th>
                      <th style={th({ background: "#e65100", width: 85 })}>Data</th>
                      <th style={th({ background: "#e65100", width: 165 })}>Furnizor</th>
                      <th style={th({ background: "#e65100", width: 110 })}>CUI</th>
                      <th style={th({ background: "#e65100", width: 200 })}>Denumire Deseu</th>
                      <th style={th({ background: "#e65100", width: 80 })}>Cant.(kg)</th>
                      <th style={th({ background: "#e65100", width: 70 })}>🖨️ Print</th>
                      <th style={th({ background: "#e65100", width: 70 })}>✏️ Editare</th>
                      <th style={th({ background: "#e65100", width: 30 })}></th>
                    </tr></thead>
                    <tbody>
                      {pvList.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Niciun PV salvat. Creează unul în Editor.</td></tr>}
                      {sortByDateAsc(filteredPV).flatMap((r, pi) => {
                        const mats = (r.materiale || []).filter(m => m.den);
                        if (!mats.length) return [];
                        return mats.map((m, mi) => {
                          const rowBg = pi % 2 === 0 ? "#fff" : "#fff8f5";
                          const isFirst = mi === 0;
                          return (
                            <tr key={`${r.id}-${mi}`} style={{ background: rowBg, borderTop: isFirst && pi > 0 ? "2px solid #ffcc80" : "1px solid #d0d0d0" }}>
                              <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{pi + 1}</td>
                              <td style={td({ background: isFirst ? "#fff3e0" : rowBg, fontWeight: 700, color: "#e65100", textAlign: "center" })}>{isFirst ? r.serie : ""}</td>
                              <td style={td({ textAlign: "center", fontWeight: isFirst ? 700 : 400, color: isFirst ? "#1565c0" : "#aaa", background: rowBg })}>{isFirst ? r.nr_pv : ""}</td>
                              <td style={td({ textAlign: "center", color: isFirst ? "#333" : "#aaa", background: rowBg })}>{isFirst ? r.data : ""}</td>
                              <td style={td({ fontWeight: isFirst ? 600 : 400, color: isFirst ? "#333" : "#aaa", background: rowBg })}>{isFirst ? r.client_denumire : ""}</td>
                              <td style={td({ fontFamily: "monospace", fontSize: 11, color: isFirst ? "#333" : "#aaa", background: rowBg })}>{isFirst ? r.client_cui : ""}</td>
                              <td style={td({ background: rowBg })}>{m.den.toUpperCase()} <span style={{ color: "#888", fontSize: 10 }}>({m.cod})</span></td>
                              <td style={td({ textAlign: "right", background: "#e8f5e9", fontWeight: 700, color: G, padding: 2 })}><FastInput style={inpNum({ textAlign: "right", fontWeight: 700, color: G })} type="text" inputMode="decimal" value={m.cant ?? ""} onChange={(e) => updPVCant(r.id, (r.materiale || []).indexOf(m), e.target.value)} title="Poți corecta cantitatea direct aici" /></td>
                              <td style={td({ textAlign: "center", padding: 3, background: rowBg })}>
                                {isFirst && (
                                  <button onClick={() => printRegistruPV(r.id)} title={`Printează PV ${r.serie} ${r.nr_pv}`} style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, cursor: "pointer", color: "#1565c0", fontSize: 11, fontWeight: 700, padding: "2px 8px" }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = "#1565c0"; e.currentTarget.style.color = "#fff"; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = "#e3f2fd"; e.currentTarget.style.color = "#1565c0"; }}
                                  >🖨️ {mats.length > 1 ? `(${mats.length})` : ""}</button>
                                )}
                              </td>
                              <td style={td({ textAlign: "center", padding: 3, background: rowBg })}>{isFirst && <button onClick={() => editeazaPV(r.id)} title={`Editează tot PV-ul ${r.serie} ${r.nr_pv}`} style={{ background: "#fff3e0", border: "1px solid #ffcc80", borderRadius: 4, cursor: "pointer", color: "#e65100", fontSize: 11, fontWeight: 700, padding: "2px 8px" }}>✏️</button>}</td>
                              <td style={td({ textAlign: "center", padding: 3, background: rowBg })}>{isFirst && <button onClick={() => delPV(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button>}</td>
                            </tr>
                          );
                        });
                      })}
                    </tbody>
                    <tfoot><tr style={{ background: "#e65100", color: "#fff" }}><td colSpan={7} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(totKgFilt)} kg</td><td colSpan={3}></td></tr></tfoot>
                  </table>
                </div>
              </div>
              );
            })()}

            {pvSubTab === "pj" && (
              <div>
                <div style={{ background: "linear-gradient(135deg,#fff3e0,#fff8f5)", border: "2px solid #ffcc80", borderRadius: 10, padding: 12, marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, color: "#e65100", fontSize: 13, marginBottom: 10 }}>🔍 Caută firmă după CUI</div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-start" }}>
                    <div style={{ flex: "0 0 210px" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        <FastInput value={cuiSearch} onChange={(e) => { setCuiSearch(e.target.value); setCuiResult(null); setCuiErr(""); }} onKeyDown={(e) => e.key === "Enter" && searchCUI()} placeholder="ex: 36191378" style={{ ...IFS, borderColor: "#ffcc80", fontFamily: "monospace" }} />
                        <button onClick={searchCUI} disabled={cuiLoading} style={{ padding: "5px 12px", background: cuiLoading ? "#ccc" : "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: cuiLoading ? "wait" : "pointer", fontSize: 12, fontWeight: 700 }}>{cuiLoading ? "⏳" : "🔎"}</button>
                      </div>
                      {cuiErr && <div style={{ marginTop: 5, background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 5, padding: "5px 8px", fontSize: 11, color: "#c62828" }}>{cuiErr}</div>}
                    </div>
                    {cuiResult && !cuiLoading && (<div style={{ flex: 1, minWidth: 260, background: "#fff", border: "2px solid #a5d6a7", borderRadius: 8, padding: 10 }}><div style={{ fontWeight: 700, color: G, fontSize: 12, marginBottom: 6 }}>✅ Date găsite</div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 10px", fontSize: 12 }}>{[["Denumire", cuiResult.denumire], ["CUI", cuiResult.cod_fiscal], ["Adresă", cuiResult.adresa], ["Reg.Com.", cuiResult.reg_com], ["Județ", cuiResult.judet], ["Tel.", cuiResult.tel]].map(([l, v]) => v ? (<div key={l}><span style={{ color: "#888", fontSize: 10 }}>{l}: </span><strong>{v}</strong></div>) : null)}</div><div style={{ display: "flex", gap: 8, marginTop: 8 }}><button onClick={importCUI} style={{ padding: "6px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>⬇️ Importă</button><button onClick={() => setCuiResult(null)} style={{ padding: "6px 10px", background: "#f5f5f5", border: "1px solid #ccc", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕</button></div></div>)}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <SC label="Total Firme" value={pjList.length + " firme"} c="#e65100" bg="#fff3e0" />
                  <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <FastInput value={pjFilter} onChange={(e) => setPjFilter(e.target.value)} placeholder="🔍 Caută..." style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, width: 180 }} />
                    <button onClick={() => addPJ()} style={{ padding: "6px 12px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Adaugă</button>
                  </div>
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 900 }}>
                    <thead><tr><th style={th({ background: "#b71c1c", width: 28 })}></th>{[{ l: "Cod", w: 55 }, { l: "Denumire", w: 185 }, { l: "CUI", w: 105 }, { l: "Analitic", w: 82 }, { l: "Jud.", w: 45 }, { l: "Adresa", w: 180 }, { l: "Cont Bancă", w: 165 }, { l: "Bancă", w: 130 }, { l: "Reg.Com.", w: 100 }, { l: "Tel.", w: 90 }].map((c) => <th key={c.l} style={{ ...th({ background: "#e65100" }), width: c.w }}>{c.l}</th>)}<th style={th({ background: "#e65100", width: 30 })}></th></tr></thead>
                    <tbody>{pjList.filter((r) => !pjFilter || r.denumire?.toLowerCase().includes(pjFilter.toLowerCase()) || r.cod?.includes(pjFilter) || r.cod_fiscal?.toLowerCase().includes(pjFilter.toLowerCase())).map((r, i) => { const rowBg = i % 2 === 0 ? "#fff" : "#fff8f5"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td><td style={td({ background: "#fff3e0", fontWeight: 700, color: "#e65100", textAlign: "center" })}><FastInput style={inp({ textAlign: "center", fontWeight: 700, color: "#e65100" })} value={r.cod || ""} onChange={(e) => updPJ(i, "cod", e.target.value)} /></td><td style={td({ fontWeight: 600 })}><FastInput style={inp({ fontWeight: 600, fontSize: 11 })} value={r.denumire || ""} onChange={(e) => updPJ(i, "denumire", e.target.value)} /></td><td style={td({ background: "#fff8e1" })}><FastInput style={inp({ fontFamily: "monospace", fontSize: 11 })} value={r.cod_fiscal || ""} onChange={(e) => updPJ(i, "cod_fiscal", e.target.value)} /></td><td style={td()}><FastInput style={inp({ fontSize: 11 })} value={r.analitic || ""} onChange={(e) => updPJ(i, "analitic", e.target.value)} /></td><td style={td({ background: "#e8f5e9", textAlign: "center", fontWeight: 600, color: G })}><FastInput style={inp({ textAlign: "center", fontWeight: 600, color: G })} value={r.judet || ""} onChange={(e) => updPJ(i, "judet", e.target.value)} /></td><td style={td({ fontSize: 11 })}><div style={{ display: "flex", gap: 4 }}><FastInput style={inp({ fontSize: 11 })} value={r.adresa || ""} onChange={(e) => updPJ(i, "adresa", e.target.value)} /><button onClick={() => { setPuncteModal({ idx: i, adrese: [...(r.puncte_lucru || [])] }); }} style={{ background: (r.puncte_lucru?.length || 0) > 0 ? "#e3f2fd" : "#fff", border: "1px solid #1565c0", borderRadius: 3, padding: "2px 6px", cursor: "pointer", fontSize: 10, color: "#1565c0", whiteSpace: "nowrap" }} title="Puncte de lucru (adrese suplimentare ridicare)">📍 {r.puncte_lucru?.length || 0}</button><button onClick={() => { setMatTipiceModal({ idx: i, den: r.denumire || "", items: JSON.parse(JSON.stringify(r.mat_tipice || [])) }); }} style={{ background: (r.mat_tipice?.length || 0) > 0 ? "#fff8e1" : "#fff", border: "1px solid #e65100", borderRadius: 3, padding: "2px 6px", cursor: "pointer", fontSize: 10, color: "#e65100", whiteSpace: "nowrap" }} title="Materiale tipice (auto-completare PV)">🗂️ {r.mat_tipice?.length || 0}</button></div></td><td style={td({ background: r.cont_banca ? "#e8f5e9" : "#fff", fontFamily: "monospace", fontSize: 10 })}><FastInput style={inp({ fontFamily: "monospace", fontSize: 10 })} value={r.cont_banca || ""} onChange={(e) => updPJ(i, "cont_banca", e.target.value)} /></td><td style={td({ fontSize: 11 })}><FastInput style={inp({ fontSize: 11 })} value={r.banca || ""} onChange={(e) => updPJ(i, "banca", e.target.value)} /></td><td style={td({ fontFamily: "monospace", fontSize: 11 })}><FastInput style={inp({ fontFamily: "monospace", fontSize: 11 })} value={r.reg_com || ""} onChange={(e) => updPJ(i, "reg_com", e.target.value)} /></td><td style={td({ fontSize: 11 })}><FastInput style={inp({ fontSize: 11 })} value={r.tel || ""} onChange={(e) => updPJ(i, "tel", e.target.value)} /></td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delPJ(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                  </table>
                </div>
              </div>
            )}

            {pvSubTab === "anexa3" && (() => {
              const firmeOpts = [...new Set([...ANEXA3_FIRME, ...pjList.map((f) => f.denumire), ...pfList.map((f) => f.denumire), ...anexa3List.map((x) => x.transportator), ...anexa3List.map((x) => x.expeditor), ...anexa3List.map((x) => x.destinatar)].filter(Boolean))];
              const trInfo = a3FirmaInfo(a3Nou.transportator);
              const expInfo = a3FirmaInfo(a3Nou.expeditor);
              const destInfo = a3FirmaInfo(a3Nou.destinatar);
              const asteptare = anexa3List.filter((x) => x.kilograme == null);
              const inchise = sortByDateAsc(anexa3List.filter((x) => x.kilograme != null));
              const a3LunaOpts = [...new Set(anexa3List.map((x) => monthOf(x.data_incarcare)).filter(Boolean))].sort();
              const a3Filtrate = inchise.filter((x) => {
                if (a3Luna && monthOf(x.data_incarcare) !== a3Luna) return false;
                if (a3Filter) { const q = a3Filter.toLowerCase(); if (!(x.transportator?.toLowerCase().includes(q) || x.expeditor?.toLowerCase().includes(q) || x.destinatar?.toLowerCase().includes(q) || x.categorie?.toLowerCase().includes(q) || String(x.numar).includes(q))) return false; }
                return true;
              });
              const totKg = a3Filtrate.reduce((s, x) => s + (parseSuma(x.kilograme) || 0), 0);
              const FL = { fontSize: 11, fontWeight: 600, color: "#555", display: "block", marginBottom: 2 };
              const FI = { width: "100%", padding: "7px 9px", border: "1px solid #d5d5d5", borderRadius: 6, fontSize: 13, boxSizing: "border-box" };
              const ACB = { border: "1px solid #d5d5d5", borderRadius: 6, padding: "3px 4px", background: "#fff" };
              const Preview = (info) => !info ? null : (
                <div style={{ marginTop: 4, background: "#faf5ff", border: "1px solid #e1bee7", borderRadius: 5, padding: "5px 8px", fontSize: 10, color: "#6a1b9a", lineHeight: 1.5 }}>
                  {(info.cui || info.reg_com) && <div>{[info.cui, info.reg_com].filter(Boolean).join(", ")}</div>}
                  {info.adresa && <div>{info.adresa}</div>}
                  {info.aut_mediu && <div>Aut. mediu: <b>{info.aut_mediu}</b>{info.aut_mediu_revizuita && `, revizuita ${info.aut_mediu_revizuita}`}</div>}
                  {!info.cui && !info.adresa && !info.aut_mediu && <div style={{ color: "#aaa" }}>Fără date Anexa 3 salvate — completează din 🛠️ Variabile → Parteneri</div>}
                </div>
              );
              return (
                <div>
                  <div style={{ display: "flex", gap: 6, marginBottom: 14, borderBottom: "2px solid #eee" }}>
                    {[["nou", "➕ Anexa 3 Nouă"], ["asteptare", `⏳ Greutate în așteptare${asteptare.length ? ` (${asteptare.length})` : ""}`], ["registru", "📒 Registru"]].map(([k, l]) => (
                      <button key={k} onClick={() => setA3SubTab(k)} style={{ padding: "7px 16px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: a3SubTab === k ? "2px solid #6a1b9a" : "2px solid transparent", background: a3SubTab === k ? "#faf5ff" : "transparent", color: a3SubTab === k ? "#6a1b9a" : "#666" }}>{l}</button>
                    ))}
                  </div>

                  {a3SubTab === "nou" && (
                    <div style={{ maxWidth: 900 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 14, fontSize: 11, color: "#777", flexWrap: "wrap" }}>
                        {[["1", "Serie+Nr de pe carnet", "#6a1b9a"], ["2", "Transportator+Expeditor+Destinatar", "#1565c0"], ["3", "Categorie deșeu", "#e65100"], ["4", "Greutate (dacă o știi acum)", G]].map(([n, txt, c], i) => (
                          <Fragment key={n}>
                            {i > 0 && <span style={{ margin: "0 8px", color: "#ccc" }}>→</span>}
                            <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                              <span style={{ background: c, color: "#fff", borderRadius: "50%", width: 17, height: 17, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>{n}</span>
                              {txt}
                            </span>
                          </Fragment>
                        ))}
                      </div>

                      <div style={{ background: "#fff8e1", border: "1px dashed #ffb74d", borderRadius: 10, padding: 12, marginBottom: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <button onClick={() => avizInputRef.current.click()} disabled={avizLoading} style={{ padding: "9px 16px", background: avizLoading ? "#ccc" : "#e65100", color: "#fff", border: "none", borderRadius: 7, cursor: avizLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>{avizLoading ? "⏳ Citesc avizul..." : "📄 Preia din aviz FGO (PDF)"}</button>
                          <input ref={avizInputRef} type="file" accept=".pdf,application/pdf" style={{ display: "none" }} onChange={(e) => { if (e.target.files[0]) preiaAvizFgo(e.target.files[0]); e.target.value = ""; }} />
                          <span style={{ fontSize: 11, color: "#8d6e63" }}>Emiți avizul în FGO, îi descarci PDF-ul și îl încarci aici — formularul se completează singur.</span>
                        </div>
                        {avizRaport && (
                          <div style={{ marginTop: 10, background: "#fff", border: "1px solid #ffe0b2", borderRadius: 8, padding: 10, fontSize: 12 }}>
                            <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 6 }}>✔ Preluat din avizul {avizRaport.aviz || "(fără număr)"} • {avizRaport.data}</div>
                            {[["Expeditor", avizRaport.expeditor], ["Destinatar", avizRaport.destinatar]].map(([et, v]) => (
                              <div key={et} style={{ marginBottom: 2 }}>
                                {v.gasit ? "✔" : "⚠️"} <strong>{et}:</strong> {v.gasit || <span style={{ color: "#c62828" }}>„{v.din}" nu e în Parteneri — alege manual</span>}
                              </div>
                            ))}
                            <div style={{ marginBottom: 2 }}>
                              {avizRaport.autoNecunoscut ? "⚠️" : "🚛"} <strong>Transportator:</strong>{" "}
                              {avizRaport.transportator || <span style={{ color: "#c62828" }}>mașina {avizRaport.auto} nu e la niciun partener — alege transportatorul</span>}
                              {avizRaport.auto && ` • ${avizRaport.auto}`}
                            </div>
                            {avizRaport.delegat && (
                              <div style={{ marginBottom: 2 }}>
                                {avizRaport.delegatNecunoscut ? "⚠️" : "✔"} <strong>Delegat:</strong> {avizRaport.delegat}
                                {avizRaport.delegatNecunoscut && <span style={{ color: "#c62828" }}> — nu e trecut la {avizRaport.transportator || "transportator"}; adaugă-l în 🛠️ Variabile → Parteneri → Delegați</span>}
                              </div>
                            )}
                            {avizRaport.linii.map((l, i) => (
                              <div key={i}>
                                {l.categorie ? "✔" : "⚠️"} <strong>{fmt(l.kilograme, 0)} kg</strong> — {l.categorie || <span style={{ color: "#c62828" }}>„{l.original}" nu e în Variabile → Produse, alege manual</span>}
                                {l.um && l.um !== "KG" && <span style={{ color: "#e65100" }}> • ⚠️ în aviz e <strong>{l.um}</strong>, nu KG — verifică cantitatea</span>}
                              </div>
                            ))}
                            <div style={{ marginTop: 6, color: "#777" }}>Verifică seria și numărul, apoi Salvează.</div>
                          </div>
                        )}
                      </div>

                      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                        <div style={{ flex: "1 1 420px", background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 16 }}>
                          <div style={{ fontWeight: 700, color: "#444", fontSize: 12, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Document</div>
                          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                            <div style={{ flex: 1 }}>
                              <label style={FL}>Serie <span style={{ color: "#c62828" }}>*</span></label>
                              <select style={FI} value={a3Nou.serie} onChange={(e) => setA3Nou((p) => ({ ...p, serie: e.target.value }))}>
                                {ANEXA3_SERII.map((s) => <option key={s} value={s}>{s}</option>)}
                              </select>
                            </div>
                            <div style={{ flex: 1 }}>
                              <label style={FL}>Număr (de pe carnet) <span style={{ color: "#c62828" }}>*</span></label>
                              <FastInput style={{ ...FI, fontFamily: "monospace", fontWeight: 700 }} value={a3Nou.numar} onChange={(e) => setA3Nou((p) => ({ ...p, numar: e.target.value }))} placeholder="ex: 246" />
                            </div>
                          </div>
                          <div style={{ marginBottom: 10 }}>
                            <label style={FL}>Transportator <span style={{ color: "#c62828" }}>*</span></label>
                            <div style={ACB}><ACStrict value={a3Nou.transportator} options={firmeOpts} placeholder="Caută firmă..." onChange={(v) => { const info = a3FirmaInfo(v) || {}; const delegati = info.delegati || []; const masini = info.masini || []; setA3Nou((p) => ({ ...p, transportator: v, delegat: delegati.length === 1 ? delegati[0] : null, masina: masini.length === 1 ? masini[0] : null })); }} /></div>
                            {Preview(trInfo)}
                            {(trInfo?.delegati?.length || 0) > 0 && (
                              <div style={{ marginTop: 6 }}>
                                <label style={FL}>Delegat (șofer) <span style={{ color: "#c62828" }}>*</span></label>
                                <select style={FI} value={a3Nou.delegat ? JSON.stringify(a3Nou.delegat) : ""} onChange={(e) => setA3Nou((p) => ({ ...p, delegat: e.target.value ? JSON.parse(e.target.value) : null }))}>
                                  <option value="">— alege —</option>
                                  {trInfo.delegati.map((d, i) => <option key={i} value={JSON.stringify(d)}>{d.nume || "(fără nume)"}</option>)}
                                </select>
                                {a3Nou.delegat?.ci && <div style={{ marginTop: 4, fontSize: 10, color: "#6a1b9a" }}>CI {a3Nou.delegat.ci}</div>}
                              </div>
                            )}
                            {(trInfo?.delegati?.length || 0) === 0 && a3Nou.transportator && (
                              <div style={{ marginTop: 4, fontSize: 10, color: "#aaa" }}>Fără delegați configurați — completează în 🛠️ Variabile → Parteneri → 🧑 Delegați (sau → Delegați (Șoferi), pentru GREEN KRAFT)</div>
                            )}
                            {(trInfo?.masini?.length || 0) > 0 && (
                              <div style={{ marginTop: 6 }}>
                                <label style={FL}>Nr. auto (mașină) <span style={{ color: "#c62828" }}>*</span></label>
                                <select style={FI} value={a3Nou.masina ? JSON.stringify(a3Nou.masina) : ""} onChange={(e) => setA3Nou((p) => ({ ...p, masina: e.target.value ? JSON.parse(e.target.value) : null }))}>
                                  <option value="">— alege —</option>
                                  {trInfo.masini.map((m, i) => <option key={i} value={JSON.stringify(m)}>{m.auto || "(fără nr.)"}</option>)}
                                </select>
                                {a3Nou.masina && <div style={{ marginTop: 4, fontSize: 10, color: "#00695c" }}>{[a3Nou.masina.licenta && `Licență ${a3Nou.masina.licenta}`, a3Nou.masina.licenta_expira && `expiră ${a3Nou.masina.licenta_expira}`].filter(Boolean).join(" • ") || "fără licență configurată"}</div>}
                              </div>
                            )}
                            {(trInfo?.masini?.length || 0) === 0 && a3Nou.transportator && (
                              <div style={{ marginTop: 4, fontSize: 10, color: "#aaa" }}>Fără mașini configurate — completează în 🛠️ Variabile → Parteneri → 🚛 Mașini (sau → Mașini, pentru GREEN KRAFT)</div>
                            )}
                          </div>
                          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                            <div style={{ flex: 1 }}><label style={FL}>Data Încărcare</label><DateInput value={a3Nou.data_incarcare} onChange={(v) => setA3Nou((p) => ({ ...p, data_incarcare: v }))} style={{ border: "1px solid #d5d5d5" }} /></div>
                            <div style={{ flex: 1 }}><label style={FL}>Data Descărcare</label><DateInput value={a3Nou.data_descarcare} onChange={(v) => setA3Nou((p) => ({ ...p, data_descarcare: v }))} style={{ border: "1px solid #d5d5d5" }} /></div>
                          </div>
                          <div style={{ marginBottom: 10 }}>
                            <label style={FL}>Categorii deșeu <span style={{ color: "#c62828" }}>*</span></label>
                            {a3Nou.linii.map((l, li) => (
                              <div key={li} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
                                <div style={{ ...ACB, flex: 1 }}><ACStrict value={l.categorie} options={PRODUSE_DYN} placeholder="Selectează sau scrie..." onChange={(v) => setA3Nou((p) => ({ ...p, linii: p.linii.map((x, j) => j === li ? { ...x, categorie: v } : x) }))} /></div>
                                {a3Nou.kg_cunoscut && (
                                  <FastInput style={{ width: 90, padding: "7px 8px", border: "1.5px solid #6a1b9a", borderRadius: 6, fontSize: 13, fontWeight: 700, textAlign: "right", boxSizing: "border-box", fontFamily: "monospace" }} type="text" inputMode="decimal" value={l.kilograme} onChange={(e) => setA3Nou((p) => ({ ...p, linii: p.linii.map((x, j) => j === li ? { ...x, kilograme: e.target.value } : x) }))} placeholder="kg" />
                                )}
                                {a3Nou.linii.length > 1 && (
                                  <button onClick={() => setA3Nou((p) => ({ ...p, linii: p.linii.filter((_, j) => j !== li) }))} title="Șterge categoria" style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 14 }}>✕</button>
                                )}
                              </div>
                            ))}
                            <button onClick={() => setA3Nou((p) => ({ ...p, linii: [...p.linii, { categorie: "", kilograme: "" }] }))} style={{ background: "#f3e5f5", border: "1px dashed #6a1b9a", color: "#6a1b9a", borderRadius: 6, padding: "5px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>+ Adaugă categorie</button>
                          </div>
                          <div style={{ marginBottom: 10 }}>
                            <label style={FL}>Expeditor (cine predă marfa) <span style={{ color: "#c62828" }}>*</span></label>
                            <div style={ACB}><ACStrict value={a3Nou.expeditor} options={firmeOpts} placeholder="Caută firmă..." onChange={(v) => setA3Nou((p) => ({ ...p, expeditor: v }))} /></div>
                            {Preview(expInfo)}
                          </div>
                          <div style={{ marginBottom: 10 }}>
                            <label style={FL}>Destinatar (cine primește marfa) <span style={{ color: "#c62828" }}>*</span></label>
                            <div style={ACB}><ACStrict value={a3Nou.destinatar} options={firmeOpts} placeholder="Caută firmă..." onChange={(v) => setA3Nou((p) => ({ ...p, destinatar: v }))} /></div>
                            {Preview(destInfo)}
                          </div>
                          <div style={{ display: "flex", gap: 8 }}>
                            <div style={{ flex: 1 }}>
                              <label style={FL}>Descriere destinație</label>
                              <select style={FI} value={a3Nou.descriere_destinatie} onChange={(e) => setA3Nou((p) => ({ ...p, descriere_destinatie: e.target.value }))}>
                                {DESTINATII.map((d) => <option key={d} value={d}>{d}</option>)}
                              </select>
                            </div>
                            <div style={{ flex: 1 }}><label style={FL}>Observații</label><FastInput style={FI} value={a3Nou.obs} onChange={(e) => setA3Nou((p) => ({ ...p, obs: e.target.value }))} placeholder="opțional" /></div>
                          </div>
                        </div>
                        <div style={{ flex: "1 1 260px", background: "#fff", border: "1px solid #6a1b9a", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column" }}>
                          <div style={{ fontWeight: 700, color: "#6a1b9a", fontSize: 12, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Greutate</div>
                          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                            <button onClick={() => setA3Nou((p) => ({ ...p, kg_cunoscut: true }))} style={{ flex: 1, padding: "8px", border: a3Nou.kg_cunoscut ? "2px solid #6a1b9a" : "2px solid #ddd", borderRadius: 7, background: a3Nou.kg_cunoscut ? "#f3e5f5" : "#fff", cursor: "pointer", fontWeight: 700, color: a3Nou.kg_cunoscut ? "#6a1b9a" : "#999", fontSize: 11 }}>⚖️ O știu acum</button>
                            <button onClick={() => setA3Nou((p) => ({ ...p, kg_cunoscut: false }))} style={{ flex: 1, padding: "8px", border: !a3Nou.kg_cunoscut ? "2px solid #6a1b9a" : "2px solid #ddd", borderRadius: 7, background: !a3Nou.kg_cunoscut ? "#f3e5f5" : "#fff", cursor: "pointer", fontWeight: 700, color: !a3Nou.kg_cunoscut ? "#6a1b9a" : "#999", fontSize: 11 }}>⏳ Se cântărește la descărcare</button>
                          </div>
                          {a3Nou.kg_cunoscut ? (
                            <div style={{ marginBottom: 8 }}>
                              <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>Completează cantitatea lângă fiecare categorie, în stânga.</div>
                              {a3Nou.linii.filter((l) => l.categorie).map((l, li) => (
                                <div key={li} style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 11, padding: "3px 0", borderBottom: "1px solid #f0e6f5" }}>
                                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.categorie}</span>
                                  <strong style={{ color: "#6a1b9a", whiteSpace: "nowrap" }}>{l.kilograme ? fmt(parseSuma(l.kilograme)) + " kg" : "—"}</strong>
                                </div>
                              ))}
                              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13, fontWeight: 700, color: "#4a148c" }}>
                                <span>TOTAL</span>
                                <span style={{ fontFamily: "monospace" }}>{fmt(a3Nou.linii.reduce((s, l) => s + (parseSuma(l.kilograme) || 0), 0))} kg</span>
                              </div>
                            </div>
                          ) : (
                            <div style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 8, padding: 12, fontSize: 11, color: "#795548", marginBottom: 8 }}>
                              Documentul va apărea în <b>⏳ Greutate în așteptare</b> până completezi cântărirea (ex: la sosirea în Tichete Cântar).
                            </div>
                          )}
                          <button onClick={salveazaA3} style={{ marginTop: "auto", padding: "13px", background: "linear-gradient(135deg,#4a148c,#6a1b9a)", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700 }}>💾 Salvează Anexa 3</button>
                        </div>
                      </div>
                    </div>
                  )}

                  {a3SubTab === "asteptare" && (
                    <div>
                      {asteptare.length === 0 && <div style={{ color: "#999", fontSize: 13, padding: "40px 0", textAlign: "center" }}>Nicio Anexă 3 cu greutate în așteptare.</div>}
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                        {asteptare.map((a3) => (
                          <div key={a3.id} style={{ width: 300, background: "#fff", border: "1px solid #e0e0e0", borderLeft: "4px solid #ffa726", borderRadius: 10, padding: 14 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                              <span style={{ fontWeight: 700, fontSize: 14 }}>{a3.serie} #{a3.numar}</span>
                              <span style={{ fontSize: 10, color: "#999" }}>{a3.data_incarcare}</span>
                            </div>
                            <div style={{ fontSize: 11, color: "#777", marginBottom: 2 }}>🚚 {a3.transportator}</div>
                            <div style={{ fontSize: 11, color: "#777", marginBottom: 2 }}>📤 {a3.expeditor} → 📥 {a3.destinatar}</div>
                            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>{a3.categorie}</div>
                            <div style={{ display: "flex", gap: 6 }}>
                              <FastInput style={{ flex: 1, padding: "7px", border: "1.5px solid #ffa726", borderRadius: 6, fontSize: 14, fontWeight: 700, textAlign: "right", fontFamily: "monospace", boxSizing: "border-box" }} type="text" inputMode="decimal" value={a3KgInput[a3.id] || ""} onChange={(e) => setA3KgInput((p) => ({ ...p, [a3.id]: e.target.value }))} placeholder="kg" />
                              <button onClick={() => completeazaA3Kg(a3)} style={{ padding: "7px 12px", background: "#6a1b9a", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>✔</button>
                              <button onClick={() => delA3(a3)} style={{ padding: "7px 10px", background: "#fff", color: "#e53935", border: "1px solid #ef9a9a", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {a3SubTab === "registru" && (
                    <div>
                      <div style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "center", flexWrap: "wrap" }}>
                        <select style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 5, fontSize: 12 }} value={a3Luna} onChange={(e) => setA3Luna(e.target.value)}>
                          <option value="">Toate lunile</option>
                          {a3LunaOpts.map((l) => <option key={l} value={l}>{l}</option>)}
                        </select>
                        <FastInput style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 5, fontSize: 12, width: 240 }} value={a3Filter} onChange={(e) => setA3Filter(e.target.value)} placeholder="🔍 Caută transportator / firmă / categorie..." />
                        {(a3Luna || a3Filter) && <button onClick={() => { setA3Luna(""); setA3Filter(""); }} style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: 5, background: "#fff", cursor: "pointer", fontSize: 11 }}>↺ Reset</button>}
                        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                          <SC label="Documente" value={String(new Set(a3Filtrate.map((x) => `${x.serie}__${x.numar}`)).size)} c="#6a1b9a" bg="#f3e5f5" />
                          <SC label="Total kg" value={fmt(totKg) + " kg"} c="#e65100" bg="#fff3e0" />
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: "#999", marginBottom: 6 }}>💡 Click pe ▶ pentru a edita informațiile unui document, inclusiv după emitere.</div>
                      <div style={TBL}>
                        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12 }}>
                          <thead><tr>{["", "Serie/Nr", "Data Înc.", "Transportator", "Expeditor", "Destinatar", "Categorie", "Kg", "Operator", "🖨️", ""].map((h, i) => <th key={i} style={th({ background: "#6a1b9a" })}>{h}</th>)}</tr></thead>
                          <tbody>
                            {a3Filtrate.map((a3, idx) => {
                              const oi = anexa3List.indexOf(a3);
                              const isExp = expandedA3 === a3.id;
                              // liniile aceluiasi formular apar una sub alta; butoanele de print stau pe prima
                              const primaDinGrup = a3Filtrate.findIndex((x) => x.serie === a3.serie && String(x.numar) === String(a3.numar)) === idx;
                              const nrLiniiGrup = a3Filtrate.filter((x) => x.serie === a3.serie && String(x.numar) === String(a3.numar)).length;
                              const rowBg = idx % 2 === 0 ? "#fff" : "#faf5ff";
                              return (
                                <Fragment key={a3.id}>
                                  <tr style={{ background: rowBg }}>
                                    <td style={td({ textAlign: "center", padding: 2 })}>
                                      <button onClick={() => setExpandedA3(isExp ? null : a3.id)} title={isExp ? "Ascunde editare" : "Editează"} style={{ background: isExp ? "#6a1b9a" : "#f3e5f5", color: isExp ? "#fff" : "#6a1b9a", border: "1px solid #6a1b9a", borderRadius: 4, padding: "2px 6px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>{isExp ? "▼" : "▶"}</button>
                                    </td>
                                    <td style={{ ...td({ textAlign: "center", fontWeight: 700, color: "#6a1b9a" }), padding: 3 }}>
                                      <div style={{ display: "flex", gap: 2, justifyContent: "center" }}>
                                        <FastInput style={{ ...inp({ textAlign: "center", fontWeight: 700, color: "#6a1b9a", width: 40 }) }} value={a3.serie || ""} onChange={(e) => updA3Doc(a3, "serie", e.target.value)} />
                                        <FastInput style={{ ...inp({ textAlign: "center", fontWeight: 700, color: "#6a1b9a", width: 55 }) }} value={a3.numar || ""} onChange={(e) => updA3Doc(a3, "numar", e.target.value)} />
                                      </div>
                                    </td>
                                    <td style={td({ textAlign: "center", padding: 2 })}><DateInput value={a3.data_incarcare || ""} onChange={(v) => updA3Doc(a3, "data_incarcare", v)} /></td>
                                    <td style={{ ...td({ fontWeight: 600 }), padding: 2 }}><div style={ACB}><ACStrict value={a3.transportator || ""} options={firmeOpts} onChange={(v) => updA3Firma(a3, "transportator", v)} /></div></td>
                                    <td style={{ ...td(), padding: 2 }}><div style={ACB}><ACStrict value={a3.expeditor || ""} options={firmeOpts} onChange={(v) => updA3Firma(a3, "expeditor", v)} /></div></td>
                                    <td style={{ ...td(), padding: 2 }}><div style={ACB}><ACStrict value={a3.destinatar || ""} options={firmeOpts} onChange={(v) => updA3Firma(a3, "destinatar", v)} /></div></td>
                                    <td style={{ ...td({ fontSize: 11 }), padding: 2 }}><div style={ACB}><ACStrict value={a3.categorie || ""} options={PRODUSE_DYN} onChange={(v) => updA3(oi, "categorie", v)} /></div></td>
                                    <td style={td({ textAlign: "right", fontWeight: 700, padding: 2 })}><FastInput style={inp({ textAlign: "right", fontWeight: 700, width: 65 })} value={a3.kilograme ?? ""} onChange={(e) => updA3(oi, "kilograme", e.target.value === "" ? null : parseSuma(e.target.value))} /></td>
                                    <td style={td({ textAlign: "center", fontSize: 10 })}>{a3.operator || "—"}</td>
                                    <td style={td({ textAlign: "center", padding: 2, whiteSpace: "nowrap" })}>
                                      {primaDinGrup && (<>
                                        <button onClick={() => printA3(a3)} title={`Printează formularul${nrLiniiGrup > 1 ? ` (${nrLiniiGrup} categorii)` : ""}`} style={{ background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: 4, cursor: "pointer", color: "#6a1b9a", fontSize: 11, fontWeight: 700, padding: "2px 8px" }}>🖨️ {nrLiniiGrup > 1 ? `(${nrLiniiGrup})` : ""}</button>{" "}
                                        <button onClick={() => downloadA3Pdf(a3)} disabled={a3PdfLoading === a3.id} title="Descarcă PDF (1 pagină)" style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, cursor: a3PdfLoading === a3.id ? "wait" : "pointer", color: "#1565c0", fontSize: 11, fontWeight: 700, padding: "2px 8px" }}>{a3PdfLoading === a3.id ? "⏳" : "📄"}</button>
                                      </>)}
                                    </td>
                                    <td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => delA3(a3)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                                  </tr>
                                  {isExp && (
                                    <tr>
                                      <td colSpan={11} style={{ padding: 12, background: "#fafafa", borderTop: "2px solid #6a1b9a", borderBottom: "2px solid #6a1b9a" }}>
                                        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 12, display: "flex", gap: 20, flexWrap: "wrap" }}>
                                          <div style={{ minWidth: 160 }}>
                                            <label style={FL}>Data Descărcare</label>
                                            <DateInput value={a3.data_descarcare || ""} onChange={(v) => updA3Doc(a3, "data_descarcare", v)} style={{ border: "1px solid #d5d5d5" }} />
                                          </div>
                                          <div style={{ minWidth: 180 }}>
                                            <label style={FL}>Delegat (șofer)</label>
                                            <FastInput style={FI} value={a3.delegat_nume || ""} onChange={(e) => updA3Doc(a3, "delegat_nume", e.target.value)} placeholder="Nume delegat" />
                                          </div>
                                          <div style={{ minWidth: 120 }}>
                                            <label style={FL}>CI delegat</label>
                                            <FastInput style={FI} value={a3.delegat_ci || ""} onChange={(e) => updA3Doc(a3, "delegat_ci", e.target.value)} placeholder="Serie+nr CI" />
                                          </div>
                                          <div style={{ minWidth: 120 }}>
                                            <label style={FL}>Nr. auto</label>
                                            <FastInput style={FI} value={a3.delegat_auto || ""} onChange={(e) => updA3Doc(a3, "delegat_auto", e.target.value)} placeholder="Nr. înmatriculare" />
                                          </div>
                                          <div style={{ minWidth: 140 }}>
                                            <label style={FL}>Licență transport</label>
                                            <FastInput style={FI} value={a3.licenta || ""} onChange={(e) => updA3Doc(a3, "licenta", e.target.value)} placeholder="Nr. licență" />
                                          </div>
                                          <div style={{ minWidth: 140 }}>
                                            <label style={FL}>Licența expiră</label>
                                            <DateInput value={a3.licenta_expira || ""} onChange={(v) => updA3Doc(a3, "licenta_expira", v)} style={{ border: "1px solid #d5d5d5" }} />
                                          </div>
                                          <div style={{ minWidth: 180 }}>
                                            <label style={FL}>Descriere destinație</label>
                                            <select style={FI} value={a3.descriere_destinatie || ""} onChange={(e) => updA3Doc(a3, "descriere_destinatie", e.target.value)}>
                                              {DESTINATII.map((d) => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                          </div>
                                          <div style={{ flex: "1 1 200px", minWidth: 200 }}>
                                            <label style={FL}>Observații</label>
                                            <FastInput style={FI} value={a3.obs || ""} onChange={(e) => updA3Doc(a3, "obs", e.target.value)} placeholder="opțional" />
                                          </div>
                                        </div>
                                      </td>
                                    </tr>
                                  )}
                                </Fragment>
                              );
                            })}
                            {a3Filtrate.length === 0 && <tr><td colSpan={11} style={{ padding: 20, textAlign: "center", color: "#999", fontSize: 12 }}>Nicio Anexă 3 {a3Luna || a3Filter ? "pentru filtrele alese" : "încă"}.</td></tr>}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* ══ CHELTUIELI ══ */}
        {tab === "cheltuieli" && (() => {
          const chFiltered = sortByDateAsc(chRows.filter(r => {
            if (chMonth && monthOf(r.data) !== chMonth) return false;
            if (!inDateRange(r.data, chDataDe, chDataPana)) return false;
            if (chCat && r.cat !== chCat) return false;
            if (chAchitat && r.ach !== chAchitat) return false;
            if (chAchDe && r.ach_de !== chAchDe) return false;
            if (chSearch) { const q = chSearch.toLowerCase(); if (!(r.det?.toLowerCase().includes(q) || r.note?.toLowerCase().includes(q) || String(r.suma).includes(q))) return false; }
            return true;
          }));
          const chMonthOpts = [...new Set(chRows.map(r => monthOf(r.data)).filter(Boolean))].sort();
          return (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total filtrat" value={fmt(chFiltered.reduce((s, r) => s + parseSuma(r.suma), 0)) + " lei"} c="#1565c0" bg="#e3f2fd" />
              <SC label="✅ Achitat" value={fmt(chFiltered.filter((r) => r.ach === "Da").reduce((s, r) => s + parseSuma(r.suma), 0)) + " lei"} c={G} bg="#e8f5e9" />
              <SC label="⏳ Neachitat" value={fmt(chFiltered.filter((r) => r.ach === "Nu").reduce((s, r) => s + parseSuma(r.suma), 0)) + " lei"} c="#c62828" bg="#ffebee" />
              <SC label="🗓️ Lună curentă" value={fmt(chFiltered.filter((r) => !r.luna_precedenta).reduce((s, r) => s + parseSuma(r.suma), 0)) + " lei"} c="#00695c" bg="#e0f2f1" />
              <SC label="⏪ Lună precedentă" value={fmt(chFiltered.filter((r) => r.luna_precedenta).reduce((s, r) => s + parseSuma(r.suma), 0)) + " lei"} c="#e65100" bg="#fff3e0" />
              <SC label="Înregistrări" value={chFiltered.length + " / " + chRows.length} c="#6a1b9a" bg="#f3e5f5" />
            </div>
            <div style={{ background: "#f5f5f5", border: "1px solid #ddd", borderRadius: 8, padding: 10, marginBottom: 10, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <FastInput value={chSearch} onChange={(e) => setChSearch(e.target.value)} placeholder="🔍 Caută detalii, sumă, note..." style={{ flex: 1, minWidth: 180, border: "1px solid #ccc", borderRadius: 5, padding: "5px 10px", fontSize: 12 }} />
              <select value={chMonth} onChange={(e) => setChMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">📅 Toate lunile</option>
                {chMonthOpts.map(m => <option key={m}>{m}</option>)}
              </select>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 11, color: "#777" }}>de la</span>
                <DateInput value={chDataDe} onChange={setChDataDe} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
                <span style={{ fontSize: 11, color: "#777" }}>până la</span>
                <DateInput value={chDataPana} onChange={setChDataPana} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
              </div>
              <select value={chCat} onChange={(e) => setChCat(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">📂 Toate categoriile</option>
                {CATEGORIE_CH.map(c => <option key={c}>{c}</option>)}
              </select>
              <select value={chAchitat} onChange={(e) => setChAchitat(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">💰 Toate</option>
                <option value="Da">✅ Achitat</option>
                <option value="Parțial">🟡 Parțial</option>
                <option value="Nu">⏳ Neachitat</option>
              </select>
              <select value={chAchDe} onChange={(e) => setChAchDe(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">👤 Toți</option>
                {achitatOptions.map(o => <option key={o}>{o}</option>)}
              </select>
              {(chSearch || chMonth || chCat || chAchitat || chAchDe || chDataDe || chDataPana) && <button onClick={() => { setChSearch(""); setChMonth(""); setChCat(""); setChAchitat(""); setChAchDe(""); setChDataDe(""); setChDataPana(""); }} style={{ background: "#e53935", color: "#fff", border: "none", borderRadius: 5, padding: "5px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>✕ Reset</button>}
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1010 }}>
                <colgroup>
                  <col style={{ width: 28 }} />
                  <col style={{ width: 130 }} />
                  <col style={{ width: 82 }} />
                  <col style={{ width: 90 }} />
                  <col style={{ width: 100 }} />
                  <col style={{ width: 190 }} />
                  <col style={{ width: 75 }} />
                  <col style={{ width: 90 }} />
                  <col style={{ width: 85 }} />
                  <col style={{ width: 68 }} />
                  <col style={{ width: 200 }} />
                  <col style={{ width: 28 }} />
                </colgroup>
                <thead><tr>
                  <th style={th({ position: "sticky", left: 0, zIndex: 5 })}></th>
                  <th style={th({ textAlign: "center", position: "sticky", left: 28, zIndex: 5 })}>Data</th>
                  <th style={th({ textAlign: "center" })}>GK/Deee</th>
                  <th style={th({ textAlign: "center" })}>Total (lei)</th>
                  <th style={th({ textAlign: "center" })}>Categorie</th>
                  <th style={th({})}>Detalii</th>
                  <th style={th({ textAlign: "center" })}>Achitat</th>
                  <th style={th({ textAlign: "center" })}>Achitat De</th>
                  <th style={th({ textAlign: "center" })} title="Bifează dacă plata este pentru o lună anterioară (nu luna curentă)">Lună precedentă</th>
                  <th style={th({ textAlign: "center" })} title="Bifează dacă ai plătit din banii aduși în casă — se scade automat din „Rămas în casă”">Din casă</th>
                  <th style={th({})}>Note</th>
                  <th style={th({})}></th>
                </tr></thead>
                <tbody>{chFiltered.map((r, idx) => { const i = chRows.indexOf(r); const rowBg = idx % 2 === 0 ? "#fff" : "#f7faf8"; const achBg = r.ach === "Da" ? "#e8f5e9" : r.ach === "Parțial" ? "#fff8e1" : r.ach === "Nu" ? "#ffebee" : "#fff"; const achC = r.ach === "Da" ? G : r.ach === "Parțial" ? "#e65100" : r.ach === "Nu" ? "#c62828" : "#555"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5", position: "sticky", left: 0, zIndex: 2 })}>{idx + 1}</td><td style={td({ background: rowBg, position: "sticky", left: 28, zIndex: 2 })}><DateInput value={r.data || ""} onChange={(v) => updCH(i, "data", v)} /><AdaugatDe nume={autor("cheltuieli", r)} /></td><td style={td({ background: "#fffde7" })}><select style={sel({ textAlign: "center" })} value={r.gk || ""} onChange={(e) => updCH(i, "gk", e.target.value)}>{GREENKRAFT_OPT.map((o) => <option key={o}>{o}</option>)}</select></td><td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "right" })} value={r.suma || ""} onChange={(e) => updCH(i, "suma", e.target.value)} /></td><td style={td({ background: "#fffde7" })}><select style={sel({ textAlign: "center" })} value={r.cat || ""} onChange={(e) => updCH(i, "cat", e.target.value)}>{CATEGORIE_CH.map((o) => <option key={o}>{o}</option>)}</select></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.det || undefined} style={inp({ textAlign: "center" })} value={r.det || ""} onChange={(e) => updCH(i, "det", e.target.value)} /></td><td style={td({ background: achBg })}><select style={sel({ color: achC, fontWeight: 700, textAlign: "center" })} value={r.ach || ""} onChange={(e) => updCH(i, "ach", e.target.value)}><option value=""></option><option>Da</option><option>Parțial</option><option>Nu</option></select></td><td style={td({ background: "#fffde7" })}><ACStrict value={r.ach_de || ""} options={achitatOptions} onChange={(v) => updCH(i, "ach_de", v)} placeholder="—" /></td><td style={td({ textAlign: "center", background: r.luna_precedenta ? "#fff3e0" : rowBg })}><input type="checkbox" checked={!!r.luna_precedenta} onChange={(e) => updCH(i, "luna_precedenta", e.target.checked)} style={{ cursor: "pointer", width: 16, height: 16 }} /></td><td style={td({ textAlign: "center", background: r.din_casa ? "#b2ebf2" : rowBg })} title={r.din_casa ? `Se scade din casă: ${fmt(parseSuma(r.suma) || 0)} lei` : "Bifează dacă ai plătit din banii aduși în casă"}><input type="checkbox" checked={!!r.din_casa} onChange={(e) => toggleDinCasaCh(r, e.target.checked)} style={{ cursor: "pointer", width: 16, height: 16 }} /></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.note || undefined} style={inp({ textAlign: "center" })} value={r.note || ""} onChange={(e) => updCH(i, "note", e.target.value)} /></td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delCH(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td></td><td colSpan={2} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(chFiltered.reduce((s, r) => s + parseSuma(r.suma), 0))}</td><td colSpan={4}></td><td style={{ padding: "4px 6px", textAlign: "right" }} title="Total cheltuieli bifate „Lună precedentă”"><div style={{ fontSize: 9, opacity: 0.85, lineHeight: 1.1 }}>bifate</div><div style={{ fontWeight: 700, fontSize: 12 }}>{fmt(chFiltered.filter((r) => r.luna_precedenta).reduce((s, r) => s + (parseSuma(r.suma) || 0), 0))}</div></td><td style={{ padding: "4px 6px", textAlign: "right" }} title="Total cheltuieli bifate „Din casă” — se scad din banii aduși în casă"><div style={{ fontSize: 9, opacity: 0.85, lineHeight: 1.1 }}>bifate</div><div style={{ fontWeight: 700, fontSize: 12 }}>{fmt(chFiltered.filter((r) => r.din_casa).reduce((s, r) => s + (parseSuma(r.suma) || 0), 0))}</div></td><td colSpan={2}></td></tr></tfoot>
              </table>
            </div>
            <AddBtn onClick={addCH} label="+ Adaugă cheltuială" />
          </div>
          );
        })()}

        {/* ══ COLECTARI ══ */}
        {tab === "colectari" && (() => {
          const colFiltered = sortByDateAsc(colRows.filter(r => {
            if (colFaraNr && !String(r.nr_doc || "").trim()) return false;
            if (colMonth && monthOf(r.data) !== colMonth) return false;
            if (!inDateRange(r.data, colDataDe, colDataPana)) return false;
            if (colCat && r.cat !== colCat) return false;
            if (colAchitat && r.ach !== colAchitat) return false;
            if (colFurn && r.furn !== colFurn) return false;
            if (colProdus.length && !colProdus.includes(r.produs)) return false;
            if (colSearch) { const q = colSearch.toLowerCase(); if (!(r.furn?.toLowerCase().includes(q) || r.produs?.toLowerCase().includes(q) || r.ach_de?.toLowerCase().includes(q) || r.det?.toLowerCase().includes(q) || r.nr_doc?.toLowerCase().includes(q))) return false; }
            return true;
          }));
          const colMonthOpts = [...new Set(colRows.map(r => monthOf(r.data)).filter(Boolean))].sort();
          const colFurnFilterOptions = [...new Set(colRows.map(r => r.furn).filter(Boolean))].sort();
          const colProdusFilterOptions = [...new Set(colRows.map(r => r.produs).filter(Boolean))].sort();
          return (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total Cant." value={fmt(colFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0), 0)) + " kg"} c="#1565c0" bg="#e3f2fd" />
              <SC label="Total Valoare" value={fmt(colFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0)) + " lei"} c={G} bg="#e8f5e9" />
              <SC label="Înregistrări" value={colFiltered.length + " / " + colRows.length} c="#6a1b9a" bg="#f3e5f5" />
              <SC label="✓ Eligibile Raport (Nr. doc.)" value={String(colRows.filter(r => r.nr_doc).length)} c={G} bg="#e8f5e9" />
            </div>
            <div style={{ background: "#f5f5f5", border: "1px solid #ddd", borderRadius: 8, padding: 10, marginBottom: 10, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <FastInput value={colSearch} onChange={(e) => setColSearch(e.target.value)} placeholder="🔍 Caută furnizor, produs, achitat de, detalii, nr. doc..." style={{ flex: 1, minWidth: 180, border: "1px solid #ccc", borderRadius: 5, padding: "5px 10px", fontSize: 12 }} />
              <label title="Ascunde achizițiile la care Nr. doc. nu e completat" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: colFaraNr ? "#c62828" : "#555", cursor: "pointer", whiteSpace: "nowrap" }}><input type="checkbox" checked={colFaraNr} onChange={(e) => setColFaraNr(e.target.checked)} style={{ accentColor: "#c62828" }} />Ascunde fără Nr. doc.</label>
              <select value={colMonth} onChange={(e) => setColMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">📅 Toate lunile</option>
                {colMonthOpts.map(m => <option key={m}>{m}</option>)}
              </select>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 11, color: "#777" }}>de la</span>
                <DateInput value={colDataDe} onChange={setColDataDe} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
                <span style={{ fontSize: 11, color: "#777" }}>până la</span>
                <DateInput value={colDataPana} onChange={setColDataPana} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
              </div>
              <select value={colCat} onChange={(e) => setColCat(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">📂 Toate cat.</option>
                {CATEGORIE_COL.map(c => <option key={c}>{c}</option>)}
              </select>
              <select value={colFurn} onChange={(e) => setColFurn(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12, maxWidth: "min(260px, 100%)" }}>
                <option value="">🏢 Toți furnizorii</option>
                {colFurnFilterOptions.map(f => <option key={f}>{f}</option>)}
              </select>
              <MultiSelectFilter value={colProdus} onChange={setColProdus} options={colProdusFilterOptions} placeholder="📦 Toate produsele" />
              <select value={colAchitat} onChange={(e) => setColAchitat(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">💰 Toate</option>
                <option value="Da">✅ Achitat</option>
                <option value="Parțial">🟡 Parțial</option>
                <option value="Nu">⏳ Neachitat</option>
              </select>
              <button onClick={() => exportFiltrat("col", colFiltered)} disabled={rapLoading} title="Descarcă în Excel exact ce e afișat după filtre" style={{ background: "#fff", color: "#059669", border: "1px solid #059669", borderRadius: 5, padding: "5px 10px", cursor: rapLoading ? "wait" : "pointer", fontSize: 11, fontWeight: 700 }}>📥 Export Excel ({colFiltered.length})</button>
              {(colSearch || colMonth || colCat || colAchitat || colFurn || colProdus.length || colDataDe || colDataPana || colFaraNr) && <button onClick={() => { setColFaraNr(false); setColSearch(""); setColMonth(""); setColCat(""); setColAchitat(""); setColFurn(""); setColProdus([]); setColDataDe(""); setColDataPana(""); }} style={{ background: "#e53935", color: "#fff", border: "none", borderRadius: 5, padding: "5px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>✕ Reset</button>}
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1564 }}>
                <colgroup>
                  <col style={{ width: 28 }} />
                  <col style={{ width: 122 }} />
                  <col style={{ width: 200 }} />
                  <col style={{ width: 140 }} />
                  <col style={{ width: 80 }} />
                  <col style={{ width: 220 }} />
                  <col style={{ width: 98 }} />
                  <col style={{ width: 65 }} />
                  <col style={{ width: 78 }} />
                  <col style={{ width: 82 }} />
                  <col style={{ width: 75 }} />
                  <col style={{ width: 160 }} />
                  <col style={{ width: 68 }} />
                  <col style={{ width: 84 }} />
                  <col style={{ width: 90 }} />
                  <col style={{ width: 30 }} />
                  <col style={{ width: 28 }} />
                </colgroup>
                <thead><tr>
                  <th style={th({ position: "sticky", left: 0, zIndex: 5 })}></th>
                  <th style={th({ textAlign: "center", position: "sticky", left: 28, zIndex: 5 })}>Data</th>
                  <th style={th({ textAlign: "center" })}>Furnizor</th>
                  <th style={th({ textAlign: "center" })} title="Necesar pentru Rapoarte">Nr. doc.</th>
                  <th style={th({ textAlign: "center" })}>Categorie</th>
                  <th style={th({})}>Produs</th>
                  <th style={th({ textAlign: "center" })}>Cant.(kg)</th>
                  <th style={th({ textAlign: "center" })}>Preț</th>
                  <th style={th({ textAlign: "center" })}>Total (lei)</th>
                  <th style={th({ textAlign: "center" })}>Fără Imp.12%</th>
                  <th style={th({ textAlign: "center" })}>Achitat</th>
                  <th style={th({ textAlign: "center" })}>Achitat De</th>
                  <th style={th({ textAlign: "center" })} title="Bifează dacă ai plătit din banii aduși în casă — se scade automat din „Rămas în casă”">Din casă</th>
                  <th style={th({ textAlign: "center", background: "#1565c0" })} title="Alocă marfa din această achiziție către un OTR — iese automat din Stocuri">OTR</th>
                  <th style={th({})}>Detalii</th>
                  <th style={th({})} title="Trimite catre WiseWeee">📤</th>
                  <th style={th({})}></th>
                </tr></thead>
                <tbody>{colFiltered.map((r, idx) => { const i = colRows.indexOf(r); const tot = parseSuma(r.cant) * parseSuma(r.pret); const faraImp = tot ? +(tot * 0.88).toFixed(2) : 0; const rowBg = idx % 2 === 0 ? "#fff" : "#f8fbf9"; const achBg = r.ach === "Da" ? "#e8f5e9" : r.ach === "Parțial" ? "#fff8e1" : r.ach === "Nu" ? "#ffebee" : "#fff"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5", position: "sticky", left: 0, zIndex: 2 })}>{idx + 1}</td><td style={td({ background: rowBg, position: "sticky", left: 28, zIndex: 2 })}><DateInput value={r.data || ""} onChange={(v) => updCOL(i, "data", v)} /><AdaugatDe nume={autor("colectari", r)} /></td><td style={td({ background: rowBg })}><ACStrict value={r.furn || ""} options={furnOptions} onChange={(v) => updCOL(i, "furn", v)} placeholder="—" strict /></td><td style={td({ background: r.nr_doc ? "#e8f5e9" : "#fff3e0" })}><FastInput style={inp({ textAlign: "center", fontWeight: 600 })} value={r.nr_doc || ""} onChange={(e) => updCOL(i, "nr_doc", e.target.value)} placeholder="—" /></td><td style={td({ background: COL_COLORS[r.cat] || "#eee", textAlign: "center" })}><select style={sel({ fontWeight: 600, textAlign: "center" })} value={r.cat || ""} onChange={(e) => updCOL(i, "cat", e.target.value)}>{CATEGORIE_COL.map((o) => <option key={o}>{o}</option>)}</select></td><td style={td({ background: rowBg })}><ACStrict value={r.produs || ""} options={PRODUSE_DYN} onChange={(v) => updCOL(i, "produs", v)} /></td><td style={td({ background: rowBg })}><div style={{ display: "flex", gap: 2, alignItems: "center" }}><FastInput style={inpNum({ textAlign: "right", minWidth: 34 })} type="text" inputMode="decimal" value={r.cant || ""} onChange={(e) => updCOL(i, "cant", e.target.value)} />{scalePort && <button onClick={() => useScaleWeight(v => updCOL(i, "cant", v))} title="Citește din cantar" style={{ background: scaleReading?.stable ? "#e8f5e9" : "#fff8e1", border: "1px solid #ccc", borderRadius: 3, padding: "1px 3px", cursor: "pointer", fontSize: 10, flexShrink: 0 }}>⚖️</button>}</div></td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.pret || ""} onChange={(e) => updCOL(i, "pret", e.target.value)} /></td><td style={td({ textAlign: "right", background: "#f0f4f0", fontWeight: 600 })}>{tot > 0 ? fmt(tot) : "0,00"}</td><td style={td({ textAlign: "right", background: "#fce4d6", fontWeight: 600, color: "#bf360c" })}>{faraImp > 0 ? fmt(faraImp) : "0,00"}</td><td style={td({ background: achBg })}><select style={sel({ color: r.ach === "Da" ? G : r.ach === "Parțial" ? "#e65100" : r.ach === "Nu" ? "#c62828" : "#555", fontWeight: 700, textAlign: "center" })} value={r.ach || ""} onChange={(e) => updCOL(i, "ach", e.target.value)}><option value=""></option><option>Da</option><option>Parțial</option><option>Nu</option></select></td><td style={td({ background: r.ach_de ? "#ffe0b2" : "#fff" })}><ACStrict value={r.ach_de || ""} options={achitatOptions} onChange={(v) => updCOL(i, "ach_de", v)} placeholder="—" /></td><td style={td({ textAlign: "center", background: r.din_casa ? "#b2ebf2" : rowBg })} title={r.din_casa ? `Se scade din casă: ${fmt(tot)} lei` : "Bifează dacă ai plătit din banii aduși în casă"}><input type="checkbox" checked={!!r.din_casa} onChange={(e) => toggleDinCasa(r, e.target.checked)} style={{ cursor: "pointer", width: 16, height: 16 }} /></td><td style={td({ textAlign: "center", padding: 2, background: r.otr ? "#e3f2fd" : rowBg })}><select value={r.otr || ""} disabled={!String(r.nr_doc || "").trim() && !r.otr} onChange={(e) => setOtrAchizitie(r, e.target.value)} title={!String(r.nr_doc || "").trim() ? "Fără Nr. doc. nu se poate aloca către un OTR" : "Către ce OTR se alocă această achiziție"} style={{ width: "100%", border: "none", background: "transparent", fontSize: 12, fontWeight: r.otr ? 700 : 400, color: r.otr ? "#1565c0" : "#999", cursor: !String(r.nr_doc || "").trim() && !r.otr ? "not-allowed" : "pointer", opacity: !String(r.nr_doc || "").trim() && !r.otr ? 0.45 : 1 }}><option value="">—</option><option value="CNREE">CNREE</option><option value="RLG">RLG</option></select></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.det || undefined} style={inp()} value={r.det || ""} onChange={(e) => updCOL(i, "det", e.target.value)} placeholder="..." /></td><td style={td({ textAlign: "center", padding: 2 })}>{wwSent[r.id] ? <span style={{ color: G, fontSize: 15 }} title="Trimis">✓</span> : <button onClick={() => trimiteWiseWeee(r)} title="Trimite spre WiseWeee" style={{ background: "#fff3e0", border: "1px solid #ffb74d", borderRadius: 4, cursor: "pointer", fontSize: 13, padding: "2px 5px" }}>📤</button>}</td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delCOL(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={6} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(colFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0), 0))} kg</td><td></td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(colFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0))}</td><td colSpan={3}></td><td style={{ padding: "4px 6px", textAlign: "right" }} title="Total achiziții bifate „Din casă” — se scad din banii aduși în casă"><div style={{ fontSize: 9, opacity: 0.85, lineHeight: 1.1 }}>bifate</div><div style={{ fontWeight: 700, fontSize: 12 }}>{fmt(colFiltered.filter((r) => r.din_casa).reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0))}</div></td><td colSpan={4}></td></tr></tfoot>
              </table>
            </div>
            <AddBtn onClick={addCOL} label="+ Adaugă achiziție" />
          </div>
          );
        })()}

        {/* ══ LIVRARI ══ */}
        {tab === "livrari" && (() => {
          const livFiltered = sortByDateAsc(livRows.filter(r => {
            if (livFaraNr && !String(r.nr || "").trim()) return false;
            if (livMonth && monthOf(r.data) !== livMonth) return false;
            if (!inDateRange(r.data, livDataDe, livDataPana)) return false;
            if (livClient && r.client !== livClient) return false;
            if (livProdus.length && !livProdus.includes(r.produs)) return false;
            if (livFact && (r.fact || "") !== livFact) return false;
            if (livInc && (r.inc || "") !== livInc) return false;
            if (livSearch) { const q = livSearch.toLowerCase(); if (!(r.client?.toLowerCase().includes(q) || r.apartine?.toLowerCase().includes(q) || r.produs?.toLowerCase().includes(q) || r.det?.toLowerCase().includes(q) || String(r.nr).includes(q))) return false; }
            return true;
          }));
          const totLiv = (r) => (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0);
          const areSuma = (r) => String(r.suma_achitata || "").trim() !== "";
          const livMonthOpts = [...new Set(livRows.map(r => monthOf(r.data)).filter(Boolean))].sort();
          return (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total Cant." value={fmt(livFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0), 0)) + " kg"} c="#1565c0" bg="#e3f2fd" />
              <SC label="Total Valoare" value={fmt(livFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0)) + " lei"} c={G} bg="#e8f5e9" />
              <SC label="✅ Încasat" value={fmt(livFiltered.filter((r) => r.inc === "DA").reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0)) + " lei"} c="#059669" bg="#c8e6c9" />
              <SC label="Înregistrări" value={livFiltered.length + " / " + livRows.length} c="#6a1b9a" bg="#f3e5f5" />
            </div>
            <div style={{ background: "#f5f5f5", border: "1px solid #ddd", borderRadius: 8, padding: 10, marginBottom: 10, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <FastInput value={livSearch} onChange={(e) => setLivSearch(e.target.value)} placeholder="🔍 Caută client, produs, nr factură, detalii..." style={{ flex: 1, minWidth: 180, border: "1px solid #ccc", borderRadius: 5, padding: "5px 10px", fontSize: 12 }} />
              <label title="Ascunde vânzările la care Nr. doc. nu e completat" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: livFaraNr ? "#c62828" : "#555", cursor: "pointer", whiteSpace: "nowrap" }}><input type="checkbox" checked={livFaraNr} onChange={(e) => setLivFaraNr(e.target.checked)} style={{ accentColor: "#c62828" }} />Ascunde fără Nr. doc.</label>
              <select value={livMonth} onChange={(e) => setLivMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">📅 Toate lunile</option>
                {livMonthOpts.map(m => <option key={m}>{m}</option>)}
              </select>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ fontSize: 11, color: "#777" }}>de la</span>
                <DateInput value={livDataDe} onChange={setLivDataDe} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
                <span style={{ fontSize: 11, color: "#777" }}>până la</span>
                <DateInput value={livDataPana} onChange={setLivDataPana} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} />
              </div>
              <select value={livClient} onChange={(e) => setLivClient(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12, maxWidth: "min(260px, 100%)" }}>
                <option value="">🏢 Toți clienții</option>
                {clientFilterOptions.map(c => <option key={c}>{c}</option>)}
              </select>
              <MultiSelectFilter value={livProdus} onChange={setLivProdus} options={livProdusFilterOptions} placeholder="📦 Toate produsele" />
              <select value={livFact} onChange={(e) => setLivFact(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">🧾 Facturat: Toate</option>
                <option value="DA">✅ Facturat</option>
                <option value="NU">⏳ Nefacturat</option>
              </select>
              <select value={livInc} onChange={(e) => setLivInc(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "5px 8px", fontSize: 12 }}>
                <option value="">💰 Încasat: Toate</option>
                <option value="DA">✅ Încasat</option>
                <option value="PARTIAL">🟡 Parțial</option>
                <option value="NU">⏳ Neîncasat</option>
              </select>
              <button onClick={() => exportFiltrat("liv", livFiltered)} disabled={rapLoading} title="Descarcă în Excel exact ce e afișat după filtre" style={{ background: "#fff", color: "#6a1b9a", border: "1px solid #6a1b9a", borderRadius: 5, padding: "5px 10px", cursor: rapLoading ? "wait" : "pointer", fontSize: 11, fontWeight: 700 }}>📥 Export Excel ({livFiltered.length})</button>
              {(livSearch || livMonth || livClient || livProdus.length || livDataDe || livDataPana || livFact || livInc || livFaraNr) && <button onClick={() => { setLivFaraNr(false); setLivSearch(""); setLivMonth(""); setLivClient(""); setLivProdus([]); setLivDataDe(""); setLivDataPana(""); setLivFact(""); setLivInc(""); }} style={{ background: "#e53935", color: "#fff", border: "none", borderRadius: 5, padding: "5px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>✕ Reset</button>}
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1656 }}>
                <colgroup><col style={{ width: 28 }} /><col style={{ width: 130 }} /><col style={{ width: 95 }} /><col style={{ width: 280 }} /><col style={{ width: 220 }} /><col style={{ width: 75 }} /><col style={{ width: 65 }} /><col style={{ width: 85 }} /><col style={{ width: 80 }} /><col style={{ width: 80 }} /><col style={{ width: 130 }} /><col style={{ width: 170 }} /><col style={{ width: 95 }} /><col style={{ width: 95 }} /><col style={{ width: 28 }} /></colgroup>
                <thead><tr>
                  <th style={th({ position: "sticky", left: 0, zIndex: 5 })}></th>
                  <th style={th({ textAlign: "center", position: "sticky", left: 28, zIndex: 5 })}>Data</th>
                  <th style={th({ textAlign: "center", position: "sticky", left: 158, zIndex: 5 })}>Nr. doc.</th>
                  <th style={th({ textAlign: "center" })}>Client</th>
                  <th style={th({})}>Produs</th>
                  <th style={th({ textAlign: "center" })}>Cant.(kg)</th>
                  <th style={th({ textAlign: "center" })}>Preț</th>
                  <th style={th({ textAlign: "center" })}>Total (lei)</th>
                  <th style={th({ textAlign: "center" })}>Facturat</th>
                  <th style={th({ textAlign: "center" })}>Încasat</th>
                  <th style={th({})}>Detalii</th>
                  <th style={th({})} title="Clientul căruia îi aparține livrarea / care achită">Aparține</th>
                  <th style={th({ textAlign: "center" })} title="Cât s-a achitat, total sau parțial (independent de coloana Încasat)">Suma achitată</th>
                  <th style={th({ textAlign: "center" })} title="Total (lei) − Suma achitată">Rest de achitat</th>
                  <th style={th({})}></th>
                </tr></thead>
                <tbody>{livFiltered.map((r, idx) => { const i = livRows.indexOf(r); const tot = parseSuma(r.cant) * parseSuma(r.pret); const restLiv = totLiv(r) - (parseSuma(r.suma_achitata) || 0); const rowBg = idx % 2 === 0 ? "#fff" : "#f8fbf9"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5", position: "sticky", left: 0, zIndex: 2 })}>{idx + 1}</td><td style={td({ background: rowBg, position: "sticky", left: 28, zIndex: 2 })}><DateInput value={r.data || ""} onChange={(v) => updLIV(i, "data", v)} /><AdaugatDe nume={autor("livrari", r)} /></td><td style={td({ background: rowBg, position: "sticky", left: 158, zIndex: 2 })}><FastInput style={inp({ textAlign: "center" })} value={r.nr || ""} title={r.nr || undefined} onChange={(e) => updLIV(i, "nr", e.target.value)} /></td><td style={td({ background: "#fffde7" })}><ACStrict value={r.client || ""} options={clientOptions} onChange={(v) => updLIV(i, "client", v)} placeholder="—" strict /></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={r.produs}><ACStrict value={r.produs || ""} options={PRODUSE_DYN} onChange={(v) => updLIV(i, "produs", v)} /></td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.cant || ""} onChange={(e) => updLIV(i, "cant", e.target.value)} /></td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.pret || ""} onChange={(e) => updLIV(i, "pret", e.target.value)} /></td><td style={td({ textAlign: "right", background: "#f0f4f0", fontWeight: 600 })}>{tot > 0 ? fmt(tot) : "0,00"}</td><td style={td({ background: r.fact === "DA" ? "#e8f5e9" : r.fact === "NU" ? "#ffebee" : "#fff", textAlign: "center" })}><select style={sel({ color: r.fact === "DA" ? G : r.fact === "NU" ? "#c62828" : "#555", fontWeight: 700, textAlign: "center" })} value={r.fact || ""} onChange={(e) => updLIV(i, "fact", e.target.value)}><option value=""></option><option>DA</option><option>NU</option></select></td><td style={td({ background: r.inc === "DA" ? "#c8e6c9" : r.inc === "PARTIAL" ? "#fff8e1" : r.inc === "NU" ? "#ffebee" : "#fff", textAlign: "center" })}><select style={sel({ color: r.inc === "DA" ? G : r.inc === "PARTIAL" ? "#e65100" : r.inc === "NU" ? "#c62828" : "#555", fontWeight: 700, textAlign: "center" })} value={r.inc || ""} onChange={(e) => updLIV(i, "inc", e.target.value)}><option value=""></option><option>DA</option><option>PARTIAL</option><option>NU</option></select></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.det || undefined} style={inp()} value={r.det || ""} onChange={(e) => updLIV(i, "det", e.target.value)} placeholder="..." /></td><td style={td({ background: r.apartine ? "#fffde7" : rowBg })}><ACStrict value={r.apartine || ""} options={clientOptions} onChange={(v) => updLIV(i, "apartine", v)} placeholder="—" /></td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.suma_achitata || ""} onChange={(e) => updLIV(i, "suma_achitata", e.target.value)} placeholder="—" /></td><td style={td({ textAlign: "right", fontWeight: 600, background: areSuma(r) ? (restLiv > 0.005 ? "#fff3e0" : "#e8f5e9") : "#f0f4f0", color: areSuma(r) ? (restLiv > 0.005 ? "#e65100" : G) : "#999" })}>{areSuma(r) ? fmt(restLiv) : "—"}</td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delLIV(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={5} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(livFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0), 0))} kg</td><td></td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(livFiltered.reduce((s, r) => s + (parseSuma(r.cant) || 0) * (parseSuma(r.pret) || 0), 0))}</td><td colSpan={4}></td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(livFiltered.filter(areSuma).reduce((s, r) => s + (parseSuma(r.suma_achitata) || 0), 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(livFiltered.filter(areSuma).reduce((s, r) => s + totLiv(r) - (parseSuma(r.suma_achitata) || 0), 0))}</td><td></td></tr></tfoot>
              </table>
            </div>
            <AddBtn onClick={addLIV} label="+ Adaugă vânzare" />
          </div>
          );
        })()}

        {/* ══ VARIABILE (Produse + Delegati) ══ */}
        {tab === "produse" && (() => {
          const addProdus = async () => {
            const den = window.prompt("Denumire produs nou:");
            if (!den || !den.trim()) return;
            const cod = window.prompt("Cod HG 856 (ex: 15 01 01):") || "";
            const cod_art = window.prompt("Cod SAGA (ex: 000123):") || "";
            try {
              const { error } = await sb.from("produse").insert({ den: den.trim(), cod: cod.trim(), cod_art: cod_art.trim() });
              if (error) alert("Eroare: " + error.message);
              else await logAction("add", "produse", "", { den });
            } catch (e) { alert("Eroare: " + e.message); }
          };
          const updProdus = async (id, field, value) => {
            try {
              const { error } = await sb.from("produse").update({ [field]: value }).eq("id", id);
              if (error) alert("Eroare: " + error.message);
              else logAction("update", "produse", id, { [field]: value });
            } catch (e) { alert("Eroare: " + e.message); }
          };
          const delProdus = async (id, den) => {
            if (!confirmDel(`produsul "${den}"`)) return;
            try {
              const { error } = await sb.from("produse").delete().eq("id", id);
              if (error) alert("Eroare: " + error.message);
              else await logAction("delete", "produse", id, { den });
            } catch (e) { alert("Eroare: " + e.message); }
          };

          const addDelegat = async (numePrefill = "") => {
            const nume = numePrefill || window.prompt("Nume complet șofer/delegat:");
            if (!nume || !nume.trim()) return;
            const ci_serie = numePrefill ? "" : (window.prompt("Serie CI (opțional, ex: AB):") || "");
            const ci_numar = numePrefill ? "" : (window.prompt("Număr CI (opțional, ex: 123456):") || "");
            const cnp = numePrefill ? "" : (window.prompt("CNP (opțional):") || "");
            try {
              const { error } = await sb.from("delegati").insert({ nume: nume.trim(), ci_serie: ci_serie.trim(), ci_numar: ci_numar.trim(), cnp: cnp.trim() });
              if (error) alert("Eroare: " + error.message);
              else await logAction("add", "delegati", "", { nume });
            } catch (e) { alert("Eroare: " + e.message); }
          };
          const updDelegat = async (id, field, value) => {
            try { await sb.from("delegati").update({ [field]: value }).eq("id", id); logAction("update", "delegati", id, { [field]: value }); } catch (e) { alert("Eroare: " + e.message); }
          };
          const delDelegat = async (id, nume) => {
            if (!confirmDel(`delegatul "${nume}"`)) return;
            try {
              await sb.from("delegati").delete().eq("id", id);
              await logAction("delete", "delegati", id, { nume });
            } catch (e) { alert("Eroare: " + e.message); }
          };

          const addMasina = async (autoPrefill = "") => {
            const nr_auto = (autoPrefill || window.prompt("Nr. înmatriculare:") || "").toUpperCase();
            if (!nr_auto.trim()) return;
            const licenta = autoPrefill ? "" : (window.prompt("Licență transport nr. (opțional):") || "");
            const licenta_expira = autoPrefill ? "" : (window.prompt("Licență expiră la (opțional, DD.MM.YYYY):") || "");
            try {
              const { error } = await sb.from("masini").insert({ nr_auto: nr_auto.trim(), licenta: licenta.trim(), licenta_expira: licenta_expira.trim() });
              if (error) alert("Eroare: " + error.message);
              else await logAction("add", "masini", "", { nr_auto });
            } catch (e) { alert("Eroare: " + e.message); }
          };
          const updMasina = async (id, field, value) => {
            try { await sb.from("masini").update({ [field]: value }).eq("id", id); logAction("update", "masini", id, { [field]: value }); } catch (e) { alert("Eroare: " + e.message); }
          };
          const delMasina = async (id, nr_auto) => {
            if (!confirmDel(`mașina "${nr_auto}"`)) return;
            try {
              await sb.from("masini").delete().eq("id", id);
              await logAction("delete", "masini", id, { nr_auto });
            } catch (e) { alert("Eroare: " + e.message); }
          };

          const subTabSt = (k) => ({ padding: "8px 16px", borderRadius: "8px 8px 0 0", cursor: "pointer", fontSize: 13, fontWeight: 600, border: "1px solid #ccc", borderBottom: varSubTab === k ? "1px solid #fff" : "1px solid #ccc", background: varSubTab === k ? "#fff" : "#f0f0f0", color: varSubTab === k ? G : "#666", marginRight: 4, position: "relative", top: 1 });

          return (
            <div style={{ padding: 16 }}>
              <div style={{ background: "linear-gradient(135deg,#e3f2fd,#bbdefb)", border: "2px solid #1565c0", borderRadius: 10, padding: 14, marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0d47a1", marginBottom: 4 }}>🛠️ Variabile aplicație</div>
                <div style={{ fontSize: 12, color: "#444" }}>
                  Editezi <strong>denumiri produse SAGA</strong> și <strong>listă delegați (șoferi)</strong>.
                  Modificările apar automat în Borderouri, PV & Anexa 3, Achiziții, Vânzări.
                </div>
              </div>

              <div style={{ borderBottom: "1px solid #ccc", marginBottom: 0 }}>
                <button style={subTabSt("produse")} onClick={() => setVarSubTab("produse")}>🏷️ Produse <span style={{ marginLeft: 4, background: "#1565c0", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{produseLista.length}</span></button>
                <button style={subTabSt("delegati")} onClick={() => setVarSubTab("delegati")}>🚚 Delegați (Șoferi) <span style={{ marginLeft: 4, background: "#e65100", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{delegatiList.length}</span></button>
                <button style={subTabSt("masini")} onClick={() => setVarSubTab("masini")}>🚛 Mașini <span style={{ marginLeft: 4, background: "#00695c", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{masiniList.length}</span></button>
                <button style={subTabSt("parteneri")} onClick={() => setVarSubTab("parteneri")}>🤝 Parteneri <span style={{ marginLeft: 4, background: "#6a1b9a", color: "#fff", borderRadius: 10, padding: "1px 5px", fontSize: 10, fontWeight: 700 }}>{pfList.length + pjList.length}</span></button>
              </div>

              {varSubTab === "produse" && (
                <div style={{ background: "#fff", border: "1px solid #ccc", borderTop: "none", padding: 14 }}>
                  {produseLista.length === 0 && (
                    <div style={{ padding: 10, background: "#fff3e0", border: "1px solid #ffb74d", borderRadius: 6, fontSize: 12, color: "#bf360c", marginBottom: 10 }}>
                      ⚠️ Tabela <code>produse</code> e goală. Rulează scriptul <strong>setup_produse.sql</strong>.
                    </div>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontSize: 13, color: "#555" }}>📊 Total: <strong style={{ color: "#1565c0" }}>{produseLista.length} produse</strong></div>
                    <button onClick={addProdus} style={{ background: G, color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Adaugă Produs</button>
                  </div>
                  <div style={TBL}>
                    <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 580 }}>
                      <colgroup><col style={{ width: 48 }} /><col style={{ width: 280 }} /><col style={{ width: 110 }} /><col style={{ width: 110 }} /><col style={{ width: 30 }} /></colgroup>
                      <thead><tr style={{ background: "#1565c0" }}>
                        <th style={th({ background: "#0d47a1", textAlign: "center" })}>#</th>
                        <th style={th({ background: "#1565c0", textAlign: "center" })}>Denumire</th>
                        <th style={th({ background: "#1565c0", textAlign: "center" })}>Cod HG 856</th>
                        <th style={th({ background: "#1565c0", textAlign: "center" })}>Cod SAGA</th>
                        <th style={th({ background: "#0d47a1" })}></th>
                      </tr></thead>
                      <tbody>
                        {produseLista.map((p, i) => (
                          <tr key={p.id || i} style={{ background: i % 2 === 0 ? "#fff" : "#f0f7fc" }}>
                            <td style={td({ textAlign: "center", color: "#888", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                            <td style={td()}><input style={inp({ textAlign: "center", fontWeight: 600 })} defaultValue={p.den || ""} onBlur={(e) => { if (e.target.value !== p.den) updProdus(p.id, "den", e.target.value); }} /></td>
                            <td style={td({ background: "#fff8e1" })}><input style={inp({ textAlign: "center", fontFamily: "monospace" })} defaultValue={p.cod || ""} onBlur={(e) => { if (e.target.value !== p.cod) updProdus(p.id, "cod", e.target.value); }} /></td>
                            <td style={td({ background: "#e3f2fd" })}><input style={inp({ textAlign: "center", fontFamily: "monospace", fontWeight: 700, color: "#1565c0" })} defaultValue={p.cod_art || ""} onBlur={(e) => { if (e.target.value !== p.cod_art) updProdus(p.id, "cod_art", e.target.value); }} /></td>
                            <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delProdus(p.id, p.den)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {varSubTab === "delegati" && (
                <div style={{ background: "#fff", border: "1px solid #ccc", borderTop: "none", padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontSize: 13, color: "#555" }}>🚚 Total: <strong style={{ color: "#e65100" }}>{delegatiList.length} delegați</strong></div>
                    <button onClick={() => addDelegat()} style={{ background: "#e65100", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Adaugă Delegat</button>
                  </div>
                  <div style={{ padding: "8px 10px", background: "#fff3e0", border: "1px solid #ffcc80", borderRadius: 6, fontSize: 11, color: "#e65100", marginBottom: 10 }}>
                    🚚 Aceștia sunt delegații/șoferii proprii GREEN KRAFT (nu ai partenerilor externi). Selectați pe Anexa 3 la alegerea delegatului, când GREEN KRAFT e transportator. Mașina și licența (legate de vehicul, nu de șofer) se aleg separat, din 🚛 Mașini.
                  </div>
                  <div style={TBL}>
                    <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 620 }}>
                      <colgroup><col style={{ width: 48 }} /><col style={{ width: 220 }} /><col style={{ width: 80 }} /><col style={{ width: 110 }} /><col style={{ width: 130 }} /><col style={{ width: 30 }} /></colgroup>
                      <thead><tr style={{ background: "#e65100" }}>
                        <th style={th({ background: "#bf360c", textAlign: "center" })}>#</th>
                        <th style={th({ background: "#e65100", textAlign: "center" })}>Nume Complet</th>
                        <th style={th({ background: "#e65100", textAlign: "center" })}>Serie CI</th>
                        <th style={th({ background: "#e65100", textAlign: "center" })}>Număr CI</th>
                        <th style={th({ background: "#e65100", textAlign: "center" })}>CNP</th>
                        <th style={th({ background: "#bf360c" })}></th>
                      </tr></thead>
                      <tbody>
                        {delegatiList.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", padding: 30, color: "#888" }}>Niciun delegat încă. Adaugă unul cu butonul de mai sus.</td></tr>}
                        {delegatiList.map((d, i) => (
                          <tr key={d.id || i} style={{ background: i % 2 === 0 ? "#fff" : "#fff3e0" }}>
                            <td style={td({ textAlign: "center", color: "#888", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                            <td style={td()}><input style={inp({ textAlign: "center", fontWeight: 600 })} defaultValue={d.nume || ""} onBlur={(e) => { if (e.target.value !== d.nume) updDelegat(d.id, "nume", e.target.value); }} /></td>
                            <td style={td({ background: "#fff8e1" })}><input style={inp({ textAlign: "center", fontFamily: "monospace" })} defaultValue={d.ci_serie || ""} onBlur={(e) => { if (e.target.value !== d.ci_serie) updDelegat(d.id, "ci_serie", e.target.value); }} /></td>
                            <td style={td({ background: "#fff8e1" })}><input style={inp({ textAlign: "center", fontFamily: "monospace" })} defaultValue={d.ci_numar || ""} onBlur={(e) => { if (e.target.value !== d.ci_numar) updDelegat(d.id, "ci_numar", e.target.value); }} /></td>
                            <td style={td({ background: "#e3f2fd" })}><input style={inp({ textAlign: "center", fontFamily: "monospace" })} defaultValue={d.cnp || ""} onBlur={(e) => { if (e.target.value !== d.cnp) updDelegat(d.id, "cnp", e.target.value); }} /></td>
                            <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delDelegat(d.id, d.nume)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {varSubTab === "masini" && (
                <div style={{ background: "#fff", border: "1px solid #ccc", borderTop: "none", padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ fontSize: 13, color: "#555" }}>🚛 Total: <strong style={{ color: "#00695c" }}>{masiniList.length} mașini</strong></div>
                    <button onClick={() => addMasina()} style={{ background: "#00695c", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Adaugă Mașină</button>
                  </div>
                  <div style={{ padding: "8px 10px", background: "#e0f2f1", border: "1px solid #80cbc4", borderRadius: 6, fontSize: 11, color: "#00695c", marginBottom: 10 }}>
                    🚛 Mașinile proprii GREEN KRAFT, cu licența de transport (legată de vehicul, nu de șofer). Auto-completează Anexa 3 la alegerea numărului de înmatriculare, când GREEN KRAFT e transportator.
                  </div>
                  <div style={TBL}>
                    <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 560 }}>
                      <colgroup><col style={{ width: 48 }} /><col style={{ width: 140 }} /><col style={{ width: 200 }} /><col style={{ width: 130 }} /><col style={{ width: 30 }} /></colgroup>
                      <thead><tr style={{ background: "#00695c" }}>
                        <th style={th({ background: "#004d40", textAlign: "center" })}>#</th>
                        <th style={th({ background: "#00695c", textAlign: "center" })}>Nr. înmatriculare</th>
                        <th style={th({ background: "#00695c", textAlign: "center" })}>Licență transport nr.</th>
                        <th style={th({ background: "#00695c", textAlign: "center" })}>Licență expiră</th>
                        <th style={th({ background: "#004d40" })}></th>
                      </tr></thead>
                      <tbody>
                        {masiniList.length === 0 && <tr><td colSpan={5} style={{ textAlign: "center", padding: 30, color: "#888" }}>Nicio mașină încă. Adaugă una cu butonul de mai sus.</td></tr>}
                        {masiniList.map((m, i) => (
                          <tr key={m.id || i} style={{ background: i % 2 === 0 ? "#fff" : "#e0f2f1" }}>
                            <td style={td({ textAlign: "center", color: "#888", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                            <td style={td()}><input style={inp({ textAlign: "center", fontWeight: 700, textTransform: "uppercase" })} defaultValue={m.nr_auto || ""} onBlur={(e) => { if (e.target.value !== m.nr_auto) updMasina(m.id, "nr_auto", e.target.value.toUpperCase()); }} /></td>
                            <td style={td({ background: "#fff8e1" })}><input style={inp({ textAlign: "center" })} defaultValue={m.licenta || ""} onBlur={(e) => { if (e.target.value !== m.licenta) updMasina(m.id, "licenta", e.target.value); }} placeholder="nu e cazul" /></td>
                            <td style={td({ background: "#fff8e1" })}><input style={inp({ textAlign: "center" })} defaultValue={m.licenta_expira || ""} onBlur={(e) => { if (e.target.value !== m.licenta_expira) updMasina(m.id, "licenta_expira", e.target.value); }} placeholder="DD.MM.YYYY" /></td>
                            <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delMasina(m.id, m.nr_auto)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {varSubTab === "parteneri" && (() => {
                const parteneri = [
                  ...pfList.map((f, i) => ({ ...f, _tip: "PF", _idx: i })),
                  ...pjList.map((f, i) => ({ ...f, _tip: "PJ", _idx: i })),
                ].filter((r) => {
                  const q = parteneriSearch.trim().toLowerCase();
                  if (!q) return true;
                  return (r.denumire || "").toLowerCase().includes(q) || (r.cod_fiscal || "").toLowerCase().includes(q);
                }).sort((a, b) => (a.denumire || "").localeCompare(b.denumire || ""));

                return (
                  <div style={{ background: "#fff", border: "1px solid #ccc", borderTop: "none", padding: 14 }}>
                    <div style={{ padding: 10, background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: 6, fontSize: 12, color: "#4a148c", marginBottom: 10 }}>
                      🤝 Lista unifică <strong>persoanele fizice</strong> ({pfList.length}) și <strong>persoanele juridice</strong> ({pjList.length}). Aceasta e lista oficială folosită peste tot în aplicație (Tichete Cântar, Achiziții, Vânzări) — câmpurile de Furnizor/Client/Transportator acceptă DOAR parteneri de aici; ca să adaugi unul nou, îl adaugi mai întâi în lista de mai jos. Documentele deja emise rămân neschimbate.
                    </div>
                    <div style={{ background: "linear-gradient(135deg,#fff3e0,#fff8f5)", border: "2px solid #ffcc80", borderRadius: 10, padding: 12, marginBottom: 12 }}>
                      <div style={{ fontWeight: 700, color: "#e65100", fontSize: 13, marginBottom: 10 }}>🔍 Caută firmă după CUI (Persoană Juridică)</div>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-start" }}>
                        <div style={{ flex: "0 0 210px" }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            <FastInput value={cuiSearch} onChange={(e) => { setCuiSearch(e.target.value); setCuiResult(null); setCuiErr(""); }} onKeyDown={(e) => e.key === "Enter" && searchCUI()} placeholder="ex: 36191378" style={{ ...IFS, borderColor: "#ffcc80", fontFamily: "monospace" }} />
                            <button onClick={searchCUI} disabled={cuiLoading} style={{ padding: "5px 12px", background: cuiLoading ? "#ccc" : "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: cuiLoading ? "wait" : "pointer", fontSize: 12, fontWeight: 700 }}>{cuiLoading ? "⏳" : "🔎"}</button>
                          </div>
                          {cuiErr && <div style={{ marginTop: 5, background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 5, padding: "5px 8px", fontSize: 11, color: "#c62828" }}>{cuiErr}</div>}
                        </div>
                        {cuiResult && !cuiLoading && (<div style={{ flex: 1, minWidth: 260, background: "#fff", border: "2px solid #a5d6a7", borderRadius: 8, padding: 10 }}><div style={{ fontWeight: 700, color: G, fontSize: 12, marginBottom: 6 }}>✅ Date găsite</div><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3px 10px", fontSize: 12 }}>{[["Denumire", cuiResult.denumire], ["CUI", cuiResult.cod_fiscal], ["Adresă", cuiResult.adresa], ["Reg.Com.", cuiResult.reg_com], ["Județ", cuiResult.judet], ["Tel.", cuiResult.tel]].map(([l, v]) => v ? (<div key={l}><span style={{ color: "#888", fontSize: 10 }}>{l}: </span><strong>{v}</strong></div>) : null)}</div><div style={{ display: "flex", gap: 8, marginTop: 8 }}><button onClick={importCUI} style={{ padding: "6px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>⬇️ Importă ca Partener</button><button onClick={() => setCuiResult(null)} style={{ padding: "6px 10px", background: "#f5f5f5", border: "1px solid #ccc", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕</button></div></div>)}
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 10, flexWrap: "wrap" }}>
                      <FastInput value={parteneriSearch} onChange={(e) => setParteneriSearch(e.target.value)} placeholder="🔍 Caută după denumire sau CUI/CNP..." style={{ ...inp({}), maxWidth: 300 }} />
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => addPF()} style={{ background: "#00897b", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Persoană Fizică</button>
                        <button onClick={() => addPJ()} style={{ background: "#6a1b9a", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Persoană Juridică</button>
                      </div>
                    </div>
                    <div style={{ padding: "8px 10px", background: "#f3e5f5", border: "1px solid #ce93d8", borderRadius: 6, fontSize: 11, color: "#4a148c", marginBottom: 10 }}>
                      📜 Coloanele Reg.Com. / Autorizație mediu / Delegați / Mașini centralizează datele folosite pe Anexa 3 — completate aici, se auto-completează la alegerea partenerului ca transportator/expeditor/destinatar. O firmă poate avea mai mulți delegați (🧑) și mai multe mașini (🚛), fiecare mașină cu licența ei de transport — licența e legată de vehicul, nu de șofer.
                    </div>
                    <div style={TBL}>
                      <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1270 }}>
                        <colgroup><col style={{ width: 50 }} /><col style={{ width: 190 }} /><col style={{ width: 110 }} /><col style={{ width: 180 }} /><col style={{ width: 60 }} /><col style={{ width: 110 }} /><col style={{ width: 130 }} /><col style={{ width: 100 }} /><col style={{ width: 90 }} /><col style={{ width: 90 }} /><col style={{ width: 30 }} /></colgroup>
                        <thead><tr style={{ background: "#6a1b9a" }}>
                          <th style={th({ background: "#4a148c", textAlign: "center" })}>Tip</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>Denumire</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>CUI / CNP</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>Adresă</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>Județ</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>Reg.Com.</th>
                          <th style={th({ background: "#4a148c", textAlign: "center" })}>Autorizație mediu nr.</th>
                          <th style={th({ background: "#4a148c", textAlign: "center" })}>Revizuită la</th>
                          <th style={th({ background: "#6a1b9a", textAlign: "center" })}>Delegați</th>
                          <th style={th({ background: "#4a148c", textAlign: "center" })}>Mașini</th>
                          <th style={th({ background: "#4a148c" })}></th>
                        </tr></thead>
                        <tbody>
                          {parteneri.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 30, color: "#888" }}>Niciun partener încă. Adaugă unul cu butoanele de mai sus.</td></tr>}
                          {parteneri.map((r) => {
                            const upd = r._tip === "PF" ? updPF : updPJ;
                            const del = r._tip === "PF" ? delPF : delPJ;
                            const updA3 = (field, value) => upd(r._idx, "anexa3", { ...(r.anexa3 || {}), [field]: value });
                            const a3 = r.anexa3 || {};
                            return (
                              <tr key={`${r._tip}-${r.id}`} style={{ background: r._tip === "PF" ? "#e0f2f1" : "#f3e5f5" }}>
                                <td style={td({ textAlign: "center", fontSize: 10, fontWeight: 700, color: r._tip === "PF" ? "#00695c" : "#4a148c" })}>{r._tip}</td>
                                <td style={td()}><FastInput style={inp({ textAlign: "center", fontWeight: 600 })} value={r.denumire || ""} onChange={(e) => upd(r._idx, "denumire", e.target.value)} /></td>
                                <td style={td({ background: "#fff8e1" })}><FastInput style={inp({ textAlign: "center", fontFamily: "monospace" })} value={r.cod_fiscal || ""} onChange={(e) => upd(r._idx, "cod_fiscal", e.target.value)} /></td>
                                <td style={td()}><FastInput style={inp({ textAlign: "center" })} value={r.adresa || ""} onChange={(e) => upd(r._idx, "adresa", e.target.value)} /></td>
                                <td style={td()}><FastInput style={inp({ textAlign: "center" })} value={r.judet || ""} onChange={(e) => upd(r._idx, "judet", e.target.value)} /></td>
                                <td style={td()}><FastInput style={inp({ textAlign: "center", fontFamily: "monospace", fontSize: 11 })} value={r.reg_com || ""} onChange={(e) => upd(r._idx, "reg_com", e.target.value)} /></td>
                                <td style={td({ background: "#f3e5f5" })}><FastInput style={inp({ textAlign: "center", fontSize: 11 })} value={a3.aut_mediu || ""} onChange={(e) => updA3("aut_mediu", e.target.value)} placeholder="ex: 233/22.12.2021" /></td>
                                <td style={td({ background: "#f3e5f5" })}><FastInput style={inp({ textAlign: "center", fontSize: 11 })} value={a3.aut_mediu_revizuita || ""} onChange={(e) => updA3("aut_mediu_revizuita", e.target.value)} placeholder="DD.MM.YYYY" /></td>
                                <td style={td({ textAlign: "center" })}><button onClick={() => setDelegatiModal({ tip: r._tip, idx: r._idx, den: r.denumire || "", items: JSON.parse(JSON.stringify(a3.delegati || [])) })} style={{ background: (a3.delegati?.length || 0) > 0 ? "#f3e5f5" : "#fff", border: "1px solid #6a1b9a", borderRadius: 3, padding: "2px 8px", cursor: "pointer", fontSize: 11, color: "#6a1b9a", fontWeight: 600 }} title="Delegați (șoferi)">🧑 {a3.delegati?.length || 0}</button></td>
                                <td style={td({ textAlign: "center" })}><button onClick={() => setMasiniModal({ tip: r._tip, idx: r._idx, den: r.denumire || "", items: JSON.parse(JSON.stringify(a3.masini || [])) })} style={{ background: (a3.masini?.length || 0) > 0 ? "#e0f2f1" : "#fff", border: "1px solid #00695c", borderRadius: 3, padding: "2px 8px", cursor: "pointer", fontSize: 11, color: "#00695c", fontWeight: 600 }} title="Mașini (nr. auto + licență)">🚛 {a3.masini?.length || 0}</button></td>
                                <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => del(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })()}

        {/* ══ STOCURI ══ */}
        {tab === "cantar" && (() => {
          const ultimulTicAviz = (() => {
            const partnerLC = (ticNou.partener || "").trim().toLowerCase();
            if (!partnerLC) return null;
            // data e stocata fie ca DD.MM.YYYY (tichete_cantar, si achizitii/vanzari create automat din tichet), fie ca YYYY-MM-DD
            // (randuri de achizitii/vanzari adaugate manual, din <input type="date">) — normalizam inainte de comparat
            const dataMs = (s) => {
              if (!s) return 0;
              const iso = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/);
              if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3]).getTime();
              const ro = String(s).match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{2,4})/);
              if (ro) { const y = +ro[3] < 100 ? 2000 + +ro[3] : +ro[3]; return new Date(y, +ro[2] - 1, +ro[1]).getTime(); }
              return 0;
            };
            // Avizul poate fi completat pe tichet, dar in practica e completat mai des ulterior in Achizitii ("Nr. doc.") / Vânzări ("Nr.") — cautam in toate 3 sursele
            const dinTichete = ticheteList
              .filter((t) => t.aviz && (t.partener || "").trim().toLowerCase() === partnerLC)
              .map((t) => ({ aviz: t.aviz, data: t.data, nr_tichet: t.nr_tichet }));
            const dinAchizitii = colRows
              .filter((r) => r.nr_doc && (r.furn || "").trim().toLowerCase() === partnerLC)
              .map((r) => ({ aviz: r.nr_doc, data: r.data, nr_tichet: ticheteList.find((t) => String(t.id) === String(r.tichet_id))?.nr_tichet || "" }));
            const dinVanzari = livRows
              .filter((r) => r.nr && (r.client || "").trim().toLowerCase() === partnerLC)
              .map((r) => ({ aviz: r.nr, data: r.data, nr_tichet: "" }));
            return [...dinTichete, ...dinAchizitii, ...dinVanzari]
              .sort((a, b) => dataMs(b.data) - dataMs(a.data) || (parseInt(b.nr_tichet) || 0) - (parseInt(a.nr_tichet) || 0))[0] || null;
          })();
          const deschise = ticheteList.filter((t) => t.status === "deschis");
          // Ordinea e mereu dupa nr. de tichet, indiferent de status (inchis sau rezervat) — cele
          // rezervate n-au o ora reala de cantarire (doar ora la care au fost rezervate, care poate
          // insela), asa ca sortarea dupa data/ora le-ar scoate din locul lor firesc in registru.
          const sortByNrTichetAsc = (arr) => [...arr].sort((a, b) => (parseInt(a.nr_tichet) || 0) - (parseInt(b.nr_tichet) || 0));
          const goale = sortByNrTichetAsc(ticheteList.filter((t) => t.status === "gol"));
          const inchise = sortByDateAsc(ticheteList.filter((t) => t.status === "inchis"));
          const lunaOpts = [...new Set(ticheteList.map((t) => monthOf(t.data)).filter(Boolean))].sort();
          // tichetele deschise (o singura cantarire facuta) apar si ele in registru, ca sa nu lipseasca niciun numar din sir
          const filtrate = sortByNrTichetAsc([...inchise, ...goale, ...deschise]).filter((t) => {
            if (ticAzi) { if (t.data !== today()) return false; }
            else if (ticLuna && monthOf(t.data) !== ticLuna) return false;
            if (ticDe || ticPana) {
              // daca "de la" e dupa "pana la", le luam invers in loc sa nu afisam nimic
              const d1 = parseDateRO(ticDe), d2 = parseDateRO(ticPana);
              const [de, pana] = d1 && d2 && d1 > d2 ? [ticPana, ticDe] : [ticDe, ticPana];
              if (!inDateRange(t.data, de, pana)) return false;
            }
            if (ticFilter) {
              const q = ticFilter.toLowerCase();
              if (!(t.partener?.toLowerCase().includes(q) || t.nr_masina?.toLowerCase().includes(q) || t.material?.toLowerCase().includes(q) || String(t.nr_tichet).includes(q))) return false;
            }
            return true;
          });
          const totNet = filtrate.reduce((s, t) => s + (parseSuma(t.net) || 0), 0);
          const partenerOpts = [...new Set([...pfList.map(f => f.denumire), ...pjList.map(f => f.denumire)].filter(Boolean))];
          const transpOpts = [...new Set(["GREEN KRAFT SRL", ...partenerOpts])];
          const masiniOpts = [...new Set([...TIC_MASINI, ...ticheteList.map(t => t.nr_masina)].filter(Boolean))].sort();
          const soferiOpts = [...new Set([...TIC_DELEGATI, ...delegatiList.map(d => (d.nume || "").toUpperCase()), ...ticheteList.map(t => (t.sofer || "").toUpperCase())].filter(Boolean))].sort();
          const FL = { fontSize: 11, fontWeight: 600, color: "#555", display: "block", marginBottom: 2 };
          const FI = { width: "100%", padding: "7px 9px", border: "1px solid #d5d5d5", borderRadius: 6, fontSize: 13, boxSizing: "border-box" };
          const ACB = { border: "1px solid #d5d5d5", borderRadius: 6, padding: "3px 4px", background: "#fff" };
          return (
            <div>
              {/* Bara status cantar */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: "10px 16px", marginBottom: 14, flexWrap: "wrap" }}>
                {scalePort ? (
                  <>
                    <span style={{ fontSize: 22, fontWeight: 700, fontFamily: "monospace", color: scaleReading?.stable ? G : "#e65100" }}>{scaleReading ? `${fmt(scaleReading.value)} kg` : "..."}</span>
                    <span style={{ fontSize: 11, color: scaleReading?.stable ? G : "#e65100", fontWeight: 600 }}>{scaleReading?.stable ? "✓ stabil" : "⚠ instabil"}</span>
                    <button onClick={disconnectScale} style={{ marginLeft: "auto", padding: "5px 12px", border: "1px solid #ccc", borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 11, color: "#666" }}>Deconectează cântarul</button>
                  </>
                ) : cantarLive?.fresh ? (
                  <>
                    <span style={{ fontSize: 22, fontWeight: 700, fontFamily: "monospace", color: "#1565c0" }}>📡 {fmt(cantarLive.value)} kg</span>
                    <span style={{ fontSize: 11, color: "#1565c0", fontWeight: 600 }}>{cantarLive.stable ? "✓ stabil" : "⚠ instabil"} • live de la birou</span>
                    <button onClick={connectScale} style={{ marginLeft: "auto", padding: "5px 12px", border: `1px solid ${G}`, borderRadius: 6, background: "#fff", cursor: "pointer", fontSize: 11, color: G, fontWeight: 600 }}>⚖️ Conectează local</button>
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: 13, color: "#999" }}>⚖️ Cântar neconectat</span>
                    <button onClick={connectScale} style={{ marginLeft: "auto", padding: "6px 16px", border: "none", borderRadius: 6, background: G, cursor: "pointer", fontSize: 12, color: "#fff", fontWeight: 700 }}>⚖️ Conectează cântarul</button>
                  </>
                )}
                <label style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: printServer ? "#1565c0" : "#999", fontWeight: 600, cursor: "pointer", borderLeft: "1px solid #e0e0e0", paddingLeft: 12 }} title="Activează DOAR pe calculatorul de la birou conectat la imprimantă. Tichetele trimise de pe telefon/alte calculatoare se vor printa aici.">
                  <input type="checkbox" checked={printServer} onChange={togglePrintServer} style={{ accentColor: "#1565c0" }} />
                  🖨️ Server print{printServer ? " ✓ activ" : ""}
                </label>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14, borderBottom: "2px solid #eee", flexWrap: "wrap" }}>
                {[["nou", "➕ Tichet Nou"], ["deschise", `⏳ Deschise${deschise.length ? ` (${deschise.length})` : ""}`], ["gol", `📝 Rezervate${goale.length ? ` (${goale.length})` : ""}`], ["registru", "📒 Registru"]].map(([k, l]) => (
                  <button key={k} onClick={() => setTicSubTab(k)} style={{ padding: "7px 16px", cursor: "pointer", border: "none", fontWeight: 600, fontSize: 12, borderBottom: ticSubTab === k ? `2px solid ${G}` : "2px solid transparent", background: ticSubTab === k ? "#f0faf4" : "transparent", color: ticSubTab === k ? G : "#666" }}>{l}</button>
                ))}
                <div style={{ marginLeft: "auto", display: "flex", gap: 4 }} title="Rezervă un număr de tichet fără date — îl completezi mai târziu din 📝 Rezervate">
                  <button onClick={() => addTicBlank("Intrare")} disabled={ticSaving} style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 6, background: "#fafafa", cursor: ticSaving ? "wait" : "pointer", fontSize: 11, fontWeight: 600, color: "#666", opacity: ticSaving ? 0.6 : 1 }}>{ticSaving ? "⏳" : `📝 + Gol ▼ Intrare (TC #${getNextTichetNr()})`}</button>
                  <button onClick={() => addTicBlank("Iesire")} disabled={ticSaving} style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 6, background: "#fafafa", cursor: ticSaving ? "wait" : "pointer", fontSize: 11, fontWeight: 600, color: "#666", opacity: ticSaving ? 0.6 : 1 }}>{ticSaving ? "⏳" : "📝 + Gol ▲ Ieșire"}</button>
                </div>
              </div>

              {ticSubTab === "nou" && (
                <div style={{ maxWidth: 860 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 14, fontSize: 11, color: "#777", flexWrap: "wrap" }}>
                    {[["1", "Completezi datele", "#1565c0"], ["2", "Cântărești vehiculul", G], ["3", "Deschizi tichetul", "#e65100"], ["4", "La plecare: a 2-a cântărire în ⏳ Deschise", "#6a1b9a"]].map(([n, txt, c], i) => (
                      <Fragment key={n}>
                        {i > 0 && <span style={{ margin: "0 8px", color: "#ccc" }}>→</span>}
                        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <span style={{ background: c, color: "#fff", borderRadius: "50%", width: 17, height: 17, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>{n}</span>
                          {txt}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    {/* Coloana stanga: date transport */}
                    <div style={{ flex: "1 1 380px", minWidth: 0, background: "#fff", border: "1px solid #e0e0e0", borderRadius: 10, padding: 16 }}>
                      <div style={{ fontWeight: 700, color: "#444", fontSize: 12, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Date transport</div>
                      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                        <select style={{ ...FI, flex: 1, fontWeight: 700, color: ticNou.tip === "Intrare" ? G : "#bf360c" }} value={ticNou.tip} onChange={(e) => setTicNou((p) => ({ ...p, tip: e.target.value }))}>
                          <option value="Intrare">▼ Intrare (recepție)</option>
                          <option value="Iesire">▲ Ieșire (livrare)</option>
                        </select>
                        <select style={{ ...FI, flex: 1, fontWeight: 600, color: "#6a1b9a" }} value={ticNou.prima} onChange={(e) => setTicNou((p) => ({ ...p, prima: e.target.value }))}>
                          <option value="plin">🚛 Vine plin (1. BRUT)</option>
                          <option value="gol">🛻 Vine gol (1. TARA)</option>
                        </select>
                      </div>
                      <div style={{ marginBottom: 10 }}><label style={FL}>{ticNou.tip === "Iesire" ? "Client (cine primește marfa)" : "Furnizor (cine aduce marfa)"} <span style={{ color: "#c62828" }}>*</span></label><div style={ACB}><ACStrict value={ticNou.partener} options={partenerOpts} placeholder="Caută partener înregistrat..." strict onChange={(v) => { const f = pjList.find(x => x.denumire === v) || pfList.find(x => x.denumire === v); setTicNou((p) => ({ ...p, partener: v, partener_cui: f?.cod_fiscal || "" })); }} /></div></div>
                      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                        <div style={{ flex: 1 }}><label style={FL}>{ticNou.tip === "Iesire" ? "Furnizor" : "Client"}</label><div style={{ ...FI, color: G, fontWeight: 700, background: "#f0faf4", border: `1px solid ${G}`, display: "flex", alignItems: "center" }}>GREEN KRAFT SRL</div></div>
                        <div style={{ flex: 1 }}><label style={FL}>Transportator <span style={{ color: "#c62828" }}>*</span></label><div style={ACB}><ACStrict value={ticNou.transportator} options={transpOpts} placeholder="noi / PF / PJ" strict onChange={(v) => { const f = pjList.find(x => x.denumire === v) || pfList.find(x => x.denumire === v); const cui = v.toUpperCase().includes("GREEN KRAFT") ? "36191378" : (f?.cod_fiscal || ""); setTicNou((p) => ({ ...p, transportator: v, transportator_cui: cui })); }} /></div></div>
                      </div>
                      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                        <div style={{ flex: 1 }}><label style={FL}>Nr. auto <span style={{ color: "#c62828" }}>*</span></label><div style={ACB}><ACStrict value={ticNou.nr_masina} options={masiniOpts} placeholder="IF55KFT" onChange={(v) => setTicNou((p) => ({ ...p, nr_masina: v.toUpperCase() }))} /></div></div>
                        <div style={{ flex: 1 }}><label style={FL}>Delegat (șofer) <span style={{ color: "#c62828" }}>*</span></label><div style={ACB}><ACStrict value={ticNou.sofer} options={soferiOpts} placeholder="alege sau scrie nou" onChange={(v) => setTicNou((p) => ({ ...p, sofer: v }))} /></div></div>
                      </div>
                      <div style={{ marginBottom: 10 }}><label style={FL}>Material / Deșeu <span style={{ color: "#c62828" }}>*</span></label><div style={ACB}><ACStrict value={ticNou.material} options={PRODUSE_DYN} placeholder="Selectează..." style={{ width: "100%", padding: "7px 9px", border: "1px solid #d5d5d5", borderRadius: 6, fontSize: 13, boxSizing: "border-box" }} onChange={(v) => setTicNou((p) => ({ ...p, material: v }))} /></div></div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <div style={{ flex: 1 }}><label style={FL}>Factura</label><FastInput style={FI} value={ticNou.factura} onChange={(e) => setTicNou((p) => ({ ...p, factura: e.target.value }))} placeholder="opțional" /></div>
                        <div style={{ flex: 1 }}>
                          <label style={FL}>Aviz <span style={{ color: "#c62828" }}>*</span></label>
                          <FastInput style={FI} value={ticNou.aviz} onChange={(e) => setTicNou((p) => ({ ...p, aviz: e.target.value }))} placeholder="obligatoriu" />
                          {ultimulTicAviz && <div style={{ fontSize: 10, color: "#888", marginTop: 3 }}>Ultimul aviz {ticNou.partener}: <strong>{ultimulTicAviz.aviz}</strong> {ultimulTicAviz.nr_tichet ? `(TC #${ultimulTicAviz.nr_tichet}, ${ultimulTicAviz.data})` : `(${ultimulTicAviz.data})`}</div>}
                        </div>
                        <div style={{ flex: 1 }}><label style={FL}>Observații</label><FastInput style={FI} value={ticNou.obs} onChange={(e) => setTicNou((p) => ({ ...p, obs: e.target.value }))} placeholder="opțional" /></div>
                      </div>
                    </div>
                    {/* Coloana dreapta: cantarirea */}
                    <div style={{ flex: "1 1 280px", minWidth: 0, background: "#fff", border: `1px solid ${G}`, borderRadius: 10, padding: 16, display: "flex", flexDirection: "column" }}>
                      <div style={{ fontWeight: 700, color: G, fontSize: 12, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>⚖️ Cântărirea 1 — {ticNou.prima === "plin" ? "Brut (plin)" : "Tara (gol)"} <span style={{ color: "#c62828" }}>*</span></div>
                      <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                        <FastInput style={{ flex: 1, minWidth: 0, padding: "14px", border: `2px solid ${G}`, borderRadius: 8, fontSize: 26, fontWeight: 700, textAlign: "right", boxSizing: "border-box", fontFamily: "monospace" }} type="text" inputMode="decimal" value={ticNou.greutate} onChange={(e) => setTicNou((p) => ({ ...p, greutate: e.target.value }))} placeholder="0" />
                        <span style={{ alignSelf: "center", fontSize: 15, color: "#888", fontWeight: 600 }}>kg</span>
                      </div>
                      {(() => {
                        // ultima tara a masinii alese — pusa aici, langa cantarire
                        const ut = ultimaTaraPentru(ticNou.nr_masina);
                        if (!ut) return null;
                        const eTara = ticNou.prima === "gol";
                        return (
                          <div style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 7, padding: "8px 10px", marginBottom: 8 }}>
                            <div style={{ fontSize: 11, color: "#8d6e63" }}>Ultima tară pentru <strong>{ticNou.nr_masina}</strong></div>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                              <span style={{ fontSize: 19, fontWeight: 700, color: "#e65100", fontFamily: "monospace" }}>{fmt(ut.tara)} kg</span>
                              <span style={{ fontSize: 10, color: "#999" }}>TC {ut.nr} · {ut.data}{ut.partener ? " · " + ut.partener : ""}</span>
                            </div>
                            {eTara && (
                              <button onClick={() => setTicNou((p) => ({ ...p, greutate: String(ut.tara) }))} style={{ marginTop: 6, padding: "5px 10px", background: "#e65100", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer", fontSize: 11, fontWeight: 700 }}>Pune {fmt(ut.tara)} la cântărire</button>
                            )}
                            {!eTara && parseSuma(ticNou.greutate) > ut.tara && (
                              <div style={{ fontSize: 11, color: "#33691e", marginTop: 4 }}>Net estimat: <strong>{fmt(parseSuma(ticNou.greutate) - ut.tara)} kg</strong></div>
                            )}
                          </div>
                        );
                      })()}
                      {scalePort && <button onClick={() => useScaleWeight((v) => setTicNou((p) => ({ ...p, greutate: v })))} style={{ padding: "10px", background: scaleReading?.stable ? "#e8f5e9" : "#fff8e1", border: `1px solid ${G}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, color: G, marginBottom: 8 }}>⚖️ Preia din cântar {scaleReading ? `(${fmt(scaleReading.value)} kg)` : ""}</button>}
                      {!scalePort && cantarLive && <button onClick={() => aplicaLaCamp(() => useLiveWeight((v) => setTicNou((p) => ({ ...p, greutate: v }))))} style={{ padding: "10px", background: cantarLive.fresh ? "#e3f2fd" : "#eceff1", border: `1px solid ${cantarLive.fresh ? "#90caf9" : "#cfd8dc"}`, borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, color: cantarLive.fresh ? "#1565c0" : "#78909c", marginBottom: 8 }}>{cantarLive.fresh ? `📡 Preia live de la birou (${fmt(cantarLive.value)} kg)` : "📡 Live de la birou — fără semnal"}</button>}
                      <button onClick={salveazaTichet1} disabled={ticSaving} style={{ marginTop: "auto", padding: "13px", background: ticSaving ? "#9e9e9e" : `linear-gradient(135deg,#064e3b,${G})`, color: "#fff", border: "none", borderRadius: 8, cursor: ticSaving ? "wait" : "pointer", fontSize: 14, fontWeight: 700 }}>{ticSaving ? "⏳ Se salvează..." : `💾 Deschide tichet TC #${getNextTichetNr()}`}</button>
                      <div style={{ fontSize: 10, color: "#999", marginTop: 6, textAlign: "center" }}>A doua cântărire se face din „⏳ Deschise"</div>
                    </div>
                  </div>
                </div>
              )}

              {ticSubTab === "deschise" && (
                <div>
                  {deschise.length === 0 && <div style={{ color: "#999", fontSize: 13, padding: "40px 0", textAlign: "center" }}>Niciun tichet deschis.<br /><span style={{ fontSize: 11 }}>Vehiculele cântărite o singură dată apar aici până la a doua cântărire.</span></div>}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {deschise.map((t) => (
                      <div key={t.id} style={{ width: 320, background: "#fff", border: "1px solid #e0e0e0", borderLeft: "4px solid #ffa726", borderRadius: 10, padding: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                          <span style={{ fontWeight: 700, fontSize: 14 }}>TC #{t.nr_tichet}</span>
                          <span style={{ fontSize: 10, color: "#999" }}>{t.tip === "Intrare" ? "▼ Intrare" : "▲ Ieșire"} • {t.data} {t.ora_intrare}</span>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 1 }}>{t.partener}</div>
                        <div style={{ fontSize: 11, color: "#777", marginBottom: 10 }}>🚛 {t.nr_masina}{t.sofer ? ` • ${t.sofer}` : ""}{t.material ? ` • ${t.material}` : ""}</div>
                        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 8 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 10, color: "#999" }}>{t.brut != null ? "Brut ✓" : "Tara ✓"}</div>
                            <div style={{ fontWeight: 700, fontSize: 16, fontFamily: "monospace" }}>{fmt(t.brut != null ? t.brut : t.tara)}</div>
                          </div>
                          <div style={{ flex: 1.3 }}>
                            <div style={{ fontSize: 10, color: "#e65100", fontWeight: 600 }}>{t.brut != null ? "Tara (gol)" : "Brut (plin)"}</div>
                            <FastInput style={{ width: "100%", padding: "6px", border: "1.5px solid #ffa726", borderRadius: 6, fontSize: 15, fontWeight: 700, textAlign: "right", boxSizing: "border-box", fontFamily: "monospace" }} type="text" inputMode="decimal" value={ticTaraInput[t.id] || ""} onChange={(e) => setTicTaraInput((p) => ({ ...p, [t.id]: e.target.value }))} placeholder="kg" />
                          </div>
                        </div>
                        {(() => {
                          // la a doua cantarire tara e cea care se trece, deci aratam ultima stiuta
                          if (t.brut == null) return null;
                          const ut = ultimaTaraPentru(t.nr_masina, t.id);
                          if (!ut) return null;
                          return (
                            <div style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 6, padding: "5px 8px", marginBottom: 8, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                              <span style={{ fontSize: 10, color: "#8d6e63" }}>Ultima tară:</span>
                              <strong style={{ fontSize: 13, color: "#e65100", fontFamily: "monospace" }}>{fmt(ut.tara)}</strong>
                              <span style={{ fontSize: 9, color: "#aaa" }}>TC {ut.nr} · {ut.data}</span>
                              <button onClick={() => aplicaLaCamp(() => setTicTaraInput((p) => ({ ...p, [t.id]: String(ut.tara) })))} title="Pune această valoare la cântărire" style={{ marginLeft: "auto", padding: "2px 8px", background: "#e65100", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 10, fontWeight: 700 }}>pune</button>
                            </div>
                          );
                        })()}
                        <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                          {scalePort && <button onClick={() => aplicaLaCamp(() => useScaleWeight((v) => setTicTaraInput((p) => ({ ...p, [t.id]: v }))))} style={{ flex: 1, padding: "5px", background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 5, cursor: "pointer", fontSize: 11, color: G, fontWeight: 600 }}>⚖️ Din cântar</button>}
                          {!scalePort && cantarLive && <button onClick={() => aplicaLaCamp(() => useLiveWeight((v) => setTicTaraInput((p) => ({ ...p, [t.id]: v }))))} title={cantarLive.fresh ? "Preia greutatea de la cântarul din birou" : "Fără semnal de la cântar — apasă pentru detalii"} style={{ flex: 1, padding: "5px", background: cantarLive.fresh ? "#e3f2fd" : "#eceff1", border: `1px solid ${cantarLive.fresh ? "#90caf9" : "#cfd8dc"}`, borderRadius: 5, cursor: "pointer", fontSize: 11, color: cantarLive.fresh ? "#1565c0" : "#78909c", fontWeight: 600 }}>{cantarLive.fresh ? "📡 Live birou" : "📡 Live birou (fără semnal)"}</button>}
                        </div>
                        {(() => {
                          const v2 = parseSuma(ticTaraInput[t.id]);
                          if (!v2 || v2 <= 0) return null;
                          const brutV = t.brut != null ? parseSuma(t.brut) : v2;
                          const taraV = t.brut != null ? v2 : parseSuma(t.tara);
                          if (brutV <= taraV) return <div style={{ textAlign: "center", marginBottom: 8, fontSize: 11, color: "#c62828", fontWeight: 600 }}>⚠️ Brut trebuie să fie mai mare decât Tara</div>;
                          return <div style={{ textAlign: "center", marginBottom: 8, fontSize: 14, color: G, fontWeight: 700, fontFamily: "monospace" }}>NET = {fmt(Math.round((brutV - taraV) * 100) / 100)} kg</div>;
                        })()}
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => inchideTichet(t)} style={{ flex: 1, padding: "9px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>✔ Închide tichet</button>
                          <button onClick={() => setTicEdit({ id: t.id, status: t.status, tip: t.tip, nr_tichet: t.nr_tichet, data: t.data || "", partener: t.partener || "", transportator: t.transportator || "", transportator_cui: t.transportator_cui || "", nr_masina: t.nr_masina || "", sofer: t.sofer || "", material: t.material || "", brut: t.brut != null ? String(t.brut) : "", tara: t.tara != null ? String(t.tara) : "", factura: t.factura || "", aviz: t.aviz || "", brut_la: t.brut_la || "", tara_la: t.tara_la || "", ora_intrare: t.ora_intrare || "", ora_iesire: t.ora_iesire || "" })} title="Editează tichetul" style={{ padding: "9px 11px", background: "#fff8e1", color: "#e65100", border: "1px solid #ffd54f", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>✏️</button>
                          <button onClick={() => delTichet(t)} style={{ padding: "9px 11px", background: "#fff", color: "#e53935", border: "1px solid #ef9a9a", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {ticSubTab === "gol" && (
                <div>
                  {goale.length === 0 && <div style={{ color: "#999", fontSize: 13, padding: "40px 0", textAlign: "center" }}>Niciun tichet rezervat.<br /><span style={{ fontSize: 11 }}>Folosește „📝 + Tichet gol" ca să rezervi un număr fără date, de completat mai târziu.</span></div>}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {goale.map((t) => (
                      <div key={t.id} style={{ width: 260, background: "#fff", border: "1px solid #e0e0e0", borderLeft: "4px solid #9e9e9e", borderRadius: 10, padding: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                          <span style={{ fontWeight: 700, fontSize: 14 }}>TC #{t.nr_tichet}</span>
                          <span style={{ fontSize: 10, color: "#999" }}>{t.tip === "Intrare" ? "▼ Intrare" : "▲ Ieșire"} • {t.data} {t.ora_intrare}</span>
                        </div>
                        <div style={{ fontSize: 11, color: "#999", marginBottom: 12 }}>Rezervat de {t.operator || "—"} — fără date completate încă.</div>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => setTicEdit({ id: t.id, status: t.status, tip: t.tip, nr_tichet: t.nr_tichet, data: t.data || "", partener: t.partener || "", transportator: t.transportator || "", transportator_cui: t.transportator_cui || "", nr_masina: t.nr_masina || "", sofer: t.sofer || "", material: t.material || "", brut: t.brut != null ? String(t.brut) : "", tara: t.tara != null ? String(t.tara) : "", factura: t.factura || "", aviz: t.aviz || "", brut_la: t.brut_la || "", tara_la: t.tara_la || "", ora_intrare: t.ora_intrare || "", ora_iesire: t.ora_iesire || "" })} style={{ flex: 1, padding: "9px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>✏️ Completează</button>
                          <button onClick={() => delTichet(t)} style={{ padding: "9px 11px", background: "#fff", color: "#e53935", border: "1px solid #ef9a9a", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {ticSubTab === "registru" && (
                <div>
                  <div style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "center", flexWrap: "wrap" }}>
                    <select style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 5, fontSize: 12 }} value={ticLuna} onChange={(e) => { setTicLuna(e.target.value); setTicAzi(false); setTicDe(""); setTicPana(""); }}>
                      <option value="">Toate lunile</option>
                      {lunaOpts.map((l) => <option key={l} value={l}>{l}</option>)}
                    </select>
                    <button onClick={() => { setTicAzi((v) => !v); setTicLuna(""); setTicDe(""); setTicPana(""); }} style={{ padding: "6px 12px", border: `1px solid ${ticAzi ? G : "#ccc"}`, borderRadius: 5, background: ticAzi ? G : "#fff", color: ticAzi ? "#fff" : "#555", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>📅 Azi</button>
                    {/* Perioada: alegi "de la" si "pana la"; daca alegi doar "de la", se pune aceeasi zi si la "pana la" (o singura zi) */}
                    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#666" }}>
                      <span>de la</span>
                      <div style={{ width: 128 }}><DateInput value={ticDe} onChange={(v) => { setTicDe(v); if (v && !ticPana) setTicPana(v); setTicLuna(""); setTicAzi(false); }} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} /></div>
                      <span>până la</span>
                      <div style={{ width: 128 }}><DateInput value={ticPana} onChange={(v) => { setTicPana(v); if (v && !ticDe) setTicDe(v); setTicLuna(""); setTicAzi(false); }} style={{ border: "1px solid #ccc", padding: "5px 6px", fontSize: 12 }} /></div>
                    </div>
                    <FastInput style={{ padding: "6px 10px", border: "1px solid #ccc", borderRadius: 5, fontSize: 12, width: 220 }} value={ticFilter} onChange={(e) => setTicFilter(e.target.value)} placeholder="🔍 Caută furnizor / mașină / material..." />
                    {(ticLuna || ticAzi || ticFilter || ticDe || ticPana) && <button onClick={() => { setTicLuna(""); setTicAzi(false); setTicFilter(""); setTicDe(""); setTicPana(""); }} style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: 5, background: "#fff", cursor: "pointer", fontSize: 11 }}>↺ Reset</button>}
                    <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                      <SC label="Tichete" value={String(filtrate.length)} c={G} bg="#e8f5e9" />
                      <SC label="Total NET" value={fmt(totNet) + " kg"} c="#e65100" bg="#fff3e0" />
                    </div>
                  </div>
                  <div style={TBL}>
                    <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 12 }}>
                      <thead><tr>{["Nr.", "Data", "Ore", "Status", "Tip", "Furnizor", "Mașină", "Șofer", "Material", "Brut", "Tara", "NET (kg)", "Operator", "🖨️", "📤", "📋", "✏️", ""].map((h, i) => <th key={i} style={th({ background: G })} title={h === "📤" ? "Trimite către WiseWeee" : h === "📋" ? "Copiază într-un tichet nou" : undefined}>{h}</th>)}</tr></thead>
                      <tbody>
                        {filtrate.map((t, idx) => (
                          <tr key={t.id} style={{ background: t.status === "gol" ? "#fff8e1" : t.status === "deschis" ? "#fffde7" : idx % 2 === 0 ? "#fff" : "#f8fbf9" }}>
                            <td style={td({ textAlign: "center", fontWeight: 700, color: G })}>{t.serie} {t.nr_tichet}</td>
                            <td style={td({ textAlign: "center" })}>{t.data}</td>
                            <td style={td({ textAlign: "center", fontSize: 10, color: "#888" })}>{t.status === "gol" || t.status === "deschis" ? t.ora_intrare : `${t.ora_intrare}–${t.ora_iesire}`}</td>
                            <td style={td({ textAlign: "center", fontWeight: 700, fontSize: 10, color: t.status === "gol" || t.status === "deschis" ? "#e65100" : G, background: t.status === "gol" || t.status === "deschis" ? "#fff3e0" : "#e8f5e9" })}>{t.status === "gol" ? "📝 Rezervat" : t.status === "deschis" ? "⏳ Deschis" : "✅ Închis"}</td>
                            <td style={td({ textAlign: "center", fontWeight: 700, color: t.tip === "Intrare" ? G : "#bf360c", background: t.tip === "Intrare" ? "#e8f5e9" : "#fbe9e7" })}>{t.tip === "Intrare" ? "▼ IN" : "▲ OUT"}</td>
                            <td style={td({ fontWeight: 600 })}>{t.partener}</td>
                            <td style={td({ textAlign: "center", fontFamily: "monospace" })}>{t.nr_masina}</td>
                            <td style={td()}>{t.sofer || "—"}</td>
                            <td style={td()}>{t.material || "—"}</td>
                            <td style={td({ textAlign: "right" })}>{fmt(t.brut)}</td>
                            <td style={td({ textAlign: "right" })}>{fmt(t.tara)}</td>
                            <td style={td({ textAlign: "right", fontWeight: 700, background: "#fff8e1", color: "#e65100" })}>{fmt(t.net)}</td>
                            <td style={td({ textAlign: "center", fontSize: 10 })}>{t.operator || "—"}</td>
                            <td style={td({ textAlign: "center", padding: 2, whiteSpace: "nowrap" })}><button onClick={() => printTichet(t)} style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 4, cursor: "pointer", color: "#1565c0", fontSize: 11, fontWeight: 700, padding: "2px 8px" }} title="Printează aici">🖨️</button> <button onClick={() => trimiteLaPrint(t)} style={{ background: "#ede7f6", border: "1px solid #b39ddb", borderRadius: 4, cursor: "pointer", color: "#6a1b9a", fontSize: 11, fontWeight: 700, padding: "2px 6px" }} title="Trimite la imprimanta de la birou">📡🖨️</button></td>
                            <td style={td({ textAlign: "center", padding: 2 })}>{t.status === "gol" || t.status === "deschis" ? "—" : wwSent[t.id] ? <span style={{ color: G, fontSize: 15 }} title="Trimis">✓</span> : <button onClick={() => trimiteWiseWeee({ id: t.id, furn: t.partener, nr_doc: t.aviz, produs: t.material, cant: t.net, data: t.data, tichet_id: String(t.id) })} title="Trimite spre WiseWeee" style={{ background: "#fff3e0", border: "1px solid #ffb74d", borderRadius: 4, cursor: "pointer", fontSize: 13, padding: "2px 5px" }}>📤</button>}</td>
                            <td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => copiazaTichet(t)} title="Copiază într-un tichet nou" style={{ background: "#e8f5e9", border: `1px solid ${G}`, borderRadius: 4, cursor: "pointer", color: G, fontSize: 11, fontWeight: 700, padding: "2px 8px" }}>📋</button></td>
                            <td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => setTicEdit({ id: t.id, status: t.status, tip: t.tip, nr_tichet: t.nr_tichet, data: t.data || "", partener: t.partener || "", transportator: t.transportator || "", transportator_cui: t.transportator_cui || "", nr_masina: t.nr_masina || "", sofer: t.sofer || "", material: t.material || "", brut: t.brut != null ? String(t.brut) : "", tara: t.tara != null ? String(t.tara) : "", factura: t.factura || "", aviz: t.aviz || "", brut_la: t.brut_la || "", tara_la: t.tara_la || "", ora_intrare: t.ora_intrare || "", ora_iesire: t.ora_iesire || "" })} style={{ background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 4, cursor: "pointer", color: "#e65100", fontSize: 11, fontWeight: 700, padding: "2px 8px" }} title="Editează tichetul">✏️</button></td>
                            <td style={td({ textAlign: "center", padding: 2 })}><button onClick={() => delTichet(t)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        ))}
                        {filtrate.length === 0 && <tr><td colSpan={18} style={{ padding: 20, textAlign: "center", color: "#999", fontSize: 12 }}>Niciun tichet {ticLuna || ticAzi || ticFilter || ticDe || ticPana ? "pentru filtrele alese" : "încă"}.</td></tr>}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {tab === "stoc" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
              <SC label="Produse în stoc" value={randuriStoc.filter((r) => r.cant > 0).length + " tipuri"} c={G} bg="#e8f5e9" />
              {stocLuna && <SC label="Stoc din luni anterioare" value={fmt(totPrecKg) + " kg"} c="#e65100" bg="#fff3e0" />}
              <SC label={stocLuna ? "Stoc la sfârșit de lună" : "Total Cantitate"} value={fmt(totStocKg) + " kg"} c="#1565c0" bg="#e3f2fd" />
              <SC label="Valoare estimată" value={fmt(totStocVal) + " lei"} c="#6a1b9a" bg="#f3e5f5" />
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <select value={stocLuna} onChange={(e) => setStocLuna(e.target.value)} title="Stocul pe luna aleasă; cel din lunile anterioare apare într-o coloană separată" style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 8px", fontSize: 12, fontWeight: 600 }}>
                  <option value="">📅 Toate lunile (de la 01.11.2026)</option>
                  {[...luniStoc].reverse().map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
                <FastInput value={stocFilter} onChange={(e) => setStocFilter(e.target.value)} placeholder="🔍 Caută..." style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, width: 160 }} />
                <button onClick={() => setShowMisc((p) => !p)} style={{ padding: "6px 12px", background: showMisc ? "#1565c0" : "#e3f2fd", color: showMisc ? "#fff" : "#1565c0", border: "1px solid #90caf9", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{showMisc ? "📊 Stoc" : "📋 Mișcări"}</button>
              </div>
            </div>
            {!showMisc && (
              <div style={TBL}>
                <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
                  <thead><tr><th style={th({ width: 28 })}>#</th><th style={th({ textAlign: "center", minWidth: 190 })}>Produs</th><th style={th({ textAlign: "center", width: 90 })}>Cod HG 856</th><th style={{ ...th({ textAlign: "center", width: 120 }), background: "#e65100" }} title="Ce a rămas din lunile anterioare (de la 01.11.2026)">Stoc luni anterioare</th><th style={th({ textAlign: "center", width: 105 })} title="Achiziții (persoane juridice)">{stocLuna ? "Intrat PJ în lună" : "Intrat PJ"} (kg)</th><th style={th({ textAlign: "center", width: 105 })} title="Borderouri din Registru (persoane fizice)">{stocLuna ? "Intrat PF în lună" : "Intrat PF"} (kg)</th><th style={th({ textAlign: "center", width: 105 })} title="Marfa revândută (Vânzări) și ieșirile manuale">{stocLuna ? "Revândut în lună (kg)" : "Revândut (kg)"}</th><th style={{ ...th({ textAlign: "center", width: 125 }), background: "#1565c0" }} title="Marfa alocată către OTR-uri (CNREE, RLG): iese din stoc, dar nu e vânzare">{stocLuna ? "Alocat OTR în lună (kg)" : "Alocat OTR (kg)"}</th><th style={{ ...th({ textAlign: "center", width: 115 }), background: "#0d4a2a" }}>{stocLuna && stocLuna !== monthOf(today()) ? "Stoc la sfârșit de lună" : "Stoc Curent"}</th><th style={th({ textAlign: "center", width: 100 })}>Preț Mediu</th><th style={{ ...th({ textAlign: "center", width: 115 }), background: "#6a1b9a" }}>Val. Stoc (lei)</th><th style={th({ textAlign: "center", width: 95 })}>Ultima misc.</th></tr></thead>
                  <tbody>
                    {stocFilt.length === 0 && <tr><td colSpan={12} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Niciun produs pentru luna aleasă.</td></tr>}
                    {stocFilt.map((r, i) => { const vs = Math.max(0, r.cant) * r.pm; const alert = r.cant <= 0; const rowBg = alert ? "#fff8f8" : i % 2 === 0 ? "#fff" : "#f8fbf9"; return (<tr key={i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td><td style={td({ background: rowBg, fontWeight: 600, color: alert ? "#c62828" : G })}>{alert && "⚠️ "}{r.produs}</td><td style={td({ background: rowBg, textAlign: "center", fontFamily: "monospace", fontSize: 11 })}>{r.cod}</td><td style={td({ background: "#fff3e0", textAlign: "right", color: r.prec < 0 ? "#c62828" : "#e65100", fontWeight: 600 })}>{fmt(r.prec)}</td><td style={td({ background: "#e8f5e9", textAlign: "right", color: G, fontWeight: 600 })}>{fmt(r.intrariPJ)}</td><td style={td({ background: "#e3f2fd", textAlign: "right", color: "#1565c0", fontWeight: 600 })}>{fmt(r.intrariPF)}</td><td style={td({ background: "#ffebee", textAlign: "right", color: "#c62828", fontWeight: 600 })}>{fmt(r.iesiriLuna - r.alocOtr)}</td><td style={td({ background: "#e3f2fd", textAlign: "right", color: "#1565c0", fontWeight: 600 })}>{fmt(r.alocOtr)}{r.alocDet && <div style={{ fontSize: 9, fontWeight: 400, color: "#5c7a99" }}>{r.alocDet}</div>}</td><td style={td({ background: alert ? "#ffcdd2" : "#d4edda", textAlign: "right", fontWeight: 700, fontSize: 13, color: alert ? "#c62828" : "#0d4a2a" })}>{fmt(Math.max(0, r.cant))}</td><td style={td({ background: rowBg, textAlign: "right" })}>{fmt(r.pm, 4)}</td><td style={td({ background: "#f3e5f5", textAlign: "right", fontWeight: 700, color: "#6a1b9a" })}>{fmt(vs)}</td><td style={td({ background: rowBg, textAlign: "center", fontSize: 11, color: "#888" })}>{r.data}</td></tr>); })}
                  </tbody>
                  <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={3} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(totPrecKg)}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(randuriStoc.reduce((s, r) => s + r.intrariPJ, 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(randuriStoc.reduce((s, r) => s + r.intrariPF, 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(randuriStoc.reduce((s, r) => s + r.iesiriLuna - r.alocOtr, 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(randuriStoc.reduce((s, r) => s + r.alocOtr, 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(totStocKg)}</td><td></td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(totStocVal)}</td><td></td></tr></tfoot>
                </table>
                <div style={{ marginTop: 10, background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 6, padding: "8px 12px", fontSize: 11, color: G }}>💡 <strong>Actualizare automată:</strong> Achizițiile + Borderourile = intrări ⬆️ &nbsp;|&nbsp; Vânzările = ieșiri ⬇️<br/>Stocurile pornesc de la <strong>01.11.2026</strong> (tot ce e mai vechi nu se ia în calcul). Achizițiile și vânzările <strong>fără Nr. doc.</strong> nu intră în stoc.</div>
              </div>
            )}
            {showMisc && (
              <div>
                <div style={{ background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 8, padding: 12, marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, color: G, fontSize: 12, marginBottom: 8 }}>+ Adaugă mișcare manuală</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end" }}>
                    <div><label style={LSt}>Data</label><FastInput value={newM.data} onChange={(e) => setNewM((p) => ({ ...p, data: e.target.value }))} style={{ ...IFS, width: 90 }} /></div>
                    <div><label style={LSt}>Tip</label><select value={newM.tip} onChange={(e) => setNewM((p) => ({ ...p, tip: e.target.value }))} style={{ ...IFS, width: 130, color: newM.tip === "intrare" ? G : newM.tip === "alocare" ? "#1565c0" : "#c62828", fontWeight: 700 }}><option value="intrare">⬆ Intrare</option><option value="iesire">⬇ Ieșire</option><option value="alocare">🏛 Alocare către OTR</option></select></div>
                    {newM.tip === "alocare" && <div><label style={LSt}>OTR</label><select value={newM.otr || "CNREE"} onChange={(e) => setNewM((p) => ({ ...p, otr: e.target.value }))} style={{ ...IFS, width: 80, fontWeight: 700, color: "#1565c0" }}><option value="CNREE">CNREE</option><option value="RLG">RLG</option></select></div>}
                    <div style={{ flex: "0 0 180px" }}><label style={LSt}>Produs</label><ACStrict value={newM.produs} options={PRODUSE_DYN} style={IFS} onChange={(v) => { const fd = produseList.find((p) => p.den === v); setNewM((p) => ({ ...p, produs: v, cod: fd?.cod || "" })); }} /></div>
                    <div><label style={LSt}>Cant.(kg)</label><FastInput type="text" inputMode="decimal" value={newM.cant} onChange={(e) => setNewM((p) => ({ ...p, cant: e.target.value }))} style={{ ...IFS, width: 80, textAlign: "right" }} /></div>
                    <div><label style={LSt}>Preț/kg</label><FastInput type="text" inputMode="decimal" value={newM.pu} onChange={(e) => setNewM((p) => ({ ...p, pu: e.target.value }))} style={{ ...IFS, width: 72, textAlign: "right" }} /></div>
                    <div style={{ flex: 1, minWidth: 120 }}><label style={LSt}>Sursă</label><FastInput value={newM.sursa} onChange={(e) => setNewM((p) => ({ ...p, sursa: e.target.value }))} style={IFS} placeholder="Ajustare stoc..." /></div>
                    <button onClick={addManMisc} style={{ padding: "5px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600, marginBottom: 1 }}>+ Adaugă</button>
                  </div>
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
                    <thead><tr><th style={th({ width: 28 })}>#</th><th style={th({ width: 82 })}>Data</th><th style={th({ width: 72 })}>Tip</th><th style={th({ minWidth: 170 })}>Produs</th><th style={th({ width: 78 })}>Cod</th><th style={th({ width: 80 })}>Cant.(kg)</th><th style={th({ width: 78 })}>Preț/kg</th><th style={th({ width: 80 })}>Valoare</th><th style={th({ minWidth: 150 })}>Sursă</th><th style={th({ width: 28 })}></th></tr></thead>
                    <tbody>{[...miscariLuna].reverse().map((r, i) => { const v = (parseSuma(r.cant) || 0) * (parseSuma(r.pu) || 0); const isIn = r.tip === "intrare"; const isCol = String(r.id).startsWith("col-"); const isBord = String(r.id).startsWith("bord-"); const isLiv = String(r.id).startsWith("liv-"); const isMan = String(r.id).startsWith("man-"); const rowBg = isCol ? "#f0fff4" : isBord ? "#fffde7" : isLiv ? "#fff5f5" : "#f0f4ff"; const badge = isCol ? { bg: "#c6efce", c: G, l: "🚛" } : isBord ? { bg: "#fff2cc", c: "#e65100", l: "📄" } : isLiv ? { bg: "#fce4d6", c: "#c62828", l: "📤" } : { bg: "#e3f2fd", c: "#1565c0", l: "✏️" }; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{miscariLuna.length - i}</td><td style={td({ background: rowBg, textAlign: "center", fontSize: 11 })}>{r.data}</td><td style={td({ background: isIn ? "#e8f5e9" : "#ffebee", textAlign: "center", fontWeight: 700, color: isIn ? G : "#c62828" })}>{isIn ? "⬆" : "⬇"} {isIn ? "Intrare" : "Ieșire"}</td><td style={td({ background: rowBg, fontSize: 11 })}>{r.produs}</td><td style={td({ background: rowBg, textAlign: "center", fontFamily: "monospace", fontSize: 11 })}>{r.cod}</td><td style={td({ background: rowBg, textAlign: "right", fontWeight: 600, color: isIn ? G : "#c62828" })}>{isIn ? "+" : "-"}{fmt(r.cant)}</td><td style={td({ background: rowBg, textAlign: "right" })}>{fmt(r.pu, 4)}</td><td style={td({ background: rowBg, textAlign: "right", fontWeight: 600 })}>{fmt(v)}</td><td style={td({ background: rowBg, fontSize: 11 })}><span style={{ background: badge.bg, color: badge.c, borderRadius: 4, padding: "1px 5px", fontSize: 10, fontWeight: 700, marginRight: 5 }}>{badge.l}</span>{r.sursa}</td><td style={td({ textAlign: "center", padding: 3 })}>{isMan ? <button onClick={() => delManMisc(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button> : <span style={{ color: "#ccc", fontSize: 11 }} title="Modifică din sursa originală">🔒</span>}</td></tr>); })}</tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══ SALARIATI ══ */}
        {tab === "salariati" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total Salarii Nete" value={fmt(salRows.reduce((s, r) => s + (parseSuma(r.net) || 0), 0)) + " lei"} c={G} bg="#e8f5e9" />
              <SC label="Total Taxe Stat" value={fmt(salRows.reduce((s, r) => s + (parseSuma(r.taxe) || 0), 0)) + " lei"} c="#c62828" bg="#ffebee" />
              <SC label="Total Cost Brut" value={fmt(salRows.reduce((s, r) => s + (parseSuma(r.net) || 0) + (parseSuma(r.taxe) || 0), 0)) + " lei"} c="#1565c0" bg="#e3f2fd" />
            </div>
            <div style={{ overflowX: "auto", marginBottom: 12 }}>
              <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
                <thead><tr><th style={th({ width: 28 })}>#</th><th style={th({ textAlign: "center", width: 115 })}>Nume</th><th style={th({ textAlign: "center", width: 105 })}>Funcție</th><th style={th({ textAlign: "center", width: 100 })}>Salariu Net</th><th style={th({ textAlign: "center", width: 92 })}>Taxe Stat</th><th style={th({ textAlign: "center", width: 92 })}>Cost Brut</th><th style={th({ textAlign: "center", width: 72 })}>Zile CO</th><th style={th({ textAlign: "center", width: 72 })}>Efectuate</th><th style={th({ textAlign: "center", width: 72 })}>Rămase</th><th style={th({ textAlign: "center", width: 82 })}>Concedii</th><th style={th({ width: 28 })}></th></tr></thead>
                <tbody>{salRows.map((r, i) => { const brut = (parseSuma(r.net) || 0) + (parseSuma(r.taxe) || 0); const ramase = (parseInt(r.co) || 0) - (parseInt(r.ef) || 0); const rowBg = i % 2 === 0 ? "#fff" : "#f8fbf9"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#888", fontSize: 11, background: "#f5f5f5" })}>{i + 1}</td><td style={td({ background: rowBg, fontWeight: 600 })}><FastInput style={inp({ textAlign: "center", fontWeight: 600 })} value={r.nume || ""} onChange={(e) => updSAL(i, "nume", e.target.value)} /></td><td style={td({ background: "#fffde7" })}><FastInput style={inp({ textAlign: "center" })} value={r.functie || ""} onChange={(e) => updSAL(i, "functie", e.target.value)} /></td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.net || ""} onChange={(e) => updSAL(i, "net", e.target.value)} /></td><td style={td({ background: "#ffebee" })}><FastInput style={inpNum({ textAlign: "right", color: "#c62828" })} type="text" inputMode="decimal" value={r.taxe || ""} onChange={(e) => updSAL(i, "taxe", e.target.value)} /></td><td style={td({ textAlign: "right", background: "#e3f2fd", fontWeight: 600, color: "#1565c0" })}>{fmt(brut)}</td><td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "center" })} type="number" value={r.co || ""} onChange={(e) => updSAL(i, "co", e.target.value)} /></td><td style={td({ textAlign: "center", background: "#fff8e1", color: "#e65100", fontWeight: 600 })}>{r.ef}</td><td style={td({ textAlign: "center", background: ramase < 5 ? "#ffebee" : "#e8f5e9", color: ramase < 5 ? "#c62828" : G, fontWeight: 700 })}>{ramase}</td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => setSelSal(selSal === i ? null : i)} style={{ background: selSal === i ? G : "#e8f5e9", color: selSal === i ? "#fff" : G, border: `1px solid ${G}`, borderRadius: 4, padding: "2px 7px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>{(r.conc || []).length > 0 ? `${r.conc.length} per.` : "+ Add"}</button></td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delSAL(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>); })}</tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={3} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(salRows.reduce((s, r) => s + (parseSuma(r.net) || 0), 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(salRows.reduce((s, r) => s + (parseSuma(r.taxe) || 0), 0))}</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(salRows.reduce((s, r) => s + (parseSuma(r.net) || 0) + (parseSuma(r.taxe) || 0), 0))}</td><td colSpan={5}></td></tr></tfoot>
              </table>
            </div>
            {selSal !== null && salRows[selSal] && (
              <div style={{ background: "#f9f9f9", border: "1px solid #ccc", borderRadius: 8, padding: 12, marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: G, marginBottom: 8 }}>📅 Concedii — {salRows[selSal].nume}</div>
                {(salRows[selSal].conc || []).length > 0 ? (<table style={{ borderCollapse: "collapse", marginBottom: 10, maxWidth: 300 }}><thead><tr><th style={th({ width: 100 })}>Lună</th><th style={th({ width: 90 })}>Zile</th><th style={th({ width: 36 })}></th></tr></thead><tbody>{(salRows[selSal].conc || []).map((c, ci) => (<tr key={ci}><td style={td({ textAlign: "center", background: "#e8f5e9" })}>{LUNI[c.luna]}</td><td style={td({ textAlign: "center", fontWeight: 600 })}>{c.zile} zile</td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delConc(selSal, ci)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>))}</tbody></table>) : <div style={{ color: "#aaa", fontSize: 12, marginBottom: 8 }}>Nicio perioadă înregistrată.</div>}
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>Adaugă:</span>
                  <select style={{ border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px", fontSize: 12 }} value={concF.luna} onChange={(e) => setConcF((f) => ({ ...f, luna: parseInt(e.target.value) }))}>{LUNI.map((l, li) => <option key={li} value={li}>{l}</option>)}</select>
                  <FastInput type="number" min={1} max={30} value={concF.zile} onChange={(e) => setConcF((f) => ({ ...f, zile: e.target.value }))} style={{ width: 50, border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px", fontSize: 12, textAlign: "center" }} />
                  <span style={{ fontSize: 12 }}>zile</span>
                  <button onClick={() => addConc(selSal)} style={{ background: G, color: "#fff", border: "none", borderRadius: 4, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>✓ Adaugă</button>
                </div>
              </div>
            )}
            <AddBtn onClick={addSAL} label="+ Adaugă angajat" />
          </div>
        )}

        {/* ══ CALCULATOR ══ */}
        {tab === "calculator" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 6, padding: "8px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: G }}>💰 Cost alocat (lei):</label>
                <FastInput type="text" inputMode="decimal" value={costAl} onChange={(e) => updCost(e.target.value)} style={{ width: 110, padding: "4px 8px", borderRadius: 4, border: "1px solid #a5d6a7", fontSize: 14, fontWeight: 700, textAlign: "right", color: G }} />
              </div>
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead><tr><th style={th({ width: 28 })}>#</th><th style={th({})}>Material</th><th style={th()}>Cost Alocat</th><th style={th()}>Preț Ach.(lei/kg)</th><th style={th()}>Preț Vânz.(lei/kg)</th><th style={{ ...th(), background: "#155a35" }}>Marjă</th><th style={{ ...th(), background: "#0d4a2a" }}>Cantitate(kg)</th><th style={th({ width: 28 })}></th></tr></thead>
                <tbody>{calRows.map((r, i) => (<tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#f9fbf9" }}><td style={td({ textAlign: "center", color: "#999" })}>{i + 1}</td><td style={td()}><FastInput style={inp()} value={r.material} onChange={(e) => updCal(i, "material", e.target.value)} /></td><td style={td()}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.cost} onChange={(e) => updCal(i, "cost", e.target.value)} /></td><td style={td()}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.pa} onChange={(e) => updCal(i, "pa", e.target.value)} /></td><td style={td()}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.pv} onChange={(e) => updCal(i, "pv", e.target.value)} /></td><td style={td({ textAlign: "right", background: "#e8f5e9", color: r.marja > 0 ? G : "#c62828", fontWeight: 600 })}>{r.marja !== 0 ? fmt(r.marja) : "—"}</td><td style={td({ textAlign: "right", background: "#d4edda", fontWeight: 700, color: "#0d4a2a" })}>{r.cant > 0 ? fmt(r.cant) : "—"}</td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => setCalRows((p) => p.filter((_, j) => j !== i))} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td></tr>))}</tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={8} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(calRows.reduce((s, r) => s + (parseSuma(r.cant) || 0), 0))} kg</td><td></td></tr></tfoot>
              </table>
            </div>
            <AddBtn onClick={() => setCalRows((p) => [...p, calcRow({ material: "", pa: "", pv: "" }, parseSuma(costAl) || 0)])} label="+ Adaugă material" />
          </div>
        )}

        {/* ══ DATORII ══ */}
        {tab === "datorii" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
              <SC label="Total Datorii" value={fmt(totDatAll) + " lei"} c="#c62828" bg="#ffebee" />
              <SC label="⏳ Neachitat" value={fmt(totDatNeachitat) + " lei"} c="#c62828" bg="#ffebee" />
              <SC label="✅ Achitat" value={fmt(totDatAchitat) + " lei"} c={G} bg="#e8f5e9" />
              {numeUnici.map((n) => { const tot = datRows.filter((r) => r.nume === n).reduce((s, r) => s + (parseSuma(r.suma) || 0), 0); return <SC key={n} label={n} value={fmt(tot) + " lei"} c="#e65100" bg="#fff3e0" />; })}
              <div style={{ marginLeft: "auto", display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                <select value={datAchitat} onChange={(e) => setDatAchitat(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12 }}>
                  <option value="">💰 Toate</option>
                  <option value="Da">✅ Achitate</option>
                  <option value="Parțial">🟡 Parțial</option>
                  <option value="Nu">⏳ Neachitate</option>
                </select>
                <select value={datFilter} onChange={(e) => setDatFilter(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, minWidth: 110 }}><option value="">Toți</option>{numeUnici.map((n) => <option key={n} value={n}>{n}</option>)}</select>
                {(datFilter || datAchitat) && <button onClick={() => { setDatFilter(""); setDatAchitat(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }}>✕</button>}
                <button onClick={addDAT} style={{ padding: "6px 14px", background: "#c62828", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Adaugă</button>
              </div>
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 680 }}>
                <colgroup><col style={{ width: 28 }} /><col style={{ width: 110 }} /><col style={{ width: 120 }} /><col style={{ width: 95 }} /><col /><col style={{ width: 75 }} /><col style={{ width: 100 }} /><col style={{ width: 105 }} /><col style={{ width: 30 }} /></colgroup>
                <thead><tr style={{ background: "#c62828" }}><th style={th({ background: "#b71c1c" })}></th><th style={th({ background: "#c62828", textAlign: "center" })}>Data</th><th style={th({ background: "#c62828", textAlign: "center" })}>Nume</th><th style={th({ background: "#c62828", textAlign: "center" })}>Total (lei)</th><th style={th({ background: "#c62828", textAlign: "center" })}>Detalii</th><th style={th({ background: "#c62828", textAlign: "center" })}>Achitat</th><th style={th({ background: "#c62828", textAlign: "center" })}>Achitat De</th><th style={th({ background: "#c62828", textAlign: "center" })}>Data Achitării</th><th style={th({ background: "#c62828" })}></th></tr></thead>
                <tbody>{filtDat.map((r, i) => { const oi = datRows.indexOf(r); const isPaid = r.ach === "Da"; const rowBg = isPaid ? (i % 2 === 0 ? "#f4faf5" : "#eaf6ec") : (i % 2 === 0 ? "#fff" : "#fff5f5"); const achBg = r.ach === "Da" ? "#e8f5e9" : r.ach === "Parțial" ? "#fff8e1" : r.ach === "Nu" ? "#ffebee" : "#fff"; return (<tr key={r.id || i} style={{ background: rowBg }}><td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td><td style={td({ background: rowBg })}><DateInput value={r.data || ""} onChange={(v) => updDAT(oi, "data", v)} /></td><td style={td({ background: isPaid ? rowBg : "#fff8e1", fontWeight: 600, textDecoration: isPaid ? "line-through" : "none", color: isPaid ? "#888" : "#222" })}><FastInput title={r.nume || undefined} style={inp({ textAlign: "center", fontWeight: 600 })} value={r.nume || ""} onChange={(e) => updDAT(oi, "nume", e.target.value)} placeholder="Nume..." /></td><td style={td({ background: isPaid ? rowBg : "#ffebee", textAlign: "right", fontWeight: 700, color: isPaid ? "#888" : "#c62828", textDecoration: isPaid ? "line-through" : "none" })}><FastInput style={inpNum({ textAlign: "right", fontWeight: 700, color: isPaid ? "#888" : "#c62828" })} value={r.suma || ""} onChange={(e) => updDAT(oi, "suma", e.target.value)} placeholder="0" /></td><td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={r.det}><FastInput title={r.det || undefined} style={inp({ textAlign: "center" })} value={r.det || ""} onChange={(e) => updDAT(oi, "det", e.target.value)} placeholder="Descriere..." /></td><td style={td({ background: achBg })}><select style={sel({ color: r.ach === "Da" ? G : r.ach === "Parțial" ? "#e65100" : r.ach === "Nu" ? "#c62828" : "#555", fontWeight: 700, textAlign: "center" })} value={r.ach || ""} onChange={(e) => { updDAT(oi, "ach", e.target.value); if (e.target.value === "Da" && !r.data_achitare) updDAT(oi, "data_achitare", today()); }}><option value=""></option><option>Da</option><option>Parțial</option><option>Nu</option></select></td><td style={td({ background: r.ach_de ? "#e8f5e9" : "#fff" })}><ACStrict value={r.ach_de || ""} options={achitatOptions} onChange={(v) => updDAT(oi, "ach_de", v)} placeholder="—" /></td><td style={td({ background: rowBg, textAlign: "center" })}><DateInput value={r.data_achitare || ""} onChange={(v) => updDAT(oi, "data_achitare", v)} /></td><td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delDAT(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 14 }}>✕</button></td></tr>); })}</tbody>
                <tfoot><tr style={{ background: "#c62828", color: "#fff" }}><td colSpan={3} style={{ padding: "7px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL {datFilter ? "— " + datFilter : ""}{datAchitat ? " — " + (datAchitat === "Da" ? "Achitate" : "Neachitate") : ""}</td><td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(totDat)} lei</td><td colSpan={5}></td></tr></tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ══ AVANSURI & DIVIDENDE ══ */}
        {tab === "avansuri" && (
          <div>
            {/* Trei secțiuni separate — altfel pagina devine un singur sul lung */}
            <div style={{ display: "flex", gap: 2, marginBottom: 14, borderBottom: "2px solid #e0e0e0", flexWrap: "wrap" }}>
              {[["avansuri", "💵 Avansuri & Dividende", "#6a1b9a"], ["casa", "💰 Bani aduși în casă", "#00838f"], ["registru", "📅 Registru de casă", "#00838f"]].map(([k, l, c]) => (
                <button key={k} onClick={() => setAvSubTab(k)} style={{ padding: "8px 18px", cursor: "pointer", border: "none", fontWeight: 700, fontSize: 12.5, marginBottom: -2, borderBottom: avSubTab === k ? `3px solid ${c}` : "3px solid transparent", background: avSubTab === k ? "#fafafa" : "transparent", color: avSubTab === k ? c : "#777" }}>
                  {l}{k === "casa" && <span style={{ marginLeft: 6, background: ramasInCasaTotal < 0 ? "#c62828" : "#00838f", color: "#fff", borderRadius: 10, padding: "1px 7px", fontSize: 10 }}>{fmt(ramasInCasaTotal)}</span>}
                </button>
              ))}
            </div>

            {avSubTab === "avansuri" && (<>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total Avansuri" value={fmt(totAvans) + " lei"} c="#e65100" bg="#fff3e0" />
              <SC label="Total Dividende" value={fmt(totDiv) + " lei"} c="#1565c0" bg="#e3f2fd" />
              <SC label="Total General" value={fmt(totAvans + totDiv) + " lei"} c="#6a1b9a" bg="#f3e5f5" />
              {persList.map((p) => { const tot = avRows.filter((r) => r.catre === p).reduce((s, r) => s + (parseSuma(r.suma) || 0), 0); return <SC key={p} label={"👤 " + p} value={fmt(tot) + " lei"} c={G} bg="#e8f5e9" />; })}
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", border: "1px solid #ccc", borderRadius: 6, overflow: "hidden" }}>
                {[["toate", "Toate"], ["avans", "Avansuri"], ["dividend", "Dividende"]].map(([v, l]) => (<button key={v} onClick={() => setAvTip(v)} style={{ padding: "5px 14px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: avTip === v ? G : "#f5f5f5", color: avTip === v ? "#fff" : "#555" }}>{l}</button>))}
              </div>
              <select value={avPers} onChange={(e) => setAvPers(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, minWidth: 120 }}><option value="">Toate persoanele</option>{persList.map((p) => <option key={p} value={p}>{p}</option>)}</select>
              {avPers && <button onClick={() => setAvPers("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }}>✕</button>}
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <button onClick={() => addAV("avans")} style={{ padding: "6px 14px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Avans</button>
                <button onClick={() => addAV("dividend")} style={{ padding: "6px 14px", background: "#1565c0", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Dividend</button>
              </div>
            </div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 960 }}>
                <colgroup><col style={{ width: 28 }} /><col style={{ width: 28 }} /><col style={{ width: 110 }} /><col style={{ width: 140 }} /><col style={{ width: 95 }} /><col style={{ width: 95 }} /><col style={{ width: 95 }} /><col style={{ width: 100 }} /><col style={{ width: 95 }} /><col style={{ width: 140 }} /><col style={{ width: 30 }} /></colgroup>
                <thead><tr style={{ background: G }}>
                  <th style={th({ background: "#155a35" })}></th>
                  <th style={th({ background: "#155a35" })}></th>
                  <th style={th({ textAlign: "center" })}>Data</th>
                  <th style={th({ textAlign: "center" })}>Către</th>
                  <th style={th({ textAlign: "center" })}>Avans (lei)</th>
                  <th style={th({ textAlign: "center" })}>Decontat</th>
                  <th style={th({ textAlign: "center" })}>Rest</th>
                  <th style={th({ textAlign: "center" })}>Status</th>
                  <th style={th({ textAlign: "center" })}>Tip</th>
                  <th style={th({ textAlign: "center" })}>Detalii</th>
                  <th style={th({})}></th>
                </tr></thead>
                <tbody>
                  {filtAv.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Nicio înregistrare.</td></tr>}
                  {filtAv.map((r, i) => {
                    const oi = avRows.indexOf(r);
                    const isDiv = r.tip === "dividend";
                    const sumaTot = parseSuma(r.suma) || 0;
                    const decont = r.decont || [];
                    const decontatTot = decont.reduce((s, d) => s + (parseSuma(d.suma) || 0), 0);
                    const rest = sumaTot - decontatTot;
                    const isExpanded = expandedAv === r.id;
                    let statusLbl, statusBg, statusColor;
                    if (sumaTot === 0) { statusLbl = "—"; statusBg = "#f5f5f5"; statusColor = "#888"; }
                    else if (rest === 0) { statusLbl = "✅ Închis"; statusBg = "#e8f5e9"; statusColor = G; }
                    else if (rest < 0) { statusLbl = "⚠️ Supra"; statusBg = "#ffebee"; statusColor = "#c62828"; }
                    else if (decontatTot === 0) { statusLbl = "⏳ Nedecontat"; statusBg = "#fff3e0"; statusColor = "#e65100"; }
                    else { statusLbl = "🟡 În decont"; statusBg = "#fff8e1"; statusColor = "#f57c00"; }
                    const rowBg = isDiv ? (i % 2 === 0 ? "#eff6ff" : "#dbeafe") : (i % 2 === 0 ? "#fff" : "#f9f9f9");
                    return (
                      <Fragment key={r.id || i}>
                        <tr style={{ background: rowBg }}>
                          <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                          <td style={td({ textAlign: "center", padding: 2 })}>
                            <button onClick={() => setExpandedAv(isExpanded ? null : r.id)} title={isExpanded ? "Ascunde deconturi" : "Vezi/Adaugă deconturi"} style={{ background: isExpanded ? G : "#e8f5e9", color: isExpanded ? "#fff" : G, border: `1px solid ${G}`, borderRadius: 4, padding: "2px 7px", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>{isExpanded ? "▼" : "▶"} {decont.length}</button>
                          </td>
                          <td style={td({ background: rowBg })}><DateInput value={r.data || ""} onChange={(v) => updAV(oi, "data", v)} /></td>
                          <td style={{ ...td({ background: rowBg, fontWeight: 600 }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.catre || undefined} style={inp({ textAlign: "center", fontWeight: 600 })} value={r.catre || ""} onChange={(e) => updAV(oi, "catre", e.target.value)} placeholder="—" /></td>
                          <td style={td({ background: rowBg, textAlign: "right", fontWeight: 700, color: isDiv ? "#1565c0" : "#e65100" })}><FastInput style={inp({ textAlign: "right", fontWeight: 700, color: isDiv ? "#1565c0" : "#e65100" })} value={r.suma || ""} onChange={(e) => updAV(oi, "suma", e.target.value)} placeholder="0" /></td>
                          <td style={td({ background: decontatTot > 0 ? "#e8f5e9" : rowBg, textAlign: "right", fontWeight: 700, color: decontatTot > 0 ? G : "#888" })}>{fmt(decontatTot)}</td>
                          <td style={td({ background: rest === 0 && sumaTot > 0 ? "#e8f5e9" : rest < 0 ? "#ffebee" : rest > 0 && sumaTot > 0 ? "#fff8e1" : rowBg, textAlign: "right", fontWeight: 700, color: rest === 0 && sumaTot > 0 ? G : rest < 0 ? "#c62828" : "#e65100" })}>{fmt(rest)}</td>
                          <td style={td({ background: statusBg, textAlign: "center", fontWeight: 700, color: statusColor, fontSize: 11 })}>{statusLbl}</td>
                          <td style={td({ background: isDiv ? "#dbeafe" : "#fff3e0", textAlign: "center" })}><select style={sel({ color: isDiv ? "#1565c0" : "#e65100", fontWeight: 700, textAlign: "center" })} value={r.tip || ""} onChange={(e) => updAV(oi, "tip", e.target.value)}><option value="avans">avans</option><option value="dividend">dividende</option></select></td>
                          <td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.det || undefined} style={inp({ textAlign: "center" })} value={r.det || ""} onChange={(e) => updAV(oi, "det", e.target.value)} placeholder="..." /></td>
                          <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delAV(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 14 }}>✕</button></td>
                        </tr>
                        {isExpanded && (
                          <tr>
                            <td colSpan={11} style={{ padding: 12, background: "#fafafa", borderTop: `2px solid ${G}`, borderBottom: `2px solid ${G}` }}>
                              <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                                  <div style={{ fontWeight: 700, color: G, fontSize: 13 }}>📋 Deconturi pentru avans {r.catre || "—"} ({fmt(sumaTot)} lei)</div>
                                  <button onClick={() => addDecontItem(r.id)} style={{ background: G, color: "#fff", border: "none", borderRadius: 5, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Adaugă Decont</button>
                                </div>
                                {decont.length === 0 ? (
                                  <div style={{ textAlign: "center", padding: 14, color: "#aaa", fontSize: 12 }}>Niciun decont încă. Click pe "+ Adaugă Decont" mai sus.</div>
                                ) : (
                                  <table style={{ borderCollapse: "collapse", width: "100%" }}>
                                    <colgroup><col style={{ width: 28 }} /><col style={{ width: 120 }} /><col style={{ width: 110 }} /><col style={{ width: 110 }} /><col /><col style={{ width: 30 }} /></colgroup>
                                    <thead><tr style={{ background: "#155a35" }}>
                                      <th style={th({ background: "#0d4a2a", textAlign: "center" })}>#</th>
                                      <th style={th({ background: "#155a35", textAlign: "center" })}>Data</th>
                                      <th style={th({ background: "#155a35", textAlign: "center" })}>Categorie</th>
                                      <th style={th({ background: "#155a35", textAlign: "center" })}>Sumă (lei)</th>
                                      <th style={th({ background: "#155a35", textAlign: "center" })}>Descriere</th>
                                      <th style={th({ background: "#0d4a2a" })}></th>
                                    </tr></thead>
                                    <tbody>
                                      {decont.map((d, di) => (
                                        <tr key={di} style={{ background: di % 2 === 0 ? "#fff" : "#f8fbf9" }}>
                                          <td style={td({ textAlign: "center", color: "#888", fontSize: 10, background: "#f5f5f5" })}>{di + 1}</td>
                                          <td style={td()}><DateInput value={d.data || ""} onChange={(v) => updDecontItem(r.id, di, "data", v)} /></td>
                                          <td style={td({ background: "#e8f5e9" })}>
                                            <select style={sel({ color: G, fontWeight: 600, textAlign: "center" })} value={d.cat || "Marfă"} onChange={(e) => updDecontItem(r.id, di, "cat", e.target.value)}>
                                              {DECONT_CAT.map((c) => <option key={c}>{c}</option>)}
                                            </select>
                                          </td>
                                          <td style={td({ textAlign: "right", background: "#fff8e1", fontWeight: 700, color: "#e65100" })}>
                                            <FastInput style={inp({ textAlign: "right", fontWeight: 700, color: "#e65100" })} value={d.suma || ""} onChange={(e) => updDecontItem(r.id, di, "suma", e.target.value)} placeholder="0" />
                                          </td>
                                          <td style={td()}><FastInput style={inp({ textAlign: "center" })} value={d.det || ""} onChange={(e) => updDecontItem(r.id, di, "det", e.target.value)} placeholder="Descriere..." /></td>
                                          <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delDecontItem(r.id, di)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                                        </tr>
                                      ))}
                                    </tbody>
                                    <tfoot>
                                      <tr style={{ background: "#e8f5e9" }}>
                                        <td colSpan={3} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12, color: G }}>TOTAL DECONTAT</td>
                                        <td style={{ padding: "6px 8px", textAlign: "right", fontWeight: 700, color: G, fontSize: 12 }}>{fmt(decontatTot)} lei</td>
                                        <td colSpan={2}></td>
                                      </tr>
                                      <tr style={{ background: rest === 0 ? "#e8f5e9" : rest < 0 ? "#ffebee" : "#fff8e1" }}>
                                        <td colSpan={3} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12, color: rest === 0 ? G : rest < 0 ? "#c62828" : "#e65100" }}>REST DE DECONTAT</td>
                                        <td style={{ padding: "6px 8px", textAlign: "right", fontWeight: 800, color: rest === 0 ? G : rest < 0 ? "#c62828" : "#e65100", fontSize: 13 }}>{fmt(rest)} lei</td>
                                        <td colSpan={2}></td>
                                      </tr>
                                    </tfoot>
                                  </table>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={4} style={{ padding: "7px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(filtAv.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0))} lei</td><td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(filtAv.reduce((s, r) => s + (r.decont || []).reduce((ss, d) => ss + (parseSuma(d.suma) || 0), 0), 0))}</td><td colSpan={5}></td></tr></tfoot>
              </table>
            </div>

            </>)}

            {avSubTab === "casa" && (<>
            {/* ── Bani aduși în casă ── */}
            <div style={{ marginTop: 26 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, gap: 10, flexWrap: "wrap" }}>
                <div style={{ fontWeight: 700, color: "#00838f", fontSize: 14 }}>💵 Bani aduși în casă</div>
                <button onClick={addBaniAdusi} style={{ padding: "6px 14px", background: "#00838f", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Bani aduși</button>
              </div>
              <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                <SC label="Total adus" value={fmt(totalAdusInCasa) + " lei"} c="#00695c" bg="#e0f2f1" />
                {platiVechiTotal > 0 && <SC label="Plăți anterioare" value={fmt(platiVechiTotal) + " lei"} c="#6a1b9a" bg="#f3e5f5" />}
                <SC label="Plătit din casă" value={fmt(cheltuitDinCasa) + " lei"} c="#bf360c" bg="#fce4d6" />
                <div style={{ position: "relative" }}>
                  <SC label="Rămas în casă" value={fmt(ramasInCasaTotal) + " lei"} c={ramasInCasaTotal < 0 ? "#c62828" : G} bg={ramasInCasaTotal < 0 ? "#ffebee" : "#e8f5e9"} />
                  {esteAdminIstoric && <span onClick={() => setAjCasa(ajCasa ? null : { sold: String(Math.round(ramasInCasaTotal * 100) / 100).replace(".", ","), motiv: "" })} style={{ position: "absolute", top: 2, right: 5, fontSize: 9, color: "rgba(0,0,0,0.18)", cursor: "pointer", userSelect: "none", padding: "0 3px" }}>✎</span>}
                </div>
              </div>
              {esteAdminIstoric && ajCasa && (
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", margin: "-4px 0 12px", padding: "8px 10px", background: "#fafafa", border: "1px dashed #cfd8dc", borderRadius: 8, fontSize: 12 }}>
                  <span style={{ color: "#78909c" }}>Sold casă:</span>
                  <FastInput style={{ width: 110, padding: "5px 8px", border: "1px solid #ccc", borderRadius: 5, textAlign: "right", fontWeight: 700 }} value={ajCasa.sold} onChange={(e) => setAjCasa((p) => ({ ...p, sold: e.target.value }))} />
                  <FastInput style={{ flex: 1, minWidth: 180, padding: "5px 8px", border: "1px solid #ccc", borderRadius: 5 }} value={ajCasa.motiv} onChange={(e) => setAjCasa((p) => ({ ...p, motiv: e.target.value }))} placeholder="Motiv (obligatoriu, apare în Registru de casă)" />
                  <button onClick={salveazaAjustareCasa} style={{ padding: "5px 12px", background: "#00838f", color: "#fff", border: "none", borderRadius: 5, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Salvează</button>
                  <button onClick={() => setAjCasa(null)} style={{ padding: "5px 10px", background: "#fff", border: "1px solid #ccc", borderRadius: 5, cursor: "pointer", fontSize: 12 }}>Anulează</button>
                </div>
              )}
              <div style={{ background: "#e0f7fa", border: "1px solid #80deea", borderRadius: 8, padding: "9px 12px", marginBottom: 12, fontSize: 12, color: "#00636b" }}>
                Banii se scad automat: bifează <strong>„Din casă"</strong> pe achiziția plătită din casă, în 🚛 Achiziții (sau pe borderoul din 📋 Registru PF).
                {platiVechiTotal > 0 && <> Cele <strong>{fmt(platiVechiTotal)} lei</strong> de la „Plăți anterioare" sunt plățile introduse manual înainte de bifă — rămân scăzute, dar nu se mai modifică. Nu bifa achiziții plătite deja atunci, că s-ar scădea de două ori.</>}
              </div>
              <div style={TBL}>
                <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 980 }}>
                  <colgroup><col style={{ width: 28 }} /><col style={{ width: 110 }} /><col style={{ width: 170 }} /><col style={{ width: 120 }} /><col style={{ width: 120 }} /><col style={{ width: 130 }} /><col style={{ width: 230 }} /><col style={{ width: 30 }} /></colgroup>
                  <thead><tr style={{ background: "#00838f" }}>
                    <th style={th({ background: "#00636b" })}></th>
                    <th style={th({ textAlign: "center" })}>Data</th>
                    <th style={th({ textAlign: "center" })}>Adus de</th>
                    <th style={th({ textAlign: "center" })}>Sumă adusă</th>
                    <th style={th({ textAlign: "center" })} title="Câți bani mai erau în casă în ziua respectivă">Sold anterior</th>
                    <th style={th({ textAlign: "center" })}>Total disponibil</th>
                    <th style={th({ textAlign: "center" })}>Observații</th>
                    <th style={th({})}></th>
                  </tr></thead>
                  <tbody>
                    {baniAdusiRows.length === 0 && <tr><td colSpan={8} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Nicio înregistrare.</td></tr>}
                    {baniAdusiRows.map((r, i) => {
                      const oi = avRows.indexOf(r);
                      const suma = parseSuma(r.suma) || 0;
                      const soldAnt = parseSuma(r.sold_anterior) || 0;
                      const totalDisp = suma + soldAnt;
                      const rowBg = i % 2 === 0 ? "#fff" : "#e0f7fa";
                      return (
                        <tr key={r.id || i} style={{ background: rowBg, height: 38 }}>
                          <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                          <td style={td({ background: rowBg })}><DateInput value={r.data || ""} onChange={(v) => updAV(oi, "data", v)} /><AdaugatDe nume={autor("avansuri", r)} /></td>
                          <td style={td({ background: rowBg, fontWeight: 600 })}><FastInput style={inp({ textAlign: "center", fontWeight: 600 })} value={r.catre || ""} onChange={(e) => updAV(oi, "catre", e.target.value)} placeholder="Cine a adus" /></td>
                          <td style={td({ background: "#e0f2f1", textAlign: "right", fontWeight: 700, color: "#00695c" })}><FastInput style={inp({ textAlign: "right", fontWeight: 700, color: "#00695c" })} value={r.suma || ""} onChange={(e) => updAV(oi, "suma", e.target.value)} placeholder="0" /></td>
                          <td style={td({ background: "#fff8e1", textAlign: "right" })}><FastInput style={inp({ textAlign: "right" })} value={r.sold_anterior ?? ""} onChange={(e) => updAV(oi, "sold_anterior", e.target.value === "" ? null : e.target.value)} placeholder="0" /></td>
                          <td style={td({ textAlign: "right", background: "#f0f4f0", fontWeight: 700 })}>{fmt(totalDisp)}</td>
                          <td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "left" })} value={r.det || ""} onChange={(e) => updAV(oi, "det", e.target.value)} placeholder="Observații" title={r.det || ""} /></td>
                          <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delBaniAdusi(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 14 }}>✕</button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                  {baniAdusiRows.length > 0 && (
                    <tfoot><tr style={{ background: "#00838f", color: "#fff" }}>
                      <td colSpan={3} style={{ padding: "7px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td>
                      <td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(baniAdusiRows.reduce((s, r) => s + (parseSuma(r.suma) || 0), 0))}</td>
                      <td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(baniAdusiRows.reduce((s, r) => s + (parseSuma(r.sold_anterior) || 0), 0))}</td>
                      <td style={{ padding: "7px 8px", textAlign: "right", fontWeight: 700, fontSize: 13 }}>{fmt(totalAdusInCasa)}</td>
                      <td></td><td></td>
                    </tr></tfoot>
                  )}
                </table>
              </div>
              {ajustariCasa.length > 0 && (
                <div style={{ marginTop: 10, fontSize: 11, color: "#78909c" }}>
                  Ajustări sold casă: {ajustariCasa.map((r) => `${r.data} ${(parseSuma(r.suma) || 0) > 0 ? "+" : ""}${fmt(parseSuma(r.suma) || 0)} lei (${r.det || "fără motiv"}${r.catre ? ", " + r.catre : ""})`).join(" · ")}
                </div>
              )}
              {cheltuitDinCasa > 0 && (
                <div style={{ marginTop: 10, fontSize: 12, color: "#555" }}>
                  Scăzute din casă: <strong>{achizitiiDinCasa.length}</strong> {achizitiiDinCasa.length === 1 ? "achiziție" : "achiziții"} (<strong style={{ color: "#bf360c" }}>{fmt(totalAchizitiiDinCasa)} lei</strong>){" "}
                  {borderouriDinCasa.length > 0 && <><strong>{borderouriDinCasa.length}</strong> {borderouriDinCasa.length === 1 ? "linie de borderou PF" : "linii de borderou PF"} (<strong style={{ color: "#bf360c" }}>{fmt(totalBorderouriDinCasa)} lei</strong>){" "}</>}
                  și <strong>{cheltuieliDinCasa.length}</strong> {cheltuieliDinCasa.length === 1 ? "cheltuială" : "cheltuieli"} (<strong style={{ color: "#bf360c" }}>{fmt(totalCheltuieliDinCasa)} lei</strong>).{" "}
                  <span onClick={() => setTab("colectari")} style={{ color: "#1565c0", cursor: "pointer", textDecoration: "underline" }}>Vezi în Achiziții</span>
                  {" · "}
                  <span onClick={() => setTab("cheltuieli")} style={{ color: "#1565c0", cursor: "pointer", textDecoration: "underline" }}>în Cheltuieli</span>
                </div>
              )}
            </div>
            </>)}

            {avSubTab === "registru" && (<>
            {/* ── Registru de casă, zi de zi ── */}
            <div style={{ marginTop: 26 }}>
              <div style={{ fontWeight: 700, color: "#00838f", fontSize: 14, marginBottom: 4 }}>📅 Registru de casă — zi de zi</div>
              <div style={{ fontSize: 11, color: "#777", marginBottom: 10 }}>
                Ținut de la {REGISTRU_CASA_START}. Ziua începe cu soldul cu care s-a încheiat ziua anterioară. Se calculează din înregistrări, deci se îndreaptă singur dacă corectezi ceva mai târziu.
              </div>
              <div style={TBL}>
                <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 760 }}>
                  <colgroup><col style={{ width: 110 }} /><col style={{ width: 120 }} /><col style={{ width: 115 }} /><col style={{ width: 125 }} /><col style={{ width: 125 }} />{ajustariCasa.length > 0 && <col style={{ width: 125 }} />}<col style={{ width: 125 }} /></colgroup>
                  <thead><tr style={{ background: "#00838f" }}>
                    <th style={th({ textAlign: "center" })}>Ziua</th>
                    <th style={th({ textAlign: "center" })}>Început de zi</th>
                    <th style={th({ textAlign: "center" })}>Bani aduși</th>
                    <th style={th({ textAlign: "center" })}>Achiziții</th>
                    <th style={th({ textAlign: "center" })}>Cheltuieli</th>
                    {ajustariCasa.length > 0 && <th style={th({ textAlign: "center" })}>Ajustare sold</th>}
                    <th style={th({ textAlign: "center" })}>Rămas la final</th>
                  </tr></thead>
                  <tbody>
                    <tr style={{ background: "#f5f5f5" }}>
                      <td style={td({ textAlign: "center", fontWeight: 600, color: "#777" })}>până la {REGISTRU_CASA_START}</td>
                      <td colSpan={ajustariCasa.length > 0 ? 5 : 4} style={td({ color: "#777", fontSize: 11 })}>sold de pornire (tot ce a fost înainte)</td>
                      <td style={td({ textAlign: "right", fontWeight: 700 })}>{fmt(registruCasa.soldPornire)}</td>
                    </tr>
                    {registruCasa.zile.length === 0 && (
                      <tr><td colSpan={ajustariCasa.length > 0 ? 7 : 6} style={{ textAlign: "center", padding: 18, color: "#aaa", fontSize: 12 }}>Nicio mișcare de casă de la {REGISTRU_CASA_START} încoace.</td></tr>
                    )}
                    {registruCasa.zile.map((z, i) => {
                      const esteAzi = z.data === today();
                      return (
                        <tr key={z.data} style={{ background: esteAzi ? "#fff8e1" : i % 2 === 0 ? "#fff" : "#e0f7fa", height: 34 }}>
                          <td style={td({ textAlign: "center", fontWeight: 700, color: esteAzi ? "#e65100" : "#00636b" })}>{z.data}{esteAzi && " (azi)"}</td>
                          <td style={td({ textAlign: "right", fontWeight: 600 })}>{fmt(z.inceput)}</td>
                          <td style={td({ textAlign: "right", color: z.adus ? "#00695c" : "#bbb", fontWeight: z.adus ? 700 : 400, background: z.adus ? "#e0f2f1" : undefined })}>{z.adus ? "+" + fmt(z.adus) : "—"}</td>
                          <td style={td({ textAlign: "right", color: z.achizitii ? "#bf360c" : "#bbb", background: z.achizitii ? "#fce4d6" : undefined })}>{z.achizitii ? "−" + fmt(z.achizitii) : "—"}</td>
                          <td style={td({ textAlign: "right", color: (z.cheltuieli + z.platiVechi) ? "#bf360c" : "#bbb", background: (z.cheltuieli + z.platiVechi) ? "#fce4d6" : undefined })}>{(z.cheltuieli + z.platiVechi) ? "−" + fmt(z.cheltuieli + z.platiVechi) : "—"}</td>
                          {ajustariCasa.length > 0 && <td style={td({ textAlign: "right", color: z.ajustare ? "#6a1b9a" : "#bbb", fontWeight: z.ajustare ? 700 : 400, background: z.ajustare ? "#f3e5f5" : undefined })}>{z.ajustare ? (z.ajustare > 0 ? "+" : "−") + fmt(Math.abs(z.ajustare)) : "—"}</td>}
                          <td style={td({ textAlign: "right", fontWeight: 700, background: z.ramas < 0 ? "#ffebee" : "#e8f5e9", color: z.ramas < 0 ? "#c62828" : G })}>{fmt(z.ramas)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            </>)}
          </div>
        )}

        {/* ══ REGISTRU DOCUMENTE (contracte, adeverinte, alte documente) ══ */}
        {tab === "contracte" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
              <div onClick={() => setCtTip("")} style={{ cursor: "pointer", opacity: ctTip ? 0.55 : 1, outline: !ctTip ? "2px solid #263238" : "none", borderRadius: 8 }}><SC label="Toate documentele" value={contracte.filter((r) => r.companie).length + " buc."} c="#263238" bg="#eceff1" /></div>
              {DOC_TIPURI.map((t) => (
                <div key={t.tip} onClick={() => setCtTip(ctTip === t.tip ? "" : t.tip)} title={"Arată doar: " + t.plural} style={{ cursor: "pointer", opacity: ctTip && ctTip !== t.tip ? 0.55 : 1, outline: ctTip === t.tip ? `2px solid ${t.c}` : "none", borderRadius: 8 }}>
                  <SC label={t.ico + " " + t.plural} value={contracte.filter((r) => docTip(r) === t.tip && r.companie).length + " buc."} c={t.c} bg={t.bg} />
                </div>
              ))}
              <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <FastInput value={ctSearch} onChange={(e) => setCtSearch(e.target.value)} placeholder="🔍 Caută nr., companie/persoană, detalii..." style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, width: 240 }} />
                {ctSearch && <button onClick={() => setCtSearch("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16, lineHeight: 1 }}>✕</button>}
                {DOC_TIPURI.map((t) => <button key={t.tip} onClick={() => addCT(t.tip)} style={{ padding: "6px 12px", background: t.c, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ {t.tip}</button>)}
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#78909c", marginBottom: 8 }}>Fiecare tip de document are propria numerotare (nr. de înregistrare): contractele, adeverințele și celelalte documente se numără separat.</div>
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 700 }}>
                <colgroup><col style={{ width: 28 }} /><col style={{ width: 90 }} /><col style={{ width: 130 }} /><col style={{ width: "auto" }} /><col style={{ width: 120 }} /><col style={{ width: 220 }} /><col style={{ width: 30 }} /></colgroup>
                <thead><tr style={{ background: G }}><th style={th({ background: "#155a35" })}></th><th style={th({ textAlign: "center" })} title="Numărul de înregistrare, separat pe tip de document">Nr. înreg.</th><th style={th({ textAlign: "center" })}>Tip document</th><th style={th({ textAlign: "center" })}>Companie / Persoană</th><th style={th({ textAlign: "center" })}>Data</th><th style={th({ textAlign: "center" })}>Obiect / Detalii</th><th style={th({})}></th></tr></thead>
                <tbody>
                  {filtCT.length === 0 && <tr><td colSpan={7} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Niciun document găsit.</td></tr>}
                  {filtCT.map((r, i) => {
                    const oi = contracte.indexOf(r);
                    const t = DOC_TIPURI.find((x) => x.tip === docTip(r));
                    const isEmpty = !r.companie;
                    const rowBg = isEmpty ? "#fafafa" : i % 2 === 0 ? "#fff" : "#f3f8ff";
                    const hasD = !!r.detalii;
                    return (
                      <tr key={r.id || i} style={{ background: rowBg }}>
                        <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                        <td style={td({ background: t.bg, textAlign: "center", fontWeight: 700, color: t.c, fontFamily: "monospace" })}><FastInput style={inp({ textAlign: "center", fontWeight: 700, color: t.c, fontFamily: "monospace" })} value={r.nr || ""} onChange={(e) => updCT(oi, "nr", e.target.value)} /></td>
                        <td style={td({ background: rowBg, textAlign: "center", padding: 2 })}>
                          <select value={docTip(r)} onChange={(e) => updCT(oi, "tip", e.target.value)} style={{ width: "100%", border: "none", background: "transparent", fontSize: 12, fontWeight: 600, color: t.c, cursor: "pointer" }}>
                            {DOC_TIPURI.map((x) => <option key={x.tip} value={x.tip}>{x.ico} {x.tip}</option>)}
                          </select>
                        </td>
                        <td style={td({ background: rowBg, fontWeight: isEmpty ? 400 : 600, color: isEmpty ? "#bbb" : "#222", textAlign: "center" })}><div style={{ display: "flex", alignItems: "center", gap: 2 }}><FastInput title={r.companie || undefined} style={inp({ textAlign: "center", fontWeight: isEmpty ? 400 : 600, color: isEmpty ? "#bbb" : "#222" })} value={r.companie || ""} onChange={(e) => updCT(oi, "companie", e.target.value)} placeholder="—" /><button onClick={() => searchAnafInto((v) => updCT(oi, "companie", v))} title="Caută firma după CUI la ANAF" style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, flexShrink: 0, padding: 0 }}>🔍</button></div></td>
                        <td style={td({ background: rowBg, textAlign: "center", fontSize: 12 })}><DateInput value={r.data || ""} onChange={(v) => updCT(oi, "data", v)} /></td>
                        <td style={td({ background: hasD ? "#fff8e1" : rowBg, fontStyle: hasD ? "italic" : "normal", color: hasD ? "#e65100" : "#555", textAlign: "center" })}><FastInput title={r.detalii || undefined} style={inp({ textAlign: "center", fontStyle: hasD ? "italic" : "normal", color: hasD ? "#e65100" : "#555" })} value={r.detalii || ""} onChange={(e) => updCT(oi, "detalii", e.target.value)} placeholder="—" /></td>
                        <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delCT(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 14 }}>✕</button></td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={3} style={{ padding: "7px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td colSpan={4} style={{ padding: "7px 10px", fontSize: 12 }}>{filtCT.length} documente din {contracte.length}</td></tr></tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ══ AUTO: vehicule si documente (RCA, rovinieta, ITP etc.) ══ */}
        {tab === "auto" && (() => {
          const stareInfo = { expirat: ["#c62828", "#ffebee", "Expirat"], curand: ["#e65100", "#fff3e0", "Expiră curând"], valabil: ["#2e7d32", "#e8f5e9", "Valabil"], arhivat: ["#9e9e9e", "#f5f5f5", "Arhivă"], necompletat: ["#9e9e9e", "#fafafa", "—"] };
          const carduri = [["expirat", "⚠️ Expirate", "#c62828", "#ffebee"], ["curand", "⏳ Expiră în 30 zile", "#e65100", "#fff3e0"], ["valabil", "✅ Valabile", "#2e7d32", "#e8f5e9"], ["arhivat", "🗄️ Arhivă (înlocuite)", "#757575", "#f5f5f5"]];
          const subSt = (k) => ({ padding: "6px 14px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: autoSub === k ? G : "#eceff1", color: autoSub === k ? "#fff" : "#455a64", borderRadius: 6 });
          return (
          <div>
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              <button style={subSt("documente")} onClick={() => setAutoSub("documente")}>📅 Documente & expirări</button>
              <button style={subSt("vehicule")} onClick={() => setAutoSub("vehicule")}>🚚 Vehicule <span style={{ opacity: 0.8 }}>({autoVeh.length})</span></button>
            </div>

            {autoSub === "documente" && (
              <div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                  {carduri.map(([k, l, c, bg]) => (
                    <div key={k} onClick={() => setAutoStare(autoStare === k ? "" : k)} title="Click: arată doar acestea" style={{ cursor: "pointer", opacity: autoStare && autoStare !== k ? 0.5 : 1, outline: autoStare === k ? `2px solid ${c}` : "none", borderRadius: 12, flex: 1, minWidth: 150, display: "flex" }}>
                      <SC label={l} value={autoCnt(k) + " buc."} c={c} bg={bg} />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <select value={autoMasina} onChange={(e) => setAutoMasina(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 150 }}>
                    <option value="">🚚 Toate mașinile</option>
                    {autoMasiniOpts.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <select value={autoTip} onChange={(e) => setAutoTip(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12, minWidth: 150 }}>
                    <option value="">📑 Toate tipurile</option>
                    {AUTO_DOC_TIPURI.map((t) => <option key={t.tip} value={t.tip}>{t.ico} {t.tip}</option>)}
                  </select>
                  <FastInput value={autoSearch} onChange={(e) => setAutoSearch(e.target.value)} placeholder="🔍 Caută mașină, nr. document, emitent, detalii..." style={{ flex: 1, minWidth: 220, border: "1px solid #ccc", borderRadius: 6, padding: "6px 10px", fontSize: 12 }} />
                  {(autoMasina || autoTip || autoStare || autoSearch) && <button onClick={() => { setAutoMasina(""); setAutoTip(""); setAutoStare(""); setAutoSearch(""); }} style={{ background: "#e53935", color: "#fff", border: "none", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>✕ Reset</button>}
                </div>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "#777" }}>Adaugă:</span>
                  {AUTO_DOC_TIPURI.map((t) => <button key={t.tip} onClick={() => addAD(t.tip)} style={{ padding: "5px 11px", background: t.c, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{t.ico} + {t.tip}</button>)}
                </div>
                <div style={{ fontSize: 11, color: "#78909c", marginBottom: 8 }}>Când reînnoiești un document (de ex. RCA), adaugi unul nou pentru aceeași mașină: cel cu expirarea cea mai îndepărtată devine cel valabil, iar cel vechi trece automat în arhivă. Alertele (⚠️ de pe tab) numără doar documentele valabile ale fiecărei mașini.</div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1260 }}>
                    <colgroup><col style={{ width: 28 }} /><col style={{ width: 120 }} /><col style={{ width: 140 }} /><col style={{ width: 130 }} /><col style={{ width: 150 }} /><col style={{ width: 145 }} /><col style={{ width: 145 }} /><col style={{ width: 120 }} /><col style={{ width: 90 }} /><col style={{ width: 75 }} /><col style={{ width: "auto" }} /><col style={{ width: 30 }} /></colgroup>
                    <thead><tr>
                      <th style={th({})}></th>
                      <th style={th({ textAlign: "center" })}>Mașina</th>
                      <th style={th({ textAlign: "center" })}>Tip document</th>
                      <th style={th({ textAlign: "center" })}>Serie / Nr.</th>
                      <th style={th({ textAlign: "center" })}>Emitent / Asigurător</th>
                      <th style={th({ textAlign: "center" })}>Valabil de la</th>
                      <th style={th({ textAlign: "center" })}>Expiră la</th>
                      <th style={th({ textAlign: "center" })}>Stare</th>
                      <th style={th({ textAlign: "center" })}>Valoare (lei)</th>
                      <th style={th({ textAlign: "center" })}>Achitat</th>
                      <th style={th({ textAlign: "center" })}>Detalii</th>
                      <th style={th({})}></th>
                    </tr></thead>
                    <tbody>
                      {filtAD.length === 0 && <tr><td colSpan={12} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>{autoDoc.length === 0 ? "Niciun document. Adaugă primul cu butoanele de mai sus (RCA, Rovinietă, ITP...)." : "Niciun document pentru filtrele alese."}</td></tr>}
                      {filtAD.map((r, i) => {
                        const oi = autoDoc.indexOf(r);
                        const t = AUTO_DOC_TIPURI.find((x) => x.tip === r.tip) || AUTO_DOC_TIPURI[AUTO_DOC_TIPURI.length - 1];
                        const st = autoStareDoc(r);
                        const [stC, stBg, stTxt] = stareInfo[st];
                        const z = autoZile(r);
                        const rowBg = st === "arhivat" ? "#fafafa" : i % 2 === 0 ? "#fff" : "#f7faf8";
                        const stil = st === "arhivat" ? { opacity: 0.6 } : {};
                        return (
                          <tr key={r.id || i} style={{ background: rowBg, ...stil }}>
                            <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                            <td style={td({ background: "#fffde7" })}><ACStrict value={r.nr_masina || ""} options={autoMasiniOpts} onChange={(v) => updAD(oi, "nr_masina", v)} placeholder="—" /></td>
                            <td style={td({ background: t.bg, padding: 2 })}>
                              <select value={r.tip || "RCA"} onChange={(e) => updAD(oi, "tip", e.target.value)} style={{ width: "100%", border: "none", background: "transparent", fontSize: 12, fontWeight: 700, color: t.c, cursor: "pointer" }}>
                                {AUTO_DOC_TIPURI.map((x) => <option key={x.tip} value={x.tip}>{x.ico} {x.tip}</option>)}
                              </select>
                            </td>
                            <td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "center" })} value={r.nr_doc || ""} onChange={(e) => updAD(oi, "nr_doc", e.target.value)} placeholder="—" /></td>
                            <td style={td({ background: rowBg })}><FastInput title={r.emitent || undefined} style={inp({ textAlign: "center" })} value={r.emitent || ""} onChange={(e) => updAD(oi, "emitent", e.target.value)} placeholder="—" /></td>
                            <td style={td({ background: rowBg, textAlign: "center" })}><DateInput value={r.data_start || ""} onChange={(v) => updAD(oi, "data_start", v)} /></td>
                            <td style={td({ background: stBg, textAlign: "center" })}><DateInput value={r.data_exp || ""} onChange={(v) => updAD(oi, "data_exp", v)} /></td>
                            <td style={td({ background: stBg, textAlign: "center", fontWeight: 700, color: stC, fontSize: 11 })} title={z != null ? (z < 0 ? `A expirat acum ${-z} zile` : z === 0 ? "Expiră azi" : `Mai are ${z} zile`) : ""}>
                              {st === "expirat" ? `⚠️ expirat (${-z} z)` : st === "curand" ? `⏳ ${z === 0 ? "azi" : z + " zile"}` : st === "valabil" ? `✅ ${z} zile` : stTxt}
                            </td>
                            <td style={td({ background: rowBg })}><FastInput style={inpNum({ textAlign: "right" })} type="text" inputMode="decimal" value={r.valoare || ""} onChange={(e) => updAD(oi, "valoare", e.target.value)} placeholder="—" /></td>
                            <td style={td({ background: r.achitat === "Da" ? "#e8f5e9" : r.achitat === "Nu" ? "#ffebee" : "#fff", textAlign: "center", padding: 2 })}>
                              <select value={r.achitat || ""} onChange={(e) => updAD(oi, "achitat", e.target.value)} style={sel({ color: r.achitat === "Da" ? G : r.achitat === "Nu" ? "#c62828" : "#555", fontWeight: 700, textAlign: "center" })}><option value=""></option><option>Da</option><option>Nu</option></select>
                            </td>
                            <td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={r.detalii || undefined} style={inp()} value={r.detalii || ""} onChange={(e) => updAD(oi, "detalii", e.target.value)} placeholder="..." /></td>
                            <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delAD(r.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot><tr style={{ background: G, color: "#fff" }}><td colSpan={8} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL ({filtAD.length} din {autoDoc.length} documente)</td><td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(filtAD.reduce((sum, r) => sum + (parseSuma(r.valoare) || 0), 0))}</td><td colSpan={3}></td></tr></tfoot>
                  </table>
                </div>
              </div>
            )}

            {autoSub === "vehicule" && (
              <div>
                <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
                  <button onClick={() => addAUV()} style={{ padding: "6px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Vehicul nou</button>
                  <button onClick={importaVehiculeDinTichete} title="Adaugă mașinile pe care le-ai folosit în tichetele de cântar ca transportator GREEN KRAFT" style={{ padding: "6px 14px", background: "#fff", color: "#1565c0", border: "1px solid #1565c0", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>📥 Adaugă mașinile din tichete</button>
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", tableLayout: "fixed", minWidth: 1100 }}>
                    <colgroup><col style={{ width: 28 }} /><col style={{ width: 120 }} /><col style={{ width: 170 }} /><col style={{ width: 120 }} /><col style={{ width: 170 }} /><col style={{ width: 70 }} /><col style={{ width: 150 }} /><col style={{ width: 55 }} /><col style={{ width: 120 }} /><col style={{ width: "auto" }} /><col style={{ width: 30 }} /></colgroup>
                    <thead><tr>
                      <th style={th({})}></th>
                      <th style={th({ textAlign: "center" })}>Nr. înmatriculare</th>
                      <th style={th({ textAlign: "center" })}>Marcă / Model</th>
                      <th style={th({ textAlign: "center" })}>Tip</th>
                      <th style={th({ textAlign: "center" })}>Serie șasiu (VIN)</th>
                      <th style={th({ textAlign: "center" })}>An</th>
                      <th style={th({ textAlign: "center" })}>Șofer</th>
                      <th style={th({ textAlign: "center" })}>Activ</th>
                      <th style={th({ textAlign: "center" })}>Următoarea expirare</th>
                      <th style={th({ textAlign: "center" })}>Detalii</th>
                      <th style={th({})}></th>
                    </tr></thead>
                    <tbody>
                      {autoVeh.length === 0 && <tr><td colSpan={11} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Niciun vehicul. Adaugă unul sau folosește „Adaugă mașinile din tichete".</td></tr>}
                      {autoVeh.map((v, i) => {
                        const cheie = String(v.nr || "").replace(/\s+/g, "").toUpperCase();
                        const docs = autoDoc.filter((d) => cheie && autoEActual(d) && autoZile(d) != null && String(d.nr_masina || "").replace(/\s+/g, "").toUpperCase() === cheie).sort((a, b) => autoZile(a) - autoZile(b));
                        const urm = docs[0];
                        const z = urm ? autoZile(urm) : null;
                        const rowBg = i % 2 === 0 ? "#fff" : "#f7faf8";
                        return (
                          <tr key={v.id || i} style={{ background: rowBg, opacity: v.activ === false ? 0.55 : 1 }}>
                            <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                            <td style={td({ background: "#fffde7" })}><FastInput style={inp({ textAlign: "center", fontWeight: 700 })} value={v.nr || ""} onChange={(e) => updAUV(i, "nr", e.target.value.toUpperCase())} placeholder="IF88KFT" /></td>
                            <td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "center" })} value={v.marca || ""} onChange={(e) => updAUV(i, "marca", e.target.value)} placeholder="—" /></td>
                            <td style={td({ background: rowBg, padding: 2 })}><select value={v.tip || ""} onChange={(e) => updAUV(i, "tip", e.target.value)} style={sel({ textAlign: "center" })}><option value=""></option>{AUTO_VEH_TIPURI.map((x) => <option key={x}>{x}</option>)}</select></td>
                            <td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "center", fontFamily: "monospace", fontSize: 11 })} value={v.vin || ""} onChange={(e) => updAUV(i, "vin", e.target.value.toUpperCase())} placeholder="—" /></td>
                            <td style={td({ background: rowBg })}><FastInput style={inp({ textAlign: "center" })} value={v.an || ""} onChange={(e) => updAUV(i, "an", e.target.value)} placeholder="—" /></td>
                            <td style={td({ background: rowBg })}><ACStrict value={v.sofer || ""} options={[...new Set([...salRows.map((x) => x.nume), ...autoVeh.map((x) => x.sofer)].filter(Boolean))]} onChange={(val) => updAUV(i, "sofer", val)} placeholder="—" /></td>
                            <td style={td({ textAlign: "center", background: rowBg })}><input type="checkbox" checked={v.activ !== false} onChange={(e) => updAUV(i, "activ", e.target.checked)} style={{ cursor: "pointer", width: 16, height: 16 }} /></td>
                            <td style={td({ textAlign: "center", fontSize: 11, fontWeight: 700, background: z == null ? rowBg : z < 0 ? "#ffebee" : z <= 30 ? "#fff3e0" : "#e8f5e9", color: z == null ? "#999" : z < 0 ? "#c62828" : z <= 30 ? "#e65100" : "#2e7d32" })} title={urm ? `${urm.tip} · ${urm.data_exp}` : ""}>{urm ? `${urm.tip}: ${z < 0 ? "expirat" : z + " zile"}` : "—"}</td>
                            <td style={{ ...td({ background: rowBg }), overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}><FastInput title={v.detalii || undefined} style={inp()} value={v.detalii || ""} onChange={(e) => updAUV(i, "detalii", e.target.value)} placeholder="..." /></td>
                            <td style={td({ textAlign: "center", padding: 3 })}><button onClick={() => delAUV(v.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13 }}>✕</button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
          );
        })()}

        {/* ══ PAROLE ══ */}
        {tab === "parole" && (
          <div>
            {!pinUnlocked ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", minHeight: 320 }}>
                <div style={{ background: "#fff", border: "1px solid #e0e0e0", borderRadius: 16, padding: "36px 40px", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", maxWidth: 320, width: "100%" }}>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>🔐</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#263238", marginBottom: 4 }}>Secțiune protejată</div>
                  <div style={{ fontSize: 13, color: "#888", marginBottom: 28 }}>Introduceți PIN-ul pentru a accesa parolele</div>
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 24 }}>
                    {[0, 1, 2, 3, 4, 5].map((idx) => (<div key={idx} style={{ width: 14, height: 14, borderRadius: "50%", background: pinInput.length > idx ? (pinError ? "#e53935" : G) : "#e0e0e0", border: `2px solid ${pinInput.length > idx ? (pinError ? "#e53935" : G) : "#ccc"}` }} />))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map((k, i) => (
                      <button key={i} onClick={() => {
                        if (k === "⌫") { setPinInput((p) => p.slice(0, -1)); setPinError(false); }
                        else if (k !== "" && pinInput.length < 6) {
                          const next = pinInput + String(k);
                          setPinInput(next);
                          if (next.length === 6) checkPin(next);
                        }
                      }} disabled={k === ""}
                        style={{ height: 52, borderRadius: 10, border: "none", fontSize: k === "⌫" ? 18 : 20, fontWeight: 600, cursor: k === "" ? "default" : "pointer", background: k === "" ? "transparent" : pinError ? "#ffebee" : "#f5f5f5", color: pinError && k !== "" ? "#e53935" : k === "⌫" ? "#e53935" : "#263238", boxShadow: k === "" ? "none" : "0 2px 4px rgba(0,0,0,.08)" }}
                        onMouseEnter={(e) => { if (k !== "") e.currentTarget.style.background = pinError ? "#ffcdd2" : "#e8f5e9"; }}
                        onMouseLeave={(e) => { if (k !== "") e.currentTarget.style.background = pinError ? "#ffebee" : "#f5f5f5"; }}
                      >{k}</button>
                    ))}
                  </div>
                  {pinError && <div style={{ color: "#e53935", fontSize: 13, fontWeight: 600 }}>❌ PIN incorect</div>}
                  {!pinError && <div style={{ color: "#aaa", fontSize: 12 }}>Tastează cele 6 cifre</div>}
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                  <button onClick={() => { setPinUnlocked(false); setPinInput(""); }} style={{ padding: "5px 14px", background: "#ffebee", color: "#e53935", border: "1px solid #ef9a9a", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>🔒 Blochează</button>
                </div>
                <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                  {CAT_PAROLE.map((c) => { const cnt = parole.filter((r) => r.cat === c).length; const colors = { Email: ["#1565c0", "#e3f2fd"], Bancă: ["#059669", "#e8f5e9"], Card: ["#6a1b9a", "#f3e5f5"], Platformă: ["#e65100", "#fff3e0"], WiFi: ["#0277bd", "#e1f5fe"], Altele: ["#555", "#f5f5f5"] }; const [c1, bg1] = colors[c] || ["#555", "#f5f5f5"]; return (<div key={c} onClick={() => setParolaCat(parolaCat === c ? "toate" : c)} style={{ flex: "0 0 auto", background: parolaCat === c ? c1 : bg1, border: `2px solid ${c1}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer" }}><div style={{ fontSize: 10, color: parolaCat === c ? "rgba(255,255,255,0.8)" : "#666" }}>{c}</div><div style={{ fontSize: 16, fontWeight: 700, color: parolaCat === c ? "#fff" : c1 }}>{cnt}</div></div>); })}
                  <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                    <FastInput value={parolaSearch} onChange={(e) => setParolaSearch(e.target.value)} placeholder="🔍 Caută platformă, user, note..." style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12, width: 220 }} />
                    {parolaSearch && <button onClick={() => setParolaSearch("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }}>✕</button>}
                    {parolaCat !== "toate" && <button onClick={() => setParolaCat("toate")} style={{ padding: "5px 10px", background: "#f5f5f5", border: "1px solid #ccc", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕ {parolaCat}</button>}
                    <button onClick={addPAR} style={{ padding: "6px 14px", background: G, color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>+ Adaugă</button>
                  </div>
                </div>
                <div style={TBL}>
                  <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
                    <thead><tr style={{ background: "#263238" }}><th style={th({ background: "#1c2529", width: 28 })}></th><th style={th({ background: "#263238", minWidth: 170 })}>Platformă</th><th style={th({ background: "#263238", width: 85 })}>Categorie</th><th style={th({ background: "#263238", minWidth: 160 })}>Utilizator / Email</th><th style={th({ background: "#263238", minWidth: 160 })}>Parolă</th><th style={th({ background: "#263238", minWidth: 140 })}>Note</th><th style={th({ background: "#263238", width: 30 })}></th></tr></thead>
                    <tbody>
                      {filtParole.length === 0 && <tr><td colSpan={7} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Niciun rezultat.</td></tr>}
                      {filtParole.map((r, i) => {
                        const oi = parole.indexOf(r); const isEdit = parolaEdit === oi; const catColors = { Email: ["#1565c0", "#e3f2fd"], Bancă: ["#059669", "#e8f5e9"], Card: ["#6a1b9a", "#f3e5f5"], Platformă: ["#e65100", "#fff3e0"], WiFi: ["#0277bd", "#e1f5fe"], Altele: ["#555", "#f5f5f5"] }; const [cc, cbg] = catColors[r.cat] || ["#555", "#f5f5f5"]; const rowBg = i % 2 === 0 ? "#fff" : "#f8f9fa"; const visible = showParole[oi];
                        return (<tr key={r.id || i} style={{ background: isEdit ? "#fffde7" : rowBg }}>
                          <td style={td({ textAlign: "center", color: "#aaa", fontSize: 10, background: "#f5f5f5" })}>{i + 1}</td>
                          <td style={td({ background: isEdit ? "#fffde7" : rowBg, fontWeight: 600 })}>{isEdit ? <FastInput style={inp({ fontWeight: 600 })} value={r.platforma || ""} onChange={(e) => updPAR(oi, "platforma", e.target.value)} /> : <span>{r.platforma}</span>}</td>
                          <td style={td({ background: cbg, textAlign: "center" })}><select style={sel({ color: cc, fontWeight: 700, fontSize: 10 })} value={r.cat || ""} onChange={(e) => updPAR(oi, "cat", e.target.value)}>{CAT_PAROLE.map((c) => <option key={c}>{c}</option>)}</select></td>
                          <td style={td({ background: isEdit ? "#fffde7" : rowBg, fontSize: 11 })}><div style={{ display: "flex", alignItems: "center", gap: 4 }}>{isEdit ? <FastInput style={inp({ fontSize: 11 })} value={r.user || ""} onChange={(e) => updPAR(oi, "user", e.target.value)} placeholder="user / email" /> : <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={r.user}>{r.user || "—"}</span>}{r.user && !isEdit && <button onClick={() => navigator.clipboard?.writeText(r.user)} title="Copiază" style={{ background: "none", border: "none", cursor: "pointer", color: "#90a4ae", fontSize: 12, padding: "0 2px", flexShrink: 0 }}>📋</button>}</div></td>
                          <td style={td({ background: isEdit ? "#fffde7" : "#f9fbe7" })}><div style={{ display: "flex", alignItems: "center", gap: 4 }}>{isEdit ? <FastInput style={inp({ fontFamily: "monospace", fontSize: 11 })} value={r.parola || ""} onChange={(e) => updPAR(oi, "parola", e.target.value)} placeholder="parolă" /> : <span style={{ flex: 1, fontFamily: "monospace", fontSize: 12, letterSpacing: visible ? "0" : "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={visible ? r.parola : ""}>{visible ? r.parola : (r.parola ? "••••••••" : "—")}</span>}{r.parola && !isEdit && (<><button onClick={() => setShowParole((p) => ({ ...p, [oi]: !p[oi] }))} title={visible ? "Ascunde" : "Arată"} style={{ background: "none", border: "none", cursor: "pointer", color: "#90a4ae", fontSize: 13, padding: "0 2px", flexShrink: 0 }}>{visible ? "🙈" : "👁️"}</button><button onClick={() => navigator.clipboard?.writeText(r.parola)} title="Copiază parola" style={{ background: "none", border: "none", cursor: "pointer", color: "#90a4ae", fontSize: 12, padding: "0 2px", flexShrink: 0 }}>📋</button></>)}</div></td>
                          <td style={td({ background: isEdit ? "#fffde7" : rowBg, fontSize: 11, color: "#666" })}>{isEdit ? <FastInput style={inp({ fontSize: 11 })} value={r.note || ""} onChange={(e) => updPAR(oi, "note", e.target.value)} placeholder="note, url, detalii..." /> : <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "block" }} title={r.note}>{r.note || ""}</span>}</td>
                          <td style={td({ textAlign: "center", padding: 3 })}><div style={{ display: "flex", flexDirection: "column", gap: 2 }}><button onClick={() => setParolaEdit(isEdit ? null : oi)} title={isEdit ? "Salvează" : "Editează"} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, lineHeight: 1 }}>{isEdit ? "✅" : "✏️"}</button><button onClick={() => delPAR(r.id)} title="Șterge" style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 13, lineHeight: 1 }}>✕</button></div></td>
                        </tr>);
                      })}
                    </tbody>
                    <tfoot><tr style={{ background: "#263238", color: "#fff" }}><td colSpan={2} style={{ padding: "7px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL</td><td colSpan={5} style={{ padding: "7px 10px", fontSize: 12 }}>{filtParole.length} înregistrări din {parole.length}</td></tr></tfoot>
                  </table>
                </div>
                <div style={{ marginTop: 10, fontSize: 11, color: "#888", textAlign: "center" }}>👁️ Click pe ochi pentru a vedea parola &nbsp;|&nbsp; 📋 Click pentru a copia &nbsp;|&nbsp; ✏️ Click pentru a edita</div>
              </div>
            )}
          </div>
        )}

        {/* ══ TRASABILITATE ══ */}
        {tab === "trasabilitate" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
              <SC label="Total intrări" value={trasEntries.length + " buc."} c="#1565c0" bg="#e3f2fd" />
              <SC label="✅ Alocate" value={trasEntries.filter(e => e.trasabilitate).length + " buc."} c={G} bg="#e8f5e9" />
              <SC label="⏳ Nealocate" value={trasEntries.filter(e => !e.trasabilitate).length + " buc."} c="#c62828" bg="#ffebee" />
              <SC label="Firme alocate" value={trasCompanies.length + " firme"} c="#6a1b9a" bg="#f3e5f5" />
            </div>

            {/* Generators */}
            <div style={{ background: "linear-gradient(135deg,#fff3e0,#fff8f5)", border: "2px solid #ffcc80", borderRadius: 10, padding: 14, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "#e65100", fontSize: 13, marginBottom: 10 }}>📋 Generare documente</div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end", marginBottom: 10 }}>
                <div style={{ flex: "0 0 200px" }}>
                  <label style={LSt}>Firma (Trasabilitate)</label>
                  <select style={{ ...IFS, fontWeight: 700, color: "#e65100" }} value={trasCompany} onChange={(e) => setTrasCompany(e.target.value)}>
                    <option value="">— alege firma —</option>
                    {trasCompanies.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ flex: "0 0 130px" }}>
                  <label style={LSt}>Luna (MM.YYYY)</label>
                  <select style={IFS} value={trasMonth} onChange={(e) => setTrasMonth(e.target.value)}>
                    <option value="">— alege luna —</option>
                    {trasMonthsList.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div style={{ flex: "0 0 130px" }}>
                  <label style={LSt}>Nr. Înregistrare</label>
                  <FastInput style={IFS} value={trasNrInreg} onChange={(e) => setTrasNrInreg(e.target.value)} placeholder="ex: 27/31.12.2025" />
                </div>
                <div style={{ flex: "0 0 160px" }}>
                  <label style={LSt}>Contract</label>
                  <FastInput style={IFS} value={trasContract} onChange={(e) => setTrasContract(e.target.value)} placeholder="ex: ECO 17/01.07.2024" />
                </div>
                <div style={{ flex: "0 0 130px" }}>
                  <label style={LSt}>Factură</label>
                  <FastInput style={IFS} value={trasFactura} onChange={(e) => setTrasFactura(e.target.value)} placeholder="ex: GKF 2324" />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 }}>
                <button onClick={generateAnexaRaportare} disabled={trasGenLoading} style={{ padding: "10px", background: trasGenLoading ? "#ccc" : "#1565c0", color: "#fff", border: "none", borderRadius: 6, cursor: trasGenLoading ? "wait" : "pointer", fontSize: 12, fontWeight: 700 }}>📊 Anexa raportare</button>
                <button onClick={generateDeclaratia} style={{ padding: "10px", background: "#6a1b9a", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>📄 Declaratia</button>
                <button onClick={generatePDFToate} style={{ padding: "10px", background: "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>📦 PDF Toate Documentele</button>
              </div>
            </div>

            {/* Filters */}
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ display: "flex", border: "1px solid #ccc", borderRadius: 6, overflow: "hidden" }}>
                {[["all", "Toate"], ["assigned", "✅ Alocate"], ["unassigned", "⏳ Nealocate"]].map(([v, l]) => (
                  <button key={v} onClick={() => setTrasMode(v)} style={{ padding: "5px 14px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: trasMode === v ? G : "#f5f5f5", color: trasMode === v ? "#fff" : "#555" }}>{l}</button>
                ))}
              </div>
              <select value={trasMonth} onChange={(e) => setTrasMonth(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12 }}>
                <option value="">Toate lunile</option>
                {trasMonthsList.map(m => <option key={m}>{m}</option>)}
              </select>
              <FastInput value={trasFilter} onChange={(e) => setTrasFilter(e.target.value)} placeholder="🔍 Caută firmă, trasabilitate, denumire..." style={{ flex: 1, minWidth: 200, border: "1px solid #ccc", borderRadius: 6, padding: "5px 10px", fontSize: 12 }} />
              {trasFilter && <button onClick={() => setTrasFilter("")} style={{ background: "none", border: "none", cursor: "pointer", color: "#e53935", fontSize: 16 }}>✕</button>}
            </div>

            {/* Combined Table */}
            <div style={TBL}>
              <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 900 }}>
                <thead><tr>
                  <th style={th({ background: "#6a1b9a", width: 50 })}>Tip</th>
                  <th style={th({ background: "#6a1b9a", width: 50 })}>Serie</th>
                  <th style={th({ background: "#6a1b9a", width: 65 })}>Nr</th>
                  <th style={th({ background: "#6a1b9a", width: 85 })}>Data</th>
                  <th style={th({ background: "#6a1b9a", minWidth: 150 })}>Furnizor / Client</th>
                  <th style={th({ background: "#6a1b9a", width: 110 })}>CNP / CUI</th>
                  <th style={th({ background: "#6a1b9a", minWidth: 200 })}>Denumire</th>
                  <th style={th({ background: "#6a1b9a", width: 75 })}>Cant.(kg)</th>
                  <th style={{ ...th({ background: "#e65100", minWidth: 170 }) }}>🔄 Trasabilitate</th>
                </tr></thead>
                <tbody>
                  {trasFiltered.length === 0 && <tr><td colSpan={9} style={{ textAlign: "center", padding: 20, color: "#aaa" }}>Nicio înregistrare.</td></tr>}
                  {trasFiltered.map((e, i) => {
                    const rowBg = e.type === "PF" ? (i % 2 === 0 ? "#fff" : "#f7faf8") : (i % 2 === 0 ? "#fff8f5" : "#fff3e0");
                    return (
                      <tr key={e.id} style={{ background: rowBg }}>
                        <td style={td({ textAlign: "center", background: e.type === "PF" ? "#e3f2fd" : "#fff3e0", fontWeight: 700, color: e.type === "PF" ? "#1565c0" : "#e65100", fontSize: 11 })}>{e.type}</td>
                        <td style={td({ textAlign: "center", fontWeight: 700, color: e.type === "PF" ? G : "#e65100" })}>{e.serie}</td>
                        <td style={td({ textAlign: "center", fontWeight: 600, color: "#1565c0" })}>{e.nr}</td>
                        <td style={td({ textAlign: "center" })}>{e.data}</td>
                        <td style={td({ fontWeight: 600 })}>{e.furnizor}</td>
                        <td style={td({ fontFamily: "monospace", fontSize: 11 })}>{e.cui_cnp}</td>
                        <td style={td({ fontSize: 11 })}>{e.denumire}</td>
                        <td style={td({ textAlign: "right", background: "#e8f5e9", fontWeight: 700, color: G })}>{fmt(e.cant)}</td>
                        <td style={td({ background: e.trasabilitate ? "#fff3e0" : "#fff" })}>
                          <FastInput style={inp({ fontWeight: e.trasabilitate ? 700 : 400, color: e.trasabilitate ? "#e65100" : "#aaa" })} value={e.trasabilitate || ""} onChange={(ev) => updTrasabilitate(e, ev.target.value)} placeholder="— alocă firmă —" />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot><tr style={{ background: "#6a1b9a", color: "#fff" }}>
                  <td colSpan={7} style={{ padding: "6px 10px", fontWeight: 700, fontSize: 12 }}>TOTAL {trasFiltered.length} din {trasEntries.length}</td>
                  <td style={{ padding: "6px", textAlign: "right", fontWeight: 700 }}>{fmt(trasFiltered.reduce((s, e) => s + e.cant, 0))} kg</td>
                  <td></td>
                </tr></tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ══ RAPOARTE ══ */}
        {tab === "rapoarte" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
              <SC label="Registru PF (linii)" value={registru.length + " buc."} c="#1565c0" bg="#e3f2fd" />
              <SC label="Registru PJ (PV-uri)" value={pvList.length + " buc."} c="#e65100" bg="#fff3e0" />
              <SC label="Total Cant. PF" value={fmt(registru.reduce((s, r) => s + (parseSuma(r.cantitate) || 0), 0)) + " kg"} c={G} bg="#e8f5e9" />
              <SC label="Total Cant. PJ" value={fmt(pvList.reduce((s, p) => s + (p.materiale || []).reduce((ss, m) => ss + (parseSuma(m.cant) || 0), 0), 0)) + " kg"} c="#6a1b9a" bg="#f3e5f5" />
            </div>

            <div style={{ background: "linear-gradient(135deg,#e8f5e9,#f0faf4)", border: "2px solid #a5d6a7", borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: G, fontSize: 13, marginBottom: 12 }}>📅 Filtru perioadă (opțional)</div>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
                <div style={{ flex: "0 0 160px" }}>
                  <label style={LSt}>Data început</label>
                  <DateInput value={rapDateStart} onChange={setRapDateStart} style={{ border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px", background: "#fff", textAlign: "left" }} />
                </div>
                <div style={{ flex: "0 0 160px" }}>
                  <label style={LSt}>Data sfârșit</label>
                  <DateInput value={rapDateEnd} onChange={setRapDateEnd} style={{ border: "1px solid #ccc", borderRadius: 4, padding: "4px 8px", background: "#fff", textAlign: "left" }} />
                </div>
                {(rapDateStart || rapDateEnd) && (
                  <button onClick={() => { setRapDateStart(""); setRapDateEnd(""); }} style={{ padding: "5px 12px", background: "#f5f5f5", border: "1px solid #ccc", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>✕ Resetează</button>
                )}
                <div style={{ fontSize: 11, color: "#666", marginLeft: 10 }}>Lasă gol pentru export complet</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
              <div style={{ background: "#fff", border: "2px solid #1565c0", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>👤</div>
                <div style={{ fontWeight: 700, color: "#1565c0", fontSize: 14, marginBottom: 4 }}>Registru PF</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Borderouri de la persoane fizice<br/>{registru.length} linii disponibile</div>
                <button onClick={() => exportExcel("pf")} disabled={rapLoading || registru.length === 0} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#1565c0", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel PF"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #e65100", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🏢</div>
                <div style={{ fontWeight: 700, color: "#e65100", fontSize: 14, marginBottom: 4 }}>Registru PJ</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Procese verbale firme<br/>{pvList.length} PV-uri disponibile</div>
                <button onClick={() => exportExcel("pj")} disabled={rapLoading || pvList.length === 0} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#e65100", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel PJ"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #059669", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🚛</div>
                <div style={{ fontWeight: 700, color: "#059669", fontSize: 14, marginBottom: 4 }}>Achiziții</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Cele cu Nr. document + borderourile din Registru PF (fără dubluri)<br/>{colRows.filter(r => r.nr_doc).length} din {colRows.length} achiziții eligibile + {registru.filter(r => !borderouInAchizitii(r, colRows.filter(c => c.nr_doc))).length} borderouri</div>
                <button onClick={() => exportExcel("col")} disabled={rapLoading || (colRows.filter(r => r.nr_doc).length === 0 && registru.length === 0)} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#059669", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel Achiziții"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #6a1b9a", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📤</div>
                <div style={{ fontWeight: 700, color: "#6a1b9a", fontSize: 14, marginBottom: 4 }}>Vânzări</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Doar cele cu Nr. document<br/>{livRows.filter(r => r.nr).length} din {livRows.length} eligibile</div>
                <button onClick={() => exportExcel("liv")} disabled={rapLoading || livRows.filter(r => r.nr).length === 0} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#6a1b9a", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel Vânzări"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #00838f", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>⚖️</div>
                <div style={{ fontWeight: 700, color: "#00838f", fontSize: 14, marginBottom: 4 }}>Tichete Cântar</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Toate tichetele (intrare + ieșire)<br/>{ticheteList.length} tichete disponibile</div>
                <button onClick={() => exportExcel("tic")} disabled={rapLoading || ticheteList.length === 0} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#00838f", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel Tichete"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #ef6c00", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📦</div>
                <div style={{ fontWeight: 700, color: "#ef6c00", fontSize: 14, marginBottom: 4 }}>Stoc pe Deșeu</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>Cumulativ: intrat / ieșit / rămas<br/>{calcStoc(getMiscari().filter(m => inRange(m.data))).length} deșeuri distincte</div>
                <button onClick={() => exportExcel("stoc")} disabled={rapLoading} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#ef6c00", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel Stoc"}
                </button>
              </div>

              <div style={{ background: "#fff", border: "2px solid #455a64", borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
                <div style={{ fontWeight: 700, color: "#455a64", fontSize: 14, marginBottom: 4 }}>Raport Complet</div>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 12 }}>PF + PJ + Achiziții + Vânzări + Tichete + Stoc{lunaCentr ? " + Fracții + Centralizator" : ""}<br/>{registru.length + pvList.length + colRows.filter(r => r.nr_doc).length + livRows.filter(r => r.nr).length + ticheteList.length} înregistrări</div>
                {luniFractii.length > 0 ? (
                  <div style={{ marginBottom: 12, fontSize: 11, color: "#455a64" }}>
                    Foile „Fractii” + „Centralizator” pentru:{" "}
                    <select value={rapLunaCentr === "-" ? "-" : lunaCentr} onChange={(e) => setRapLunaCentr(e.target.value)} style={{ border: "1px solid #ccc", borderRadius: 5, padding: "3px 6px", fontSize: 11, marginLeft: 4 }}>
                      {luniFractii.map((l) => <option key={l} value={l}>{numeLunaMare(l)}</option>)}
                      <option value="-">— fără —</option>
                    </select>
                  </div>
                ) : (
                  <div style={{ marginBottom: 12, fontSize: 11, color: "#e65100" }}>Importă fracțiile din tratare în ♻️ DEEE → 🔧 Dezmembrare ca să apară foile „Fractii” și „Centralizator”.</div>
                )}
                <button onClick={() => exportExcel("all")} disabled={rapLoading || (registru.length === 0 && pvList.length === 0 && colRows.filter(r => r.nr_doc).length === 0 && livRows.filter(r => r.nr).length === 0 && ticheteList.length === 0)} style={{ width: "100%", padding: "10px", background: rapLoading ? "#ccc" : "#455a64", color: "#fff", border: "none", borderRadius: 6, cursor: rapLoading ? "wait" : "pointer", fontSize: 13, fontWeight: 700 }}>
                  {rapLoading ? "⏳ Generez..." : "📥 Descarcă Excel Complet"}
                </button>
              </div>
            </div>

            <div style={{ marginTop: 16, background: "#fff8e1", border: "1px solid #ffd54f", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "#666" }}>
              <strong style={{ color: "#e65100" }}>ℹ️ Structură Excel:</strong> Serie • Nr • Data • Furnizor • Adresa • CNP/CUI • Denumire • CodSAGA • Cantitate • PU • CodFSaga • Trasabilitate • Nr NIR • Denumire Deseu • Impozit 10% • Taxa Mediu 2% • Valoare
              <br/><span style={{ fontSize: 11 }}>Câmpurile lipsă (CodSAGA, CodFSaga, Trasabilitate, NIR) rămân goale pentru completare manuală.</span>
            </div>

            {/* ═══ IMPORT / EXPORT TEMPLATES ═══ */}
            <div style={{ marginTop: 24, background: "linear-gradient(135deg,#f5f5f5,#fff)", border: "2px solid #ccc", borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#333", marginBottom: 6 }}>📂 Import / Export Date</div>
              <div style={{ fontSize: 12, color: "#666", marginBottom: 14 }}>
                Descarcă template Excel cu antetul corect, completează-l offline, apoi importă datele.
                Înregistrările deja existente NU sunt afectate — doar se adaugă cele noi.
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
                {Object.entries(IMPORT_SCHEMAS).map(([key, schema]) => (
                  <div key={key} style={{ background: "#fff", border: `2px solid ${schema.color}`, borderRadius: 8, padding: 12 }}>
                    <div style={{ fontWeight: 700, color: schema.color, marginBottom: 8, fontSize: 13 }}>{schema.label}</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => exportTemplate(key)} style={{ flex: 1, background: "#fff", color: schema.color, border: `1px solid ${schema.color}`, borderRadius: 5, padding: "6px 10px", cursor: "pointer", fontSize: 11, fontWeight: 600 }}>📥 Template</button>
                      <button onClick={() => { setImpTarget(key); impFileRef.current?.click(); }} disabled={impLoading} style={{ flex: 1, background: schema.color, color: "#fff", border: "none", borderRadius: 5, padding: "6px 10px", cursor: impLoading ? "wait" : "pointer", fontSize: 11, fontWeight: 600 }}>📤 Import</button>
                    </div>
                  </div>
                ))}
              </div>

              <input
                ref={impFileRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                style={{ display: "none" }}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file || !impTarget) return;
                  const schema = IMPORT_SCHEMAS[impTarget];
                  if (!window.confirm(`Importi datele din "${file.name}" în ${schema.label}?\n\nÎnregistrările existente NU sunt afectate.`)) {
                    e.target.value = "";
                    return;
                  }
                  await importFromExcel(file, impTarget);
                  e.target.value = "";
                }}
              />

              {impLoading && (
                <div style={{ marginTop: 12, padding: 10, background: "#e3f2fd", borderRadius: 6, color: "#1565c0", fontSize: 12, textAlign: "center", fontWeight: 600 }}>
                  ⏳ Se importă datele... așteaptă...
                </div>
              )}

              {impResult && (
                <div style={{ marginTop: 12, padding: 12, background: impResult.success ? "#e8f5e9" : "#ffebee", border: `1px solid ${impResult.success ? G : "#c62828"}`, borderRadius: 6, fontSize: 12 }}>
                  <div style={{ fontWeight: 700, color: impResult.success ? G : "#c62828", marginBottom: 4 }}>
                    {impResult.success ? "✅" : "⚠️"} {impResult.message}
                  </div>
                  {impResult.errors && impResult.errors.length > 0 && (
                    <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontSize: 11, color: "#666" }}>
                      {impResult.errors.map((err, i) => <li key={i}>{err}</li>)}
                    </ul>
                  )}
                  <button onClick={() => setImpResult(null)} style={{ marginTop: 6, background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: 11, textDecoration: "underline" }}>✕ Închide</button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
