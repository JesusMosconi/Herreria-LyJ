import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Clock3, Hammer, MessageCircle, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { heroImage, services, trabajos } from "@/data/trabajos";

const serviceIcons = { Grid3X3: ShieldCheck, DoorOpen: Hammer, ChartNoAxesColumnIncreasing: Hammer, Warehouse: Hammer, Armchair: Hammer };

export default function Home() {
  return <>
    <section className="relative min-h-[700px] overflow-hidden">
      <Image src={heroImage} alt="Trabajo artesanal en hierro" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25" />
      <div className="section-shell relative flex min-h-[700px] items-center py-24">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">Herrería artesanal · Córdoba</p>
          <h1 className="display-title text-5xl leading-[.95] sm:text-6xl lg:text-7xl">Herrería a medida,<br /><span className="text-ember">hecha para durar.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-300">Diseñamos y fabricamos soluciones en hierro con la resistencia, precisión y carácter que tu proyecto necesita.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/presupuesto" className="inline-flex items-center justify-center gap-2 rounded-sm bg-ember px-6 py-4 font-bold uppercase tracking-wide transition hover:bg-[#df6c38]">Solicitar Presupuesto <ArrowRight size={19} /></Link>
            <a href="https://wa.me/5493517405700" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-6 py-4 font-bold text-black uppercase tracking-wide transition hover:bg-[#43e17a]"><MessageCircle size={19} /> Consultar por WhatsApp</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-7 text-sm text-zinc-300"><span className="flex items-center gap-2"><Award className="text-ember" size={20} /> 14 años de experiencia</span><span className="flex items-center gap-2"><ShieldCheck className="text-ember" size={20} /> Trabajo garantizado</span><span className="flex items-center gap-2"><Clock3 className="text-ember" size={20} /> Respuesta rápida</span></div>
        </div>
      </div>
    </section>

    <section className="metal-grid py-24"><div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><SectionHeading eyebrow="Nuestra forja" title="Oficio, precisión y compromiso" text="Desde hace 14 años transformamos hierro en soluciones pensadas para acompañarte toda la vida. Cada trabajo nace de una necesidad real y se fabrica a medida en nuestro taller." /><Link href="/trabajos" className="inline-flex items-center gap-2 font-bold text-ember uppercase">Conocé nuestros trabajos <ArrowRight size={18} /></Link></div><div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10">{[{n:"14+",t:"Años de experiencia"},{n:"100%",t:"A medida"},{n:"5",t:"Especialidades"},{n:"CBA",t:"Córdoba y alrededores"}].map(x => <div key={x.t} className="bg-steel p-7 sm:p-10"><p className="font-display text-3xl font-extrabold text-ember sm:text-4xl">{x.n}</p><p className="mt-2 text-sm text-muted">{x.t}</p></div>)}</div></div></section>

    <section className="py-24"><div className="section-shell"><SectionHeading eyebrow="Lo que hacemos" title="Nuestros servicios" text="Soluciones integrales en metal para todos los niveles de exigencia." /><div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{services.map((service, index) => { const Icon = serviceIcons[service.icon]; return <article key={service.title} className={`group bg-steel p-7 transition hover:bg-[#23272a] ${index === services.length - 1 ? "lg:col-span-2" : ""}`}><Icon className="mb-8 text-ember" size={34} /><h3 className="font-display text-xl font-bold uppercase">{service.title}</h3><p className="mt-3 leading-6 text-muted">{service.description}</p></article>})}</div></div></section>

    <section className="bg-steel py-24"><div className="section-shell"><div className="flex items-end justify-between gap-6"><SectionHeading eyebrow="Galería" title="Trabajos destacados" text="Obras que hablan de nuestra capacidad técnica." /><Link href="/trabajos" className="mb-10 hidden items-center gap-2 font-bold text-ember sm:flex">VER TODOS <ArrowRight size={18} /></Link></div><div className="grid gap-5 md:grid-cols-3">{trabajos.slice(0,3).map((work, i) => <article key={work.title} className={`group relative overflow-hidden ${i === 0 ? "md:col-span-2" : ""} h-80`}><Image src={work.image} alt={work.title} fill className="object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" /><div className="absolute inset-x-0 bottom-0 p-6"><p className="eyebrow">{work.category}</p><h3 className="mt-2 font-display text-xl font-bold">{work.title}</h3></div></article>)}</div></div></section>

    <section className="border-y border-white/10 bg-ember py-16 text-center"><div className="section-shell"><h2 className="display-title text-3xl sm:text-4xl">¿Tenés un proyecto en mente?</h2><p className="mx-auto mt-3 max-w-xl text-white/80">Contanos qué necesitás y te ayudamos a convertirlo en una pieza hecha para durar.</p><Link href="/presupuesto" className="mt-7 inline-flex items-center gap-2 rounded-sm bg-black px-6 py-4 font-bold uppercase">Pedir presupuesto <ArrowRight size={18} /></Link></div></section>
  </>;
}
