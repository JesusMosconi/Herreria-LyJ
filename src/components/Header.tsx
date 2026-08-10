"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [{ href: "/", label: "Inicio" }, { href: "/trabajos", label: "Trabajos" }, { href: "/presupuesto", label: "Presupuesto" }];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="fixed top-0 left-0 w-full z-50 bg-background border-b border-outline-variant shadow-[0_1px_0_0_rgba(255,255,255,0.02)]"><div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-[1280px] mx-auto"><Link className="text-headline-lg-mobile md:text-headline-lg font-headline-lg-mobile md:font-headline-lg font-bold text-on-background tracking-tighter" href="/">Herrería L&amp;J</Link><nav className="hidden md:flex gap-8 items-center h-full">{links.map(link => <Link key={link.href} className={pathname === link.href ? "text-label-bold font-label-bold text-primary border-b-2 border-primary pt-[2px] flex items-center h-full" : "text-label-bold font-label-bold text-on-surface-variant hover:text-primary transition-colors duration-200 flex items-center h-full"} href={link.href}>{link.label}</Link>)}</nav><div className="hidden md:block"><a className="inline-flex items-center gap-2 bg-transparent border border-[#25D366] text-[#25D366] text-label-bold font-label-bold px-4 py-2 rounded-xl hover:bg-[#25D366]/10 transition-colors active:scale-95" href="https://wa.me/5493517405700" target="_blank" rel="noreferrer"><span className="material-symbols-outlined text-[18px]">forum</span>WhatsApp</a></div><button className="md:hidden text-on-background active:scale-95 transition-transform p-2" type="button" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}><span className="material-symbols-outlined">{open ? "close" : "menu"}</span></button></div>{open && <nav className="md:hidden bg-background border-t border-outline-variant px-margin-mobile pb-4">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-label-bold font-label-bold text-on-surface-variant">{link.label}</Link>)}</nav>}</header>;
}
