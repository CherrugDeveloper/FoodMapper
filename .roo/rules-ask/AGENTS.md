# Project Documentation Context (Non-Obvious Only)
- `AGENTS.md` at project root is the single source of truth for agent guidance — mode-specific files are in `.roo/rules-*/`
- React Error #311: "Rendered fewer hooks than expected" occurs when hooks are wrapped in `useMemo` or called conditionally.
- Locale bundles at `public/locales/{it,en,de,es,fr}/translation.json` exist but were never fetched until `preload` was added to i18n config
- IBS translation keys `ibs_rec_none` and `calc_ibs_none` added to all 5 locale files for the "no IBS" option (v2.12.188) — must be kept in sync when adding new IBS-related UI strings
- IBS sodium target documentation: for IBS-D, the target is ~2000mg/giorno (5g di sale), not elimination of high-sodium foods >400mg/100g
