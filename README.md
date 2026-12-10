# Qatmah — Web Design & Development project

A restaurant website built with plain HTML, CSS and JavaScript. No frameworks, no libraries.

## How to open it

Double click `index.html`, or open the folder in VS Code and use Live Server.

## Pages and who built what

| Page | Owner | Files |
|---|---|---|
| Home | يوسف أ | `index.html` · `css/home.css` |
| Menu (flip book) | مازن | `menu.html` · `css/menu.css` · `menu-pages/` |
| Order online | زياد | `order.html` · `css/order.css` |
| Our story + reservations | عمر أ | `about.html` · `css/about.css` |
| Contact & feedback | يوسف ب + عمر ب | `contact.html` · `css/contact.css` |

`css/base.css` is the shared stylesheet (colours, fonts, header, footer, buttons, cards, bag drawer) — owner: مازن.

`js/qatma.js` is the only JavaScript file in the site and every page loads it: the bag counter
in the header, the mobile menu, the menu flip book, the reservation form (past-date check +
WhatsApp message), the complaint form, and the whole order page (products, categories,
quantities, bag, totals, checkout). Each part runs only when its elements are on the page.

## How it works

- Five HTML pages, one shared stylesheet (`css/base.css`), one CSS file per page, and one script for the whole site (`js/qatma.js`).
- The menu is a book: two pages side by side, with prev / next buttons and a page number.
- The bag is saved in `localStorage` because the site is static (no server).
- Orders and reservations open WhatsApp with a ready message (`wa.me`).
- Dish photos live in `images/`, menu pages in `menu-pages/`.

## Extra bits

- `icons/` holds the logo (`logo.svg`), the favicon sizes, the 512 icon and the
  `og-image.jpg` used when the link is shared on WhatsApp or Facebook.
- The reviews on the home page and the contact page are **demo data written for
  the project** (names, stars and words are not real customers).
- The floating WhatsApp button and the "Book your table" link are on every page.

## Notes

- The restaurant name, address, menu, prices and phone number are demo data for the project.
- Food photos are free stock photos used for the demo only.
