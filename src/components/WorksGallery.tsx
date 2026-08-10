"use client";

import Image from "next/image";
import { useState } from "react";
import { trabajos } from "@/data/trabajos";

const filters = ["Todos", "Rejas", "Portones", "Escaleras", "Estructuras", "Muebles"] as const;
const categoryMap: Record<(typeof filters)[number], string> = { Todos: "", Rejas: "Rejas y Aberturas", Portones: "Portones", Escaleras: "Escaleras y Barandas", Estructuras: "Estructuras Metálicas", Muebles: "Muebles y Decoración" };

export function WorksGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("Todos");
  const filtered = active === "Todos" ? trabajos : trabajos.filter(work => work.category === categoryMap[active]);
  return <><section className="flex flex-wrap gap-3 mb-12 justify-center">{filters.map(filter => <button key={filter} type="button" onClick={() => setActive(filter)} className={active === filter ? "px-6 py-2 rounded-full bg-primary-container text-white font-label-bold text-label-bold hover:bg-inverse-primary transition-colors shadow-lg shadow-primary-container/20" : "px-6 py-2 rounded-full border border-outline-variant text-on-surface-variant font-label-bold text-label-bold hover:border-primary hover:text-primary transition-colors bg-surface-dim"}>{filter}</button>)}</section><section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">{filtered.map((work, index) => <div key={work.title} className={`group relative overflow-hidden rounded-xl border border-surface-variant bg-surface-container-low aspect-[4/3] cursor-pointer ${index === 1 ? "lg:col-span-2" : ""}`}><Image className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={work.image} alt={work.title} fill sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" /><div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6"><span className="text-primary font-label-bold text-label-bold uppercase tracking-wider mb-2">{active === "Todos" ? ({ "Rejas y Aberturas": "Rejas", "Escaleras y Barandas": "Escaleras", "Estructuras Metálicas": "Estructuras", "Muebles y Decoración": "Muebles", Portones: "Portones" } as Record<string, string>)[work.category] : active}</span><h3 className="text-headline-lg-mobile font-headline-lg-mobile text-on-background">{work.title}</h3></div><div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-outline to-transparent opacity-50" /></div>)}</section></>;
}
