# Hailway

Hailway is a working name for a single-operator London airport-transfer application. Enter a sample journey in London time, compare illustrative one-way fares and select a vehicle that fits your group and luggage. Editing the journey clears the comparison. The demo collects no passenger details and makes no reservations or payments.

## Local development

Use pnpm 12.8.1 as pinned in `package.json`. The foundation was verified with Node.js 24.21.0. No application credentials are needed. Space Grotesk and Geist load locally through `next/font/local`.

- `pnpm install --frozen-lockfile` installs the locked dependencies.
- `pnpm dev` starts the local development server.
- `pnpm lint`, `pnpm typecheck` and `pnpm format:check` verify code quality. Typechecking generates route declarations first, even before the first dev session.
- `pnpm format` formats code and configuration. Root planning documents, fixtures and design references are excluded.
- `pnpm test` runs colocated Vitest tests under `src/`. Use `pnpm test:watch` during development. The suite checks journey validation, London clock changes, fixture integrity, fares, capacity and contrast.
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

The prospect is reviewing a homepage sample. Agree production scope and ownership separately before treating later milestones as commissioned work.

The owner must provide approved identity/contact details, service territory, directional tariffs and inclusions, real fleet/driver capacity, staffing and availability rules, payment/confirmation policy, cancellation/waiting/refund rules, merchant credentials through a secure setup process and a responsible operator. These are recorded as decisions rather than invented values. Demonstration work can proceed now with the supplied fixtures.

## Evidence

See [validation.md](validation.md) for acceptance and release checks. The research notes date from 11 December 2026. Recheck provider capabilities and operating requirements when implementing or launching.

## M1 private demonstration

Read the [audit, screenshots and walkthrough](references/homepage-review/011/README.md) before presenting. For a local presentation use Node.js 24, `pnpm install --frozen-lockfile`, `pnpm build`, then `pnpm start --hostname 127.0.0.1`. Open `http://127.0.0.1:3000`. The demo requires JavaScript for comparison. The journey stays in the tab.

### Protected Vercel preview after approval

1. Obtain explicit approval for the source handoff, account, project, plan, reviewers and demonstration assets. Use an authorised team project that permits this commercial preview. Do not connect an auto-deploying production branch. Use a reviewed clean source copy including the currently untracked application files, local fonts, licence, public assets, data, scripts, tests and lockfile. Exclude internal notes, references, local environment files, caches and test outputs from the upload.
2. Configure the project before uploading. Select Next.js, the repository root, [Node 24.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) and the default output directory. Use [Corepack](https://vercel.com/docs/builds/configure-a-build) with the Preview build setting `ENABLE_EXPERIMENTAL_COREPACK=1` if needed for the pinned pnpm version. Check for pnpm 12.8.1 in the build log. Use `pnpm install --frozen-lockfile` and `pnpm build`. No runtime variables, credentials, analytics or database are required.
3. Enable [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) with at least [Standard Protection](https://vercel.com/docs/deployment-protection) on the preview. Confirm that the project allows only the agreed audience and that no public bypass link is active. Standard Protection excludes production domains. Stop if private access cannot be enforced.
4. After authorisation, from that copy use the approved Vercel CLI account and run `vercel link --scope <team> --project <existing-project>`, check the linked project, then [`vercel deploy --target=preview --scope <team>`](https://vercel.com/docs/cli/deploy). Never promote this build to production. Do not share the URL until the following checks pass.
5. Check the preview URL, a JS chunk and an image in a signed-out session and confirm that the app and assets cannot be retrieved. Check the intended account can enter. Verify noindex and nofollow, both image crops, fonts, no console errors, keyboard interaction, journey comparison, editing, disclosures and no journey submission in the network panel. Recheck Safari and mobile devices using the audit checklist. Remove reviewer access after the review under the agreed retention policy. If verification fails, withhold the URL and revert to the last approved protected preview.
