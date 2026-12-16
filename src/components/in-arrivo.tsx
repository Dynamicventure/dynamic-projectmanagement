import { AREE } from "@/config/nav";

/** Segnaposto per le aree non ancora sviluppate. */
export function InArrivo({ href }: { href: string }) {
  const area = AREE.find((a) => a.href === href);
  if (!area) return null;
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">{area.titolo}</h1>
      <p className="mt-1 text-slate-600">{area.descrizione}</p>
      <p className="mt-6 inline-block rounded-md border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500">
        In arrivo — milestone {area.milestone}
      </p>
    </section>
  );
}
