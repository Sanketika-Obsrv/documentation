// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightScrollToTop from 'starlight-scroll-to-top';
import starlightImageZoom from 'starlight-image-zoom';
import starlightLinksValidator from 'starlight-links-validator';
import starlightOpenAPI from 'starlight-openapi';

// Local Starlight plugin that applies our Expressive Code (code-block) styling.
// Lives in a plugin — rather than the top-level `expressiveCode` option — so it
// runs AFTER starlight-openapi (which otherwise overwrites `expressiveCode`).
// The Starlight defaults ship a very muted light-theme palette (near-black
// tokens that read as un-highlighted); GitHub's themes give vivid, familiar
// syntax colours in both modes, with a softer frame (rounded, subtle border,
// no heavy shadow). We spread any existing config so starlight-openapi's
// `removeUnusedThemes: false` (needed for its API examples) is preserved.
const obsrvCodeStyles = {
  name: 'obsrv-code-styles',
  hooks: {
    'config:setup'({ config, updateConfig }) {
      const existing = typeof config.expressiveCode === 'object' ? config.expressiveCode : {};
      updateConfig({
        expressiveCode: {
          ...existing,
          themes: ['github-dark-default', 'github-light-default'],
          styleOverrides: {
            ...(existing.styleOverrides ?? {}),
            borderRadius: '10px',
            borderColor: 'var(--obsrv-sidebar-border)',
            codeFontFamily: 'var(--sl-font-mono)',
            codeFontSize: '0.85rem',
            codeLineHeight: '1.6',
            uiFontFamily: 'var(--sl-font)',
            frames: {
              shadowColor: 'transparent',
              editorActiveTabIndicatorBottomColor: 'var(--sl-color-accent)',
            },
          },
        },
      });
    },
  },
};

export default defineConfig({
  // Served at the root of the custom domain (https://docs.obsrv.ai), so no base
  // path. Root-absolute internal links/images resolve directly.
  site: 'https://docs.obsrv.ai',
  redirects: {
    // --- IA restructure: the "Guides" / "How-Tos" genre split was replaced by
    // journey sections (Install & Deploy, Working with Data, Operations, Extend).
    // How-Tos was the only section whose pages fanned out to several new homes,
    // so these are the only content URLs that moved.
    '/how-tos': '/operations',
    '/guides': '/guides/installation',
    // How-Tos -> Working with Data
    '/how-tos/create-a-dataset': '/data/create-a-dataset',
    '/how-tos/register-a-connector': '/data/register-a-connector',
    '/how-tos/query-data-out': '/data/query-data-out',
    '/guides/management-console-guide': '/data/management-console-guide',
    '/guides/example-datasets': '/data/example-datasets',
    '/guides/example-datasets/1mg-drug-data': '/data/example-datasets/1mg-drug-data',
    '/guides/example-datasets/opentelemetry-otel-integration': '/data/example-datasets/opentelemetry-otel-integration',
    // How-Tos -> Install & Deploy (these are Helm / broker-level tasks)
    '/how-tos/configure-lakehouse-store': '/guides/installation/configure/lakehouse-store',
    '/how-tos/managed-kafka-integration': '/guides/installation/configure/managed-kafka',
    '/how-tos/sanity-checklist': '/guides/installation/sanity-checklist',
    // How-Tos -> Operations
    '/how-tos/data-backup-and-restoration': '/operations/data-backup-and-restoration',
    '/how-tos/aws-acm-ssl-configuration': '/guides/installation/aws-installation-guide/acm-ssl-configuration',
    '/how-tos/troubleshoot': '/operations/troubleshoot',
    '/how-tos/troubleshoot/obsrv-error-codes-and-resolution': '/operations/troubleshoot/obsrv-error-codes-and-resolution',
    '/how-tos/troubleshoot/obsrv-troubleshooting-guide': '/operations/troubleshoot/obsrv-troubleshooting-guide',
    '/how-tos/alerts-and-notifications': '/operations/alerts-and-notifications',
    '/how-tos/alerts-and-notifications/alerts-modification': '/operations/alerts-and-notifications/alerts-modification',
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions': '/operations/alerts-and-notifications/alerts-and-recommended-actions',
    // infra-alerts held 53 alerts; it was split at the ALERT_1022/1023 boundary.
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions/infra-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/infra-resource-alerts',
    '/operations/alerts-and-notifications/alerts-and-recommended-actions/infra-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/infra-resource-alerts',
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions/ingestion-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/ingestion-alerts',
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions/processing-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/processing-alerts',
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions/querying-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/querying-alerts',
    '/how-tos/alerts-and-notifications/alerts-and-recommended-actions/storage-alerts': '/operations/alerts-and-notifications/alerts-and-recommended-actions/storage-alerts',
    '/how-tos/alerts-and-notifications/notifications': '/operations/alerts-and-notifications/notifications',
    '/how-tos/alerts-and-notifications/notifications/alerts-notification-setup': '/operations/alerts-and-notifications/notifications/alerts-notification-setup',
    '/how-tos/alerts-and-notifications/notifications/notification-template-setup': '/operations/alerts-and-notifications/notifications/notification-template-setup',
    '/how-tos/alerts-and-notifications/notifications/sample-notification-templates': '/operations/alerts-and-notifications/notifications/sample-notification-templates',
    '/how-tos/migration-guide/migration-plan-obsrv-ga-to-obsrv-1-0': '/operations/migration-guide/migration-plan-obsrv-ga-to-obsrv-1-0',
    '/how-tos/migration-guide/migration-guide-obsrv-1x-to-obsrv-2x': '/operations/migration-guide/migration-guide-obsrv-1x-to-obsrv-2x',
    // Scale Infrastructure: top-level -> nested under Operations. The first hop
    // (/how-tos/scale-infrastructure -> /scale-infrastructure) is kept as a
    // direct redirect to the final URL so the old links still resolve in one go.
    '/scale-infrastructure': '/operations/scale-infrastructure',
    '/scale-infrastructure/autoscaling-components': '/operations/scale-infrastructure/autoscaling-components',
    '/scale-infrastructure/autoscaling-volumes': '/operations/scale-infrastructure/autoscaling-volumes',
    '/how-tos/scale-infrastructure': '/operations/scale-infrastructure',
    '/how-tos/scale-infrastructure/autoscaling-components': '/operations/scale-infrastructure/autoscaling-components',
    '/how-tos/scale-infrastructure/autoscaling-volumes': '/operations/scale-infrastructure/autoscaling-volumes',
    // How-Tos -> Extend Obsrv
    '/how-tos/custom-code-injection': '/extend/custom-code-injection',
    // The Developer Guide is contributor onboarding ("fork, clone, build"), not
    // extension work, so it moved next to Community under About.
    '/guides/developer-guide': '/about/contributing',
    '/how-tos/quickstart': '/guides/installation/quickstart',
    // The Explore section was dissolved into About; its index page is gone but
    // the URL was published, so send it to the section that absorbed it.
    '/explore': '/about',
    // Three pages were removed outright. They were orphaned from the sidebar
    // but still published, so send each to whatever now covers its subject
    // rather than 404ing a URL someone may have bookmarked.
    // - coming-soon listed five planned guides; three of them (scaling, alerts,
    //   monitoring dashboards) now exist under Operations.
    '/guides/coming-soon': '/operations',
    // - stale GitBook-era leftovers with direct successors.
    '/use/obsrv-20/architecture-overview': '/core-concepts/high-level-architecture',
    '/use/release-notes': '/release-notes',
    // Roadmap pages were renamed from fiscal-year (FYxxxx-xx) to calendar-year slugs.
    '/explore/roadmap/fy2026-27': '/explore/roadmap/2026-27',
    '/explore/roadmap/fy2026-27/feature-appendix': '/explore/roadmap/2026-27/feature-appendix',
    '/explore/roadmap/fy2025-26': '/explore/roadmap/2025-26',
    '/explore/roadmap/fy2024-25': '/explore/roadmap/2024-25',
  },
  integrations: [
    starlight({
      title: 'Obsrv',
      // Hide the "On this page" panel (and expand the main content) on pages
      // whose ToC would only contain the auto-generated "Overview" entry.
      routeMiddleware: './src/starlight-route-data.ts',
      // NOTE: code-block (Expressive Code) styling is NOT set here. The
      // `starlight-openapi` plugin overwrites the top-level `expressiveCode`
      // option during its `config:setup` (Starlight shallow-merges plugin
      // updates), wiping out any themes/styleOverrides we set here. Instead we
      // re-apply our config from `obsrvCodeStyles` plugin, registered LAST in
      // `plugins` below so it runs after starlight-openapi and wins.
      plugins: [
        starlightImageZoom(),
        starlightScrollToTop(),
        // Generate the API reference from the committed Obsrv OpenAPI spec.
        // Single combined spec → sidebar auto-groups by its OpenAPI tags.
        // Registered before the links validator so its routes are known when
        // the validator builds its set of valid pages.
        starlightOpenAPI([
          {
            base: 'guides/api-specification',
            label: 'API Specification',
            // Generated by scripts/transform-openapi.mjs (tags collapsed into sections).
            schema: './openapi/openapi.generated.yml',
            sidebar: {
              operations: { badges: true },
            },
          },
        ]),
        starlightLinksValidator({
          exclude: ({ file, link }) =>
            // Frozen GitBook-era archive — its legacy links aren't worth maintaining.
            file.includes('/previous-versions/') ||
            // Pages generated by starlight-openapi are injected routes the
            // validator can't see; the plugin guarantees their internal links.
            link.includes('/guides/api-specification'),
        }),
        obsrvCodeStyles,
      ],
      logo: {
        src: './src/assets/obsrv-logo.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Sunbird-Obsrv' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/Q5mvw2mGC8' },
      ],
      // Shares of these docs previewed as a blank card before this.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.obsrv.ai/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://docs.obsrv.ai/og-image.png' } },
      ],
      // Both come from git history, so they cost nothing to maintain.
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/Sanketika-Obsrv/documentation/edit/main/',
      },
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      customCss: ['./src/styles/custom.css'],
      components: {
        // Adds <ClientRouter /> so sidebar navigation swaps content in place
        // instead of reloading the document. See src/components/Head.astro.
        Head: './src/components/Head.astro',
        PageFrame: './src/components/PageFrame.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Pagination: './src/components/Pagination.astro',
        TableOfContents: './src/components/TableOfContents.astro',
      },
      sidebar: [
        // Organised by reader journey, not by document genre. Each section maps
        // to one job: evaluate -> install -> use -> operate -> extend. Ordering
        // inside a section comes from each page's `sidebar.order` frontmatter,
        // so adding a file is enough to put it in the sidebar — nothing here
        // needs editing. See DOCS-IA-PLAN.md.
        {
          label: 'Start Here',
          // The only section expanded on first load: Obsrv is self-hosted, so
          // the reader can do nothing until they have an instance, and these
          // four links are the shortest path to one.
          collapsed: false,
          items: [
            { label: 'Welcome to Obsrv', slug: '' },
            { label: 'Product Walkthrough', slug: 'guides/product-walkthrough' },
            { label: 'Quickstart', slug: 'guides/installation/quickstart' },
            {
              label: 'Why Obsrv',
              collapsed: true,
              items: [{ autogenerate: { directory: 'introduction' } }],
            },
          ],
        },
        // NOTE on the pattern below: Starlight labels an autogenerated group
        // with the raw directory name ("alerts-and-recommended-actions"), and
        // sorts groups independently of their sibling pages' `order`. So any
        // section containing subdirectories hand-lists the *group wrappers*
        // (label + position) and autogenerates the leaves inside them. Adding a
        // page to an existing group still needs no config change.
        {
          label: 'How Obsrv Works',
          collapsed: true,
          items: [{ autogenerate: { directory: 'core-concepts' } }],
        },
        {
          label: 'Install & Deploy',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'guides/installation' },
            { label: 'Quickstart', slug: 'guides/installation/quickstart' },
            { label: 'AWS', collapsed: true, items: [{ autogenerate: { directory: 'guides/installation/aws-installation-guide' } }] },
            { label: 'Azure', collapsed: true, items: [{ autogenerate: { directory: 'guides/installation/azure-installation-guide' } }] },
            { label: 'GCP', slug: 'guides/installation/gcp-installation-guide' },
            { label: 'Data Center', slug: 'guides/installation/data-center-installation-guide' },
            // Not deployment targets: these two enable/swap a backing component
            // (Hudi storage, external Kafka) and are Helm-time decisions, so they
            // sit in their own group rather than beside AWS/Azure/GCP.
            { label: 'Configure Components', collapsed: true, items: [{ autogenerate: { directory: 'guides/installation/configure' } }] },
            { label: 'Sanity Checklist', slug: 'guides/installation/sanity-checklist' },
          ],
        },
        {
          label: 'Working with Data',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'data' },
            { label: 'Management Console', slug: 'data/management-console-guide' },
            { label: 'Create a Dataset', slug: 'data/create-a-dataset' },
            { label: 'Register a Connector', slug: 'data/register-a-connector' },
            { label: 'Example Datasets', collapsed: true, items: [{ autogenerate: { directory: 'data/example-datasets' } }] },
            { label: 'Query Data with the Data Out API', slug: 'data/query-data-out' },
          ],
        },
        {
          label: 'Operations',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'operations' },
            {
              label: 'Alerts & Notifications',
              collapsed: true,
              items: [
                { label: 'Alerts & Notifications', slug: 'operations/alerts-and-notifications' },
                { label: 'Alerts and Recommended Actions', collapsed: true, items: [{ autogenerate: { directory: 'operations/alerts-and-notifications/alerts-and-recommended-actions' } }] },
                { label: 'Notifications', collapsed: true, items: [{ autogenerate: { directory: 'operations/alerts-and-notifications/notifications' } }] },
                { label: 'Alerts Modification', slug: 'operations/alerts-and-notifications/alerts-modification' },
              ],
            },
            { label: 'Troubleshoot', collapsed: true, items: [{ autogenerate: { directory: 'operations/troubleshoot' } }] },
            { label: 'Backup & Restoration', slug: 'operations/data-backup-and-restoration' },
            { label: 'Scale Infrastructure', collapsed: true, badge: { text: 'Pro Feature', variant: 'tip' }, items: [{ autogenerate: { directory: 'operations/scale-infrastructure' } }] },
            { label: 'Migration Guides', collapsed: true, items: [{ autogenerate: { directory: 'operations/migration-guide' } }] },
          ],
        },
        {
          label: 'Extend Obsrv',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'extend' },
            { label: 'Custom Processing Logic', slug: 'extend/custom-code-injection' },
            {
              // Left under /guides/ deliberately: this subtree already maps 1:1
              // onto the section, so moving it would break 16 URLs for nothing.
              label: 'Connectors Developer Guide',
              collapsed: true,
              items: [
                { label: 'Connectors Developer Guide', slug: 'guides/connectors-developer-guide' },
                { label: 'SDK Assumptions', slug: 'guides/connectors-developer-guide/connector-types' },
                { label: 'Required Files', collapsed: true, items: [{ autogenerate: { directory: 'guides/connectors-developer-guide/required-files' } }] },
                { label: 'Obsrv Base Setup', slug: 'guides/connectors-developer-guide/obsrv-base-setup' },
                { label: 'Dev Requirements', slug: 'guides/connectors-developer-guide/dev-requirements' },
                { label: 'Interfaces', collapsed: true, items: [{ autogenerate: { directory: 'guides/connectors-developer-guide/interfaces' } }] },
                { label: 'Classes', collapsed: true, items: [{ autogenerate: { directory: 'guides/connectors-developer-guide/classes' } }] },
                { label: 'Verifying', slug: 'guides/connectors-developer-guide/verifying' },
                { label: 'Packaging', slug: 'guides/connectors-developer-guide/packaging' },
                { label: 'Reference Implementations', slug: 'guides/connectors-developer-guide/reference-implementations' },
              ],
            },
          ],
        },
        // API reference: list only the sections (not every endpoint). Each
        // links to its starlight-openapi "Overview" (tag) page, which lists
        // that section's endpoints. Slugs are github-slugger forms of the
        // section names set in scripts/transform-openapi.mjs.
        {
          label: 'API Reference',
          collapsed: true,
          items: [
            { label: 'Overview', link: '/guides/api-specification/' },
            { label: 'Dataset Management', link: '/guides/api-specification/operations/tags/dataset-management/' },
            { label: 'Connectors', link: '/guides/api-specification/operations/tags/connectors/' },
            { label: 'Data In & Out', link: '/guides/api-specification/operations/tags/data-in--out/' },
            { label: 'Alerts & Notifications', link: '/guides/api-specification/operations/tags/alerts--notifications/' },
            { label: 'Other APIs', link: '/guides/api-specification/operations/tags/other-apis/' },
          ],
        },
        {
          label: 'Releases',
          collapsed: true,
          items: [
            { label: 'Overview', slug: 'release-notes' },
            // The badge belongs on the specific release, not the 2.3.x line —
            // otherwise both the group and the 2.3.0 page claim to be latest.
            { label: '2.3.0', collapsed: false, items: [{ autogenerate: { directory: 'release-notes/2.3.0' } }] },
            { label: '2.2.0', collapsed: true, items: [{ autogenerate: { directory: 'release-notes/2.2.0' } }] },
            { label: '2.1.0', collapsed: true, items: [{ autogenerate: { directory: 'release-notes/2.1.0' } }] },
            { label: '2.0.0', slug: 'release-notes/200' },
            { label: '1.9.0', collapsed: true, items: [{ autogenerate: { directory: 'release-notes/1.9.0' } }] },
            { label: '1.8.0', slug: 'release-notes/180' },
            { label: '1.7.0', slug: 'release-notes/170' },
            {
              label: 'Archive',
              collapsed: true,
              items: [
                { label: '1.1.0-Beta', slug: 'release-notes/archive/110-beta' },
                { label: '1.2.0', slug: 'release-notes/archive/120' },
              ],
            },
          ],
        },
        {
          label: 'About',
          collapsed: true,
          items: [
            { label: 'About', slug: 'about' },
            {
              label: 'Roadmap',
              collapsed: true,
              items: [
                {
                  label: '2026–27',
                  collapsed: true,
                  items: [
                    { label: '2026–27', slug: 'explore/roadmap/2026-27' },
                    { label: 'Feature Appendix', slug: 'explore/roadmap/2026-27/feature-appendix' },
                  ],
                },
                { label: '2025–26', slug: 'explore/roadmap/2025-26' },
                { label: '2024–25', slug: 'explore/roadmap/2024-25' },
              ],
            },
            {
              // Autogenerated: hand-listing is what hid three published case
              // studies from the sidebar for as long as it existed.
              label: 'Case Studies',
              collapsed: true,
              items: [{ autogenerate: { directory: 'explore/case-studies' } }],
            },
            { label: 'Performance Benchmarks', slug: 'explore/performance-benchmarks' },
            { label: 'Community', slug: 'community' },
            { label: 'Contributing', slug: 'about/contributing' },
            { label: 'Previous Versions', slug: 'previous-versions' },
          ],
        },
      ],
    }),
  ],
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
