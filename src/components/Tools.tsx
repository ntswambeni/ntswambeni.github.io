import { toolGroups, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { SectionHead } from './SectionHead';
import { TechIcon } from './TechIcon';

export function Tools({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="tools" className="panel" aria-labelledby="tools-title">
      <div className="container">
        <SectionHead n={3} id="tools-title" title={t.tools.title} intro={t.tools.intro} />
        <div className="tool-groups">
          {toolGroups.map((group, i) => (
            <div key={group.title.en} className="tool-group reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <h3 className="tool-group__title">{group.title[lang]}</h3>
              <ul className="chips">
                {group.items.map((name) => (
                  <li key={name} className="chip">
                    <TechIcon name={name} size={18} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
