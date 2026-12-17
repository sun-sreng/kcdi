# Contact form submission — design

**Size:** small change. **Status:** awaiting approval.

## Intent

The contact form on `/contact` looks finished but does nothing: the submit button is disabled and the handler only calls `console.log`. Visitors should be able to send a message, and it should be stored in the app's D1 database. The owner reads messages straight from D1 for now.

## Goals

- A visitor fills in name, email, subject and message, presses **Send Message**, and the message is saved in D1.
- The browser and the server check the same rules (one shared schema).
- The form shows its state: sending, sent (form clears, confirmation shown), and failed (message kept, error shown, can retry).
- Simple bots are filtered without any setup on the owner's side.

## Non-goals

- Email or other notifications when a message arrives.
- An inbox or admin page for reading messages.
- Cloudflare Turnstile, rate limiting, or IP-based blocking (Turnstile can be added on top later if spam appears).
- Storing anything beyond what the visitor typed, plus a timestamp. No IP address or user agent.

## Anti-goals

- A form that says "sent" when the message wasn't stored. The one exception is the honeypot below, where a fake success is deliberate.
- Server-only code (the D1 client) ending up in the browser bundle.
- A server function that trusts its input: it is a public HTTP endpoint.

## Approaches

|                | Approach                                                                                              | Trade-off                                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **A (chosen)** | zod schema shared by form and server function, `createServerFn` + `.server.ts` insert, honeypot field | Adds `zod` (~13 kB gzipped client-side); solid, typed validation from one source                                          |
| B              | Same, with a hand-written validator instead of zod                                                    | No dependency, but more code to maintain and weaker types                                                                 |
| C              | A plus Cloudflare Turnstile                                                                           | Real bot protection, but the owner must create a widget and add a site key and a secret; a third-party script on the page |

The user picked **A**.

## Design

**Database** — new migration `migrations/0001_create_contact_messages.sql`:

```sql
CREATE TABLE contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
```

Applied locally with `bun run db:migrate`. Applying to production (`bun run db:migrate:remote`) is left to the owner, before deploying.

**Files in `src/modules/contact/`** (following the module rules in the README):

| File                | Responsibility                                                                                                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contact-schema.ts` | zod schema: each field trimmed and required; `email` a valid address; max lengths name 100, email 254, subject 200, message 5000; optional `website` honeypot string                                  |
| `contact-type.ts`   | `ContactFormValues` inferred from the schema                                                                                                                                                          |
| `contact.server.ts` | `insertContactMessage(values)`: a parameterised `INSERT` through `getDb()`                                                                                                                            |
| `contact-fn.ts`     | `submitContactMessage = createServerFn({ method: "POST" }).validator(contactSchema).handler(...)`: if `website` is filled, return success without storing; otherwise insert and return `{ ok: true }` |
| `contact-hooks.ts`  | `useContactForm()`: field values, status (`idle` / `submitting` / `success` / `error`), validates with the schema before sending, calls the server function, clears the form on success               |
| `contact-form.tsx`  | UI only: fields, hidden honeypot input, button disabled while sending, status messages                                                                                                                |

**Errors** — Invalid input shows the first validation message under the form. A server or database failure shows a generic "Couldn't send your message, please try again", keeps what the visitor typed, and logs the real error on the server only.

## Flagged for the owner

- **Privacy policy:** `/privacy` currently says there is "no personal data to access or delete". Once contact messages are stored, that is no longer true. Updating the policy text is the owner's call; this change does not edit it unless asked.
- **Production migration:** run `bun run db:migrate:remote` before deploying this.

## Left to the builder

Exact wording of the status messages, styling of the success and error notes (matching the existing card UI), and whether field-level or form-level error display reads better within the current layout.
