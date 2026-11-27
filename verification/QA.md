# V2 verification

## Recorded results

| Check | Result |
|---|---|
| Main public route layout matrix, 25 pages x 8 widths (320, 390, 768, 1024, 1119, 1120, 1440, 1734) | 200/200, no document horizontal overflow >2px or captured page script error |
| Header type metrics vs supplied Engagements Final at 1440px | 24/24 institutional routes match sampled brand, trigger, kicker, description and link metrics |
| Section header foreground state, including footers | 156/156 settled samples pass |
| Actual dark header opening/closing at 1120 x 400 | Pale/black during opening and closing; black/white when closed; panel within viewport |
| Mobile Firm directory at 390px | 16px description, zero horizontal scroll overflow |
| Rapid selection + resize interruption, Audit, Executive Session (2), Portfolios, Slate One | 5/5 selected panels settle, no duplicate outgoing panel, no text clip-path |
| Motion enabled vs reduced-motion headline pixel comparison, six representative routes | 6/6 exact pixel match in captured settled headline crops; computed opacity 1, transform none, clip-path none |
| Local references and JS/CSS syntax | Passed, except intentionally absent licensed font binaries |
| Main page text comparison with V1 | About is the only route with altered main text |

## Scope

Browser tests used isolated Chromium documents with local scripts/styles inlined and the licensed-font fallback. The isolated test adapter substituted a harmless base URL for the navigation script and embedded the brand SVG. Results validate rendered content and sampled component behavior, not actual browser network navigation. HTTP requests from the local command-line server check succeeded; Chromium normal HTTP navigation was blocked by environment policy. Other engines, physical devices and complete animation-frame inspection across every component were not certified. Header foreground tests were rerun after the final color correction; the earlier failing intermediate results are superseded.

## Real-server regression checklist

Install the fonts, then serve the site normally. At each width listed above, open `review.html` and visit the public routes. At 1440 and 390, verify the original header's font metrics and compare title/description line wraps against the older archive. Scroll through light/dark sections and return upwards, open/switch/close the directory, exercise nested Commercial and Slate links, search, and the mobile menu. Confirm each capability tab responds to rapid selection, resize and keyboard selection, with no remaining partial glyphs. Navigate between pages and back using the browser history; confirm the departure/arrival veil clears, fonts load, and no console errors occur. Verify the Observatory price text, modal dismissal and mobile search separately. Confirm no internal working files are present in the web root.

`results.json` contains the measured layout, header, panel and pixel checks.
