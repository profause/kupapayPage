# KupaPay landing page

A single-page, no-build landing page for KupaPay — a WhatsApp-based money transfer
service between Ghana and Côte d'Ivoire.

## Run it

Serve the `public` folder (that is what Firebase Hosting publishes):

```bash
cd public
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Opening `public/index.html` directly also works.

## Files

| File | Purpose |
| --- | --- |
| `public/index.html` | Landing page content and structure |
| `public/privacy.html` | Privacy policy (legal page with sticky contents) |
| `public/styles.css` | Design system, layout, chat mockup, legal pages, responsive rules |
| `public/script.js` | Sticky header, mobile menu, scroll reveals, TOC highlighting, footer year |
| `public/assets/kupapay-logo.png` | Original 512×512 brand logo (favicon, avatars, CTA) |
| `public/assets/kupapay-wordmark.png` | Cropped wordmark used in the header and footer |

## Privacy page

`public/privacy.html` is a sample policy for the WhatsApp transfer service. Before
publishing, fill in the bracketed company details in section 1, confirm the
retention periods and regulator links, and have it reviewed by a qualified lawyer
in Ghana and Côte d'Ivoire.

## Firebase

`firebase.js` initializes the app against the `kupapay-2026` project and exports
it as `app`. It imports the SDK from the Firebase CDN as an ES module, so the
page still runs without a build step.

- The web config in `firebase.js` is public by design. Protect your data with
  Firebase Security Rules and restrict the API key to your domains under
  **Google Cloud Console → APIs & Services → Credentials**.
- To add a product, import it from the same CDN version, e.g.
  `import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";`
  then export it from `firebase.js`.
- The `firebase` npm dependency is kept for tooling (Emulator Suite, deploying
  rules). Importing it directly in the page would require adding a bundler.

## Before going live

- Swap the sample exchange rate, transfer amounts, and chat copy for real values.
- Replace the sample testimonials and stats with approved copy.
- Fill in the bracketed company details in `privacy.html` and have the policy
  reviewed by a lawyer in Ghana and Côte d'Ivoire.
- Add real links for social, legal, and company footer items.
- Update `og:image` to an absolute URL once the site has a domain.
