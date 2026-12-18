'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState, type ComponentType, type MouseEvent, type SVGProps } from 'react';
import { features, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { href } from '@/lib/i18n';
import {
  ArrowUpIcon, BriefcaseIcon, CloseIcon, FingerprintIcon, HomeIcon, MenuIcon, MoonIcon, PaletteIcon, PhoneIcon, SunIcon, ToolsIcon,
} from './Icons';
import { LogoMark } from './Logo';

type NavKey = Exclude<keyof Dictionary['nav'], 'label'>;
const SECTIONS: { id: string; key: NavKey; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { id: 'home', key: 'home', Icon: HomeIcon },
  { id: 'about', key: 'about', Icon: FingerprintIcon },
  { id: 'experience', key: 'experience', Icon: BriefcaseIcon },
  { id: 'tools', key: 'tools', Icon: ToolsIcon },
  ...(features.portfolio ? [{ id: 'portfolio', key: 'portfolio' as NavKey, Icon: PaletteIcon }] : []),
  { id: 'contacts', key: 'contacts', Icon: PhoneIcon },
];

type Theme = 'light' | 'dark';

/** The saved theme, or the system preference if the visitor never chose one. */
function preferredTheme(): Theme {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage blocked */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useTheme(lang: Locale) {
  const [theme, setTheme] = useState<Theme>('light');
  // Switching language swaps the [lang] root layout, and React then clears the
  // data-theme attribute the start-up script put on <html>. Re-apply it here,
  // so changing language never changes the theme.
  useLayoutEffect(() => {
    const current = preferredTheme();
    document.documentElement.dataset.theme = current;
    setTheme(current);
  }, [lang]);
  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  };
  return [theme, toggle] as const;
}

/** Which section fills most of the screen right now (home page only). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

/**
 * Fixed site chrome:
 * - top-left: the main logo (not on the first screen, which has the big wordmark)
 * - top-right: language and theme, always visible
 * - right edge: section icons; hovering one slides its name out. Hidden on the first screen.
 */
export function SideNav({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pathname = usePathname();
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const active = useActiveSection(isHome);
  const [theme, toggleTheme] = useTheme(lang);
  const onFirstScreen = isHome && active === 'home';

  // Back-to-top button: shown once the visitor has scrolled away from the top.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 120);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);
  const showToTop = scrolled && !onFirstScreen;
  const toTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    if (isHome) window.history.replaceState(window.history.state, '', '#home');
  };

  // Mobile menu (hamburger). On desktop the rail is shown instead.
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const closeMenu = (returnFocus = false) => {
    setMenuOpen(false);
    if (returnFocus) burgerRef.current?.focus();
  };
  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMenu(true);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);
  useEffect(() => setMenuOpen(false), [pathname]);

  const otherLang: Locale = lang === 'en' ? 'pt' : 'en';
  const otherHref = pathname.replace(/^\/(en|pt)(?=\/|$)/, `/${otherLang}`);

  /**
   * On the home page, scroll to the section ourselves. A plain hash link does
   * nothing when the URL already ends in that hash (e.g. "Back to top" a second
   * time after scrolling down by hand). Other pages navigate to /lang/#id as usual.
   */
  const goToSection = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: id === 'home' ? 0 : target.offsetTop, behavior: smooth ? 'smooth' : 'auto' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <>
      {/* Mobile only: solid bar behind the logo and buttons, so text scrolls under it
          instead of around the logo. Not on the first screen. */}
      <div className="topbar" data-hidden={onFirstScreen} aria-hidden="true" />
      <Link
        href={href(lang, '#home')}
        className="corner corner--logo"
        onClick={goToSection('home')}
        data-track="nav_click"
        data-track-section="home"
        data-track-source="logo"
        aria-label={t.menu.logo}
        data-hidden={onFirstScreen}
        inert={onFirstScreen}
      >
        <LogoMark size={40} />
      </Link>

      <div className="corner corner--settings" role="group" aria-label={t.menu.settings}>
        <Link
          className="square-btn"
          href={otherHref}
          hrefLang={otherLang}
          lang={otherLang}
          data-track="language_switch"
          data-track-to={otherLang}
          aria-label={t.menu.switchTo}
          title={t.menu.switchTo}
          scroll={false}
          onClick={() => localStorage.setItem('lang', otherLang)}
        >
          {otherLang.toUpperCase()}
        </Link>
        <button
          type="button"
          className="square-btn"
          onClick={toggleTheme}
          data-track="theme_toggle"
          data-track-to={theme === 'dark' ? 'light' : 'dark'}
          aria-label={theme === 'dark' ? t.menu.light : t.menu.dark}
          title={theme === 'dark' ? t.menu.light : t.menu.dark}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <button
          ref={burgerRef}
          type="button"
          className="square-btn burger-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t.menu.close : t.menu.open}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <button
        type="button"
        className="square-btn to-top"
        onClick={toTop}
        data-track="back_to_top"
        aria-label={t.menu.top}
        title={t.menu.top}
        data-hidden={!showToTop}
        inert={!showToTop}
      >
        <ArrowUpIcon />
      </button>

      {menuOpen && <button type="button" className="mobile-menu__scrim" aria-hidden="true" tabIndex={-1} onClick={() => closeMenu()} />}
      <nav id="mobile-menu" ref={menuRef} className="mobile-menu" aria-label={t.nav.label} hidden={!menuOpen}>
        <ul>
          {SECTIONS.map(({ id, key, Icon }) => (
            <li key={id}>
              <Link
                className="mobile-menu__item"
                data-track="nav_click"
                data-track-section={id}
                data-track-source="mobile_menu"
                href={href(lang, `#${id}`)}
                aria-current={active === id && id !== 'home' ? 'true' : undefined}
                onClick={(e) => {
                  goToSection(id)(e);
                  closeMenu();
                }}
              >
                <span className="mobile-menu__icon"><Icon /></span>
                {t.nav[key]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav className="rail" aria-label={t.nav.label} data-hidden={onFirstScreen} inert={onFirstScreen}>
        <ul className="rail__list">
          {SECTIONS.map(({ id, key, Icon }) => (
            <li key={id}>
              <Link
                className="rail__item"
                data-track="nav_click"
                data-track-section={id}
                data-track-source="side_rail"
                href={href(lang, `#${id}`)}
                onClick={goToSection(id)}
                aria-current={active === id && id !== 'home' ? 'true' : undefined}
              >
                <span className="rail__label">{t.nav[key]}</span>
                <span className="rail__icon"><Icon /></span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
