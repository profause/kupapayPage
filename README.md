# KupaPay landing page

A single-page, no-build landing page for KupaPay — a WhatsApp-based money transfer
service between Ghana and Côte d'Ivoire.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All page content and structure |
| `styles.css` | Design system, layout, chat mockup, responsive rules |
| `script.js` | Sticky header, mobile menu, scroll reveals, footer year |
| `firebase.js` | Firebase app initialization (ES module, CDN SDK) |
| `assets/kupapay-logo.png` | Original 512×512 brand logo (favicon, avatars, CTA) |
| `assets/kupapay-wordmark.png` | Cropped wordmark used in the header and footer |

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

- Replace the CTA link (`href="#"`) with your WhatsApp Business link,
  e.g. `https://wa.me/2250585455589` — search for `TODO` in `index.html`.
- Swap the sample exchange rate, transfer amounts, and chat copy for real values.
- Replace the sample testimonials and stats with approved copy.
- Add real links for social, legal, and company footer items.
- Update `og:image` to an absolute URL once the site has a domain.
