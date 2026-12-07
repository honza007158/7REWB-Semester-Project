# ExchangeHub

A static multi-page web portal for the **7REWB Semestral Assignment**, built to help outgoing and incoming exchange students browse Erasmus+ and bilateral programmes, explore partner universities, review deadlines and FAQs, and submit an online application.

**Live Demo:** https://rewbsemesterproject.vercel.app/

---

## Pages

- **`index.html`** — Home page with an interactive hero carousel and quick route index.
- **`about.html`** — Overview of the exchange portal and International Office information.
- **`programs.html`** — Details on available exchange programmes (Erasmus+ and bilateral agreements).
- **`partners.html`** — Interactive partner university directory powered by DataTables (search, sort, pagination, and a detail modal per institution).
- **`faq.html`** — Frequently asked questions for exchange applicants.
- **`apply.html`** — Online application form with client-side Bootstrap validation and toast confirmation.

## Tech Stack

- **HTML5 & CSS3** (`css/style.css`)
- **Vanilla JavaScript** (`js/main.js`, `js/data.js`)
- **Bootstrap 5.3.3** & **Bootstrap Icons 1.11.3**
- **DataTables** (partner university table on `partners.html`)
- **Google Fonts:** `Barlow Condensed` & `Barlow`

## Project Structure

```text
├── index.html
├── about.html
├── programs.html
├── partners.html
├── faq.html
├── apply.html
├── css/
│   └── style.css
├── js/
│   ├── data.js          # Generated partner university dataset
│   └── main.js          # Form validation, DataTable setup, modal & carousel logic
├── images/
│   ├── hero-1-travel.svg
│   ├── hero-2-community.svg
│   └── hero-3-recognition.svg
├── DESIGN.md            # Visual design system ("The Exchange Field Manual" / Emberglass)
├── PRODUCT.md           # Product scope and constraints
└── project-url.txt      # Deployed Vercel URL
```

## Running Locally

Because this is a static site with no build step, you can open `index.html` directly in a browser or serve the folder with any local static server, for example:

```bash
npx serve .
```

> **Note:** The application form on `apply.html` performs client-side validation and shows a confirmation toast; there is no backend submission or persistent storage.
