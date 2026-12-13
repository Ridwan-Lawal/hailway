# Expanded preview checkpoint

For review only. Nothing has been staged or committed by this acceptance pass. The existing annotated tag `m1-preview-v1.0.0` stays at `7fa0fa4f4d961950fcbcd008d17bad2d6372c72a`. Do not retarget it. No push, tagging or deployment is included.

## Proposed local checkpoint after explicit approval

Run from the repository root. Confirm HEAD and the peeled tag still match the hash above and the index is empty. Stop for review if the file list has changed. The deleted journey-comparison module is intentional. The session provider now coordinates the two entry points.

```sh
git rev-parse HEAD 'm1-preview-v1.0.0^{}'
git status --short
git diff --cached --exit-code
```

The following allowlist includes the application changes, release documentation, imagery provenance, both playback suites and the directly referenced 014–016 review evidence. Unchanged files such as the existing test suite, original brand and terminal images, local fonts and licence are already part of the base commit. The fixture, lockfile and configuration are retained unchanged except for Playwright worker count.

```sh
git add -- \
  AGENTS.md README.md architecture.md decisions.md design.md sources.md spec.md tasks.md validation.md \
  .gitignore .prettierignore .prettierrc.json eslint.config.mjs next.config.ts package.json \
  playwright.config.ts pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json vitest.config.mts \
  data/demo-fares.json data/tokens.json scripts/tokens.mts references/asset-review/manifest.md \
  references/asset-review/fleet-015.png e2e/application.spec.ts e2e/homepage.spec.ts e2e/motion.spec.ts \
  e2e/playback.spec.ts e2e/readiness.spec.ts public/images/hero/pickup.webp \
  public/images/vehicles/executive.webp public/images/vehicles/people-carrier.webp \
  public/images/vehicles/saloon.webp src/app/about/page.tsx src/app/book/page.tsx \
  src/app/book/review/page.tsx src/app/contact/page.tsx src/app/faq/page.tsx src/app/fleet/page.tsx \
  src/app/globals.css src/app/layout.tsx src/app/page.tsx src/app/services/page.tsx \
  src/components/layout/action.tsx src/components/layout/disclosure.tsx \
  src/components/layout/page-intro.tsx src/components/layout/site-footer.tsx \
  src/components/layout/site-header.tsx src/components/motion/gsap.ts \
  src/components/motion/page-motion.tsx src/features/booking/booking-steps.tsx \
  src/features/booking/progress.tsx src/features/booking/review.tsx src/features/booking/session.tsx \
  src/features/home/contact-section.tsx src/features/home/home-motion.tsx \
  src/features/home/journey-comparison.tsx src/features/home/service-experience.tsx \
  src/features/journey/journey-form.tsx src/features/pricing/fleet.tsx \
  src/features/pricing/vehicle-image.tsx src/lib/demo.ts references/homepage-review/014/README.md \
  references/homepage-review/014/desktop.mp4 references/homepage-review/014/measurements.json \
  references/homepage-review/014/mobile.mp4 references/homepage-review/015/README.md \
  references/homepage-review/015/about-1440.jpg references/homepage-review/015/about-390.jpg \
  references/homepage-review/015/book-1440.jpg references/homepage-review/015/book-390.jpg \
  references/homepage-review/015/complete-1440.jpg references/homepage-review/015/complete-390.jpg \
  references/homepage-review/015/contact-1440.jpg references/homepage-review/015/contact-390.jpg \
  references/homepage-review/015/desktop.mp4 references/homepage-review/015/enlarged-menu-320.jpg \
  references/homepage-review/015/enlarged-review-320.jpg \
  references/homepage-review/015/enlarged-selected-320.jpg references/homepage-review/015/faq-1440.jpg \
  references/homepage-review/015/faq-390.jpg references/homepage-review/015/fleet-1440.jpg \
  references/homepage-review/015/fleet-390.jpg references/homepage-review/015/fleet-study.webp \
  references/homepage-review/015/home-1440.jpg references/homepage-review/015/home-390.jpg \
  references/homepage-review/015/measurements.json references/homepage-review/015/menu-390.jpg \
  references/homepage-review/015/mobile.mp4 references/homepage-review/015/reduced-motion-390.jpg \
  references/homepage-review/015/review-1440.jpg references/homepage-review/015/review-390.jpg \
  references/homepage-review/015/review-recovery-1440.jpg \
  references/homepage-review/015/review-recovery-390.jpg \
  references/homepage-review/015/selected-1440.jpg references/homepage-review/015/selected-390.jpg \
  references/homepage-review/015/services-1440.jpg references/homepage-review/015/services-390.jpg \
  references/homepage-review/015/unsupported-1440.jpg references/homepage-review/015/unsupported-390.jpg \
  references/homepage-review/015/vehicle-1440.jpg references/homepage-review/015/vehicle-390.jpg \
  references/homepage-review/016/README.md references/homepage-review/016/about-1440.jpg \
  references/homepage-review/016/about-390.jpg references/homepage-review/016/book-1440.jpg \
  references/homepage-review/016/book-390.jpg references/homepage-review/016/complete-1440.jpg \
  references/homepage-review/016/complete-390.jpg references/homepage-review/016/contact-1440.jpg \
  references/homepage-review/016/contact-390.jpg references/homepage-review/016/enlarged-expired-320.jpg \
  references/homepage-review/016/enlarged-menu-320.jpg \
  references/homepage-review/016/enlarged-review-320.jpg \
  references/homepage-review/016/enlarged-selected-320.jpg \
  references/homepage-review/016/expired-1440.jpg references/homepage-review/016/expired-390.jpg \
  references/homepage-review/016/faq-1440.jpg references/homepage-review/016/faq-390.jpg \
  references/homepage-review/016/fleet-1440.jpg references/homepage-review/016/fleet-390.jpg \
  references/homepage-review/016/home-1440.jpg references/homepage-review/016/home-390.jpg \
  references/homepage-review/016/menu-390.jpg references/homepage-review/016/review-1440.jpg \
  references/homepage-review/016/review-390.jpg references/homepage-review/016/review-recovery-1440.jpg \
  references/homepage-review/016/review-recovery-390.jpg \
  references/homepage-review/016/selected-1440.jpg references/homepage-review/016/selected-390.jpg \
  references/homepage-review/016/services-1440.jpg references/homepage-review/016/services-390.jpg \
  references/homepage-review/016/unsupported-1440.jpg references/homepage-review/016/unsupported-390.jpg \
  references/homepage-review/016/vehicle-1440.jpg references/homepage-review/016/vehicle-390.jpg \
  references/homepage-review/016/release.md references/homepage-review/016/measurements.json

git diff --cached --name-status
git diff --cached --stat
git diff --cached --check
git diff --cached -- data package.json pnpm-lock.yaml
git status --short
```

Check the staged diff for scope and sensitive content before committing. The fixture and package diff should be empty. Keep unrelated studies, original references, untracked 006–010 captures, environment files, private credentials, dependencies, caches, .next, browser test output and temporary harnesses outside the checkpoint.

```sh
git commit -m "feat: complete Hailway multi-page transfer demonstration"
git show --stat --oneline HEAD
git rev-parse HEAD 'm1-preview-v1.0.0^{}'
git status --short
```

## Clean deployment source after separate approval

Use the reviewed expanded commit only. Do not upload this checkout. The preview needs no private keys, customer records, database, payment provider or runtime secrets. Keep review materials, personal files and internal documents out of the deployment.

```sh
revision=$(git rev-parse --verify HEAD)
preview=$(mktemp -d)
git archive --format=tar "$revision" -- \
  src public/brand public/images data scripts e2e package.json pnpm-lock.yaml \
  pnpm-workspace.yaml next.config.ts tsconfig.json eslint.config.mjs \
  playwright.config.ts vitest.config.mts .prettierignore .prettierrc.json \
  | tar -xf - -C "$preview"
printf '%s\n' "$preview"
```

Compare the revision to the approved hash. Verify the same tree locally with Node 24, pnpm 12.8.1, frozen install and the documented checks in a separate copy. Retain the clean export for upload. Follow the [protected hosting procedure](../../../README.md#protected-vercel-preview-after-approval) and [hosted checklist](README.md#hosted-verification-after-authorisation). An existing project with a prior deployment is required. No production promotion, public bypass links or unapproved invitations.
