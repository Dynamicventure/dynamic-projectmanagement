# Dynamic Venture — Project management

Piattaforma interna di project management per gli amministratori di Dynamic Venture srl (3 utenti).

## Aree (perimetro chiuso)

1. **Anagrafiche** — clienti, contatti, PA, fornitori, scheda azienda
2. **Commerciali e segnalatori** — chi porta clienti/contatti, con l'albero dei segnalati
3. **Commesse** — contratti, SAL, fatture da emettere, materiali da ordinare, attività in scadenza, subappaltatori
4. **Sicurezza** — documenti di sicurezza e scadenze
5. **Contabilità** — fatture da incassare e da pagare scadute (fonte: Free Invoice)
6. **Cash flow** — previsione semplificata a 12 mesi

## Stack

- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- Supabase (Postgres, Auth, RLS) — region UE
- Vercel (region `fra1`), deploy automatico da GitHub

## Sviluppo locale

```bash
cp .env.example .env.local   # compilare con URL e publishable key di Supabase
pnpm install
pnpm dev
```

Comandi: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm format`.

Controllo di stato: `GET /api/health` → `{ status, versione, supabase }`.

## Deploy

Vercel collegato al repository GitHub: ogni push crea un'anteprima, `main` va in produzione.
Variabili da impostare in Vercel (Production e Preview):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Milestone

|     | Contenuto                                                    | Stato   |
| --- | ------------------------------------------------------------ | ------- |
| M0  | Scaffolding, CI, deploy vuoto                                | fatto   |
| M1  | Login 3 utenti, anagrafiche, segnalatori, partitario cliente | da fare |
| M2  | Commesse                                                     | da fare |
| M3  | Sicurezza                                                    | da fare |
| M4  | Contabilità (import Free Invoice)                            | da fare |
| M5  | Cash flow 12 mesi                                            | da fare |
