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
| `assets/kupapay-logo.png` | Original 512×512 brand logo (favicon, avatars, CTA) |
| `assets/kupapay-wordmark.png` | Cropped wordmark used in the header and footer |

## Before going live

- Replace the CTA link (`href="#"`) with your WhatsApp Business link,
  e.g. `https://wa.me/2250585455589` — search for `TODO` in `index.html`.
- Swap the sample exchange rate, transfer amounts, and chat copy for real values.
- Replace the sample testimonials and stats with approved copy.
- Add real links for social, legal, and company footer items.
- Update `og:image` to an absolute URL once the site has a domain.
