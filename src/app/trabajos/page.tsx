import type { Metadata } from "next";
import { WorksGallery } from "@/components/WorksGallery";

export const metadata: Metadata = { title: "Nuestros trabajos", description: "Galería de trabajos de Herrería L&J en Córdoba." };

export default function TrabajosPage() {
  return <main className="flex-grow pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto w-full"><section className="mb-16 md:mb-24 text-center"><h1 className="text-headline-xl font-headline-xl mb-6 text-on-background uppercase tracking-tight">Nuestros Trabajos</h1><p className="max-w-2xl mx-auto text-on-surface-variant">Explora nuestra galería de proyectos de herrería artesanal. Desde robustos portones de seguridad hasta elegantes escaleras de diseño industrial, cada pieza es forjada con precisión y durabilidad.</p></section><WorksGallery /></main>;
}
