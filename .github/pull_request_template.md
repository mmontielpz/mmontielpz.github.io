## What

## Visual acceptance
Only for changes to a case study page (`v2/acceptance.json` lists them). Otherwise delete this section.

- [ ] Publication permission for new media was settled **before** asking for visual approval, or the preview was labelled with what may be left out.
- [ ] The owner's explicit confirmation of reuse authorization is enough for an asset; record it, with no further approval step. Hold only unresolved third-party assets.
- [ ] Owner approved a specific candidate; its screenshots and asset manifest are saved.
- [ ] The approved build is recorded: `node scripts/acceptance.mjs --record <approved out dir>`.
- [ ] Owner compared this build with the approved screenshots (layout and styling are not checked by the script).
- [ ] Every remaining difference is listed under `accepted`, marked temporary or permanent, with the owner's explicit acceptance. A restoration task stays open while temporary ones remain.
- [ ] After deployment: `npm run acceptance -- https://mmontielpz.github.io` passes and the live page was viewed.
