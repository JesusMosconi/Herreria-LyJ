import { MessageCircle } from "lucide-react";

export function WhatsAppFloatingButton() {
  return <a href="https://wa.me/5493517405700" target="_blank" rel="noreferrer" aria-label="Consultar por WhatsApp" className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-black shadow-[0_8px_30px_rgba(37,211,102,.35)] transition hover:scale-105"><MessageCircle size={28} fill="currentColor" /></a>;
}
