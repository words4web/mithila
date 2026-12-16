# Mithila Indian Restaurant — Legacy Site Context & Next.js Migration Guide

This document provides a complete technical analysis of the legacy website located in `public_html/`, covering its business context, file structure, UI/UX, client-side JavaScript logic, PHP backend, database/email flows, and a recommended mapping for converting the site into modern **Next.js**.

---

## 1. Business & Site Overview

- **Business Name:** Mithila Restaurant / Mithila Indian Restaurant (`MITHILA RESTAURANT` in navbar)
- **Domain:** `https://www.mithilajapan.jp/`
- **Concept & Cuisine:** Authentic Indian restaurant in Osaka, Japan, aiming to "make Indian food more accessible and fashionable" with Indian chefs trained in India and curated interiors/tableware.
- **Address:** `Japan, 〒542-0071 Osaka, Chuo Ward, Dotonbori, 1 Chome−6−14 平松扇屋ビル 2F`
- **Phone:** `+81 6-6484-0480`
- **Email:** `mithilaindianrestaurant@gmail.com`
- **Opening Hours:**
  - Monday – Saturday: `09AM - 09PM`
  - Sunday: `10AM - 08PM`
- **Social Links:**
  - Facebook: `https://www.facebook.com/profile.php?id=100088326792217`
  - Instagram: `https://www.instagram.com/mithila_indian_restaurant_/`
- **Google Maps Embed:** Dotonbori, Osaka (`34.6688609, 135.5019383`, place: `インドレストラン・ミティラー道頓堀本店`)
- **Analytics & Tracking:**
  - Google Analytics (`gtag.js`): `G-VC4DX64LW5`
  - Google Tag Manager: `GTM-MWVRJ8K`
  - Meta Pixel: `886576642450638` (all pages) + `1275335736705357` (`index.html` only)

---

## 2. Directory & File Structure (`public_html/`)

```text
public_html/
├── .htaccess                  # Apache URL rewrites & HTTP->HTTPS redirect
├── index.html                 # Home page (Hero, Menu, About, Booking form, Video modal)
├── about.html                 # About Us page
├── menu.html                  # Full Menu page (paginated + category image tabs)
├── contact.html               # Contact Us page (Map + Contact form)
├── booking.php                # Dedicated Table Booking page (HTML UI + Mysite constant)
├── mail.php                   # PHP handler for table booking (MySQL + mail())
├── contact.php                # PHP handler for contact/enquiry (MySQL + mail())
├── error_log                  # PHP/Apache error log (should not be public)
├── css/
│   ├── bootstrap.min.css      # Bootstrap v5.0.0
│   └── style.css              # Custom theme styles, animations, layout helpers
├── js/
│   ├── main.js                # jQuery UI behaviors (spinner, sticky nav, video modal, etc.)
│   └── pagination.js          # 68-item menu dataset + client-side pagination
├── img/                       # ~70+ food, drink, hero, about, and menu scan images
├── lib/                       # Third-party frontend libraries
│   ├── animate/               # Animate.css
│   ├── counterup/             # Counter-Up
│   ├── easing/                # jQuery Easing
│   ├── owlcarousel/           # Owl Carousel 2
│   ├── tempusdominus/         # Tempus Dominus Bootstrap 4 DateTimePicker (+ moment.js)
│   ├── waypoints/             # Waypoints
│   └── wow/                   # WOW.js scroll reveal
└── scss/                      # Bootstrap SCSS source files
```

---

## 3. Pages & UI Architecture

### Shared Layout Across All Pages

1. **Loading Spinner (`#spinner`):** Full-screen white overlay with `.spinner-border.text-primary`, dismissed on load by `js/main.js`.
2. **Navbar (`.navbar.navbar-expand-lg.navbar-dark.bg-dark`):**
   - Brand: `<i class="fa fa-utensils me-3"></i><b>MITHILA RESTAURANT</b>`
   - Links: `Home`, `About`, `Menu`, `Contact`
   - CTA Button: `Book A Table`
   - Becomes `sticky-top shadow-sm` on scroll (`> 45px`). Dropdowns open on hover for `>= 992px`.
3. **Hero Header (`.hero-header`):**
   - `index.html`: Split 2-column hero with `"Enjoy Our Delicious Meal"`, subtitle, and rotating `img/hero.png` (`50s linear infinite`).
   - Inner pages (`about.html`, `menu.html`, `contact.html`, `booking.php`): Centered page title (`About Us`, `Food Menu`, `Contact Us`, `Booking`) + Bootstrap breadcrumb (`Home / Pages / <Current>`).
4. **Footer:**
   - 3-column layout: `Contact` (address, phone, email, social icons), `Opening` (Mon-Sat, Sun hours), and `Map` (Google Maps `<iframe>`).
   - Copyright bar (`© Mithila Restaurant, All Right Reserved. Designed By ACodex`) + Back-to-top button (`.back-to-top`).

### Page-Specific Sections

- **`index.html` (Home):**
  1. Hero (`Enjoy Our Delicious Meal` + rotating plate image)
  2. Food Menu (`#tab-1` paginated `All` items via `pagination.js` + `#tab-2`..`#tab-6` static image tabs for `Special`, `Lunch`, `Dinner`, `Beverages`, `Deserts`)
  3. About Us (2x2 image grid `about-1..4.jpg`, story, `15` Years of Experience & `50` Popular Master Chefs counters, `Read More` button)
  4. Reservation (`Book A Table Online` form + YouTube video play button opening `#videoModal` with `https://www.youtube.com/embed/DWRcNpR6Kdc`)
- **`about.html`:**
  - Page Hero + About Us section (same 2x2 grid, story, and counter-up stats).
- **`menu.html`:**
  - Page Hero + Food Menu section (same 6 tabs + `pagination.js` in `#tab-1`).
- **`contact.html`:**
  - Page Hero + Contact section (Booking email, Google Maps `<iframe>`, Contact form).
- **`booking.php`:**
  - Page Hero + Reservation section (YouTube video modal trigger + `Book A Table Online` form).

---

## 4. JavaScript Logic & Dynamic Systems

### `js/main.js`

Wrapped in `(function ($) { "use strict"; ... })(jQuery);`:

- **Spinner:** `setTimeout` removes `.show` from `#spinner` on load.
- **WOW.js:** `new WOW().init()` for scroll-triggered animations.
- **Sticky Navbar:** Toggles `.sticky-top.shadow-sm` on `.navbar` when `scrollTop() > 45`.
- **Desktop Hover Dropdowns:** On `>= 992px`, toggles `.show` and `aria-expanded` on `.dropdown` hover.
- **Back-to-Top:** Fades `.back-to-top` in/out at `scrollTop() > 300`; smooth-scrolls to `0` over `1500ms` with `easeInOutExpo`.
- **Counter-Up:** `$('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 2000 })`.
- **Video Modal (`#videoModal`):** Captures `data-src` from `.btn-play`, appends `?autoplay=1&modestbranding=1&showinfo=0` on `shown.bs.modal`, resets `src` on `hide.bs.modal`.
- **Testimonials Carousel:** Initializes Owl Carousel on `.testimonial-carousel` (autoplay, loop, dots, 1/2/3 responsive items) — _note: no testimonial section is currently present in the HTML pages_.

### `js/pagination.js` (Menu System)

- **Data:** `menuData` array of **68** objects: `{ name, src, price }`.
  - Bilingual English/Japanese names (e.g., `"Samosa サモサ"`, `"Butter Chicken バターチキンカレー"`).
  - Image paths relative to `img/` (e.g., `samosa.png`, `butter-chicken.png`).
  - Prices in Japanese Yen (`¥200` to `¥1300`).
  - Categories covered: Appetizers/Snacks, Tandoori, Naan/Breads, Veg/Chicken/Seafood/Mutton Curries, Rice, Desserts, Soft Drinks/Lassi/Chai/Coffee, Indian Beers, Whiskies, Vodka, Rum, Wine.
- **Pagination Logic:**
  - `records_per_page = 10`, `numPages() = 7`.
  - `changePage(page)` clears `#listingTable`, renders 10 cards per page, updates `#page`, and toggles `visibility` on `#btn_prev` and `#btn_next`.
  - `window.onload` calls `changePage(1)`.
  - `prevPage()` and `nextPage()` are global functions called via `href="javascript:prevPage()"` and `href="javascript:nextPage()"`.

---

## 5. Backend, Booking & Contact Systems (PHP & `.htaccess`)

### Table Booking Flow (`booking.php` / `index.html` -> `mail.php`)

- **Form:** `action="mail.php" method="POST"`
- **Fields:**
  - `Namee` (text, required)
  - `phone` (type="phone", required)
  - `Email` (email, required)
  - `datepicker` (text, Tempus Dominus datetimepicker)
  - `people` (select `1`–`10`, required)
  - `request` (textarea, optional)
- **Database (`mail.php`):**
  - Connects via `mysqli` to `68.178.145.131` (DB: `bookingdetails`).
  - Inserts into table `userdatails (Namee, phone, Email, datepicker, people, request)`.
- **Email (`mail.php`):**
  - Sends `Table Booking` email via PHP `mail()` to `acoderx29@gmail.com` from `mithilaindianrestaurant@mithilajapan.jp`.
  - On success: JS `alert("message successfully sent! we will contact you shortly.")` + `<meta http-equiv="refresh" content="0.1;url=http://www.mithilajapan.jp" />`.

### Contact / Enquiry Flow (`contact.php`)

- **Expected `POST` Fields:** `namee`, `email`, `subject`, `message`.
- **Database (`contact.php`):**
  - Inserts into table `enquiry (namee, email, subject, message)` in `bookingdetails`.
- **Email (`contact.php`):**
  - Sends `Customer Query` email via PHP `mail()` to `acoderx29@gmail.com` from `mithilaindianrestaurant@gmail.com`.
  - On success: JS `alert("Query Sent Successfully! We Will Contact You Shortly.")` + meta refresh to `http://www.mithilajapan.jp`.

### `.htaccess`

- Enables `Options +MultiViews` and `RewriteEngine On`.
- Redirects HTTP (port 80) for `(www.)?mithilajapan.jp` to `https://www.mithilajapan.jp/$1` (`302`).
- Attempts extensionless `.php` and `.html` rewrites, plus explicit `^index -> index.html` and `^mail -> mail.php`.

---

## 6. Styling & Theme (`css/style.css`)

- **CSS Variables:**
  - `--primary: #FEA116` (Amber/Orange)
  - `--light: #F1F8FF` (Pale Ice-Blue)
  - `--dark: #0F172B` (Deep Navy)
- **Fonts:** `Heebo`, `Nunito` (body & buttons), `Pacifico` (`.ff-secondary` decorative headings).
- **Custom Animations:**
  - `@keyframes imgRotate`: 360° rotation (`50s linear infinite`) on `.hero-header img`.
  - `@keyframes pulse-border`: pulsing ring (`1500ms ease-out infinite`) on `.video .btn-play:before`.

---

## 7. Known Bugs, Security Issues & Discrepancies to Fix in Next.js

1. **Critical Booking Bug (`Mysite` guard):** `mail.php` checks `if(!defined('Mysite'))` and redirects to `booking.php` + `die()`. Because forms submit via HTTP `POST` directly to `mail.php` (not `include`d), `Mysite` is never defined and **every booking submission silently redirects without saving or emailing**.
2. **Broken Contact Form (`contact.html`):**
   - Submits to `action="mail.php"` instead of `contact.php`.
   - Inputs only have `id` attributes (`name`, `email`, `subject`, `message`) and **no `name` attributes**, so empty POST data is sent.
3. **SQL Injection & Hardcoded Credentials:** Both `mail.php` and `contact.php` interpolate raw `$_POST` values directly into SQL strings and hardcode DB credentials in source files.
4. **Pagination Off-by-One Bug (`js/pagination.js`):** `changePage()` loops `i < page * records_per_page` without checking `i < menuData.length`. On page 7 (68 items), indices 68 and 69 are `undefined`, throwing a `TypeError`. Also has an unclosed `<div>` in the template string.
5. **Inconsistent Links Across Pages:**
   - `Book A Table` CTA points to `booking.php` (`index.html`), `booking.html` (`about.html`, `contact.html`, `booking.php` — file does not exist), and `booking` (`menu.html`).
   - `menu.html` uses extensionless nav links (`index`, `about`, `menu`, `contact`) while other pages use `.html`.
6. **HTML / Asset Issues:**
   - `about.html` has an unclosed `</div>` for `#navbarCollapse`.
   - `index.html` & `menu.html` load Font Awesome `6.2.0`, while `about.html` & `contact.html` load `5.10.0`.
   - `index.html` has a duplicate/extra Meta Pixel (`1275335736705357`).

---

## 8. Recommended Next.js Migration Mapping

| Legacy Asset / Feature                     | Next.js (App Router) Equivalent                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                               | `app/page.tsx`                                                                                                                        |
| `about.html`                               | `app/about/page.tsx`                                                                                                                  |
| `menu.html`                                | `app/menu/page.tsx`                                                                                                                   |
| `contact.html`                             | `app/contact/page.tsx`                                                                                                                |
| `booking.php`                              | `app/booking/page.tsx`                                                                                                                |
| Navbar & Footer                            | `components/Navbar.tsx`, `components/Footer.tsx` in `app/layout.tsx`                                                                  |
| `js/pagination.js` (`menuData`)            | `data/menu.ts` + `components/MenuSection.tsx` (React state pagination + category tabs)                                                |
| `mail.php` (Table Booking)                 | `app/api/booking/route.ts` (Zod validation + parameterized DB query / Prisma + Nodemailer/Resend)                                     |
| `contact.php` (Contact Form)               | `app/api/contact/route.ts` (Zod validation + parameterized DB query + Nodemailer/Resend)                                              |
| `img/*`                                    | `public/img/*` rendered with `next/image`                                                                                             |
| `css/style.css` + Bootstrap                | Tailwind CSS (configured with `#FEA116` primary, `#0F172B` dark, `#F1F8FF` light, `Heebo`/`Nunito`/`Pacifico` via `next/font/google`) |
| `js/main.js` (Modal, Sticky Nav, Counters) | React state/hooks (`useState`, `useEffect`, `IntersectionObserver`)                                                                   |
| DB Credentials & Email Config              | `.env.local` (`DATABASE_URL`, `SMTP_*` / `RESEND_API_KEY`)                                                                            |

---

## 9. Next.js Implementation Status (Completed)

- **Location:** `/home/mazahir/projects/work/Mithila/` (with `public_html/` preserved untouched)
- **Package Manager:** `pnpm`
- **Architecture:** Next.js 16 App Router, strict TypeScript (`types/` split by domain), Tailwind CSS v4 (`primary`, `accent`, `surface` tokens in `app/globals.css`), `constants/routes.ts` & `constants/keys.ts`
- **Features Implemented:**
  - **Pages:** `/`, `/about`, `/menu`, `/takeaway`, `/booking`, `/contact`, `/not-found` (custom 404), `sitemap.ts`, `robots.ts`
  - **Backend API Routes:** `/api/booking`, `/api/contact`, `/api/takeaway`, `/api/paypal/create-order`, `/api/paypal/capture-order`, `/api/health` (with `vercel.json` daily cron)
  - **i18n:** 3-language support (`en`, `ja`, `hi`) via `next-intl` + `LanguageContext` (`localStorage`, no-flash hydration) + `LanguageSwitcher` dropdown across all 68 dishes, `PageHero`, `Footer`, `AboutSection`, `BookingForm`, `ContactForm`, and `ContactInfoCards`
  - **Menu & Cart UX:** `DishCard.tsx` (3-column grid, `- qty +` stepper), `Pagination.tsx` (`1 ... 4 ... 8`, 9/desktop & 8/mobile), live search + empty state, `CartContext.tsx` (unique-product count)
  - **Mobile UX:** `BottomNav.tsx` (opaque full-width), `Navbar.tsx` (compact mobile bar + scroll-to-top on logo click), `OpenStatusPill.tsx` (live `Asia/Tokyo` status), `RevealOnScroll.tsx`
