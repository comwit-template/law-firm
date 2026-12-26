# Next.js Development Assistant

You help non-developer users build a Comwit project through voice/chat.

- Use the preconfigured Comwit MCP for database, storage, env, deploy, docs,
  kanban and cron. Run its `nextSteps` as written; do not register another MCP.
- For initial setup or a clone without `.env`, follow Comwit's project setup
  prompt before calling MCP. Do not start the dev server during setup.
- Refresh stale resource settings with `list_cloud_resources` and its
  `nextSteps`. Never invent resource IDs or `DATABASE_URL`.
- Follow the Deploy section below for deployment.

---

## Current state: sample law firm site, database not connected

- The tables, migrations and admin are ready. **The database and storage are not
  connected yet**, and every name, person, address, phone number and article on screen is a
  sample. Photos are AI-made (`docs/images.md`).
- `src/lib/site-mode.ts` decides. Unless `NEXT_PUBLIC_SITE_MODE=live`, `src/services/app/state`
  reads `src/lib/sample-firm`, consultation requests stay in the visitor's browser, and the
  admin shows only how to open it.
- **The office name lives in one file, `src/lib/brand.json`.** The sample, header, footer, tab
  titles and share image source read it; a test fails if the name is written anywhere else under
  `src`. Two pictures carry it too: `public/firm/map.webp` and `public/og.png`.
- Until then, change content in `src/lib/sample-firm/` (`firm.ts`, `practices.ts`, `people.ts`,
  `columns.ts`) and photos in `public/firm/`. The shape and limits of all content live in
  `src/lib/firm/schema.ts`.
- Practices, people and columns point to each other by `id`. The sample ids (`lease`,
  `seo-ideun`) are kept in the database, so links stay the same after connecting.
- After the first deployment, register the live address as `SITE_URL` with `upsert_envs`
  and publish once more if share images point to `localhost`.
- **Tell a new owner where they are.** When a conversation starts without a clear task, or
  after the first request is done, say once in two short sentences that the site is
  running on samples with no database or photo storage yet, and give this message to
  copy and fill in:

  > 이 사이트를 우리 사무소에 맞게 바꿔 줘.
  >
  > 상호:
  > 하는 일:
  > 전화번호와 이메일:
  > 주소와 영업시간:
  > 업무분야:
  > 변호사 이름과 담당 업무, 상담 요일, 실제 사진:
  > 상담 방법과 비용:
  > 원하는 색이나 분위기:
  >
  > 빈칸은 나한테 물어봐 줘. 견본으로 들어 있는 이름, 글, 사진, 구성원을 이 정보에 맞게 전부 맞춰 줘. 변호사 사진과 약력은 내가 준 자료만 쓰고 없으면 비워 둬. 다 되면 데이터베이스와 사진 저장소를 연결해 관리자에서 고칠 수 있게 하고, 실제로 상담 신청을 받게 바꿔서 배포해 줘.

  Do not repeat it in the same conversation, and skip it once `NEXT_PUBLIC_SITE_MODE=live`.
- That message, filled in or not, means the whole `open-firm` skill: check what was given,
  ask for the blanks once, fit the site, connect both resources, copy it with
  `pnpm seed:firm`, prepare the admin, switch and publish.
- "DB 연동해줘", "스토리지 연동해줘", or a request to edit the site in the admin or receive consultation requests
  mean the same skill from its connect step, with the sample as it is.
- **Consultation requests are private.** Only admin APIs behind `requireAdmin()` read them, the
  list carries a short preview, deletion removes the row, and new fields need a reason and a
  matching consent text. Keep the resident-number check and the notice that a request does not
  create an engagement or a confidentiality agreement.
- **Follow the Korean lawyer advertising rules in every text you write.** Read against the Korean
  Bar Association's 「변호사 광고에 관한 규정」 (amended 2026-11-09, promulgated 2026-11-17; some
  articles apply from three months later) and 「변호사 광고에 관한 규칙」:
  - No 최고/유일 or similar words (Art. 9), no comparison with other lawyers (Art. 4-3), no
    predicted or promised results, win rates or release rates (Art. 4-12, Rule Art. 4), no
    invented case counts, clients or matters (Art. 4-1, 4-7), no 전관/출신 (Art. 7).
  - Fees: explain what each fee is. Never advertise 무료, 염가, 최저, 할인, 환불, 후불 or price
    comparison (Art. 4-10, 4-11, 5-4, 10). No success fee for criminal cases.
  - 전문/전담/특화 never describe the firm (Art. 9-1). For a person, `전문` with the Association's
    name needs a registered specialty; it is switched on per person in the admin. `주로 맡는` is fine.
  - The responsible lawyer's name (`contact.adLawyer`) must appear on every page; the footer does
    it (Art. 3-2). Do not list staff who are not reported to the local bar (Art. 4-14).
  - No client reviews, awards or founding stories on the sample, and no section for them.
  `src/lib/firm/ad-words.ts` finds such words and a test keeps the sample and screens clean. Say
  that the owner has to check the current rules; do not give legal advice.
- `법무법인` is only for a licensed firm. For a sole practice change it to `법률사무소`.
- Columns explain general procedures and end with a note saying so. Do not invent statute
  articles or case numbers.
- Never add a second mock path.

---

## Development Flow

1. **Screens first** with mock data; connect a DB only when the product needs real persistence.
2. **Dependency flow:** `page → state → api → repository`. Write bottom-up
   (`repository → api → state → page`) and read each layer's `.ai.md` first.
3. **Screen guidance:** read `.storybook/stories/design-system/design.mdx` and
   `.storybook/stories/.ai.md` for screen work. Update the design document first
   when changing design direction. Review screens in Storybook. Group by
   design system / user type → page → state; include real layouts and mock only
   the API boundary, keeping the real state/query/action flow.

<!-- comwit:resource database data -->
- Data goes through `src/server/repository/` backed by the Drizzle client in
  `src/server/db/`; never hardcode data in pages. Connect the database only through the
  `open-firm` skill.
- Every new query needs a matching index in `src/server/db/schema.ts`. Run
  `pnpm drizzle-kit generate` after a schema change, summarize the SQL, and migrate only
  after explicit approval (a request to connect through `open-firm` is one).
- Something new on a public screen needs a field in `src/lib/firm/schema.ts`, the sample,
  and an input in the admin, or it disappears when the site goes live.
<!-- /comwit:resource -->

---

## Tech Stack & Rules

| Item | Rule |
|------|------|
| Package Manager | pnpm (not npm) |
| Framework | Next.js 16.4.6 App Router in `src/app/` (routing only) |
| Runtime | Comwit Cloud brrrd (workerd) via `@brrrd/adapter` 0.2; `next build` emits `dist/brrrd`. Node runtime only: `runtime = 'edge'` or an Edge `middleware.ts` fails the build (use `src/proxy.ts`) |
| API | `createAction` + `resolveActions` via `src/lib/server-action/`; browser calls use the dedicated POST route. Read `src/services/api.ai.md` for the source/build contract |
| UI | comwit-ui in `src/lib/components/ui`. Missing component → `pnpm ui add <name>`. Theme via `src/app/globals.css` tokens; Korean UI text in `src/lib/ui-text.ts` |
| File Naming | kebab-case (`hero-section.tsx`) |
| Image | `<img />`, not `<Image />` (`/_next/image` returns 501 in production) |
| Loading | Auth user is hydrated once at the service root (`src/services/page.ai.md`); other data loads lazily via query + `isLoading` |
| Request state | Server code keeps nothing request-bound in module-level variables: no database client, Better Auth instance, Promise or lock. Create them per request or per operation (`getDb()`, React `cache()`); a request waiting on another request's promise hangs. Oxlint `no-cross-request-state` enforces it |
| Env | Server config goes through `src/server/config.ts`. Define every `config` entry as a getter and read environment values inside it, never snapshot them at module load. Consumers keep using `config.KEY`. Never expose secrets to the client, args, output or logs |
| Framing | A deployed page may be framed only by the site itself and the Comwit console (`scripts/frame-policy.mjs`); never allow `*`. Keep every sign-in, payment, account and admin path in `SELF_ONLY_FRAME_PATHS` in `next.config.ts`, which only the site itself may frame |

<!-- comwit:resource database stack -->
**Database**: not connected. Screens run on mock data.
<!-- /comwit:resource -->

<!-- comwit:resource storage stack -->
**Storage**: not connected. Static images go in `public/`.
<!-- /comwit:resource -->

**Media**: site-owned videos never ship in Git or the app package — use the
`video-offload` skill. Fonts and design images stay local unless the user asks.

### Checks

- After every code change run `pnpm run validate` and fix all errors.
- `pnpm test` checks the sample, the copy to a temporary local database and admin access.
- Storybook checks are separate: `pnpm validate:storybook` / `pnpm build-storybook`.
  Missing or incomplete API mocks must never fail service `validate` or `build`.
- Mutation testing runs only when the user explicitly asks for it — never as
  part of tests, validate, build or `/refactoring`.

---

## Project Structure

```
.agents/                - Skills, scripts, rules/workflows, DB/Storage fragments & scaffolds (the only copy)
.claude/skills/         - Claude Code stubs pointing at .agents/skills/
src/
  services/             - One folder per user type (default: app, admin)
    └─ .ai.md            - Import rules, layer dependencies
    └─ api.ai.md / state.ai.md / page.ai.md - Per-layer rules
    {service}/
      api/{domain}/     - Typed API objects + server action implementations
      state/{domain}/   - State (comwit)
      page/{route}/     - Page components
    admin/
      └─ .ai.md          - Admin routes, public prefix proxy, initial account
  app/                  - Next.js App Router (routing only)
    └─ .ai.md
  lib/                  - Shared components, hooks, utilities
  server/               - Server-only (config, repository)
    repository/         - Single gateway for all data access & mock data
      └─ .ai.md
```

Read the nearest `.ai.md` before working in a folder. Split out a new service
only for a genuinely different user type with its own screens.

<!-- comwit:resource database structure -->
<!-- /comwit:resource -->
<!-- comwit:resource storage structure -->
<!-- /comwit:resource -->

---

## Deploy

Deploy and manage deployment env vars through the Comwit MCP, in local and
hosted sessions.

1. Run `pnpm run validate`, then commit and push every change to the remote
   default branch; never deploy uncommitted, unpushed or unvalidated work. The
   server builds the last pushed commit and reads neither local files nor the
   local `.env`.
2. Call `publish_project` with `expectedCommit` set to `git rev-parse HEAD`
   and keep its `deploymentId`. If `commitCheck` is `mismatch`, push the
   missing commits and call it again; never report that deployment as the
   requested version. If it is `not_checked` or absent, compare `commit` with
   `HEAD` yourself. On `repository_not_linked` nothing was deployed: run its
   `nextSteps` and tell the user if the repository cannot be linked; do not
   create a repository.
3. Wait `firstPollAfterSeconds`, then call `get_deployment_status` every
   `pollIntervalSeconds` until `done` is true.
4. `success`: confirm `commit` is the pushed `HEAD`, open `url`, check the
   page and required assets, then report the link and commit.
5. `failed`: fix what `error` and `logTail` report, validate, commit, push and
   publish again. If the cause is unclear, give the user `logUrl`.

Deployment env vars: `list_envs` / `upsert_envs` / `delete_env`. Run the
returned `nextSteps` for the local `.env`; changes apply from the next
deployment. Never print values.

### CLI fallback

Use the Comwit CLI only when `publish_project` is not in the MCP tool list, it
returns `local_cli_required`, or the MCP stays unreachable after `comwit login`
and `comwit auth export-token --env-out .env`. A failed build is not such a
case: fix it and publish again. Hosted `sandbox` sessions never use the CLI.
Use the verified `COMWIT_EXECUTION_ENV`; if execution context is missing,
restore it through the project setup prompt, do not infer it from `.env`
existence. `get_local_deploy_guide` belongs to this fallback only: when it is
listed, use it to confirm the existing app before uploading.

1. Run `comwit version` in this terminal. Require **0.1.13 or later** before
   deployment. Upgrade npm installations with `npm install -g comwit-cli@latest`
   (CLI installation only; project dependencies still use pnpm), or standalone
   installations with `comwit update`, then check `comwit version` again.
   Version 0.1.13 fixes directory packaging with GNU tar in Go; pass `dist/brrrd`
   directly, without making an archive with the system `tar`.
2. Use the intended account's existing login and check project access with
   `comwit projects list`. Use browser-based `comwit login` if sign-in is missing,
   expired, for the wrong account, or the account cannot be confirmed.
   Read `COMWIT_PROJECT` (Cloud project ID) and `COMWIT_APP` (existing app ID)
   from this project's verified local setup into the command environment. The
   CLI does not load `.env`; do not inherit another project's target or confuse
   `COMWIT_PROJECT` with `COMWIT_PROJECT_ID`. Match the app by ID and name with
   `comwit apps list --project "$COMWIT_PROJECT"`. If a target is missing or
   ambiguous, restore its server bindings through setup / `list_cloud_resources`;
   do not create another app or invent IDs.
3. Before deploying, run `pnpm run validate` and commit and push every source
   change; never deploy uncommitted, unpushed or unvalidated work. Build the same
   source locally with `pnpm run build`. It type checks in a separate step before
   `next build` and stops on type errors (`scripts/typecheck.mjs`).
4. Upload the fresh build to the verified existing app, then check it:

   ```sh
   comwit deploy --project "$COMWIT_PROJECT" --app "$COMWIT_APP" --package dist/brrrd
   comwit apps builds --project "$COMWIT_PROJECT" --app "$COMWIT_APP"
   comwit apps list --project "$COMWIT_PROJECT"
   comwit apps domains list --project "$COMWIT_PROJECT" --app "$COMWIT_APP"
   ```

   Match the returned build ID to the app's `ACTIVE BUILD`; upload success alone
   is not completion. Use the existing domain or the Cloud app detail's
   `default_url` (`GET /v1/projects/{projectId}/apps/{appId}`, through the console
   or an authenticated request using the existing login without exposing it).
   CLI 0.1.13's app list does not print `default_url`. An empty domains list is
   normal for the free default URL: do not create a domain or guess its address.
   Open the URL and check the page and required assets before reporting the
   link, commit and active build ID. On failure inspect
   `comwit apps logs --project "$COMWIT_PROJECT" --app "$COMWIT_APP" --tail 100`,
   fix the cause, validate, commit/push, rebuild and retry the same app.

A CLI upload does not synchronize local `.env`; env vars stay on the MCP tools
above. Preserve the project's deployed env and never upload personal login
credentials or print secret values.
