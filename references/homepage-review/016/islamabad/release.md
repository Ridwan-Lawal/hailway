# Islamabad private preview · proposed release

The original M1 commit and tag stay in place. These commands are for the project owner after approval. Run from the repository root. Review the [explicit list](checkpoint.paths) first. It includes the tracked removals of the old journey coordinator and time utility, their replacements, the complete source and test tree, production assets, fixtures, configuration, project documents, asset provenance and this review. It leaves earlier review collections, experiments, raw image work, unrelated files, generated output and local credentials outside the proposed change. Existing brand files and the frozen dependency graph are retained.

## Local checkpoint

Confirm the index is empty, both base hashes match and the proposed tag does not exist. Stop if any check fails or the working tree has changed since review. Do not force a tag.

```sh
base=7fa0fa4f4d961950fcbcd008d17bad2d6372c72a
paths=references/homepage-review/016/islamabad/checkpoint.paths
git status --short
test "$(git rev-parse HEAD)" = "$base" &&
test "$(git rev-parse 'm1-preview-v1.0.0^{}')" = "$base" &&
test -z "$(git tag --list m1-islamabad-preview-v1.1.0)" &&
git diff --cached --exit-code &&
git --literal-pathspecs add --pathspec-from-file="$paths"
git diff --cached --stat
git diff --cached --name-status
git diff --cached --check
git status --short
```

Review the staged diff and filenames for secrets and scope. Check that no prior market imagery is being substituted for the current fleet. The supplied WhatsApp number is intentional and identifies the developer. Do not publish review evidence or treat this checkpoint as permission to upload it.

```sh
git commit -m "feat: prepare Hailway Islamabad multi-page transfer demo" &&
git tag -a m1-islamabad-preview-v1.1.0 -m "Hailway Islamabad private client demonstration" HEAD
git show --stat --oneline HEAD
git rev-parse HEAD 'm1-islamabad-preview-v1.1.0^{}' 'm1-preview-v1.0.0^{}'
git status --short
```

The first two hashes must match. The third must still be the original M1 hash. No push is proposed.

## Hosting requires separate authorisation

1. Confirm the client, reviewers, approved revision, existing project and costs. Use a project with previous deployments. Stop if linking could create a project or trigger a public production release. Check the [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploying-from-cli).
2. Enable [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) for previews before uploading anything. Disable public bypass links. Check membership and permissions. Noindex and nofollow alone cannot restrict access.
3. Use the Next.js preset, repository root, Node 24.x, pnpm 12.8.1, frozen lockfile, `pnpm build` and the default output. Confirm the package manager version in build logs. There are no runtime credentials or backend requirements. Export only the approved application inputs. Keep references, QA harnesses, reports, private notes, local settings and test recordings out of the deployment.

```sh
revision=$(git rev-parse 'm1-islamabad-preview-v1.1.0^{}')
printf 'Verify this approved revision before continuing: %s\n' "$revision"
preview=$(mktemp -d)
git archive --format=tar "$revision" -- src public/brand public/images data scripts \
  package.json pnpm-lock.yaml pnpm-workspace.yaml next.config.ts tsconfig.json \
  eslint.config.mjs playwright.config.ts vitest.config.mts e2e |
  tar -xf - -C "$preview"
```

4. Check the exported files and run a frozen installation and build in a separate verification copy. From the clean export, after authorisation, use `vercel link --scope <team> --project <existing-project>`, confirm the linked project, then `vercel deploy --environment=preview --scope <team>`. Never use `--prod` or promote the deployment.

## Hosted acceptance

- In a signed-out session check that all routes, a JS chunk, a static photo and an optimised thumbnail require authentication. Withhold the URL if protection fails. Check an unauthorised signed-in account too.
- Sign in as an authorised reviewer. Check all eight routes, private metadata, imagery, font files and the browser console. Verify mobile menu focus and Escape, reduced motion, normal page entrances and native date controls.
- Rehearse the [client demonstration](README.md#client-walkthrough). Check the local calendar default, both PKR fare sets, no reverse price, unsuitable classes, zero bags, editing, review refresh and expiry. Ensure local completion creates no external request.
- Inspect the WhatsApp destination and static message without sending. Confirm the developer label, sample email and illustrative disclosures. Check no automatic off-site request. On Android Chrome and iPhone Safari repeat with enlarged text, touch scrolling, the software keyboard and TalkBack or VoiceOver.
- After permission to share, use an [individual invitation](https://vercel.com/docs/deployments/sharing-deployments) to the approved reviewer. Protected access requires Vercel sign-in. Revoke access after the agreed review period.
