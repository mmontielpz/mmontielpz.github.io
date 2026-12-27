# miguelmontiel.com

The production site is the Next.js 16 and TypeScript App Router app in `v2/`. It exports static HTML and assets to `v2/out/`, which GitHub Pages serves at `miguelmontiel.com`. There is no Next.js server in production. The repository root retains the Hugo source and PaperMod submodule for emergency rollback. The Next.js Writing pages also read the existing root Markdown articles during the build.

## Local verification

Use Node.js 24.16.0 and npm 11.13.0. Run these commands from `v2/`:

```sh
npm ci
npm run typecheck
npm run lint
npm run build
npm run acceptance
npx --no-install playwright install chromium firefox
npx --no-install playwright test --config playwright.release.config.ts
npm test
```

Use `npm run dev` for development. For a production-like preview, serve `out/` with a local static server. The export uses root-relative URLs, trailing slashes, and `public/.nojekyll` so GitHub Pages serves `_next/` assets. The build uses Git history for sitemap dates in a full checkout. Shallow clones omit those dates.

## GitHub Pages release and recovery

- [CI](../.github/workflows/ci-v2.yml) builds and checks the export on pull requests and pushes to `main`. Pull requests also run the targeted Chromium and Firefox smoke suite.
- [Deploy Website V2 to GitHub Pages](../.github/workflows/deploy.yml) runs on pushes to `main` or manual dispatch. It installs the lockfile, runs typecheck, lint, build, release acceptance, and the browser smoke suite, then uploads `v2/out/` for deployment. IndexNow notification runs after a successful deployment and does not determine deployment success.
- For a V2 regression, identify the last known good V2 revision and use the normal V2 release workflow after the approved rollback change. [Rollback to Hugo Production](../.github/workflows/rollback-hugo.yml) is a separate manual emergency fallback. It checks out the pinned PaperMod submodule, builds with Hugo Extended 0.147.6, and deploys the generated root `public/` artifact. Verify critical routes appropriate to the restored version after either recovery.

## Public contact address

Update `site.contactEmail` in `content/site.ts` for the Contact page and Digital Card. If the address changes, sync the `EMAIL` field of `public/miguel-lopez-montiel.vcf`. The release smoke suite checks the published vCard and inquiry link against the configured address.
