# Growzi Tech landing page: developer handover

A finished, working static website (plain HTML, CSS and JavaScript, no build step).
Open `index.html` in a browser to see it. It can be hosted anywhere: Netlify, Vercel, Cloudflare Pages, or normal cPanel hosting.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The landing page. The town-check pop-up form is at the bottom of this file. |
| `roofing-thank-you.html` | Shown after a call is booked. Fills in the visitor's name, company, call time and numbers. |
| `privacy.html` | Privacy policy (final text, Growzi Tech Ltd details filled in). |
| `css/form.css` | Styles for the pop-up form. Page styles are inline in each HTML file. |
| `js/form.js` | Pop-up form logic: steps, validation, calendar, sending the lead. |
| `js/thank-you.js` | Fills the thank-you page from the saved booking. |
| `js/site.js` | FAQ (one answer open at a time). |
| `assets/` | Growzi Tech logo, hero photo, client logos (`assets/clients/`). |

## To do before going live

1. **Send leads somewhere.** In `js/form.js`, set `FORM_ENDPOINT` to a form service or webhook (Formspree, Web3Forms, Make, Zapier, or your own API). Each lead should arrive by **email to uk@growzitech.com** and ideally also a **Google Sheet**. Leads are NOT stored in GoHighLevel. Each lead includes: name, company, mobile, WhatsApp, website, lead spend, budget answer, split-payment choice, call date, call time (UK), and page URL.
2. **Real bookings (important).** The calendar in step 5 is a styled picker. It does not check Abdullah's real availability, so two people could pick the same slot. Choose one:
   - **Recommended:** connect step 5 to **Calendly** (inline embed or API) so only free slots show, and set Calendly's redirect to `roofing-thank-you.html`. Calendly can pass the booked date and time to the thank-you page.
   - Or keep the custom picker and have the team confirm each time on WhatsApp.
3. **Calendar rules** (match these in Calendly): 15-minute call, UK time (Europe/London), Monday to Saturday, slots 9:00am to 6:00pm, minimum 1 hour notice, no past dates or times.
4. **Tracking:** add the Meta Pixel (Lead event on booking) and any analytics. If you add them, add a **cookie consent banner**, because the privacy policy says they only run with consent.
5. **Footer "Terms" link** goes nowhere yet: remove it or link a terms page.
6. **Domain, SSL, favicon** and a quick test on iPhone and Android.

## How the form works (keep this behaviour)

1. Name + company (required)
2. Monthly lead spend (one tap)
3. Budget: £20–£30/day ads + £300/month. "Not right now" → split offer (£150 at go-live, £150 after 15 days)
4. Mobile + WhatsApp (required, valid UK mobiles: 07… or +44 7…), website optional. Wording changes if they chose "No thanks, maybe later".
5. Date + time → "Confirm my call" → `roofing-thank-you.html`

Every "See If My Town Is Available" / "Check my town" link opens the pop-up (any link with `data-open-form`).

**Plans:** the "Ask about Growth" button has `data-plan="growth"`. The form then shows the Growth plan everywhere: header, budget step (£500/month, Facebook + Google), split offer (£250 + £250, then £500/month), the lead data (`plan`, `monthly_fee`) and the thank-you page. Every other button opens the £300 Local Roofing Brand System plan (split £150 + £150). Plan details live in `PLANS` at the top of `js/form.js`.

## Offer details on the page (confirm before launch)

- Top bar + pricing note: "We only onboard 4 new roofing companies a month". Change the number if real capacity is different.
- Growth plan £500/month (Meta + Google Ads, up to 2 towns, monthly results call): only keep it if it will be delivered.
- Bonuses and values: Dead Lead Revival (£297), Storm & Leak Season Ad Pack (£150), Google Business Profile Tune-up (£150), total £597. Keep the values only if each is also sold on its own at that price.
- "Winter leak season" wording (top bar, final section): seasonal, change it from March.

## Contact details used on the site

Growzi Tech Ltd · Company no. 17608681 · Office 2453, 85 Dunstall Hill, Wolverhampton, WV6 0SR · uk@growzitech.com · WhatsApp +44 7445 174517
