# Navon Jobs Ukraine — Website Project

A responsive, multi-page static website built with HTML, Tailwind CSS (CDN) and vanilla JavaScript.

## Pages included

- `index.html` — Homepage
- `about.html` — About Navon Jobs, mission, vision, values and international branches
- `companies.html` — Recruitment services for Ukrainian employers, candidate markets, sectors and hiring process
- `holdings.html` — Navon Holdings group companies and integrated workforce ecosystem
- `foundation.html` — Emilia Foundation overview and humanitarian initiatives
- `insights.html` — Five recruitment and workforce articles with category filters and expandable full articles
- `faq.html` — International recruitment FAQ
- `contact.html` — Contact information, international branch contacts and enquiry form

## Run locally

No build step is required. Extract the ZIP and open `index.html` in a modern browser. For a more reliable local preview, run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Technology

- HTML5 page structure
- Tailwind CSS via the official Play CDN
- Small custom stylesheet in `assets/css/site.css` for brand styling and responsive refinements
- Vanilla JavaScript in `assets/js/site.js` for shared navigation, mobile menu, footer, insights filtering and the mailto form
- GTranslate language selector integration in `assets/js/translate.js`

Tailwind's Play CDN is convenient for a no-build static prototype. For a production deployment, compile Tailwind to a static CSS file using Tailwind's CLI and remove the CDN script if desired.

## Language selector note

The site includes a GTranslate dropdown configured for English, Ukrainian, Russian and additional languages. The widget is loaded from `cdn.gtranslate.net`.

**Licensing reminder:** GTranslate's current free-service terms restrict the free service to qualifying non-commercial use; commercial or revenue-generating websites require an applicable paid subscription. This is a recruitment-business website, so confirm eligibility or arrange a suitable licence before using GTranslate on the public production domain. The integration is isolated in `assets/js/translate.js` and can be replaced without changing page content.

## Contact form

The contact form is front-end only and prepares an email through the visitor's default email application (`mailto:`). This project intentionally has no backend, database or server-side form handler because the requested stack was HTML, Tailwind and JavaScript only. Form submissions are not saved by the website.

The form uses `contact@navonjobs.com`, which appears in the supplied source as the Romania branch contact. To change it, edit `generalEmail` in `assets/js/config.js`.

## Details to confirm before launch

The supplied content contains placeholders for the Ukraine office number, email address and street address. Those details were not invented. Add the confirmed values in `assets/js/config.js` and update the text on `about.html` and `contact.html` before publishing.

Also review all branch contact details, group-company URLs, legal/compliance statements, statistics and any image rights before production launch.

## Privacy and external services

The language widget sends page text to its translation provider when visitors request a translation. Add an appropriate privacy notice and review the provider terms before launch. Tailwind CDN, Google Fonts, GTranslate and Unsplash photography are external resources.

## Images and fonts

Photography is loaded from Unsplash image URLs and typography from Google Fonts. An internet connection is needed for these external assets. Replace these URLs with approved/licensed brand photography for production if required.


## Source-content fidelity

The homepage section “Our International Recruitment Markets” has been updated to restore the wording and all market names from the supplied source markdown, including the complete “Other sourcing markets according to position requirements and candidate availability” bullet. Please note that the earlier visual build used some rewritten presentation headings and helper copy elsewhere; it should not be treated as a guaranteed word-for-word transcription of every source paragraph.
