"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AREE } from "@/config/nav";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-50 p-4">
      <Link href="/" className="mb-6 block">
        <span className="block text-lg font-semibold text-slate-900">
          Dynamic Venture
        </span>
        <span className="block text-xs text-slate-500">Project management</span>
      </Link>
      <ul className="space-y-1">
        {AREE.map((area) => {
          const attiva = pathname.startsWith(area.href);
          return (
            <li key={area.href}>
              <Link
                href={area.href}
                className={`block rounded-md px-3 py-2 text-sm ${
                  attiva
                    ? "bg-slate-900 font-medium text-white"
                    : "text-slate-700 hover:bg-slate-200"
                }`}
              >
                {area.titolo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
