# Contact Form Submission Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the `/contact` form store submitted messages in D1, with shared validation, a honeypot, and sending / sent / error states.

**Architecture:** One zod schema in the contact module validates on the client (before sending) and in a POST `createServerFn` (as its `.validator()`). The handler calls a server-only `insertContactMessage()` that writes to a new `contact_messages` table through `getDb()`. A `useContactForm()` hook owns form state and status; `contact-form.tsx` stays presentation only.

**Tech Stack:** TanStack Start 1.170 (`createServerFn(...).validator(...)`), zod 4, Cloudflare D1, React 19, `@gmana/react` UI components, bun, `cf` CLI.

**Spec:** `docs/superpowers/specs/2026-12-17-contact-form-submit-design.md`

## Global Constraints

- Only new dependency: `zod` (runtime). No test framework is added; the repo has none, and adding one was not part of the approved design.
- Max lengths after trimming: name 100, email 254, subject 200, message 5000. Every field required (empty after trim is invalid).
- Store only name, email, subject, message, `created_at`. No IP, no user agent.
- Honeypot field name: `website`. Filled → return success, store nothing.
- Server-only code lives in `contact.server.ts` and is imported only by `contact-fn.ts`'s handler. `contact/index.ts` keeps exporting only `ContactPage`.
- Module file naming per README "Module rules": `contact-schema.ts`, `contact-fn.ts`, `contact.server.ts`, `contact-hooks.ts`.
- Generic failure copy: "Couldn't send your message, please try again." Real errors are logged on the server only.
- Do not edit the privacy policy. Do not run `db:migrate:remote`.
- Local D1 database id (for `cf d1 query`): `3cc9acee-f893-451f-a141-e6982af95825`.

## Review Focus

1. **Whitespace-only fields** (`"   "`) must be rejected on client and server, not stored as blank rows. Checked in Task 2 step 4.
2. **Direct POST bypassing the form** with an invalid email or a 5001-character message must be rejected by the server validator and store nothing. Checked in Task 4 step 4.
3. **Double-click on Send** must create one row: the button is disabled while sending. Checked in Task 4 step 3.
4. **Database failure** (e.g. the table is missing) must show the generic error and keep the typed values. Checked in Task 4 step 5.
5. **Honeypot filled** shows success but creates no row. Checked in Task 4 step 4.

---

### Task 1: Table and dependency

**Files:**

- Create: `migrations/0001_create_contact_messages.sql` (via `bun run db:migration:new create_contact_messages`)
- Modify: `package.json`, `bun.lock` (via `bun add zod`)

**Interfaces:**

- Produces: table `contact_messages(id, name, email, subject, message, created_at)` exactly as in the spec's SQL.

- [ ] **Step 1:** Run `bun add zod`. Expected: `zod@4.x` in `dependencies`.
- [ ] **Step 2:** Run `bun run db:migration:new create_contact_messages`, then put the spec's `CREATE TABLE contact_messages (...)` statement in the created file (rename it to `0001_create_contact_messages.sql` if the generated name differs).
- [ ] **Step 3:** Run `bun run db:migrate`. Expected: the migration is listed as applied.
- [ ] **Step 4:** Run `bunx cf d1 query 3cc9acee-f893-451f-a141-e6982af95825 --local --sql "SELECT name FROM sqlite_master WHERE type='table' AND name='contact_messages'"`. Expected: one row, `contact_messages`.
- [ ] **Step 5:** Commit `feat(contact): add contact_messages table and zod`.

### Task 2: Schema and types

**Files:**

- Create: `src/modules/contact/contact-schema.ts`
- Modify: `src/modules/contact/contact-type.ts`, `src/modules/contact/contact-constants.ts`

**Interfaces:**

- Produces: `contactSchema` (zod object: `name`, `email`, `subject`, `message` trimmed strings with the Global Constraints limits; `website: z.string().optional()`), `type ContactFormValues = z.input<typeof contactSchema>`, `type ContactMessage = z.output<typeof contactSchema>`. `INITIAL_CONTACT_FORM_VALUES` gains `website: ""`.

- [ ] **Step 1:** Write `contactSchema`. Each required field is `z.string().trim().min(1, "<Field> is required").max(N, "<Field> must be at most N characters")`; email adds `.email("Enter a valid email address")` (zod 4 `z.email()` is also fine).
- [ ] **Step 2:** Replace the hand-written interface in `contact-type.ts` with the two inferred types above.
- [ ] **Step 3:** Run `bun run typecheck`. Expected: no errors.
- [ ] **Step 4:** Sanity-check the schema with a throwaway script in the scratchpad (not committed), run with `bun`:
  - `{name:"  ", email:"a@b.co", subject:"s", message:"m"}` → `success: false`, issue on `name`
  - `{name:"A", email:"nope", subject:"s", message:"m"}` → `success: false`, issue on `email`
  - message of 5001 × `"x"` → `success: false`; 5000 × `"x"` → `success: true`
  - `{name:" Ann ", ...valid}` → `success: true`, `data.name === "Ann"`
- [ ] **Step 5:** Commit `feat(contact): add shared contact schema`.

### Task 3: Server insert and server function

**Files:**

- Create: `src/modules/contact/contact.server.ts`, `src/modules/contact/contact-fn.ts`

**Interfaces:**

- Consumes: `contactSchema`, `ContactMessage` (Task 2); `getDb()` from `@/infrastructure/d1.server`.
- Produces: `insertContactMessage(message: ContactMessage): Promise<void>`; `submitContactMessage` = `createServerFn({ method: "POST" }).validator(contactSchema).handler(...)` returning `{ ok: true }`.

- [ ] **Step 1:** Implement `insertContactMessage` with `getDb().prepare("INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)").bind(...).run()`. Never interpolate values into SQL.
- [ ] **Step 2:** Implement `submitContactMessage`: if `data.website` is non-empty after trim, return `{ ok: true }` without inserting; otherwise await the insert and return `{ ok: true }`. Wrap the insert in `try/catch`: `console.error` the real error, then throw `new Error("Couldn't send your message, please try again.")`.
- [ ] **Step 3:** Run `bun run typecheck` and `./node_modules/.bin/oxlint`. Expected: clean.
- [ ] **Step 4:** Run `bun run build`, then grep `.cloudflare/output/v1/workers/default/assets/` for `contact_messages` and `cloudflare:workers`. Expected: no matches (the SQL and D1 stay server-side).
- [ ] **Step 5:** Commit `feat(contact): add submitContactMessage server function`.

### Task 4: Hook, form wiring, end-to-end check

**Files:**

- Create: `src/modules/contact/contact-hooks.ts`
- Modify: `src/modules/contact/contact-form.tsx`

**Interfaces:**

- Consumes: `contactSchema`, `ContactFormValues`, `INITIAL_CONTACT_FORM_VALUES` (Task 2); `submitContactMessage` (Task 3).
- Produces: `useContactForm(): { values: ContactFormValues; status: "idle" | "submitting" | "success" | "error"; error: string | null; handleChange(e): void; handleSubmit(e): Promise<void> }`.

- [ ] **Step 1:** Implement `useContactForm`. `handleSubmit`: `preventDefault`; ignore the call if already `submitting`; `contactSchema.safeParse(values)`, and on failure set `error` to the first issue's message and status `error`; otherwise set `submitting`, `await submitContactMessage({ data: values })`; on success reset values to `INITIAL_CONTACT_FORM_VALUES` and set `success`; on throw keep values, set `error` to the generic copy and status `error`. Editing a field after `success` or `error` returns status to `idle`.
- [ ] **Step 2:** Rewire `contact-form.tsx` to the hook. Remove `console.log` and the button's `disabled` attribute; disable it only while `submitting`, with label "Sending…". Add the honeypot: `<input name="website" value={values.website} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />`. Below the button: a success note ("Thanks, your message was sent.") when `success`, and `error` text with `role="alert"` when `error`. Keep the existing `required` and `type="email"` attributes.
- [ ] **Step 3:** Start `bun run dev` in a Terminal tab and open `http://localhost:3000/contact`. Submit valid values once, double-clicking Send. Expected: "Thanks…" shown, form cleared, and `cf d1 query ... --local --sql "SELECT COUNT(*) AS n FROM contact_messages"` returns 1.
- [ ] **Step 4:** In the page's devtools context, call the server function endpoint the way the form does (find the request in `read_network_requests` after a real submit and replay it with `fetch`) with: a bad email, a 5001-character message, and a filled `website`. Expected: the first two fail with a validation error; the honeypot returns ok. The row count is still 1.
- [ ] **Step 5:** Simulate a database failure: `cf d1 query ... --local --sql "ALTER TABLE contact_messages RENAME TO contact_messages_tmp"`, submit the form, expect the generic error with the typed values kept, then rename it back and confirm a retry succeeds (count 2). Delete the test rows afterwards: `DELETE FROM contact_messages`.
- [ ] **Step 6:** Run `bun run typecheck`, `./node_modules/.bin/oxlint`, `./node_modules/.bin/oxfmt --check src docs`, `bun run build`. Expected: all clean. Confirm the browser console has no new errors.
- [ ] **Step 7:** Commit `feat(contact): submit contact form to D1`.
