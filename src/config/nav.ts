export type AreaMenu = {
  href: string;
  titolo: string;
  descrizione: string;
  milestone: string;
};

/** Le 6 aree della piattaforma. Nessun'altra area va aggiunta senza approvazione. */
export const AREE: AreaMenu[] = [
  {
    href: "/anagrafiche",
    titolo: "Anagrafiche",
    descrizione: "Clienti, contatti, PA, fornitori e scheda azienda",
    milestone: "M1",
  },
  {
    href: "/segnalatori",
    titolo: "Commerciali e segnalatori",
    descrizione: "Chi ci porta clienti e contatti, con l'albero dei segnalati",
    milestone: "M1",
  },
  {
    href: "/commesse",
    titolo: "Commesse",
    descrizione:
      "Contratti, SAL, fatture da emettere, materiali, scadenze, subappaltatori",
    milestone: "M2",
  },
  {
    href: "/sicurezza",
    titolo: "Sicurezza",
    descrizione: "Documenti di sicurezza e relative scadenze",
    milestone: "M3",
  },
  {
    href: "/contabilita",
    titolo: "Contabilità",
    descrizione: "Fatture da incassare e da pagare scadute (da Free Invoice)",
    milestone: "M4",
  },
  {
    href: "/cash-flow",
    titolo: "Cash flow",
    descrizione: "Previsione semplificata a 12 mesi",
    milestone: "M5",
  },
];
