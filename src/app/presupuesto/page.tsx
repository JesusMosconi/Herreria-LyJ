import type { Metadata } from "next";
import { BudgetForm } from "@/components/BudgetForm";

export const metadata: Metadata = { title: "Presupuesto", description: "Pedí un presupuesto de herrería a medida en Córdoba." };

export default function PresupuestoPage() {
  return <main className="flex-grow pt-28 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto w-full"><div className="mb-12 md:mb-16"><h1 className="text-headline-xl font-headline-xl text-on-background mb-4 uppercase">Construimos en <span className="text-primary-container">Hierro</span></h1><p className="text-body-md font-body-md text-on-surface-variant max-w-2xl border-l-2 border-primary-container pl-4">Detallá tu proyecto a continuación. Ya sea una estructura compleja o un diseño a medida, nuestro equipo artesanal está listo para forjar tu idea con precisión industrial.</p></div><BudgetForm /></main>;
}
