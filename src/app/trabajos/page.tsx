import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WorksGallery } from "@/components/WorksGallery";

export const metadata: Metadata = { title: "Nuestros trabajos", description: "Galería de trabajos de Herrería L&J en Córdoba." };

export default function TrabajosPage() {
  return <><section className="metal-grid border-b border-white/10 py-20 text-center"><div className="section-shell"><p className="eyebrow mb-4">Nuestro oficio</p><h1 className="display-title text-4xl sm:text-6xl">Nuestros trabajos</h1><p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">Explorá nuestra galería de proyectos de herrería artesanal. Desde robustos portones de seguridad hasta elegantes escaleras de diseño industrial, cada pieza es forjada con precisión y durabilidad.</p></div></section><section className="py-16 sm:py-24"><div className="section-shell"><WorksGallery /></div></section><section className="border-t border-white/10 bg-steel py-16"><div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow mb-2">Tu proyecto puede ser el próximo</p><h2 className="display-title text-3xl">Hagamos algo único</h2></div><Link href="/presupuesto" className="inline-flex items-center justify-center gap-2 rounded-sm bg-ember px-6 py-4 font-bold uppercase">Solicitar presupuesto <ArrowRight size={18} /></Link></div></section></>;
}
