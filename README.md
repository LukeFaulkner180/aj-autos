# AJ Autos — website and owner dashboard

A static HTML, CSS and JavaScript client presentation. No package installation or build step is needed to view the committed files. The client preview is published at https://lukefaulkner180.github.io/aj-autos/ using GitHub Pages; it remains excluded from search indexing until the business details and production setup are approved.

Repository: https://github.com/LukeFaulkner180/aj-autos

## Update and open in VS Code

Open the cloned repository folder in VS Code, run `git pull`, then use **Open with Live Server** on `index.html`. Refresh after pulling changes. Use the same browser, hostname and port for the showroom and owner area so they share the demonstration inventory.

Alternatively, with Node.js installed:

```sh
npm run dev
```

Open http://127.0.0.1:5173/. Stop with Ctrl+C. To use another port in PowerShell, run `$env:PORT = '5174'` first. Live Server is recommended over opening separate `file://` pages because browser storage behaves inconsistently across local files.

## Website

| Page | File |
| --- | --- |
| Home, featured stock and workshop introduction | `index.html` |
| Searchable showroom and saved cars | `used-cars.html` |
| Eight servicing and repair categories | `services.html` |
| Business introduction | `about.html` |
| Scrolling Google reviews on the home page | `index.html#google-reviews` |
| Contact form, location and directions | `contact.html` |
| Privacy information | `privacy.html` |
| Individual vehicle information | `vehicle.html?id=...` |
| Owner dashboard | `admin.html` |
| Previous vehicle URLs retained | `car-*.html` |

Search supports words in any order, make, maximum price, body style, minimum year, fuel, transmission and saved cars. Filters work together and update the URL. Mobile filters can be expanded and collapsed. Vehicle photos have a keyboard-accessible larger view. Original generated PNGs are retained as source assets. Responsive JPEG hero images, a smaller workshop image and six separate example-car images reduce downloads; a single car no longer needs the full six-car image sheet.

Public pages reuse one stylesheet and one JavaScript bundle. Internal links prepare their destination on deliberate hover or keyboard focus where the browser supports prefetching; normal browser navigation remains intact. Data Saver and slow mobile connections disable those hints. See `PERFORMANCE.md` for measurements and limits.

## AJ Autos Stockroom

Choose **Owner dashboard** in the preview bar or footer, or open `admin.html`.

The owner area has its own dealer identity: a numbered horizontal masthead, a photographic forecourt spotlight, a live stock-status strip and a vehicle card for each listing. Status shortcuts open the matching stock list. The listing form is arranged as a numbered vehicle job sheet with details, description and photography, alongside publication controls and a live customer preview. Messages opens the customer chat inbox and availability controls.

- Overview with active stock, stock value, draft and sold counts.
- Searchable inventory, sorting, stock references and last-updated dates.
- Add and edit prices, specifications, descriptions, features and listing visibility.
- Save unfinished listings as drafts and see which essentials remain.
- Upload up to six JPEG, PNG or WebP photos; choose a cover and reorder them.
- Live card preview, feature suggestions and an unsaved-changes indicator.
- Duplicate as a new draft, feature cars on the home page and apply bulk status changes.
- Available and Reserved appear in the showroom; Draft, Sold and Archived stay in the dashboard.
- Archive reversibly and restore as a draft.
- Read customer questions, reply and choose Online, Away or Offline in the chat preview.

**This is a functional browser-local owner demonstration.** It has no authentication or shared database. Vehicle edits and photos stay in this browser at this local address; they do not publish through GitHub or sync to other devices. Storage errors and concurrent edits are reported; failed saves preserve the previous inventory. The Backups option has been removed from the interface.

A production owner system requires authenticated accounts, owner permissions, shared vehicle records and photo storage. The current owner page is not an access-control boundary. Public inventory remains limited to available and reserved listings.

## Customer chat preview

The public pages have an **Ask AJ Autos** widget. Customers can ask about a vehicle, a viewing or servicing. The widget shows the owner's selected Online, Away or Offline status and accepts questions while offline. Vehicle pages attach the relevant car context to new conversations.

In **Owner dashboard → Messages**, choose availability, search conversations, read unread questions, reply as AJ Autos, close a conversation or reopen it. No conversations are fabricated. Open the customer preview from the inbox to try it. Customer and owner tabs must use the same browser, hostname and port.

Messages, optional display names, visitor references, read positions and availability save in browser storage. They update between tabs at this address. They are not sent to the garage and do not sync to another person's browser or device. The preview labels that limitation on both sides. Clearing site data removes this local history.

Real customer chat requires a shared real-time service, authenticated owner access, visitor-scoped conversations, message permissions, availability handling and spam controls. The browser-local store is a demonstration adapter for that later integration. No paid service has been provisioned.

## Enquiries, maps and reviews

Contact and service forms validate the visitor's details, prepare a message and let them open an email draft, open a text draft or copy it. No message is sent automatically and no booking is confirmed. Form details are not stored in the browser inventory or shortlist. Email/message apps are needed for draft links.

Calls/texts use **07496 297013**. Email drafts use **archiepaulfryatt@gmail.com**, published on the existing business website https://www.ajautosuk.com/ (checked 3 December 2026). Confirm that destination with the client before launch.

Interactive maps display automatically with no extra click. Native lazy loading keeps offscreen maps from competing with the first screen; the address and direct directions links remain available. Confirm the map pin before launch. External maps, reviews and Facebook need internet access.

The home page shows five short, genuine Google review excerpts in a scrolling card section. Reviews links jump to that section; the previous `reviews.html` address redirects there for old bookmarks. The dealership's Google listing was checked on **8 December 2026**: **4.7/5 from 41 reviews**, matching its phone number and Chequers Garage address. The separate repairs listing had no reviews at that time. `reviews.json` stores the checked rating, date, source link, author names, stars and short excerpts. Each card and the overall rating link open the dealership's Google reviews page. This is a dated selection, not a live review feed. No review text, rating or customer names have been invented.

The carousel advances automatically every 4.2 seconds while visible and has no start/stop controls. Touch scrolling, keyboard links and arrows remain available. Automatic movement waits during keyboard focus, an active touch gesture and hidden pages, then resumes automatically. Reduced-motion preferences disable automatic movement by default. There is no external widget, photo request, API key or review subscription. Update the snapshot from the genuine listing in `reviews.json`, then run `npm run build` to regenerate the home section. Chloe Smith was checked directly on the Google listing; Oliver Heath was checked against a Google review screenshot published by AJ Autos on its existing website, recorded in `verifiedFrom`. `scripts/build-reviews.mjs` escapes review data into static HTML before asset bundling.

## Favicon and SEO

The blue AJ concept icon is supplied as a multi-size root `favicon.ico`, PNG icons, an Apple touch icon and a browser manifest. `assets/share-card.jpg` is the 1200 × 630 social sharing artwork. Replace the concept identity with the client's approved logo when supplied.

Every page has a unique title and description, social metadata, mobile viewport settings and **noindex, nofollow** for the client preview. Preview robots.txt allows crawlers to reach that directive. No public domain, canonical URL, opening hours or review score is guessed.

After approval:

1. Confirm the items in `CLIENT-REVIEW.md` and replace demonstration inventory and artwork as appropriate.
2. Update the business details in the page content and `seo.config.json`.
3. Set the confirmed HTTPS `siteOrigin`, `businessConfirmed: true` and `mode: "production"`.
4. Run `npm run seo` and review the generated files before deploying.

Production generation adds canonical URLs, absolute social image URLs, AutoDealer/AutoRepair, WebSite, WebPage and breadcrumb structured data, plus a sitemap for the five marketing pages. Admin, privacy, generic vehicle and existing example-vehicle URLs remain noindex and outside the sitemap. Real vehicle SEO should be added with the production inventory architecture. No review or offer markup is generated for demonstration cars. `noindex` is an indexing instruction, not authentication.

## Editing and checks

`styles.css` holds the base styles; `site-polish.css` supplies the responsive public design. `cars.js` seeds the six illustrative vehicles. Existing saved browser inventory is preserved when that seed file changes. `inventory-store.js` validates and persists stock; `inventory-ui.js` safely renders cards and details. `script.js` controls search, shortlisting, galleries and enquiries. `admin.js` and `admin.css` implement the owner workspace. `chat-store.js` holds the local conversation model, `chat-ui.js` safely renders messages, `chat-widget.js` controls the customer widget and `admin-chat.js` controls the owner inbox. `chat.css` styles both. `scripts/build-seo.mjs` generates metadata and crawler files from `seo.config.json`.

```sh
npm run seo
npm run build
npm run check
```

After changing source CSS or JavaScript, run `npm run build` and commit the updated HTML and `assets/build/` files along with the source. The dependency-free build combines styles and scripts in their required order, compresses CSS and fingerprints filenames for cache updates. Generated files are committed so VS Code Live Server and GitHub Pages can serve them immediately. `npm run dev` builds before starting the local server. No package installation is required.

Checks cover JavaScript syntax, combined filters, sorting, owner CRUD, partial drafts, duplication, stock-reference uniqueness, atomic bulk edits, status visibility, persistence, safe rendering, failed saves, concurrent edits, public controller startup and SEO generation. Chat checks cover availability, two-way messages, unread/read state, persistence, close/reopen, new questions, safe rendering and failed saves. Performance checks cover inventory cache isolation, safe project-relative navigation hints, repeatable asset generation, bundle size budgets, image paths, automatic maps and the retired reviews-page redirect. DOM-fixture checks do not replace a visual browser review.

The six cars, prices, specifications and generated vehicle/garage images are illustrative. Confirm actual stock, official branding, hours, address, contact destinations, labour-rate VAT treatment and offer terms with the client before a public launch.
