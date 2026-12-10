import { getCollection } from 'astro:content';

/**
 * The newest documented Obsrv release, derived from the release-notes pages.
 *
 * Deriving it rather than hardcoding a version string means the header badge
 * cannot drift from the release notes: publishing `release-notes/2.3.0/` is
 * enough to update it, with nothing else to remember.
 */
export interface LatestRelease {
  /** e.g. "2.2.1" */
  version: string;
  /** Site-absolute URL of that release's page. */
  href: string;
}

/** Sort key for a dotted version; non-numeric parts sort lowest. */
function parse(version: string): number[] {
  return version.split('.').map((part) => Number.parseInt(part, 10) || 0);
}

function compare(a: string, b: string): number {
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] ?? 0) - (y[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export async function getLatestRelease(): Promise<LatestRelease | undefined> {
  const entries = await getCollection('docs', ({ id }) => id.startsWith('release-notes/'));

  /* Collection ids are already slugified, which strips the dots — 2.2.1 becomes
     "221" — so the version is read from the title ("Obsrv 2.2.1" / "2.2.1")
     where it survives intact. The id is still the page's URL path. */
  const candidates = entries
    .map((entry) => ({
      id: entry.id,
      version: /(\d+\.\d+(?:\.\d+)?)/.exec(String(entry.data.title ?? ''))?.[1] ?? '',
    }))
    // Skips the section index and the archive, which carry no version of their own.
    .filter(({ version }) => version !== '');

  if (candidates.length === 0) return undefined;

  const latest = candidates.reduce((best, next) =>
    compare(next.version, best.version) > 0 ? next : best
  );

  return { version: latest.version, href: `/${latest.id}/` };
}
