# Backward Design Your Business: copy and setup

Lead magnet for Launch Studio. Everything below is ready to paste.

- `[FORM LINK]` = `https://drsrennie-stack.github.io/medmasters-launch-studie/worksheet/get/` (the sign-up page, live once the `worksheet/` folder is pushed to the repo). If you'd rather send people to a Kajabi page, embed that sign-up page on one and use the Kajabi URL instead.
- `[MOCKUP LINK]` = your free homepage mockup offer. Right now it lives at `https://www.medmasterscollaborative.com/gift#mockup`. If the gift page comes down after December 24, point this at wherever the mockup form moves.

---

## 1. Post captions

No "comment a word" gating anywhere. The link goes straight to the form.

### Facebook

Want to start a business but don't know what to start?

Start with the end.

I teach backward design. You decide where you want to land first, then plan the steps that get you there. It works for a business too:

01 Decide what the business should give you
02 Put a number on it
03 List what you already have
04 Find a problem people will pay to solve
05 Test it small
06 Then build it

I made a free 10-minute walkthrough for steps 1 to 5. Answer one question at a time, and at the end you see your idea on one page: your number, what's strong and what to test next. Try it with as many ideas as you like.

Try it free: [FORM LINK]

### Instagram

Instagram captions can't hold a working link, so put `[FORM LINK]` in your bio (or a link sticker in Stories) before you post.

Want to start a business but don't know what? Start with the end.

Most people pick an idea first and hope it fits their life. Backward design flips it: decide what you want the business to give you, then work back to the idea.

Swipe for the 6 steps. The free 10-minute walkthrough is linked in my bio. It shows your idea on one page, with what's strong and what to test next.

#smallbusiness #sidehustle #startabusiness #norcal #centralwisconsin

### LinkedIn

As an educator, I use backward design every term: start with what students should be able to do at the end, then plan backward.

Almost nobody uses it to choose a business. They should.

1. Start with the end. What should the business give you: income, time, or work you love?
2. Put a number on it. (Example only: $2,000 a month could be 20 clients at $100 or 200 sales at $10. The math, not a promise.)
3. List what you already have: skills, what people ask you for, who you know.
4. Find a problem people will pay to solve.
5. Test it small before you build anything big.
6. Then build it.

I built a free 10-minute walkthrough that does steps 1 to 5 with you and shows the result on one page, including what's strong and what to test: [FORM LINK]

(Many people report that LinkedIn shows posts with outside links to fewer people. If you want to test that, post without the link and put it in the first comment.)

---

## 2. Carousel alt text

Paste one per image where the platform allows it (Instagram: Advanced settings, Write alt text).

1. Cover. "Want to start a business but don't know what? Start with the end." Most people pick an idea first and hope it fits their life. Flip it. Free walkthrough link in the caption.
2. Step 01, Start with the end. Decide what the business should give you: extra income, time freedom, or work you love.
3. Step 02, Put a number on it. Example only: a goal of $2,000 a month could be 20 clients paying $100 each or 200 sales at $10 each. This is not a promise of income.
4. Step 03, List what you already have: your skills, what people ask you for, and who you know.
5. Step 04, Find a problem people will pay to solve. Who has this problem? What do they do about it now? Would they pay to make it easier?
6. Step 05, Test it small before you build big. Offer it to five people, sell a simple version first, write down what happened.
7. Step 06, Then build it. Launch Studio builds the site, the app or the tool, around your plan.
8. See your idea on one page. A free 10-minute walkthrough that shows your plan, your numbers, what's strong and what to test next. Link in the caption.

---

## 3. Kajabi form and thank-you page

**Done in Kajabi (December 18):** form "Launch Studio Backward Design Worksheet" (id 2149817762). Fields: Name and Email only. Embed title "Try the free walkthrough", subtitle "10 minutes. See your business idea on one page.", button "Start my walkthrough" in oxblood #8B3A2E. Opt-in: Single Opt-In (switched December 18, so emails start right away; Kajabi turns on reCAPTCHA for single opt-in forms).

**How the pieces connect**
1. Post links to the sign-up page `worksheet/get/`, which loads the Kajabi form with `https://www.medmasterscollaborative.com/forms/2149817762/embed.js`.
2. On submit, the form posts into a hidden frame (same fix as your free mockup form), the Meta Pixel Lead event fires, and the walkthrough opens right away. No email check needed. `worksheet/thanks/` stays as a backup landing page.

**Still to do in Kajabi**
1. Push `worksheet/` and `launch-worksheet/` to the repo.
2. Email sequence: create "Backward Design Walkthrough" with the 5 emails (section 4 here, plus `backward-design-nurture-emails.md`): right away, day 2, day 4, day 7, day 10. Then on the form, Automations, Add: when form is submitted, subscribe to that sequence.
3. Optional tag: `lead-backward-design`.
4. Test with your own email: sign up, check that the walkthrough opens right away, and that email 1 arrives.

---

## 4. Emails

### Email 1, right away (delivery)

**Subject:** Your Backward Design walkthrough
**Preview text:** 10 minutes, one question at a time.

Hi {{first_name}},

Here is your walkthrough: https://drsrennie-stack.github.io/medmasters-launch-studie/worksheet/

It takes about 10 minutes. At the end you'll see your idea on one page, with what's strong and what to test next. Save it as a PDF, then press "Try another idea" and compare.

Prefer paper? Here's the printable version: https://drsrennie-stack.github.io/medmasters-launch-studie/worksheet/backward-design-your-business-worksheet.pdf

Sharilyn Rennie
Launch Studio by MedMasters

P.S. You can unsubscribe at any time with the link at the bottom of this email.

### Email 2, two days later (step 6)

**Subject:** Need help with step 6?
**Preview text:** When your test says yes, here is what comes next.

Hi {{first_name}},

If you have tried the walkthrough, you've seen your idea on one page. The next step is building it.

That is the part I do. Launch Studio builds the site, the app or the tool, around the plan you already made.

If you want to see what it could look like first, I make a free homepage mockup: one image of what your homepage could look like. It is not a finished website, and it is free.

Request your free mockup: [MOCKUP LINK]

Not there yet? That's fine. Keep testing. The walkthrough will still be here.

Sharilyn Rennie
Launch Studio by MedMasters

P.S. You can unsubscribe at any time with the link at the bottom of this email.
