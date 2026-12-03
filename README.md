# AJ Autos — website and local owner dashboard

A local **HTML, CSS and JavaScript** client demonstration with a shared browser inventory and owner dashboard. No package installation is required. The website has not been published.

Repository: https://github.com/LukeFaulkner180/aj-autos

## Keep the project in sync

Open the repository folder in VS Code. After changes are pushed, run `git pull` in that folder and refresh Live Server. Use the same browser, hostname and port when demonstrating the owner inventory and public showroom, because browser data is scoped to that address.

## Owner dashboard

Open `admin.html`, or choose **Owner dashboard** in the website footer.

- Add and edit vehicles, descriptions, prices, specifications and feature lists.
- Upload up to six photos, select the cover photo and remove photos.
- Use a labelled sample image while preparing a client demonstration.
- Set a listing to Available, Reserved, Draft, Sold or Archived.
- Feature selected cars on the home page.
- Preview a draft, search the owner inventory and export/import JSON backups.

Available and reserved vehicles appear in the showroom. Drafts, sold cars and archived cars stay in the dashboard. Archiving is reversible: restore a car as a draft, then change its status when ready.

**This is a local owner demonstration, with no authentication or shared publishing.** Inventory and photos save in this browser, not to GitHub or a shared database. Changes appear on the home page, in search and on vehicle details at the same local address. Use Live Server or `npm run dev`; opening separate `file://` pages can give inconsistent browser storage. Saving errors are reported without claiming the data was saved. Keep exported backups of demonstration work.

Before offering this as a live owner system, connect an authenticated backend, owner permissions, shared vehicle records and photo storage. The current browser dashboard is not a security boundary.

## Open the site

Double-click `index.html`, or open `AJ-Autos.code-workspace` in VS Code. With Node.js installed, run this in the VS Code terminal:

```sh
npm run dev
```

Open **http://127.0.0.1:5173/**. Stop the preview with **Ctrl+C**. You can also use VS Code Live Server. If port 5173 is occupied, set a different port in PowerShell with `$env:PORT = '5174'` before running the command.

## Presenting to the client

1. Start on the home page to show the blue branding, car search and workshop offer.
2. Open **Used cars**. Filter by make, budget, fuel or transmission and try the sorting.
3. Save a couple of cars using the heart buttons, then select **My saved cars**.
4. Open a vehicle to show its individual detail page, example specifications and enquiry link.
5. Open **Servicing & repairs** to explore all eight services and the service enquiry dialog.
6. Open **Contact** to see the enquiry form, contact details and Google Maps section.
7. Open **Reviews** to see the Google review callouts and links to the live business listing.

Every vehicle has a **demo** label. The six vehicle images, asking prices, specifications, mileages and features are illustrative. They are not verified AJ Autos stock. The car and workshop images are generated illustrations, not photographs of the actual premises or inventory.

## Included pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Searchable showroom | `used-cars.html` |
| Servicing and repairs | `services.html` |
| About AJ Autos | `about.html` |
| Google reviews | `reviews.html` |
| Contact and location | `contact.html` |
| Privacy information | `privacy.html` |
| Vehicle details for new and existing stock | `vehicle.html?id=...` |
| Owner dashboard | `admin.html` |
| Existing detail URLs retained for compatibility | `car-*.html` |

## How the forms work

The contact form and service enquiry dialog validate details and prepare a message. The visitor reviews it, then chooses to open an email draft, open a text-message draft or copy the message. **Nothing is submitted automatically, and no booking is confirmed.** No contact form details are saved in local storage. Forms are hidden when JavaScript is disabled; phone and email links remain available.

Email drafts use **archiepaulfryatt@gmail.com**, the address published on AJ Autos’ existing website. Texts and calls use **07496 297013**. Compatible email/messaging apps are needed to open drafts. Clipboard permissions vary; the message can be selected for manual copying if the Clipboard API is unavailable.

The shortlist stores only vehicle IDs in the visitor’s browser. If storage is blocked, shortlisting works for the current page visit. Owner inventory and uploaded photos are stored separately in the same browser. Contact form details are not saved in either store.

## Maps and Google reviews

The map is a Google Maps embed using a business-name and postcode search. The directions and review buttons open a Google Maps search for **AJ Autos, Ringshall, IP14 2JB**. Confirm the exact Google Business Profile/place ID before launch, so links and the embed can be pinned to the precise listing.

The review section links to the live Google listing. It **does not invent or embed customer reviews or show an unverified rating**. A live on-site review feed would need an approved Google Places integration or a client-selected reviews widget. Maps and external review/Facebook pages need internet access; local pages and vehicle images do not.

## Editing

- All page content is ordinary HTML.
- Blue brand tokens are at the top of `styles.css`. The current primary blue is `#126bd6`; replace it with the exact supplied logo colour if needed.
- `cars.js` contains the six initial sample vehicles.
- `inventory-store.js` validates and saves the shared owner inventory. `inventory-ui.js` safely renders cards and detail pages from those records.
- `script.js` handles public navigation, search, sorting, shortlisting, detail galleries and prepared enquiries.
- `admin.js` and `admin.css` implement the owner editor, photo uploads, listing states and backups.
- `assets/blue-hero.png` is the home image. `assets/demo-cars.png` holds six separate car images; CSS displays the matching crop for each example vehicle.
- `assets/workshop.png` is displayed in greyscale on the home page.
- `serve.mjs` is an optional local server using only built-in Node.js modules.

## Checks

```sh
npm run check
```

This checks JavaScript syntax, inventory filtering, owner create/edit operations, listing visibility, persistence, backup restore, validation, safe rendering, failed saves and concurrent edit detection. Controller tests execute the actual page code on DOM fixtures to check startup, cards, URL filters, reset, home search and owner updates. These are not browser rendering tests; a browser review is still required before launch.

## Before a public launch

Confirm the official logo and exact blue, opening hours, address/map pin, actual stock, photographs, vehicle information, prices, offer terms, VAT treatment of the £55 hourly labour rate and public business/privacy details. Connect a form-delivery service if direct website submissions are wanted. Replace the sample inventory and review search links as appropriate. The demo has `noindex, nofollow` on every page; review that when preparing an approved public version.

Source for the published business email: https://www.ajautosuk.com/ (checked 3 December 2026). Business phone, address, services, hourly labour rate and wash offer were supplied by the project owner. No review quotes, ratings or additional warranties have been invented.
