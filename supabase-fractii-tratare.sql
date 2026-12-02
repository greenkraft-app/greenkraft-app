-- Fractiile rezultate din tratare, importate lunar din Excel (Rapoarte -> „Fractii din tratare”).
-- Din ele se fac foile „Fractii” si „Centralizator <Luna>” din Raportul Complet.
-- Ruleaza o singura data in Supabase -> SQL Editor (e sigur si daca il rulezi din nou: nu sterge si nu dubleaza nimic).
-- Creeaza doar un tabel NOU; nu atinge tabelele existente.

create table if not exists public.fractii_tratare (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  luna text not null,                    -- luna fractiilor, format LL.AAAA (ex: 11.2026)
  cod_tratat text not null,              -- codul deseului tratat = numele foii din Excel (ex: 16 02 14, 20 01 36)
  ord integer not null default 0,        -- ordinea din fisier
  cod_fractie text not null default '',  -- ex: 19 12 02
  den_fractie text not null default '',  -- ex: Fier
  kg numeric not null default 0,
  procent numeric not null default 0,    -- „% din Dezmembrat”, asa cum e in fisier
  fisier text not null default '',       -- numele fisierului importat
  lot text not null default '',          -- identifica un import; la reimport, cel vechi se sterge dupa ce cel nou e salvat
  importat_de text not null default ''
);
create index if not exists fractii_tratare_luna_idx on public.fractii_tratare (luna, cod_tratat);

alter table public.fractii_tratare enable row level security;
drop policy if exists "acces_aplicatie" on public.fractii_tratare;
create policy "acces_aplicatie" on public.fractii_tratare for all using (true) with check (true);
