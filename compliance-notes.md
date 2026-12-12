# Compliance Notes: MedMasters Launch Studio Landing Page

## 1. Project, files, date

- Project: MedMasters Launch Studio landing page (v4: white header, founder bio, guiding principles)
- Files covered: `index.html` (single file, inline CSS and JS) and `sharilyn.jpg` (founder photo)
- Date: December 12, 2026
- Palette: blend of the live MedMasters site (very dark navy #040A1B, from the MedMasters midnight #0B1530; oxblood #8B3A2E, gold #C9A14A, light text #F5F1E8) and Refinery Aesthetics styling (champagne gold #D9BC82, Cormorant Garamond, thin gold rules, outline gold buttons). No teal.

## 2. WCAG version and level by criterion

Target: WCAG 2.2 AA minimum, AAA where achievable.

| Criterion | Level achieved | Notes |
|---|---|---|
| 1.1.1 Non-text content | A | Hero arc SVG has `role="img"` and a title. Founder photo has alt text. Decorative 01/02/03 numbers are `aria-hidden`. |
| 1.3.1 Info and relationships | A | Landmarks (header, two labeled navs, main, footer), one h1, h2 per section. Labels tied to inputs with `for`/`id`. Budget options in a fieldset with legend. Stage words in Process are hidden from screen readers and repeated in each h3 as screen-reader text. |
| 1.3.5 Identify input purpose | AA | `autocomplete` on name, organization, email, url. |
| 1.4.3 / 1.4.6 Contrast | AAA for all text | See section 3. |
| 1.4.10 Reflow | AA | Single column at 360px; no horizontal scroll. |
| 1.4.11 Non-text contrast | AA | Field borders, chip borders and focus rings pass 3:1. |
| 2.1.1 Keyboard | A | All controls are native links, buttons, radios, inputs, selects, textareas. |
| 2.4.1 Bypass blocks | A | Skip link to `#main`. |
| 2.4.7 / 2.4.11 Focus visible, not obscured | AA | 3px outline (oxblood on light, champagne on dark); `scroll-padding-top` clears the sticky header. |
| 2.5.8 Target size | AA | Targets at least 44px tall. |
| 3.3.1 / 3.3.3 Errors | AA | Missing fields named in a live status; `aria-invalid` set; focus moves to the first problem. |
| 4.1.2 Name, role, value | A | Menu button uses `aria-expanded` and `aria-controls`. FAQ uses native details and summary. |
| 4.1.3 Status messages | AA | Budget suggestion and form status are `aria-live="polite"`. |
| 2.3.3 Animation from interactions | AAA | Line-draw animation, hover lift and smooth scroll turn off under `prefers-reduced-motion`. |

## 3. Color contrast audit

| Text / background | Ratio | AA | AAA |
|---|---|---|---|
| Dark navy #040A1B on white (header wordmark, nav, headings) | 19.73:1 | Pass | Pass |
| Midnight on warm white #FAF8F4 | 17.01:1 | Pass | Pass |
| Oxblood #8B3A2E on white (eyebrows, accent words, sample tags) | 7.66:1 | Pass | Pass |
| Oxblood on warm white | 7.22:1 | Pass | Pass |
| Grey #4A4F63 on white | 8.11:1 | Pass | Pass |
| Grey on warm white | 7.64:1 | Pass | Pass |
| White on oxblood (solid buttons) | 7.66:1 | Pass | Pass |
| Light #F5F1E8 on midnight | 16.0:1 | Pass | Pass |

| Soft #B9BDC9 on dark navy | 10.22:1 | Pass | Pass |
| Gold #C9A14A on dark navy (eyebrows) | 7.93:1 | Pass | Pass |

| Champagne #D9BC82 on midnight | 9.85:1 | Pass | Pass |
| Dark navy on gold (selected budget chip, Suggested tab) | 7.93:1 | Pass | Pass |
| Champagne #D9BC82 on dark navy (accent words, numbers) | 10.47:1 | Pass | Pass |
| Soft #C9CDD6 on dark navy | 12.04:1 | Pass | Pass |
| White on oxblood (Recommended tab, solid buttons) | 7.66:1 | Pass | Pass |

Header: navy wordmark and 13px nav on white pass AAA; "by MedMasters" in oxblood on white is 7.66:1 (AAA). Principle icons are oxblood line art on white (7.66:1).

Gold on white is 2.42:1 and is used only for the selected-plan outline, never for text. Maroon #A04539 (from the MedMasters site CSS) appears only as the decorative Launch, Grow, Scale dots (3.2:1 on dark navy; numbers are large text and dots are graphics, 3:1 minimum, AA pass, not AAA, passes 3:1 for graphics).

## 4. Keyboard navigation flow

Skip link, wordmark, menu button (narrow screens), nav links, header consult button, hero buttons, budget radios (arrow keys within the group), plan buttons, FAQ buttons, form fields, submit, footer links. Escape closes the mobile menu and returns focus to the menu button. Checked by reading DOM order; hand test in a browser still to do.

## 5. Screen reader testing

Not yet tested with a screen reader. Structure checked in code. Recommended before launch: VoiceOver on macOS Safari and NVDA on Windows Firefox.

## 6. Known limitations and remediation plan

1. Prices are `$000` placeholders and the budget cutoffs ($500, $1,500) are samples. Confirm before launch.
2. The consult form is not connected. Connect to a Kajabi form before launch.
3. Hand keyboard test and screen reader test still to do.
4. Fonts load from Google Fonts; system fonts are used if blocked.

## 7. Reviewer

Drafted by Claude for review by Dr. Sharilyn Rennie. Pending her review.
