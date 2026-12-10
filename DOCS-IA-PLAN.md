# Obsrv documentation structure and reader journeys

## What readers see first

**Homepage title — Obsrv documentation**

Obsrv collects, processes, stores, and serves data through datasets. Watch a dataset go from a Kafka topic to a monitored pipeline in the product walkthrough, or choose where to begin below.

| Homepage link | Who it is for | Where it opens |
|---|---|---|
| Try Obsrv locally | I want to see it work on my machine. | The Docker Compose quickstart, including its sample-data verification. |
| Work with my first dataset | I already have access to Obsrv. | A guided example that ends when the reader retrieves the events they sent. |
| Deploy Obsrv | I need to set up a shared environment. | An environment chooser with links to the AWS, Azure, Google Cloud, and on-premises instructions. |

Keep the walkthrough link in the introduction. Put **Respond to an alert**, **API reference**, and **Release notes** directly below the three choices for returning readers. The logo links home. On an article, expand the sidebar branch containing that article.

## Sidebar

Five expandable sections cover the work people do. API reference and release notes have direct, persistent entries. The outline shows the labels a reader sees when each section is expanded. Indented collections such as case studies and alert runbooks open an index with named destinations.

```text
Understand Obsrv
  What is Obsrv?
  Product walkthrough
  Try Obsrv locally
  How Obsrv works
  Case studies
  Performance benchmarks
  Product roadmap

Work with data
  Your first dataset
  Create and publish a dataset in the console
  Connect a data source
  Query a dataset with SQL
  Manage datasets in the console
  Ingest OpenTelemetry data

Deploy Obsrv
  Choose a deployment environment
  AWS
  Azure
  Google Cloud
  On-premises deployment
  Use a managed Kafka service
  Configure lakehouse storage
  Verify your deployment

Operate Obsrv
  Respond to an alert
  Troubleshoot a problem
  Look up an error code
  Monitor platform health
  Configure alerts and notifications
  Back up and restore data
  Scale infrastructure (Pro)
  Migrate between versions

Extend Obsrv
  Build a connector
  Connector SDK reference
  Add custom processing logic

API reference
Release notes
```

**Project links** belong in the footer. Group **Community** and **Build Obsrv from source** together. Put **Previous versions** on the release-notes page and in the footer, using a version-labelled archive index. On the roadmap, link to release notes so a reader can check what actually shipped.

## How the journeys work

### Understand the product

Start at **What is Obsrv?** Explain the problem Obsrv solves, where it fits alongside warehouses and lakehouses, and why a dataset is its central unit. Offer the walkthrough for someone who wants to see it and the local quickstart for someone who wants to try it. **How Obsrv works** is a deeper index for capabilities, the data value chain, datasets, connectors, architecture, and the technology stack. The existing four introductory essays can be further reading from the relevant explanation. A first-time visitor should be able to understand the product without reading them in sequence.

For a reader evaluating a particular use case, list the three available studies by subject: agricultural climate advisories, IoT observations for precision farming, and population-scale learning analytics. Link benchmarks from this index.

### Use an existing instance

**Your first dataset** opens with the outcome: “Publish an event dataset, send sample events, and read them back.” Show access requirements, one sample, and one expected query result. Use an isolated dataset so the reader can compare the returned count with the number of events sent.

The current [Example Datasets page](src/content/docs/guides/example-datasets/index.mdx) already points to a Postman collection covering create, publish, ingest, and query. Rework that page in place as the first-dataset tutorial. Check the linked collection against the documented version, authentication, and a running instance before publishing executable steps. Use the same dataset identifier, schema, and events throughout.

- **Using the console?** Link straight to the existing wizard. The uploaded sample helps infer the schema. Publishing makes the dataset live. Show an explicit next step to send events before asking the reader to query them.
- **Using a connector?** Select an available connector during dataset creation. If the source needs a new connector package, link to registration before the selection step. The direct API path can skip connector selection.
- **Returning to a live dataset?** Open the console guide for management and monitoring or the SQL guide for queries. Keep OpenTelemetry as a worked integration example.

### Set up an environment

**Choose a deployment environment** offers a provider or on-premises path with prerequisites up front. On AWS, link IAM policy and networking at the preparation step, and link the Helm instructions at installation. Offer **Configure TLS with AWS Certificate Manager** on the AWS page for both new and existing installations. Keep managed Kafka and lakehouse configuration available as choices when the deployment uses them.

End each deployment guide at **Verify your deployment**. After the checks, offer **Your first dataset** for onboarding or **Monitor platform health** for the operator. A local evaluation has its own Docker verification. The quickstart documents direct Druid SQL verification and a delay before fresh data is available through the query API.

### Run a live system

Organize the first choices by what the operator has in hand. An alert identifier leads to **Respond to an alert** and the matching runbook. A symptom leads to **Troubleshoot a problem**. An API error code leads to **Look up an error code**. For example, a search for `ALERT_1101` should land on its ingestion alert entry, where impact, possible causes, and recommended checks already appear together.

Use the alert index for infrastructure, ingestion, processing, storage, and querying runbooks. Keep proactive monitoring, alert rules, notification channels, and templates accessible separately. Link migration guides back to the deployment verification checklist. Keep the Pro label visible before a reader opens autoscaling instructions.

### Extend the platform

**Build a connector** takes the reader through choosing batch or streaming, setting up the development environment, implementing the connector, packaging it, and verifying it. Link interface definitions, SDK classes, and required file formats at the step where the developer needs them. Keep those same details browsable in **Connector SDK reference**. After packaging and verification, link to **Connect a data source** for registering and using the package. Core contributors who need to fork and build Obsrv enter through **Build Obsrv from source**.

## Map the proposal to the current content

Paths in this table are relative to `src/content/docs/` unless indicated. Sidebar placement and page titles can change while public URLs stay stable.

| Proposed destination | Current content and editorial action |
|---|---|
| What is Obsrv? / How Obsrv works | Use `core-concepts/obsrv-overview.mdx` for product fit. Rework `core-concepts/index.mdx` as the deeper index. Link relevant `introduction/` essays and concept pages there. |
| Product walkthrough / Try Obsrv locally | Use `guides/product-walkthrough.mdx` and `guides/installation/quickstart.mdx`. Give the latter the full page title **Run Obsrv locally with Docker Compose**. |
| Case studies / Benchmarks / Roadmap | Use the `explore/` collections. Add links to the three completed studies on the currently empty case-study index. Keep the three “coming soon” studies outside the published journeys. |
| Work with data | Use `guides/example-datasets/index.mdx` for the tutorial, `how-tos/create-a-dataset.mdx` for the wizard, and `how-tos/register-a-connector.mdx` for connection setup. Keep `how-tos/query-data-out.mdx`, `guides/management-console-guide.mdx`, and the OpenTelemetry example individually discoverable. Hold the 1mg example until it contains instructions. |
| Deploy Obsrv | Rework `guides/installation/index.mdx` as the chooser. Include its provider pages and the existing ACM, managed Kafka, lakehouse, and sanity-checklist pages under `how-tos/`. The legacy OCI page is a publication notice. Remove OCI from installation choices until instructions exist. |
| Operate Obsrv | Use `core-concepts/monitoring.mdx`, both `how-tos/troubleshoot/` articles, alert runbooks and notification setup under `how-tos/alerts-and-notifications/`, the backup guide, `scale-infrastructure/`, and the two version-specific migration guides. |
| Extend Obsrv / Project links | Reuse the SDK material under `guides/connectors-developer-guide/` and the pipeline extension guide at `how-tos/custom-code-injection.mdx`. Use `guides/developer-guide.mdx` for building from source and `community.mdx` for participation. |
| API reference / Release notes | Keep the generated API landing page, tag pages, and endpoint URLs. Keep version-specific release pages under `release-notes/`. Give the previous-versions index a working link into the Sunbird 5.0 archive. |

## Delivery and verification

1. **Change navigation at existing URLs.** Curate the primary sections in `astro.config.mjs`. Use generated lists for homogeneous collections where their order and labels make sense. Keep one sidebar home for each article and use contextual links for other entry points. Preserve the existing Guides, How-Tos, and Explore URLs as directories pointing readers to the new sections. Review legacy and placeholder routes separately before retiring any URL.
2. **Make titles work in search and in context.** Use sentence case. Give procedures a verb and a concrete object, such as **Verify your Obsrv deployment**. Give explanatory and lookup pages specific nouns, such as **Dataset lifecycle** or **Ingestion alerts**. Use a shorter sidebar label where the section already supplies context. Preserve existing heading anchors used by incoming links when revising headings.
3. **Build the handoffs.** Update homepage cards, landing pages, article links, and next-page navigation together. Make the first-dataset example reproducible before featuring it. Check section names against the icon map and maintain clickable parent breadcrumbs. The current sidebar and breadcrumb components recognize a group landing page by a matching first-child label.
4. **Walk the routes on desktop and mobile.** From home, open the local quickstart and find its verification result. From an existing instance, follow the first-dataset tutorial until its expected query succeeds. From AWS installation, find the end-of-install checks. From search, open `ALERT_1101` and find the recommended action. From the SDK packaging page, reach verification and registration. On each route, confirm the current section, parent link, and next action are clear.
5. **Check the build and published routes.** Run `pnpm build` with link validation. Check generated API tag and endpoint navigation and archive links explicitly because the current validator excludes them. Test existing redirect aliases and bookmarked destinations against the built output. If a future change retires a route, record and verify its replacement.

This is a proposed organization based on the current documentation. Reader walkthroughs and search data can refine labels and ordering after the first implementation.
