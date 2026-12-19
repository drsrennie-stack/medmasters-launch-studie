# Compliance Notes: MedMasters Launch Studio Landing Page

## 1. Project, files, date

- Project: MedMasters Launch Studio landing page (v5: charcoal palette)
- Files covered: `index.html` (single file, inline CSS and JS) and `sharilyn.jpg` (founder photo)
- Date: December 12, 2026
- Palette: charcoal soft black #1B1B1D (dark bands and main text), white grounds, oxblood #8B3A2E accents on white, maroon #AD4D3F numbers and dots on charcoal, gold #C9A14A and champagne #D9BC82 on charcoal, light text #F5F1E8. No teal, no navy.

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
| Charcoal #1B1B1D on white (headings, body, nav, wordmark) | 17.2:1 | Pass | Pass |
| Grey #4A4A4F on white (secondary text) | 8.81:1 | Pass | Pass |
| Oxblood #8B3A2E on white (eyebrows, accent words, numbers, by MedMasters) | 7.66:1 | Pass | Pass |
| White on oxblood (buttons, Recommended tab) | 7.66:1 | Pass | Pass |
| Light #F5F1E8 on charcoal | 15.26:1 | Pass | Pass |
| Soft grey #CFCFD3 on charcoal | 11.07:1 | Pass | Pass |
| Gold #C9A14A on charcoal (eyebrows) | 7.11:1 | Pass | Pass |
| Champagne #D9BC82 on charcoal (italic accent words) | 9.39:1 | Pass | Pass |
| Charcoal on gold (selected budget chip) | 7.11:1 | Pass | Pass |
| Maroon #AD4D3F on charcoal (large numbers, arc dots) | 3.2:1 | Pass (large text and graphics, 3:1) | Not AAA |

Gold on white (2.42:1) appears only as the selected-plan outline, never as text.

## 4. Keyboard navigation flow

Skip link, wordmark, menu button (narrow screens), nav links, header consult button, hero buttons, budget radios (arrow keys within the group), plan buttons, FAQ buttons, form fields, submit, footer links. Escape closes the mobile menu and returns focus to the menu button. Checked by reading DOM order; hand test in a browser still to do.

## 5. Screen reader testing

Not yet tested with a screen reader. Structure checked in code. Recommended before launch: VoiceOver on macOS Safari and NVDA on Windows Firefox.

Update (Dec 12, Better Together messaging): new section #better-together uses existing tokens only (charcoal and grey on white, oxblood labels and italic tagline 7.66:1, oxblood icons as decoration with aria-hidden). New nav and footer links use target="_top". New form option is a native select option. No new color pairs.

## 6. Known limitations and remediation plan

1. Prices are `$000` placeholders and the budget cutoffs ($500, $1,500) are samples. Confirm before launch.
2. The consult form is not connected. Connect to a Kajabi form before launch.
3. Hand keyboard test and screen reader test still to do.
4. Fonts load from Google Fonts; system fonts are used if blocked.

## 7. Reviewer

Drafted by Claude for review by Dr. Sharilyn Rennie. Pending her review.

## Update, Dec 12 2026: case study page and key-phrase emphasis (preview)
- New file: preview/case-studies/index.html (Refinery Aesthetics). Same tokens, landmarks, skip link, menu button with aria-expanded, Escape to close, visible focus, reduced-motion respected, iframe height sender (id medmasters-launch-studio-cases).
- Screenshots have descriptive alt text and width/height set. External link to the client site uses target="_blank" rel="noopener" with screen reader text "(opens in a new tab)".
- New color pairs: oxblood #8B3A2E bold on white 7.66:1 (AAA). Champagne #D9BC82 bold on charcoal #1B1B1D about 9.6:1 (AAA).
- Nav: labels no longer wrap; menu button below 1300px.
- Open: campaign results section is a placeholder until verified ad screenshots are supplied.

- Dec 12: budget picker chips now oxblood #8B3A2E fill with light #F5F1E8 text on hover and selected: 6.79:1 (AA; AAA for large text). Focus ring unchanged (champagne).

## Update Dec 12, 2026: Founding partners section in maroon
- Gold accents swapped for maroon at her request. Maroon #AD4D3F on charcoal is 3.2:1, so it is used only on the large italic heading accent (AA large text pass) and hairlines/underlines (non-text, 3:1 pass).
- Eyebrow and column labels now light #F5F1E8 on charcoal (about 16:1, AAA). Key phrase is white bold with a maroon underline.
- Button: white on oxblood #8B3A2E (about 7.4:1, AAA); hover terra #AD4D3F with white (about 5.6:1, AA).

## Update Dec 12, 2026: Price estimator (Pricing section)
- Native radio inputs (visually styled labels) and native range sliders, each with a visible label tied by for/id; slider values shown in <output> elements; hints linked via aria-describedby.
- Result panel is aria-live="polite" so screen readers hear the updated estimate. Fully keyboard operable (Tab, arrow keys on radios and sliders). Focus ring 3px oxblood.
- Contrast: white on oxblood #8B3A2E selected chips about 7.4:1 (AAA); light text on charcoal panel 16:1; oxblood #8B3A2E slider value text on white 7.66:1.
- No horizontal overflow at 390px. Prices read from the PRICING settings block.

## Update Dec 12, 2026: Refer a Business and Terms pages, footer legal line
- New pages refer/ and terms/ reuse the site's tokens, skip link, landmarks, heading order, visible focus, reduced-motion rules and iframe height sender (ids medmasters-launch-studio-refer / -terms). No horizontal overflow at 390px.
- Terms table of contents is a labeled nav ("On this page"). Light text on charcoal ~16:1; grey #4A4A4F on white ~8.9:1 (AAA).
- Footer legal block on all pages: copyright, no-guarantee line, unsubscribe instructions, Privacy and Terms links. #CFCFD3 on charcoal ~11:1.
- Approach band icons now maroon #AD4D3F on charcoal (3.2:1, passes 3:1 for non-text graphics).

## Dec 12, 2026: Why my prices section, hosting FAQ
- "Why my prices are what they are" (h3) with three h4 cards, white on white page, shadow lift, charcoal #1B1B1D headings, grey #4A4A4F body (8.6:1, AAA). Single column under 820px, no horizontal overflow at 390px.
- New FAQ item (details/summary, keyboard operable) on low-cost hosting. Services row 01 mentions low-cost hosting.

## Dec 13, 2026: Client discovery page (discover/index.html)
- Files: discover/index.html. Target WCAG 2.2 AA, AAA where achievable.
- Structure: skip link, header/main/footer landmarks, one h1, h2 per section, h3 in cards. Every text field has a visible label tied by for/id. Option chips are real checkbox/radio inputs inside labels, grouped in fieldset/legend, with visible focus (3px oxblood outline) on the chip.
- Contrast: charcoal #1B1B1D on white and #FAFAF9 (16:1+, AAA); grey #4A4A4F on #FAFAF9 (8.3:1, AAA); oxblood #8B3A2E on white (8.1:1, AAA); white on oxblood buttons (8.1:1); field borders #8A8A90 on white (3.5:1, passes 3:1 non-text).
- Dynamic regions: "Saved on this device", the 3-word limit hint and the send status use aria-live. Disabled feel chips (after 3 picks) are native disabled inputs.
- Keyboard: all chips, swatches, buttons and links reachable by Tab; arrows move within radio groups. Section list updates aria-current while scrolling.
- Privacy: answers stay in the visitor's localStorage until they email, download or copy them. Page asks for no passwords and no patient or customer information. Uploads go to a private Google Drive folder per client, shared only with that client; the page shows the upload button only when opened with ?folder=ID.
- Motion: no new animation; global prefers-reduced-motion rule applies. No horizontal overflow at 375px.
- Known limitations: mailto body is capped at about 1,800 characters, so long answers also need Download. Screen reader pass (VoiceOver) still to be done by a person.
- Reviewer: Claude (automated checks), pending Dr. Sharilyn Rennie.

## Dec 13, 2026: Client setup guide (setup/index.html)
- Client-facing access guide (domain, Meta partner, Google Business Profile), linked from the discovery page. Unlisted: noindex, not in main nav; sent to clients after they sign.
- Structure: skip link, landmarks, one h1, h2 per step, details/summary accordions (keyboard operable, open automatically for print). Same palette and contrast as the discovery page (all text pairs 7:1+). No horizontal overflow at 375px (long email wraps).
- Height sender also fires on accordion toggle.

## Update: ads add-on and "Want ads too?" step (Dec 13, 2026)

- Files: index.html (plans section, price estimator, request form).
- The Establish and Grow buttons open an inline region (`#ads-upsell`, role="region", labelled by its heading) instead of a modal, so it works inside the Kajabi iframe. The buttons carry `aria-controls` and `aria-expanded`. Focus moves to the region heading on open; Escape or the Close button closes it and returns focus to the button that opened it.
- The three choices are real links (`href="#contact"`, `target="_top"`) styled as a flow chart on a charcoal panel (light text #F5F1E8 on #1B1B1D, 16:1; grey #CFCFD3 on #1B1B1D, 11.9:1), reachable by Tab and operable with Enter. Their choice fills the Plan field of the form.
- Colors reuse existing pairs: oxblood #8B3A2E on white (8.0:1) and grey #4A4A4F on white (8.9:1). Hover lift is turned off under prefers-reduced-motion.
- Estimator: with an ad budget and Establish or Grow, it adds the $149 ads add-on line and includes it in the studio fee total; results stay in the existing aria-live region.
- Checked: no console errors; no horizontal overflow at 375px.
- Reviewer: Claude (automated checks). Screen reader pass by a person still recommended.

## Meta Pixel (added Dec 13, 2026)

- Pixel script added to the main page, gift page, case studies and Terms. Not on the discovery page, setup guide or certificate.
- Tracks PageView, plus InitiateCheckout (gift checkout link) and Schedule (Calendly link) clicks. It never reads form fields.
- The script adds no visible elements; the noscript image is hidden and has an empty alt. No change to keyboard flow or contrast.
- Disclosure added to Terms, "Your information" (#privacy), with links to Meta's privacy policy and ad preferences.

## Client portal upload page (Dec 15, 2026)

- Files: portal/upload/index.html (unlisted, noindex), portal/apps-script/Code.gs, portal/kajabi/*.html embeds, discover/index.html (upload note now points to the portal).
- WCAG 2.2 AA met; AAA contrast on all text. Pairs: white and #F5F1E8 on #1B1B1D 17.2:1; gold #C9A14A on #1B1B1D 7.1:1; champagne #D9BC82 on #1B1B1D 9.4:1; #CFCFD3 on #1B1B1D 11.1:1; #1B1B1D on white 17.2:1; #4A4A4F on white 8.8:1 (8.4:1 on #FAFAF9); oxblood #8B3A2E on white 7.7:1; error red #9E2A1C on white 7.5:1; white on oxblood button 7.7:1. Input borders #8A8A90 on white 3.4:1 (non-text 3:1).
- Keyboard: skip link > logo > code field > Continue, or > "Not you?" > file picker (real input inside a label, focus ring on the drop zone) > each Remove button (named "Remove filename") > note > Send > Clear. Drag and drop is optional; the picker does everything.
- Screen reader support: landmarks (header, main, footer), one h1, h2 per card, status line is role=status with aria-live, progress bar has role=progressbar with aria-valuenow, code errors set aria-invalid and are announced through the field's described-by hint. Rejected files show the reason in text, not color alone.
- axe-core (wcag2a/aa, 2.1 aa, 2.2 aa): 0 violations at 375px and 1200px, no horizontal overflow. Tested end to end against a local stand-in for the Apps Script (wrong code, right code, remembered code, mixed valid and invalid files, note).
- Privacy: the code is removed from the address bar after load. No client email, password, payment or health data is collected; the page says so.
- Known limits: inside the Kajabi iframe some browsers (Safari) block storage, so clients may need to re-enter their code there; the direct link from the welcome email always works. Live Apps Script test still pending her deploy.
- Reviewer: Claude (automated checks). Screen reader pass by a person still recommended.
