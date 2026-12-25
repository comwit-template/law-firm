---
name: open-firm
description: Turn the sample law firm site into the owner's own site. Fits the name, logo, colors, copy, practice areas, people, contact details, tab titles and share image to the office, connects database and storage, copies the practice areas, people, columns and office details into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their office details, asks to fit the site to their office, connect a database or storage ("DB 연동해줘"), edit the site in the admin, receive consultation requests, or asks why the admin does not open or a request was not received.
---

# Open the law firm site

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-firm`, and
consultation requests stay in their own browser. This skill makes that sample the owner's
site, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with details filled in, or "우리 사무소에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:firm` succeeds and reports 0 new items (safe to rerun) |
| Admin account | The owner can sign in |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-firm/`. Note what is filled in, what is blank and what
   still says the sample name (`src/lib/brand.json`) or a placeholder. If the site is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need. Start with whether
   the office is a licensed 법무법인 or a 법률사무소: only a licensed firm may use 법무법인, so
   write the name accordingly. Then the blank lines, the consultation and case fees they want to
   show, registration number, the lawyer responsible for advertising, each person's
   role, career and first words, directions, a logo and photos if
   they have any, and the admin email and password (step 9). Do not ask again for what was
   given. If the owner says to decide or leaves something open, keep the sample there and
   list it at the end. Keep working on what is already known.
3. **Fit the site to the office.** Change every place in the table below, then open
   the home, one practice area, `/people`, one person, `/fees`, `/about`, one column, `/consult`
   and `/location` at 1440px and 390px.
   Search `src`, `docs/brand` and this skill for the sample name you replaced; nothing should be left.
4. **Say what will happen.** A database and a public file storage will be created, the
   site copied in, and switched to the real one at the end. The setup message or a request
   to connect is the approval for the remaining steps, migration included: go on without
   asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call `setup_database`, then `setup_storage` with `"public": true`, and run
   every returned `nextSteps`. Keep the existing schema, `src/server/db/index.ts`,
   `src/server/storage/index.ts` and `src/lib/image.ts`; do not install a generic
   scaffold over them.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the site.** Run `pnpm seed:firm`. It uploads the files and registers the
   practice areas, people, columns and office details.
   It takes a few minutes and never overwrites what the owner edited.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing, and
   `APP_URL` (the deployed address in `upsert_envs`, `http://localhost:<PORT>` in `.env`).
   Put `SITE_URL` (the deployed address) in `upsert_envs` only. Set the admin path with
   `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too. Keep an existing
   secret, since changing it signs everyone out.
9. **Admin account.** The owner chooses the email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD`, run `pnpm admin:create`, which
   removes both lines on success. Never invent or show them.
   See `src/services/admin/.ai.md`.
10. **Check, then publish.** Locally compare the home, one practice area, one person and one column
   with what you checked in step 3 (or the sample). Send one consultation request, find it
   in 관리자 → 상담 신청, then delete it. Run `pnpm run validate` and `pnpm test`, commit, push,
   publish and open the live site.

## What to change for the business

Use only what the owner gave, and follow the Korean lawyer advertising rules: no win rates,
case counts, reviews, comparisons or promised results, and `전문` only for a specialty the owner
says is registered with the Korean Bar Association. Never invent schools, career lines or fees;
leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name | `src/lib/brand.json`. Header, footer, tab titles and the app name follow it. |
| First question, visit steps, address, directions, opening hours, contact, registration number, lawyer responsible for advertising, scam notice | `src/lib/sample-firm/firm.ts` |
| The `상담 방법과 비용:` line of the message | `fees` in `firm.ts`: what each fee is, an `amount` only when the owner gave one, how it is decided, common questions. Keep "no success fee in criminal cases". Never write 무료, 할인, 환불 or 최저 |
| How the office works and its photos | `about` in `firm.ts`. No founding year, awards or case counts |
| Search description | `src/lib/seo/site-config.ts`, `description` in `src/app/(app)/people/page.tsx`, `columns/page.tsx` and `consult/page.tsx` |
| Practice areas, the situations on the first screen, steps, what to bring | `src/lib/sample-firm/practices.ts`. `onHome` puts the first situation on the first screen. |
| People | `src/lib/sample-firm/people.ts`. Replace the sample people; do not mix them with real ones. `practiceIds` must match the ids above, and every area needs at least one person. Set `sceneY` so the eyes sit at the same height on the first screen. |
| Columns and news | `src/lib/sample-firm/columns.ts`. Keep only what a lawyer in the office has read, or empty the list. Authors and areas must match the ids above. |
| Words for a person or office | `grep -rn "변호사\|사무소\|상담" src/services/app src/app` for an office that is not a law firm (세무사, 노무사, 법무사) |
| Consent text and how long requests are kept | `src/services/app/page/consult/index.tsx` |
| Colors | The `:root` block in `src/app/globals.css` (the ink line repeats the brand color as `%23…` in an SVG), the background in `src/app/manifest.ts`. Keep text contrast at 4.5:1 or more. |
| Heading font | The `@fontsource-variable` package imported in `src/app/layout.tsx` and `.storybook/preview.tsx`, `--display-font` and `--font-serif` |
| Map | `public/firm/map.webp` has the sample name drawn in it. Replace it with a map of the real place. |
| Photos | `public/firm/`: `office-door`, `office-papers` and `office-evening` are the three office photos. `{person id}.webp` and `{person id}-table.webp` are portraits, each with a 640px copy named `-s`. Use the owner's photos. Without photos of the real people, ask for them before publishing: an AI-made face must not stand for a real lawyer. |
| Mark beside the name | `src/lib/components/brand-mark.tsx` |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Serve the repository folder, open `docs/brand/og.html` at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:firm` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded files. |
| Photos point to an old storage | Remove `.agents/state/seed-files.json` and run it again before anything is registered. |
| "사무소 정보가 아직 없어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| Something did not change on a rerun | Intended: items the owner edited or deleted and saved office details are never overwritten. Edit them in the admin. |
| Admin sign-in fails only on the live site | `APP_URL` must be the exact address the owner opens. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked. Give the full admin address and say where things are: 상담 신청 for
  what visitors sent, 구성원, 업무분야 (the sentences on the first screen come from here),
  칼럼·소식, 사무소 정보 for the first question, 수임 안내, 사무소, directions and contact.
- People, articles and photos that are still samples are made up, and the photos are AI-made.
  Replace or delete them before telling clients the address: showing lawyers who do not exist is misleading.
- The owner has to check the current lawyer advertising rules, including `전문` and the lawyer
  responsible for advertising. The admin points out risky words but does not decide.
- Consultation requests hold other people's private matters. Only admins see them. They are
  not deleted automatically: the consent text promises one year, so the owner deletes old ones
  with 완전히 지우기.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-firm` to change a live site. Use the admin.
- Do not delete `src/lib/sample-firm` or `public/firm`: stories and tests use them.
- Do not add win rates, case counts, client reviews or comparisons, even when asked to make the
  site look stronger; explain the advertising rules instead.
