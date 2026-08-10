"use client";

import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [{ href: "/", label: "Inicio" }, { href: "/trabajos", label: "Trabajos" }, { href: "/presupuesto", label: "Presupuesto" }];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-iron/95 backdrop-blur">
      <div className="section-shell flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {links.map((link) => <Link key={link.href} href={link.href} className={`border-b-2 py-2 text-sm font-semibold uppercase tracking-wider transition ${pathname === link.href ? "border-ember text-white" : "border-transparent text-muted hover:text-white"}`}>{link.label}</Link>)}
        </nav>
        <a href="https://wa.me/5493517405700" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-sm border border-whatsapp px-4 py-2.5 text-sm font-bold text-whatsapp transition hover:bg-whatsapp hover:text-black lg:flex"><MessageCircle size={18} /> WhatsApp</a>
        <button type="button" onClick={() => setOpen(!open)} className="p-2 md:hidden" aria-expanded={open} aria-label="Abrir menú">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="border-t border-white/10 bg-iron px-4 py-4 md:hidden">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`block border-l-2 px-4 py-3 font-semibold ${pathname === link.href ? "border-ember text-white" : "border-transparent text-muted"}`}>{link.label}</Link>)}</nav>}
    </header>
  );
}
