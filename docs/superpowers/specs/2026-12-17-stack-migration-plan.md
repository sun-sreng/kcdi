# Migration plan: Drizzle ORM, shadcn/ui, TanStack Form

**Status:** proposed. **Scope:** three independent migrations, shipped as three PRs in the order below. Behavior and look stay the same; only the tools underneath change.

## Where things stand (main @ a69b900)

| Area          | Today                                                                                                                                                                                                                                                                                                 | Size of the change |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Database      | Raw D1: `getDb()` in `src/infrastructure/d1.server.ts`, one parameterised `INSERT` in `src/modules/contact/contact.server.ts`, one hand-written migration `migrations/0001_create_contact_messages.sql` applied with `cf d1 migrations apply`                                                         | Small              |
| UI components | `@gmana/react` 0.3.14 (your library): `card`, `container`, `button`, `input`, `label`, `textarea`, `slider`, `skeleton`, `tooltip`, `theme-provider`, `theme-toggle`, `icons`, across ~15 files; `cn` from `@gmana/utils` in 9 files; `globals.css` imports `gmana.css` and scans `@gmana/react/dist` | Largest            |
| Forms         | One form: `contact-form.tsx`, state in `useContactForm()` (`contact-hooks.ts`), validated with the zod schema in `contact-schema.ts`                                                                                                                                                                  | Small              |

`components.json` is already a shadcn config (`new-york`, Tailwind v4, `neutral`, CSS variables), but its aliases point at folders the module refactor removed (`@/components`, `@/lib/utils`).

## Order and why

1. **Drizzle** — independent of the UI and the smallest; gets the migration-tooling question settled before more tables arrive.
2. **shadcn/ui** — must come before the form rewrite, so the contact form is rebuilt once, directly on shadcn's `Field` components, instead of twice.
3. **TanStack Form** — touches only the contact module and uses the `Field` components from step 2.

Each phase is one branch and one PR, leaves the app working, and can be paused after.

---

## Phase 1 — Drizzle ORM

**Versions:** `drizzle-orm@^0.45` and `drizzle-kit@^0.31` (current stable). Not the `1.0.0-rc` line: the rc's `drizzle-kit generate` writes one folder per migration (`<timestamp>_<name>/migration.sql`), which `cf d1 migrations apply` does not read. Stable writes flat `NNNN_name.sql` files plus `meta/`, which it does.

**Design**

- **Table definitions live with the module that owns them:** `src/modules/contact/contact-table.ts` exports `contactMessages = sqliteTable("contact_messages", {...})`, matching the existing table exactly, including `created_at` default ``sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))` ``. Add a `-table.ts` role to the README module rules.
- **DB client:** replace `src/infrastructure/d1.server.ts` with `src/infrastructure/db.server.ts`: `getDb()` returns `drizzle(env.DB)` (from `drizzle-orm/d1`). Still `.server.ts`, still only imported by server code.
- **Insert:** `insertContactMessage()` becomes `getDb().insert(contactMessages).values({ name, email, subject, message })`.
- **Config:** `drizzle.config.ts` with `dialect: "sqlite"`, `schema: "./src/modules/**/*-table.ts"`, `out: "./migrations"`. No credentials: drizzle-kit only _generates_ SQL; applying stays with `cf d1 migrations apply` (`db:migrate`, `db:migrate:remote` unchanged).
- **Scripts:** add `db:generate` = `drizzle-kit generate`; `db:migration:new` becomes `drizzle-kit generate --custom --name`, so hand-written data migrations share Drizzle's numbering and journal.

**Taking over the existing table (the one tricky part)**
`drizzle-kit generate` starts from an empty history, so its first migration creates `contact_messages` again. Plan:

1. Run `bun run db:generate --name create_contact_messages` → `migrations/0000_create_contact_messages.sql` + `migrations/meta/`.
2. Edit that one file to `CREATE TABLE IF NOT EXISTS`, and delete the hand-written `0001_create_contact_messages.sql`.
   - Databases that already ran `0001` (local, and production if `db:migrate:remote` was run): `0000` runs once as a no-op.
   - Fresh databases: `0000` creates the table.
3. Check the generated SQL matches `PRAGMA table_info(contact_messages)` column for column; future migrations are then plain diffs.

**Optional, not in scope:** `drizzle-zod` to derive a schema from the table. The form schema has form-specific rules (trimming, length limits, messages), so it stays hand-written.

**Verify:** typecheck, lint, build; client bundle has no `drizzle-orm/d1`, `contact_messages` or `cloudflare:workers`; `bun run db:migrate` on the existing local DB succeeds (no-op), and on a fresh local state creates the table; a contact form send stores a row; `db:generate` with no schema change reports nothing to do.

---

## Phase 2 — shadcn/ui (replaces `@gmana/react`)

**Setup**

- Fix `components.json` aliases for the current layout: `components: "@/shared/components"`, `ui: "@/shared/components/ui"`, `utils: "@/shared/utils/cn"`, `lib: "@/shared/utils"`, `hooks: "@/shared/hooks"`. Keep `new-york`, `neutral`, CSS variables, `tailwind.config: ""` (v4).
- `src/shared/utils/cn.ts`: shadcn's `cn` (`clsx` + `tailwind-merge`, both already dependencies). Replace the 9 `@gmana/utils` imports.
- `bunx shadcn@latest add button card input label textarea slider skeleton tooltip field dropdown-menu`. The components are copied into `src/shared/components/ui/` and are owned by this repo from then on.

**Things shadcn doesn't ship, and what replaces them**

| `@gmana/react`                          | Replacement                                                                                                                                                                                                  |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Container` (`size`, `center` variants) | `src/shared/components/container.tsx`: a small `cva` component with the same props, so the 7 call sites don't change                                                                                         |
| `ThemeProvider` (wraps `next-themes`)   | shadcn's TanStack Start dark-mode recipe: `src/shared/components/theme-provider.tsx` using `ScriptOnce` from `@tanstack/react-router` to set the `.dark` class before hydration (no flash, no `next-themes`) |
| `ThemeToggle`                           | shadcn's `mode-toggle.tsx` (dropdown: light / dark / system) — or a one-click toggle if you prefer the current behavior                                                                                      |
| `Icons.gitHub`                          | Inline SVG in `src/shared/components/icons/` next to `kcdi-icon.tsx`                                                                                                                                         |

**Styles**

- `globals.css`: remove the `@import` of `gmana.css` and the `@source` of `@gmana/react/dist` (`gmana.css` only adds Shiki code-block styles and a `code` color, unused here). Keep the existing color tokens and `--radius: 0.25rem`; only add tokens a new component needs.
- Drop the undefined `border-gmana bg-gmana! text-gmana!` classes in `social-share-button.tsx` (they already do nothing).

**Migration steps:** one shadcn component at a time (Card first — 8 files — then Button, Container, the form controls, Slider, Tooltip, Skeleton), each a mechanical import swap from `@gmana/react/<x>` to `@/shared/components/ui/<x>`; then theme; then remove `@gmana/react`, `@gmana/utils` and the standalone `@radix-ui/*` packages that are no longer imported (current shadcn uses the `radix-ui` package).

**Main risk: small visual differences.** `@gmana/react`'s components may differ slightly from stock shadcn (padding, radius, focus rings, Slider thumb, Tooltip). Mitigation: screenshot every page (light and dark; home with an image loaded) before and after, compare, and adjust the copied components where they differ. Theme switching, no flash on reload, and the frame editor's slider and download must work as before.

**Verify:** typecheck, lint, format, build; `grep -r "@gmana" src package.json` → none; screenshots match; no hydration warnings in the console.

---

## Phase 3 — TanStack Form

**Packages:** `@tanstack/react-form` (1.33). Not `@tanstack/react-form-start`: its server-validate pattern is for progressive enhancement (native form posts without JS), which the contact form doesn't need — it already waits for hydration and calls the server function directly.

**Design**

- `useContactForm()` wraps `useForm({ defaultValues: INITIAL_CONTACT_FORM_VALUES, validators: { onSubmit: contactSchema }, onSubmit })` (live `onChange` validation is the timing choice below). zod 4 is a Standard Schema, so `contactSchema` plugs in as-is; the server function keeps `.validator(contactSchema)` — still one schema for both sides.
- `onSubmit` calls `submitContactMessage({ data: value })`, then `form.reset()` and sets a `sent` flag; on failure it keeps the values and sets the generic `CONTACT_SUBMIT_ERROR`. Success and error messages stay in the always-rendered `role="status"` / `role="alert"` regions.
- `contact-form.tsx` renders each field with `form.Field` + shadcn `Field`, `FieldLabel`, `FieldError`, following shadcn's TanStack Form guide: `data-invalid` on `Field`, `aria-invalid` on the input, errors shown per field after the field is touched (an improvement on today's single message under the button).
- Keep: the honeypot `website` field, Send disabled until hydrated and while `form.state.isSubmitting`, `method="post"`, and the browser's own `required` / `type="email"` checks as a first line (no `noValidate`).
- Validation timing (decide during the phase): errors on submit, then live on change once a field has an error — the common, least noisy pattern.

**Verify:** the same checks as the current form, rerun in the browser — double-click stores one row; whitespace-only and over-length fields show the right per-field message and send nothing; a simulated DB failure shows the error and keeps the values; a filled honeypot stores nothing; server-rendered HTML has Send disabled and the live region present; screen-reader regions unchanged.

---

## Open points (none block Phase 1)

- **Your own library:** `@gmana/react` is published by you. Phase 2 moves this app off it; any fixes made to the copied shadcn components here won't flow back to `@gmana/react` (and vice versa).
- **Mode toggle behavior:** keep a one-click light/dark toggle (today) or switch to shadcn's light/dark/system dropdown.
- **Tests:** the repo still has no test runner. Each phase is verified with typecheck, lint, build and browser checks; adding Vitest first would let Phases 2–3 keep regression tests. Optional.
