# Markets Eye — Complete Public V2

Corrected, integrated, placeholder-only public frontend. The `site/` folder is the web root. The 25 main public pages are included, as are the original private/commercial route placeholders and 404. No internal editorial source, build-generation scripts, or private review corpus is included.

## Open locally

1. Extract this archive to a new folder rather than merging it into an old build.
2. Install your licensed Helvetica Now Display files (not included): `python install-fonts.py "path/to/font.zip"`.
3. Start Live Server with `site/` as its web root, or run `python -m http.server 8000 --directory site` from this folder and open `http://localhost:8000/`.
4. The homepage is `site/index.html`. The local review directory is `site/review.html`.

## Release changes

- Home retains the locked opening, Mundus Cognoscet institutional chapter, Engagements and Services entrances, wider institution chapter, Contact conclusion and footer composition.
- About removes the confidential passage, progression graphic, its associated reservation and styles. The remaining essay is unchanged.
- Restored the header geometry and type hierarchy from Engagements Final. Directory descriptions: 16px; directory links: 20px; kicker: 12px; desktop top-level trigger: 14px at 1440px. All public institutional pages share light/dark, scrolling, opening and closing state ownership.
- Page-specific typography no longer styles the global navigation. The tone detector includes footers and samples the actual header row height.
- Temporary text reconstruction replaced with native-element animation, with cancellation and cleanup. Static hero/card masks do not persist after completion; interactive stages retain their content and layout.
- Existing public page main text is unchanged outside About. No new decorative imagery: original brand logo and favicon retained, all non-brand media reserved as plain neutral surfaces, including the tree, Space terrain, Terminal illustrations and Contact atmosphere.
- Observatory remains a standalone client-side interface, with $23.99 for the first year and $23.99/month as the future regular membership.

## Verification and limits

See `verification/QA.md` and `verification/results.json`. The supplied archives contain no licensed font binaries, so automated browser measurements used fallback fonts. Normal HTTP browser navigation was blocked in the test environment; the local HTTP server itself responded successfully. Do not treat isolated Chromium as a production deployment certification. Real Live Server, installed-font rendering, payment/authentication, contact submission, publication content, and backend integration remain to be verified or implemented separately. The draft's noindex directive remains intact.
