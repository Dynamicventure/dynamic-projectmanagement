import Link from "next/link";
import { AREE } from "@/config/nav";

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-semibold text-slate-900">Panoramica</h1>
      <p className="mt-1 text-slate-600">Le aree della piattaforma.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {AREE.map((area) => (
          <Link
            key={area.href}
            href={area.href}
            className="rounded-lg border border-slate-200 p-5 hover:border-slate-400"
          >
            <h2 className="font-medium text-slate-900">{area.titolo}</h2>
            <p className="mt-1 text-sm text-slate-600">{area.descrizione}</p>
            <p className="mt-3 text-xs text-slate-400">{area.milestone}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
