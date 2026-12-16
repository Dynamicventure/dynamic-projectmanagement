# Regole di lavoro per questo repository

- Interfaccia, testi e commenti in **italiano**. Importi in euro (`formatEuro`), date gg/mm/aaaa (`formatData`).
- Perimetro chiuso a **6 aree** (vedi `src/config/nav.ts`). Nessuna nuova area senza approvazione esplicita.
- Una milestone alla volta: non iniziare la successiva senza richiesta esplicita.
- Prima di scrivere codice per una milestone: piano, poi attesa di approvazione.
- Modifiche al database solo tramite migrazioni versionate in `supabase/migrations/`, mai a mano sul progetto.
- Tutte le tabelle con RLS attiva; accesso consentito solo agli utenti autenticati amministratori.
- Mai committare segreti: il repository è **pubblico**. Solo `.env.example` con segnaposto.
- Prima di ogni push: `pnpm lint && pnpm typecheck && pnpm test && pnpm build` devono passare.
- I documenti non si caricano: si salvano i link OneDrive.
