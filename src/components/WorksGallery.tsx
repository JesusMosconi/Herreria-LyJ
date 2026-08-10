"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { categories, trabajos, type Category } from "@/data/trabajos";

export function WorksGallery() {
  const [active, setActive] = useState<Category>("Todos");
  const filtered = active === "Todos" ? trabajos : trabajos.filter(work => work.category === active);
  return <>
    <div className="mb-10 flex gap-2 overflow-x-auto pb-3" role="group" aria-label="Filtrar trabajos por categoría">{categories.map(category => <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={active === category} className={`shrink-0 rounded-sm border px-4 py-2.5 text-sm font-semibold transition ${active === category ? "border-ember bg-ember text-white" : "border-white/15 text-muted hover:border-white/40 hover:text-white"}`}>{category}</button>)}</div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(work => <article key={work.title} className="group overflow-hidden border border-white/10 bg-steel"><div className="relative h-72 overflow-hidden"><Image src={work.image} alt={work.title} fill className="object-cover transition duration-500 group-hover:scale-105" /><span className="absolute top-4 left-4 bg-black/80 px-3 py-1.5 text-xs font-bold text-ember uppercase backdrop-blur">{work.category}</span></div><div className="p-6"><h2 className="font-display text-xl font-bold">{work.title}</h2><p className="mt-3 flex items-center gap-2 text-sm text-muted"><MapPin size={15} className="text-ember" /> {work.location}</p></div></article>)}</div>
    {filtered.length === 0 && <p className="py-16 text-center text-muted">Todavía no hay trabajos en esta categoría.</p>}
  </>;
}
