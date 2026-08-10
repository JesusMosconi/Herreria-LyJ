export function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return <div className="mb-10 max-w-2xl">{eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}<h2 className="display-title text-3xl sm:text-4xl">{title}</h2>{text && <p className="mt-4 leading-7 text-muted">{text}</p>}</div>;
}
