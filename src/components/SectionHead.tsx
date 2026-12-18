type Props = { n: number; id: string; title: string; intro?: string };

/** Numbered section heading: "01" in yellow, the title, and an optional intro line. */
export function SectionHead({ n, id, title, intro }: Props) {
  return (
    <header className="head reveal">
      <p className="head__n" aria-hidden="true">{String(n).padStart(2, '0')}</p>
      <h2 id={id} className="head__title">{title}</h2>
      {intro && <p className="head__intro">{intro}</p>}
    </header>
  );
}
