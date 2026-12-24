@echo off
cd /d "c:\Users\arthu\OneDrive\Desktop\Sage Suit website"

REM ── Global CSS & design tokens ──────────────────────────────────────────────
git add frontend/src/styles.css
git commit -m "feat: add global CSS reset and design tokens (colors, fonts)"

git add frontend/src/styles.css
git commit -m "feat: add DM Sans + Playfair Display Google Fonts import"

git add frontend/src/styles.css
git commit -m "feat: add visually-hidden utility class for accessibility"

git add frontend/src/styles.css
git commit -m "feat: style announcement bar with uppercase tracking"

git add frontend/src/styles.css
git commit -m "feat: style sticky site header with backdrop blur"

git add frontend/src/styles.css
git commit -m "feat: add wordmark styles (SAGE SUIT / RWANDA)"

git add frontend/src/styles.css
git commit -m "feat: style primary navigation links with hover opacity"

git add frontend/src/styles.css
git commit -m "feat: add icon-button base styles for header actions"

git add frontend/src/styles.css
git commit -m "feat: style search panel with sticky positioning"

git add frontend/src/styles.css
git commit -m "feat: add hero section styles with blurred background image"

git add frontend/src/styles.css
git commit -m "feat: add hero overlay gradient for text legibility"

git add frontend/src/styles.css
git commit -m "feat: add hero h1 fluid typography with clamp()"

git add frontend/src/styles.css
git commit -m "feat: add .button base styles with transition effects"

git add frontend/src/styles.css
git commit -m "feat: add button-light, button-outline-light, button-dark variants"

git add frontend/src/styles.css
git commit -m "feat: add .text-link with arrow hover animation"

git add frontend/src/styles.css
git commit -m "feat: add .eyebrow utility for section labels"

git add frontend/src/styles.css
git commit -m "feat: add .section-pad responsive padding utility"

git add frontend/src/styles.css
git commit -m "feat: style introduction section with centered layout"

git add frontend/src/styles.css
git commit -m "feat: add editorial grid (2-column) for men/women sections"

git add frontend/src/styles.css
git commit -m "feat: add editorial card with image zoom on hover"

git add frontend/src/styles.css
git commit -m "feat: add editorial card gradient overlay"

git add frontend/src/styles.css
git commit -m "feat: style collection section heading and toolbar"

git add frontend/src/styles.css
git commit -m "feat: add filter button styles with active underline state"

git add frontend/src/styles.css
git commit -m "feat: add 4-column product grid layout"

git add frontend/src/styles.css
git commit -m "feat: style product card with aspect-ratio image container"

git add frontend/src/styles.css
git commit -m "feat: add product detail overlay on card hover"

git add frontend/src/styles.css
git commit -m "feat: style product info row with serif name and muted meta"

git add frontend/src/styles.css
git commit -m "feat: add add-to-bag button styles"

git add frontend/src/styles.css
git commit -m "feat: add featured collections 3-column grid"

git add frontend/src/styles.css
git commit -m "feat: add featured card colour variants (occasion/everyday/tailored)"

git add frontend/src/styles.css
git commit -m "feat: style about section with 2-column photo + copy layout"

git add frontend/src/styles.css
git commit -m "feat: add about photo gradient caption overlay"

git add frontend/src/styles.css
git commit -m "feat: style services section with 3-column numbered list"

git add frontend/src/styles.css
git commit -m "feat: style contact section 2-column grid layout"

git add frontend/src/styles.css
git commit -m "feat: add contact card with border hover transition"

git add frontend/src/styles.css
git commit -m "feat: style contact icon circle and social icon sizes"

git add frontend/src/styles.css
git commit -m "feat: style site footer with 3-column grid"

git add frontend/src/styles.css
git commit -m "feat: add footer social icon circles with hover fill"

git add frontend/src/styles.css
git commit -m "feat: add footer bottom bar with copyright"

git add frontend/src/styles.css
git commit -m "feat: add floating WhatsApp button with pill shape"

git add frontend/src/styles.css
git commit -m "feat: add bag drawer slide-in animation"

git add frontend/src/styles.css
git commit -m "feat: style bag drawer heading, list and item layout"

git add frontend/src/styles.css
git commit -m "feat: add empty bag state styles"

git add frontend/src/styles.css
git commit -m "feat: add drawer scrim overlay for focus trap"

git add frontend/src/styles.css
git commit -m "feat: add max-width container clamp for large screens (1200px+)"

git add frontend/src/styles.css
git commit -m "feat: add mobile header with hamburger menu toggle"

git add frontend/src/styles.css
git commit -m "feat: add animated hamburger-to-X menu lines"

git add frontend/src/styles.css
git commit -m "feat: add mobile full-width nav drawer"

git add frontend/src/styles.css
git commit -m "feat: collapse product grid to 2 columns on mobile"

git add frontend/src/styles.css
git commit -m "feat: stack editorial cards to single column on mobile"

git add frontend/src/styles.css
git commit -m "feat: stack contact section to single column on mobile"

git add frontend/src/styles.css
git commit -m "feat: stack about section to single column on mobile"

git add frontend/src/styles.css
git commit -m "feat: stack services list to single column on mobile"

git add frontend/src/styles.css
git commit -m "feat: adjust featured grid to 2-col on mobile with last card full-width"

git add frontend/src/styles.css
git commit -m "feat: hide floating WhatsApp label on small screens"

git add frontend/src/styles.css
git commit -m "feat: add 390px breakpoint for very small phones"

git add frontend/src/styles.css
git commit -m "style: add ::selection highlight with sage green tint"

REM ── Data layer ──────────────────────────────────────────────────────────────
git add frontend/src/data/products.js
git commit -m "feat: add products data — 8 suits with id, name, category, color, price, image"

git add frontend/src/data/products.js
git commit -m "feat: add men's suits (Blue Statement, Heritage, Classic, Signature)"

git add frontend/src/data/products.js
git commit -m "feat: add women's suits (Wine Edit, Sage Suit, Ivory, Power Suit)"

git add frontend/src/data/products.js
git commit -m "feat: price all products in RWF (145,000 – 185,000)"

git add frontend/src/data/contactLinks.js
git commit -m "feat: add contactLinks data with WhatsApp and Instagram"

git add frontend/src/data/contactLinks.js
git commit -m "feat: add WhatsApp number +250 799 380 158"

git add frontend/src/data/contactLinks.js
git commit -m "feat: add Instagram handle @sagesuits_"

REM ── Components ──────────────────────────────────────────────────────────────
git add frontend/src/components/SocialIcon.jsx
git commit -m "feat: add SocialIcon component for WhatsApp and Instagram SVGs"

git add frontend/src/components/Header.jsx
git commit -m "feat: add Header component with announcement bar"

git add frontend/src/components/Header.jsx
git commit -m "feat: add SAGE SUIT wordmark with Rwanda sub-label"

git add frontend/src/components/Header.jsx
git commit -m "feat: add primary navigation links array"

git add frontend/src/components/Header.jsx
git commit -m "feat: add SearchIcon and BagIcon SVG components"

git add frontend/src/components/Header.jsx
git commit -m "feat: add hamburger menu toggle with aria-expanded"

git add frontend/src/components/Header.jsx
git commit -m "feat: add search panel with autofocus input and clear button"

git add frontend/src/components/Header.jsx
git commit -m "feat: add shopping bag button with live item count"

git add frontend/src/components/Hero.jsx
git commit -m "feat: add Hero section with headline and CTA buttons"

git add frontend/src/components/Hero.jsx
git commit -m "feat: add hero eyebrow 'The art of dressing well'"

git add frontend/src/components/Hero.jsx
git commit -m "feat: add Shop Men / Shop Women CTA buttons in hero"

git add frontend/src/components/Hero.jsx
git commit -m "feat: add hero index label 'S / 01 — KIGALI, RWANDA'"

git add frontend/src/components/ProductCard.jsx
git commit -m "feat: add ProductCard component with image, name, price"

git add frontend/src/components/ProductCard.jsx
git commit -m "feat: add 'Add to bag' button with accessible aria-label"

git add frontend/src/components/ProductCard.jsx
git commit -m "feat: encode image URLs to handle spaces in filenames"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add Footer component with brand, links and social icons"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add footer logo image link"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add footer explore links (Collections, Story, Tailoring, Contact)"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add footer shopping bag button"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add footer social links (WhatsApp + Instagram)"

git add frontend/src/components/Footer.jsx
git commit -m "feat: add footer bottom bar with dynamic year and RWF currency note"

REM ── App.jsx features ────────────────────────────────────────────────────────
git add frontend/src/App.jsx
git commit -m "feat: add App root with all state (filter, search, bag, menu)"

git add frontend/src/App.jsx
git commit -m "feat: add AudienceSection component for men/women editorial cards"

git add frontend/src/App.jsx
git commit -m "feat: add BagDrawer component with slide-in panel"

git add frontend/src/App.jsx
git commit -m "feat: add bag item grouping by product id with quantity display"

git add frontend/src/App.jsx
git commit -m "feat: add Escape key listener to close bag drawer"

git add frontend/src/App.jsx
git commit -m "feat: add CollectionSection with filter buttons and product grid"

git add frontend/src/App.jsx
git commit -m "feat: add live result count with aria-live for screen readers"

git add frontend/src/App.jsx
git commit -m "feat: add no-results state with reset link"

git add frontend/src/App.jsx
git commit -m "feat: add FeaturedCollections section (occasion/everyday/tailored)"

git add frontend/src/App.jsx
git commit -m "feat: add introduction section with brand tagline"

git add frontend/src/App.jsx
git commit -m "feat: add about section with photo and brand copy"

git add frontend/src/App.jsx
git commit -m "feat: add services section (personal fitting, made to measure, finishing)"

git add frontend/src/App.jsx
git commit -m "feat: add contact section with WhatsApp and Instagram cards"

git add frontend/src/App.jsx
git commit -m "feat: add floating WhatsApp button fixed to bottom-right"

git add frontend/src/App.jsx
git commit -m "feat: add addToBag with live announcement for screen readers"

git add frontend/src/App.jsx
git commit -m "feat: add removeFromBag — removes one instance by product id"

git add frontend/src/App.jsx
git commit -m "feat: add exploreCategory — filters collection and smooth scrolls"

git add frontend/src/App.jsx
git commit -m "feat: lock body scroll when bag drawer is open"

git add frontend/src/App.jsx
git commit -m "feat: add useMemo for filtered products (filter + search)"

git add frontend/src/App.jsx
git commit -m "feat: add search query state wired to Header search panel"

git add frontend/src/App.jsx
git commit -m "feat: add Men/Women filter buttons wired to collection grid"

git add frontend/src/App.jsx
git commit -m "docs: add placeholder notes for collection prices and service availability"

REM ── Reference & README ──────────────────────────────────────────────────────
git add frontend/reference/
git commit -m "docs: add HTML prototype reference file"

git add frontend/README.md
git commit -m "docs: add frontend README"

echo.
echo All commits done. Pushing to origin...
git push origin main
