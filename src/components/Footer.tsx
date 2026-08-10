import { MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return <footer className="border-t border-white/10 bg-[#0c0e0f] py-10"><div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><Logo /><p className="mt-3 text-sm text-muted">Herrería a medida, hecha para durar.</p></div><div className="space-y-2 text-sm text-muted"><p className="flex items-center gap-2"><MapPin size={16} className="text-ember" /> Córdoba, Argentina</p><a className="flex items-center gap-2 hover:text-white" href="https://wa.me/5493517405700"><MessageCircle size={16} className="text-whatsapp" /> +54 9 3517 40-5700</a></div><p className="text-xs text-muted">© {new Date().getFullYear()} Herrería L&J</p></div></footer>;
}
