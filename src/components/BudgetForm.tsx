"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { FileUp, MessageCircle, Send } from "lucide-react";
import { categories } from "@/data/trabajos";

type FormData = { name: string; phone: string; email: string; workType: string; zone: string; description: string };
const initial: FormData = { name: "", phone: "", email: "", workType: "", zone: "", description: "" };

export function BudgetForm() {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sent, setSent] = useState(false);
  const update = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setData(current => ({ ...current, [event.target.name]: event.target.value }));
  const validate = () => {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!data.name.trim()) next.name = "Ingresá tu nombre.";
    if (!data.phone.trim()) next.phone = "Ingresá un teléfono.";
    if (!data.workType) next.workType = "Elegí un tipo de trabajo.";
    if (!data.description.trim()) next.description = "Contanos brevemente qué necesitás.";
    setErrors(next); return Object.keys(next).length === 0;
  };
  const submit = (event: FormEvent) => { event.preventDefault(); setSent(false); if (validate()) setSent(true); };
  const details = [data.name && `Nombre: ${data.name}`, data.phone && `Teléfono: ${data.phone}`, data.email && `Email: ${data.email}`, data.workType && `Trabajo: ${data.workType}`, data.zone && `Zona: ${data.zone}`, data.description && `Descripción: ${data.description}`].filter(Boolean).join("\n");
  const whatsappHref = `https://wa.me/5493517405700?text=${encodeURIComponent(`Hola Herrería L&J, quisiera consultar por un presupuesto.${details ? `\n\n${details}` : ""}`)}`;
  const fieldError = (key: keyof FormData) => errors[key] ? <p className="mt-1.5 text-sm text-red-400">{errors[key]}</p> : null;
  return <form onSubmit={submit} noValidate className="border border-white/10 bg-steel p-5 sm:p-8">
    <div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-semibold">Nombre y apellido *<input className="field mt-2" name="name" value={data.name} onChange={update} autoComplete="name" />{fieldError("name")}</label><label className="text-sm font-semibold">Teléfono *<input className="field mt-2" name="phone" type="tel" value={data.phone} onChange={update} autoComplete="tel" />{fieldError("phone")}</label><label className="text-sm font-semibold">Email<input className="field mt-2" name="email" type="email" value={data.email} onChange={update} autoComplete="email" /></label><label className="text-sm font-semibold">Tipo de trabajo *<select className="field mt-2" name="workType" value={data.workType} onChange={update}><option value="">Seleccionar</option>{categories.slice(1).map(category => <option key={category}>{category}</option>)}</select>{fieldError("workType")}</label></div>
    <label className="mt-5 block text-sm font-semibold">Zona / Barrio<input className="field mt-2" name="zone" value={data.zone} onChange={update} placeholder="Ej. Córdoba Capital" /></label>
    <label className="mt-5 block text-sm font-semibold">Descripción del trabajo *<textarea className="field mt-2 min-h-36 resize-y" name="description" value={data.description} onChange={update} placeholder="Medidas aproximadas, materiales, idea general..." />{fieldError("description")}</label>
    <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-white/20 p-5 text-sm text-muted transition hover:border-ember"><FileUp className="text-ember" /><span><strong className="block text-white">Adjuntar archivo o imagen</strong>JPG, PNG o PDF (máx. 5 MB)</span><input className="sr-only" type="file" accept=".jpg,.jpeg,.png,.pdf" /></label>
    <div className="mt-7 grid gap-3 sm:grid-cols-2"><button type="submit" className="inline-flex items-center justify-center gap-2 rounded-sm bg-ember px-5 py-4 font-bold uppercase"><Send size={18} /> Validar solicitud</button><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-5 py-4 font-bold text-black uppercase"><MessageCircle size={19} /> Enviar por WhatsApp</a></div>
    {sent && <p role="status" className="mt-5 border-l-2 border-whatsapp bg-whatsapp/10 p-4 text-sm text-green-300">Los datos están completos. El envío web se conectará en una próxima etapa; ya podés enviarlos por WhatsApp.</p>}
  </form>;
}
