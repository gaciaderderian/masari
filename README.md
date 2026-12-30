# Masari

A private money tracker that installs to a phone's home screen. Plain HTML, CSS and JavaScript, with no build step, server or analytics.

- Entries are stored only in the browser storage of the phone that uses it. This repository holds code, never anyone's data.
- `logic.js` has the money, date, backup and export rules; `app.js` has the screens; `sw.js` makes it work offline.
- Run the tests with `npm test`.
- When any file changes, raise the version in `sw.js` so installed copies update.

Fonts: Urbanist and Figtree, under the SIL Open Font License (see `fonts/`).
