# Qatmah — Web Design & Development project

A restaurant website built with plain HTML, CSS and JavaScript. No frameworks, no libraries.

## How to open it

Double click `index.html`, or open the folder in VS Code and use Live Server.

## Pages and who built what

| Page | Owner | Files |
|---|---|---|
| Home | يوسف أ | `index.html` · `css/home.css` · `js/home.js` |
| Menu (flip book) | مازن | `menu.html` · `css/menu.css` · `js/menu.js` · `menu-pages/` |
| Order online | زياد | `order.html` · `css/order.css` · `js/order.js` |
| Our story + reservations | عمر أ | `about.html` · `css/about.css` · `js/about.js` |
| Contact + feedback | يوسف ب + عمر ب | `contact.html` · `css/contact.css` · `js/contact.js` |

`css/base.css` is the shared stylesheet (colours, fonts, header, footer, buttons, cards, bag drawer) — owner: مازن.

## How it works

- Five HTML pages, each with its own CSS and JS file, plus one shared stylesheet.
- The menu is a book: two pages side by side, with prev / next buttons and a page number.
- The bag is saved in `localStorage` because the site is static (no server).
- Orders and reservations open WhatsApp with a ready message (`wa.me`).
- Dish photos live in `images/`, menu pages in `menu-pages/`.

## Notes

- The restaurant name, address, menu, prices and phone number are demo data for the project.
- Food photos are free stock photos used for the demo only.
