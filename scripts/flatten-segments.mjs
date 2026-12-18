/**
 * Next.js static export writes route-segment prefetch files as folders
 * (e.g. out/en/__next.$d$lang/__PAGE__.txt), but the client requests them as
 * flat names (out/en/__next.$d$lang.__PAGE__.txt). Hosts like GitHub Pages
 * have no rewrites, so we add flat copies next to the folders after the build.
 */
import { copyFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'out';
let copied = 0;

function flatten(dir, prefix, parent) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const flatName = `${prefix}.${name}`;
    if (statSync(path).isDirectory()) flatten(path, flatName, parent);
    else {
      copyFileSync(path, join(parent, flatName));
      copied++;
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory() || name === '_next') continue;
    if (name.startsWith('__next.')) flatten(path, name, dir);
    else walk(path);
  }
}

walk(OUT);
console.log(`flatten-segments: added ${copied} prefetch file(s)`);
