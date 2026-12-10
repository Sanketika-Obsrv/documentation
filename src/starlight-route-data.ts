import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import openapiSections from './data/openapi-sections.json';

/**
 * Hide the "On this page" table of contents when it would only contain the
 * auto-generated "Overview" entry — i.e. the page has no h2/h3 headings.
 *
 * Starlight always seeds `toc.items` with an "Overview" link to the top of the
 * page, so a heading-less page still renders an "ON THIS PAGE" panel with a
 * single, meaningless entry. Nulling `toc` here makes Starlight skip the right
 * sidebar entirely (see `TwoColumnContent.astro`) and drop the `data-has-toc`
 * attribute (see `Page.astro`), so the main content expands to full width.
 */
/** Total entries in the ToC tree, including nested children. */
function countEntries(items: Array<{ children?: unknown[] }>): number {
  return items.reduce(
    (total, item) => total + 1 + countEntries((item.children as typeof items) ?? []),
    0
  );
}

/**
 * starlight-openapi titles every tag landing page "Overview", so clicking
 * "Dataset Management" in the sidebar opened a page whose heading, browser tab
 * and contents panel all said "Overview" instead. Setting the title here fixes
 * all three at once, because everything downstream reads `entry.data.title`.
 *
 * The plugin also renders the tag name as the page's first h2, which duplicated
 * the corrected h1, so that entry is dropped from the contents panel too; the
 * stylesheet hides the heading itself.
 */
interface RetitleRoute {
  entry: { data: { title: string } };
  toc?: { items: unknown[] };
  head?: Array<{ tag: string; content?: string; attrs?: Record<string, unknown> }>;
}

function retitleApiTagPage(route: RetitleRoute, pathname: string) {
  const match = pathname.match(/\/guides\/api-specification\/operations\/tags\/(.+?)\/?$/);
  if (!match) return;

  const sections = openapiSections as Record<string, { label: string; slug: string }>;
  const label = Object.values(sections).find((section) => section.slug === match[1])?.label;
  if (!label) return;

  const previous = route.entry.data.title;
  route.entry.data.title = label;

  /* Starlight precomputes `route.head` — including the <title> and the social
     meta tags — before middleware runs, so updating entry.data.title alone
     leaves the browser tab and link previews saying "Overview". */
  for (const tag of route.head ?? []) {
    if (tag.tag === 'title' && typeof tag.content === 'string') {
      tag.content = tag.content.replace(previous, label);
    }
    const content = tag.attrs?.content;
    if (typeof content === 'string' && content.includes(previous)) {
      tag.attrs!.content = content.replace(previous, label);
    }
  }

  if (route.toc) {
    route.toc.items = (route.toc.items as Array<{ text?: string }>).filter(
      (item) => item.text !== label
    );
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  retitleApiTagPage(route as never, context.url.pathname);
  // The first entry is always the synthetic "Overview" link. Headings can nest
  // beneath it (e.g. a page of only h3s), so count the whole tree rather than
  // just the top-level length: <= 1 means "Overview" is the only entry.
  if (route.toc && countEntries(route.toc.items) <= 1) {
    route.toc = undefined;
  }
});
