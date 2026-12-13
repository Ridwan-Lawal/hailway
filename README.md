# Hailway

Hailway is a working name for a single-operator Islamabad airport-transfer application. Enter a sample journey in Pakistan time, compare illustrative one-way fares and select a vehicle that fits your group and luggage. Editing the journey clears the comparison. The demo collects no passenger details and makes no reservations or payments.

## Local development

Use pnpm 12.8.1 as pinned in `package.json`. The foundation was verified with Node.js 24.21.0. No application credentials are needed. Space Grotesk and Geist load locally through `next/font/local`.

- `pnpm install --frozen-lockfile` installs the locked dependencies.
- `pnpm dev` starts the local development server.
- `pnpm lint`, `pnpm typecheck` and `pnpm format:check` verify code quality. Typechecking generates route declarations first, even before the first dev session.
- `pnpm format` formats code and configuration. Root planning documents, fixtures and design references are excluded.
- `pnpm test` runs colocated Vitest tests under `src/`. Use `pnpm test:watch` during development. The suite checks journey validation, Pakistan midnight and calendar rollover, fixture integrity, fares, capacity and contrast.
- After `pnpm build`, run `pnpm test:e2e` to exercise the demo with Playwright and an existing Google Chrome installation. Playwright starts and stops the production server on `127.0.0.1:35608`. Rebuild after changing application code.
- `pnpm tokens` regenerates the CSS theme after a change to `data/tokens.json`. Use `pnpm tokens:check` to check consistency. See the [visual specimen](references/design-system/).
- `pnpm build` creates a production build. Use `pnpm start` to serve it locally.

## Review workflow

Choose one approved task from [tasks.md](tasks.md). Check the working tree and applicable specifications, implement only that task, then run its relevant checks. Record evidence, limitations and the next proposed step. Stop for review before moving on.

The current creative decision is recorded in [decisions.md](decisions.md). The [explorations](references/design-exploration/) are visual references only. Keep the demo clearly labelled and use [the demo fixture](data/demo-fares.json) as its sole source of sample rates and capacities.

## Operating model

The most consequential default is **operator confirmation first, with payment tracked separately**. Staff confirmation is a service commitment even if online payment is still due. That choice is deliberately explicit and must be approved by the operator. A payment-first alternative requires a different hold/expiry design.

## Contents and reading order

| File | Responsibility |
|---|---|
| [decisions.md](decisions.md) | Confirmed requirements, chosen defaults and the decisions still owned by the business |
| [spec.md](spec.md) | Full product behaviour, scope, fares, states and staff operations |
| [design.md](design.md) | Eleven screens, visual system, responsive interaction and GSAP storyboard |
| [architecture.md](architecture.md) | Recommended stack, domain modules, data model, API and failure-handling contracts |
| [tasks.md](tasks.md) | Ordered implementation from a bounded preview through launch |
| [validation.md](validation.md) | Meaningful acceptance scenarios, release gates and recovery evidence |
| [sources.md](sources.md) | Original evidence, current verification, research limitations and links |
| [AGENTS.md](AGENTS.md) | Project instructions for the implementation agent |
| [data/demo-fares.json](data/demo-fares.json) | Explicitly illustrative one-way routes, fares and capacities |
| [data/tokens.json](data/tokens.json) | Canonical visual tokens |

## Before real operation

The prospect is reviewing a multi-page demonstration. Agree production scope and ownership separately before treating later milestones as commissioned work.

The owner must provide approved identity/contact details, service territory, directional tariffs and inclusions, real fleet/driver capacity, staffing and availability rules, payment/confirmation policy, cancellation/waiting/refund rules, merchant credentials through a secure setup process and a responsible operator. These are recorded as decisions rather than invented values. Demonstration work can proceed now with the supplied fixtures.

## Evidence

See [validation.md](validation.md) for acceptance and release checks. The research notes date from 11 December 2026. Recheck provider capabilities and operating requirements when implementing or launching.

## M1 private demonstration

Use the [final Islamabad screens, walkthroughs and demo sequence](references/homepage-review/016/islamabad/README.md) and the [proposed Islamabad checkpoint](references/homepage-review/016/islamabad/release.md). The earlier review in the parent directory is historical.

Start at `/` for a quick comparison or use `/book` to enter a journey and choose a vehicle. Either selection can continue to `/book/review`. Try editing the journey, changing vehicles and completing the demo. If pickup time passes during review, completion clears the selection and keeps the draft for editing. Refreshing clears the in-memory journey. A direct review visit offers a way to start again.

Visit `/fleet` for vehicle capacity, `/services` for proposed journeys and `/about` for the service concept. `/contact` and `/faq` use native disclosures. [Regional settings](src/lib/demo.ts) specify English (Pakistan), PKR and Asia/Karachi. The sample routes run from Islamabad International Airport to Blue Area and F-7 Markaz. Email is illustrative. Activating Demo WhatsApp opens the developer’s chat on an external service with a fixed greeting. No trip data is included. The user decides whether to send.

All eight routes are statically generated and inherit noindex and nofollow. These directives do not restrict access. For a local presentation use Node.js 24, `pnpm install --frozen-lockfile`, `pnpm build`, then `pnpm start --hostname 127.0.0.1`. Open `http://127.0.0.1:3000`. The demo requires JavaScript for comparison. The journey stays in the tab.

### Protected Vercel preview after approval

1. Obtain explicit approval for the source handoff, account, project, plan, reviewers and demonstration assets. Use an authorised existing team project with prior deployment history that permits this commercial preview. Review the [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploying-from-cli) and confirm the target before uploading. Stop if the project has never deployed or its status is unclear. Do not create a project or use a temporary deployment. Do not connect an auto-deploying production branch. Use a clean export of the newly approved Islamabad commit, including all public images and regional configuration. The original M1 tag predates the additional routes. Keep internal notes, references, environment files, caches and test outputs out of the upload.
2. Configure the project before uploading. Select Next.js, the repository root, [Node 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) and the default output directory. Use [Corepack](https://vercel.com/docs/builds/configure-a-build) with the Preview build setting `ENABLE_EXPERIMENTAL_COREPACK=1` if needed for the pinned pnpm version. Check for pnpm 12.8.1 in the build log. Use `pnpm install --frozen-lockfile` and `pnpm build`. No runtime variables, credentials, analytics or database are required.
3. Enable [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) with at least [Standard Protection](https://vercel.com/docs/deployment-protection) on the preview. Confirm that the project allows only the agreed audience and that no public bypass link is active. Standard Protection excludes production domains. Stop if private access cannot be enforced.
4. After authorisation, from that copy use the approved Vercel CLI account and run `vercel link --scope <team> --project <existing-project>`, check the linked project, then [`vercel deploy --environment=preview --scope <team>`](https://vercel.com/docs/cli/deploy). Never promote this build to production. Do not share the URL until the following checks pass.
5. Check the preview URL, a JS chunk and an image in a signed-out session and confirm that the app and assets cannot be retrieved. Run the [hosted acceptance and device checks](references/homepage-review/016/islamabad/release.md#hosted-acceptance) with an authorised reviewer. Once approved for sharing, use an [individual preview invitation](https://vercel.com/docs/deployments/sharing-deployments) for the agreed prospect. They need to sign in to Vercel. Do not use an anyone-with-the-link bypass. Remove reviewer access after the review under the agreed retention policy. If verification fails, withhold the URL and revert to the last approved protected preview.
