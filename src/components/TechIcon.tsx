import {
  siAngular, siChartdotjs, siConfluence, siCss, siDatadog, siDocker, siExpo, siExpress, siFigma, siFirebase,
  siGit, siGitlab, siHtml5, siJavascript, siJest, siJira, siMongodb, siMysql, siNodedotjs, siPostman, siReact,
  siRedux, siSass, siStorybook, siStyledcomponents, siTailwindcss, siTanstack, siTestinglibrary, siTurborepo,
  siTypescript, siVite, siVitest, siNextdotjs, siSentry, siGoogleanalytics, siGoogletagmanager, siGooglecloud,
  siAsana, siExcalidraw,
} from 'simple-icons';

type SimpleIcon = { path: string; hex: string };

const icons: Record<string, SimpleIcon> = {
  React: siReact,
  'React Native': siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Expo: siExpo,
  'Redux Toolkit': siRedux,
  TanStack: siTanstack,
  Angular: siAngular,
  'Angular Material': siAngular,
  HTML: siHtml5,
  CSS: siCss,
  Sass: siSass,
  Tailwind: siTailwindcss,
  'Styled Components': siStyledcomponents,
  Jest: siJest,
  'Testing Library': siTestinglibrary,
  Vitest: siVitest,
  Storybook: siStorybook,
  'Node.js': siNodedotjs,
  Express: siExpress,
  MongoDB: siMongodb,
  MySQL: siMysql,
  Firestore: siFirebase,
  Git: siGit,
  GitLab: siGitlab,
  Docker: siDocker,
  Vite: siVite,
  Turborepo: siTurborepo,
  Figma: siFigma,
  Postman: siPostman,
  Datadog: siDatadog,
  Jira: siJira,
  Confluence: siConfluence,
  'Chart.js': siChartdotjs,
  'Next.js': siNextdotjs,
  Sentry: siSentry,
  'Google Analytics': siGoogleanalytics,
  'Google Tag Manager': siGoogletagmanager,
  'Google Cloud': siGooglecloud,
  Asana: siAsana,
  Excalidraw: siExcalidraw,
};

/** Brands whose logo is near-black: draw them in the text colour so they show in dark mode. */
function isDark(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 60;
}

function initials(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
}

/** Brand logo for a tool, or a lettered tile when no logo is available. */
export function TechIcon({ name, size = 28 }: { name: string; size?: number }) {
  const icon = icons[name];
  if (!icon) {
    return (
      <span className="tech-fallback" style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">
        {initials(name)}
      </span>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isDark(icon.hex) ? 'currentColor' : `#${icon.hex}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
}
