@AGENTS.md

# Project notes

- The owner is a chartered accountant with no coding background: keep code plain, with short comments where a non-programmer would need them.
- All colours live as CSS variables in the `:root` block of `app/globals.css`. Never put a colour value anywhere else.
- Every fact on the site must come from the IFRS Foundation's own pages, listed in `lib/sources.ts`, and carry a source tag such as `[S4 p.15]`.
- No database, sign-in, secrets, `.env` files or data sent anywhere. Checklist ticks stay in the browser (`localStorage`).
- Before finishing a change, run `npm run lint` and `npm run build`.
- Do not commit or push: the owner does that with GitHub Desktop.
