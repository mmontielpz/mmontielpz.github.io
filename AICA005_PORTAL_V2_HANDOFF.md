# AICA005 Learning Portal V2 handoff

> Historical portal handoff from before the production cutover. For the current Next.js production architecture and Hugo emergency rollback, see the [Website V2 operations guide](v2/README.md).

## Purpose and value

The portal prepares software engineers for a hands-on coding-agent experiment. It teaches how to manage context, tool use, and verification while working on a real issue. A visitor can understand the task, choose an instructional policy, and take a reproducible prompt into a future lab without an account or model call on this site.

## Architecture and provenance

- Static Next.js export in `v2/`; route: `/writing/ai-coding-agents-token-optimization/`.
- The page explains the task and workflow. `AgentResourceLab.tsx` owns the three policy controls, generated prompt, browser storage, copy, and text export. No backend, database, or agent runtime is present.
- Authentic workload: SWE-bench Lite `django__django-11019`, Django base `93e892bb645b16ebaf287beb5fe7f3ffe8d10408`; [issue #30179](https://code.djangoproject.com/ticket/30179) and [reference PR #11019](https://github.com/django/django/pull/11019). The task concerns widget Media dependency ordering. The browser does not execute Django or reproduce benchmark results.
- `TASK.md`, `AGENT.md`, `VERIFY.md`, and `REPORT.md` are implemented in the separate [runtime Draft PR #1](https://github.com/mmontielpz/ai-coding-agent-lab/pull/1). They are not files supplied by the static portal and have not been qualified in a fresh GitHub Codespace.

## Learning journey and behavior

The page moves from the dependency-ordering challenge through the agent system model and **Define → Execute → Measure → Verify → Compare**. An A/B diagram shows the shared baseline and independent verification gate. A small client-side calculator uses explicitly hypothetical token totals and PASS/FAIL inputs to show why lower consumption alone is insufficient; it reads no telemetry. Context (Targeted/Broad), exploration (Bounded/Open), and verification (Focused + regression/Focused only) each change the policy summary, trade-offs, and exact prompt text. The configurable prompt is for practice; controlled A/B runs use the fixed requests in the runtime repository. Choices persist in localStorage after hydration; Reset restores defaults. The prompt is selectable, copies through the secure Clipboard API when permitted, and downloads as UTF-8 text. Copy failure selects the text and explains manual copy.

## Qualification evidence

Fresh local run on 2026-10-08 from `v2/`:

| Check | Result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS; static route exported |
| `npm test -- tests/aica005.spec.ts tests/foundation.spec.ts` | 36 passed across desktop, laptop, tablet, and mobile against static output |

Playwright covers every policy, exact prompt changes, reload/reset, secure clipboard contents, blocked clipboard and download fallback, same-site links, keyboard operation, no-JavaScript content, console errors, and overflow. A browser walkthrough also checked localhost, loopback, and LAN HTTP in development and static previews at desktop and mobile sizes. Screenshots are local, ignored artifacts in `v2/test-results/` and `/tmp/aica005-qualification-*.png`; they are not committed.

## Limits and Codespaces dependency

The Codespaces laboratory has a [verified branch launch destination](https://codespaces.new/mmontielpz/ai-coding-agent-lab/tree/feat/aica005-django-codespaces-lab) for repository members. The owner observed a fresh Codespace boot, pinned-baseline preflight, three expected issue regression failures, passing adjacent Django tests, clean reset, and a read-only Copilot response on the previous runtime commit. The newer automatic LAB READY startup was qualified in a fresh **local** devcontainer; a fresh remote Codespace boot of that commit remains unobserved. No actual A/B run or provider token report is available. The source repository remains private. A sanitized, independent-history public candidate exists locally but needs owner publication approval and remote qualification before a public workshop launch. LAN HTTP is an insecure browser origin, so automatic clipboard access may be unavailable; manual selection and text download remain available. Browser storage may be disabled; in that case policy changes last for the page session only.

The existing portal feature branch targets `release/v2`, which contains the independently qualified V2 foundation from Draft PR #7. The scoped [Codespaces handoff Draft PR #8](https://github.com/mmontielpz/mmontielpz.github.io/pull/8) targets that portal feature branch. None of these Draft PRs has been merged into `main`, which remains the Hugo production source.

## Owner review and next mission

From `v2/`, run `npm ci` if needed, then `npm run dev -- --hostname 0.0.0.0`. Open `http://localhost:3000/writing/ai-coding-agents-token-optimization/`. Inspect the diagrams at desktop and mobile widths, change all three policies, inspect the prompt, copy or download it, reload, reset, and use the Codespaces launch link. For production output, run `npm run build` and preview `out/` with a local static server.

Next gate: boot a fresh GitHub Codespace from the new runtime commit and confirm the automatic LAB READY summary. Then perform and record actual A/B Copilot runs with independent verification. Do not infer a task-level PASS from baseline verification or the educational portal.

## Safe public release path

The local sanitized candidate is `/tmp/aica005-public-candidate` (`/tmp/aica005-public-candidate.bundle` and `.tar.gz` are portable review artifacts). It contains 18 allowlisted Django workshop files on two new commits, with no authlab files or inherited private history. Its clean local checkout reached LAB READY and reset preserved report evidence. After owner approval, publish that candidate to a **new** public repository, verify its files and history from an unauthenticated view, and qualify a fresh Codespace on its public commit. Then update the portal's launch and fixed A/B links to that verified destination, rerun the site gates, and update the isolated preview. Keep Hugo production and the existing private lab untouched until an explicit V2 production approval. The isolated preview can roll back to its prior Site version; a production rollback would restore the current Hugo workflow rather than merging an unqualified Draft PR.
