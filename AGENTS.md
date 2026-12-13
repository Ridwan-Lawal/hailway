# Hailway project instructions

Follow the user's latest instructions and the repository's applicable instruction hierarchy. Keep the Next.js-managed blocks intact alongside this project guidance.

## Read first

Read `README.md`, `spec.md`, `decisions.md`, `design.md`, `architecture.md`, `tasks.md` and the relevant `validation.md` section before implementation. `sources.md` explains evidence and limits. Inspect the repository and Git status first. Prefer existing compatible infrastructure; document material deviations.

## Scope and source of truth

- This is a single-operator airport-transfer application. Hailway is a placeholder until approved.
- Work on one approved task at a time. Use the project specifications and recorded decisions as the current source of truth. Challenge contradictory requirements and unnecessary complexity. Leave unapproved milestones untouched and stop for review after verification.
- Client-confirmed requirements, user preferences, recommended defaults and unresolved business decisions are different categories. Do not silently promote a competitor policy or earlier suggestion into a business rule.
- Build and test using stated defaults in demo/sandbox. Block only the affected live capability when a business rule/account is missing; continue useful authorized work elsewhere.
- Never silently change the commitment model. In the baseline, operator confirmation commits the ride and reserves named vehicle/driver resources. Payment is independent and has no automatic cancellation timer.

## Implementation

- Use pnpm and the committed lockfile. Use TypeScript, server-side validation and the established formatter/linter. Preserve unrelated changes.
- Keep one feature-based Next.js application. Routes compose screens, features own product behaviour, and shared components provide reusable presentation. Default to Server Components with small, purposeful client boundaries. Add modules and integrations only when the current task needs them.
- Keep domain services independent of React and HTTP handlers. Server code owns fares, status transitions, availability, roles and payment amounts.
- Store PKR amounts as integer paisa. Preserve quote, tariff and policy snapshots. Handle Asia/Karachi local-time gaps/overlaps explicitly.
- Any accepted ride must reserve both real resources atomically. Use database enforcement and a meaningful concurrency test.
- Persist business changes, audit facts and outbox jobs together. Retry external work after commit. Do not describe fire-and-forget promises as durable jobs.
- Keep booking references separate from guest authentication. Enforce staff/guest authorization on every request, not just in navigation.
- Use verified server payment evidence. Implement idempotency and durable reconciliation; never infer success from a return URL or timeout.
- Keep secrets, credentials and personal data out of code, fixtures, screenshots intended for public sharing and ordinary logs. Example environment files contain names only.

## Design and tools

- Follow approved design decisions in `decisions.md` when refining the baseline in `design.md` and `data/tokens.json`. Reuse authored components and consistent states.
- Use GSAP for the specified public-site moments, with scoped cleanup and reduced motion. Correct form state, fares, status text and focus must never depend on an animation finishing.
- Verify actual tool availability and exact skill names before use. Read relevant installed skills and apply them selectively. Never infer MCP access from a CLI or claim unavailable capabilities.
- Do not add fabricated reviews, licence numbers, pricing, operating hours, partnerships or guarantees. Label all sample data. Use cleared standalone assets and record their source.
- Avoid generic dashboard decoration, excessive cards, scroll locking, price counters and loaders that block the journey form.

## Verification and progress

- Implement the active milestone in reviewable vertical slices. Run focused tests for domain/financial/concurrency behavior and critical end-to-end journeys. Do not add tests that merely repeat markup or a constant.
- Verify mobile/desktop layout, keyboard flow, errors, reduced motion and stale-result recovery for M1. Add the security and payment gates as those capabilities are implemented.
- Report which checks actually ran and their results. A plan, test stub, mock payment or unexecuted command is not verification.
- Update task status and decisions with evidence. If instructions conflict, explain the concrete conflict and resolve it from the user's latest direction; ask only when the choice materially changes correctness, business commitments or authorization.
- Do not publish, charge a customer, message the prospect or migrate production merely because a development milestone is complete. Follow the user's actual authorization for those external actions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
