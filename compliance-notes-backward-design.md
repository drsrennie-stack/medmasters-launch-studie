# Compliance notes: Backward Design Your Business

1. **Project:** Backward Design Your Business lead magnet, Launch Studio by MedMasters
   **Files covered:** `worksheet/index.html` (guided walkthrough), `worksheet/get/index.html`, `worksheet/thanks/index.html`, `launch-worksheet/index.html`, both fillable PDFs, `social/campaign/source/backward-design-carousel.html` and its 8 PNGs
   **Date:** December 18, 2026

2. **WCAG version and level:** WCAG 2.2 AA met on the HTML pages. AAA contrast (7:1) met on all body text pairs listed below.
   - 1.3.1 Info and relationships: every input has a label tied by for and id; checkbox and calculator groups use fieldset and legend; steps are sections with h2 headings under one h1.
   - 1.4.3 / 1.4.6 Contrast: see table. 1.4.11 Non-text contrast: input borders #8A8A90 on white, 3.43:1.
   - 2.1.1 Keyboard: all controls are native buttons, links, inputs and textareas.
   - 2.4.1 Bypass blocks: skip link on every page. 2.4.7 / 2.4.11 Focus visible: 3px outline, oxblood on white and champagne on charcoal.
   - 4.1.3 Status messages: save status, calculator totals and the vision page use aria-live="polite".
   - Circle checkboxes are native checkbox inputs restyled with CSS (appearance: none), so they keep their role, name, checked state and keyboard behavior. Oxblood circle border on white is 7.66:1.
   - Writing lines: text inputs show a 1.5px bottom rule; focus adds a 2px oxblood outline so the active field is always visible.
   - "See my business vision" moves focus to the vision section; "Back to the worksheet" returns focus to the button that opened it.
   - 2.3.3 / reduced motion: no animation; prefers-reduced-motion rule included anyway.
   - No italics, no em dashes, no pill buttons (4px corners), no top or bookend borders.

3. **Color contrast audit**

   | Text | Background | Ratio | Result |
   |---|---|---|---|
   | #FAFAF9 off-white | #1B1B1D charcoal | 16.47:1 | AAA pass |
   | #D9BC82 champagne | #1B1B1D charcoal | 9.39:1 | AAA pass |
   | #CFCFD3 soft grey | #1B1B1D charcoal | 11.07:1 | AAA pass |
   | #1B1B1D charcoal | #FFFFFF white | 17.20:1 | AAA pass |
   | #4A4A4F grey | #FFFFFF white | 8.81:1 | AAA pass |
   | #8B3A2E oxblood | #FFFFFF white | 7.66:1 | AAA pass |
   | #FFFFFF white | #8B3A2E oxblood (buttons, CTA slide) | 7.66:1 | AAA pass |
   | #FFFFFF white | #6F2D23 oxblood hover | 10.12:1 | AAA pass |
   | #1B1B1D charcoal | #D9BC82 ("Example only" tag) | 9.39:1 | AAA pass |
   | #8B3A2E oxblood | #1B1B1D charcoal | 2.25:1 | Not used for text or focus. Focus rings switch to champagne on dark sections. |

4. **Keyboard flow (by page structure):** skip link, logo, Print, Download PDF, Clear, then every field in step order, then the closing button. Thank-you page: skip link, logo, Download PDF, Fill it in online, See Launch Studio, email link.

5. **Screen reader testing:** not yet done with a live screen reader. Structure was checked in code (landmarks, headings, labels, legends, live regions, decorative step numbers hidden with aria-hidden and replaced by visually hidden "Step 01" text). To do: a VoiceOver pass on Safari and an NVDA pass on Firefox before launch.

6. **Known limitations and plan**
   - PDFs: form fields have tooltips (spoken names) and the document has a title and language, but the PDF is not fully tagged. Plan: run Acrobat's Accessibility Check and add tags before wide distribution, or point screen reader users to the HTML version, which is fully accessible.
   - The calculator total in the PDF does not compute. The HTML version does.
   - Carousel images are pictures of text. Alt text for each slide is in `copy-and-setup.md`.
   - The vision PDF is made with the browser's print dialog (Save as PDF). Visitors must pick "Save as PDF" as the destination; most browsers default to it on phones.
   - Answers in the HTML worksheet save to the visitor's own browser (localStorage). Nothing is sent anywhere.

7. **Reviewer:** Built and checked by Claude. Final review: Sharilyn Rennie.

## Addendum: guided walkthrough (worksheet/index.html)

- One question per screen. Each screen's heading gets focus when it loads, and a polite live region announces "Question X of 10."
- Choice cards are native radio and checkbox inputs inside labels (round, oxblood fill when chosen). Tag buttons use aria-pressed. Every text field has a label.
- Back, Skip and Next stay in a fixed bar. Enter moves to the next question from a one-line field.
- "My vision" toggle on phones uses aria-expanded and aria-controls.
- Charts: the readiness ring has role="img" with the score in its name. Bar charts show each number as visible text beside the bar. Dot charts are decorative (aria-hidden) and the same count is written out in text.
- Contrast on the dark walkthrough: #FAFAF9 on #1B1B1D 16.47:1, #D9BC82 on #1B1B1D 9.39:1, #CFCFD3 on #1B1B1D 11.07:1, white on #8B3A2E 7.66:1, #CFCFD3 on #26262A card about 9.8:1.
- Motion: card lift, the reveal rise and the live-panel glow are all turned off under prefers-reduced-motion.
- Scoring is shown as plan readiness from the visitor's own answers, with a note that it is not a prediction of success. No income claims.

## Addendum, December 18, 2026: new pages

Files: worksheet/index.html (new "who do you want to help", "what keeps them up at night" and "what would help them sleep better" steps), worksheet/diy-or-hire/index.html (new), launch-worksheet/index.html (rebuilt as a guided walkthrough).

- Same palette and text/background pairs as above, so the contrast results carry over.
- New chips use buttons with aria-pressed; audience and launch choices use native radio and checkbox inputs inside labels.
- DIY or Hire It: sliders have labels, live outputs and aria-valuetext; each task's three-way choice is a group of buttons with aria-pressed; number fields have visible labels; results panel is aria-live="polite".
- Launch walkthrough: same engine as the business walkthrough (skip link, focus moves to each question heading, progress announced, reduced motion respected, print stylesheet for the PDF).
- Keyboard: checked by tabbing through every control in headless Chrome; no traps.
- Screen reader testing with VoiceOver or NVDA is still to do by a person.
- Iframe height sender included on all three pages; internal links use target="_top", external links use target="_blank" rel="noopener".

Reviewer: Claude (automated checks). Human review pending.
