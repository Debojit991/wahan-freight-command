# Product Requirements Document (PRD): Wahan India Logistics

**Document Version:** 1.0

**Target Platform:** Antigravity (Agentic IDE)

**Product:** Flagship Corporate Website & Interactive Freight Command Platform

**Client Brand:** Wahan India Logistics

**Design Benchmark:** Stripe, Linear, Flexport, Maersk (Swiss-Industrial Editorial)

---

## 1. Executive Summary & Brand Boundary Rules

Build a bespoke, international-grade corporate web application for **Wahan India Logistics**—a modern Indian 3PL, warehousing, transportation, and supply-chain infrastructure operator. The site must immediately project enterprise authority through Swiss-industrial typography, high-contrast obsidian-and-alabaster architecture, precision telemetry styling, and fluid 60fps executive motion.

### Critical Data Integrity & Reference Boundaries

- **Exclusive Brand Representation:** Every visible word, heading, metadata tag, and footer line must represent **Wahan India Logistics** exclusively.
- **Reference-Only Scope:** The operational capabilities below (Warehousing/WMS, Transportation/TMS, CFA, Integrated 3PL, Value-Added Services, Agricultural/Cold-Chain Logistics, and pan-India enterprise verticals) are derived from an Indian enterprise logistics benchmark. **Never** include third-party company names, legal entities, CIN/ISIN numbers, stock tickers, phone numbers, emails, street addresses, or client lists from any external reference site.
- **Single Source of Truth (`src/data/siteConfig.ts`):** All editable company specifics—headquarters address, phone numbers, sales/support emails, WhatsApp link, operational KPI metrics, tracking portal URL, and legal/GST details—must live inside `src/data/siteConfig.ts` with clear `// [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]` annotations. The rendered UI must look 100% complete and presentation-ready for client demos without lorem ipsum or broken placeholders.
- **Zero Sensitive PII Collection:** Never collect sensitive government ID numbers in any public contact, quote, or careers form.

---

## 2. Strict "Anti-Slop" Design Governance

Every component must adhere to the following non-negotiable visual constraints:

| Banned ("AI Slop" Patterns)                                                                                     | Mandated (International Editorial Standard)                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Blue/indigo/purple Tailwind gradients (`from-blue-600 to-purple-600`)                                           | Solid high-contrast architectural surfaces (`#090B0E`, `#F6F6F3`, `#FFFFFF`) with a single razor-sharp accent (`#E84C1E`)                                          |
| Generic centered 3-column grids with icons inside pastel circles                                                | Asymmetric editorial splits, numbered architectural indices (`01`, `02`, `03`), and crisp `1px` structural hairline grids                                          |
| Bubbly `rounded-2xl` / `rounded-3xl` cards and muddy `shadow-xl`                                                | Architectural precision corners (`0px` to `4px` max / `rounded-none` to `rounded-sm`) with hairline borders                                                        |
| Cliché AI copy ("Revolutionizing Logistics", "Seamless Solutions", "Elevate Your Supply Chain"), sparkle emojis | Concrete, authoritative operational language focused on corridors, SLAs, FIFO/FEFO accuracy, e-PoD, and cold/ambient execution                                     |
| Generic stock photos of smiling people with clipboards                                                          | Moody, high-contrast architectural freight photography (dusk container terminals, automated high-bay warehouses, heavy corridor freight) with dark vignette scrims |
| Bouncy/cartoonish spring animations or layout-shifting hovers                                                   | Restrained, weighted executive choreography (`[0.16, 1, 0.3, 1]`) strictly animating GPU-composited properties (`transform`, `opacity`, `clip-path`)               |

---

## 3. Visual Design System & Tokens

Configure Google Fonts in `index.html` and map all semantic tokens in `src/index.css` before building any feature component.

### 3.1 Color Architecture

```css
:root {
  /* Dark Architectural Surfaces (Hero, Protocol, Network Map, Footer) */
  --bg-obsidian: #090b0e;
  --bg-obsidian-elevated: #11151b;
  --bg-obsidian-subtle: #161b23;
  --border-dark: rgba(255, 255, 255, 0.09);
  --border-dark-strong: rgba(255, 255, 255, 0.18);
  --ink-on-dark: #f4f5f7;
  --ink-on-dark-muted: #8e96a4;

  /* Light Editorial Surfaces (Services, Verticals, Quote Hub) */
  --bg-alabaster: #f6f6f3;
  --bg-surface: #ffffff;
  --border-light: #e2e2dc;
  --border-light-strong: #c9c9c0;
  --ink-primary: #0c0e12;
  --ink-muted: #5a606b;

  /* Industrial Signal Accent (Used sparingly for CTAs, active tabs, telemetry pulses) */
  --accent-signal: #e84c1e;
  --accent-signal-hover: #ff5d2e;
  --status-live: #16a34a;
}
```

### 3.2 Typography System

- **Display & Section Headings (`Space Grotesk`):** Weights `500`, `600`, `700`. Tight tracking (`-0.035em` on H1, `-0.025em` on H2/H3), tight leading (`0.96`–`1.08`).
- Hero H1: `clamp(2.85rem, 6.2vw, 5.5rem)`
- Section H2: `clamp(2rem, 3.8vw, 3.5rem)`
- **Editorial Body (`Inter`):** Weights `400`, `500`. Crisp contrast, max line length `62ch`, relaxed leading (`1.6`).
- **Telemetry & Technical UI (`JetBrains Mono`):** Weights `400`, `500`. Enforced `font-variant-numeric: tabular-nums` for metrics, timestamps, route codes, shipment IDs, and micro-labels (`11px`, `tracking-[0.18em]`, `uppercase`).

### 3.3 Imagery & Art Direction

- Generate or bundle local optimized high-resolution editorial assets in `public/images/` (zero fragile external hotlinks):

1. `hero-terminal.webp` — Dusk aerial view of a container/freight logistics terminal with strong architectural lines, overlaid with a multi-stop obsidian scrim (`linear-gradient(105deg, rgba(9,11,14,0.92) 0%, rgba(9,11,14,0.72) 55%, rgba(9,11,14,0.88) 100%)`) and a subtle `48px` architectural coordinate grid (`opacity: 0.06`).
2. `warehouse-bay.webp` — Moody, high-contrast interior of a modern racked fulfillment facility for subtle visual backing or editorial accents.

---

## 4. Motion, Animation & Transition Choreography

Motion is a core differentiator of this build. Create a dedicated motion toolkit (`src/components/motion/MotionPrimitives.tsx`) so animations feel engineered, cohesive, and tactile across every viewport.

### 4.1 Global Physics & Timing Rules

- **Primary Executive Curve:** `EASE_EDITORIAL = [0.16, 1, 0.3, 1]` (fast decisive launch, ultra-smooth deceleration).
- **Micro-Interaction Curve:** `EASE_TACTILE = [0.22, 1, 0.36, 1]` (`0.22s–0.35s`).
- **Scroll Triggers:** Always `viewport={{ once: true, amount: 0.2 }}` so content never flickers or disappears when scrolling back up.
- **Reduced Motion:** Respect `prefers-reduced-motion: reduce` globally via Framer Motion `<MotionConfig reducedMotion="user">`.
- **Performance Budget:** Animate only `transform`, `opacity`, `clip-path`, and SVG `pathLength`/`strokeDashoffset`. Never animate `width`, `height`, `top`, or `left` directly.

### 4.2 Signature Motion Primitives to Engineer

1. **Masked Line-by-Line Editorial Reveal (`MaskedHeading`):**

- Each line of the Hero H1 and Section H2 sits inside an `overflow-hidden` wrapper and slides up from `y: "105%"` to `y: "0%"` (`duration: 0.85s`, `stagger: 0.09s`, `EASE_EDITORIAL`).

2. **Architectural Hairline Draw (`HairlineRule`):**

- Section dividers and telemetry borders animate horizontally (`scaleX: 0 -> 1`, `origin-left`, `duration: 0.9s`) or vertically (`scaleY: 0 -> 1`) on scroll entry, giving the impression of a precision blueprint assembling live.

3. **Hero Depth Parallax (`HeroCommand`):**

- Use Framer Motion `useScroll` + `useTransform` tied to the hero section ref to shift the background terminal photography subtly (`y: ["0%", "14%"]`, `scale: [1.04, 1.1]`) as the user scrolls down.

4. **Shared-Layout Indicator Transitions (`layoutId`):**

- Hero Dispatch Console tabs (`Track Shipment` / `Quick Rate`) and Industry Vertical filter pills use Framer Motion `layoutId` for a razor-sharp sliding underline/active border with `AnimatePresence mode="wait"` cross-dissolve (`y: 6 -> 0`, `opacity: 0 -> 1`, `0.24s`) for panel swaps.

5. **Tactile Directional Button Swap (`ArrowButton`):**

- Primary CTA buttons feature a dual-arrow clipped container: on hover, the visible `→` exits cleanly to the right while a second `→` enters from the left (`0.28s`, `EASE_TACTILE`), accompanied by a crisp background fill wipe.

6. **Scroll-Linked Execution Protocol Track (`ExecutionProtocol`):**

- As the user scrolls through Section 02 (`HOW FREIGHT MOVES`), a glowing `#E84C1E` `1px` progress line draws smoothly across the 4 operational nodes (`useScroll` + `useSpring`), lighting up each stage index (`01` -> `02` -> `03` -> `04`) sequentially.

7. **Interactive SVG Corridor & Hub Telemetry (`NetworkMatrix`):**

- Stylized India logistics schematic renders animated SVG corridor routes (`pathLength` draw-in on viewport entry + subtle travelling freight pulse dot along active trunk routes). Hovering or clicking any hub node expands its live telemetry ring and smoothly transitions the active hub readout card.

8. **Spring-Weighted Tracking Slide-Over (`TrackingDrawer`):**

- Opens from the right (`x: "100%" -> 0%`, `0.42s`, `EASE_EDITORIAL`) over a blurred obsidian backdrop (`backdrop-blur-sm`). Inside, the shipment route progress bar animates to its current completion percentage and timeline events stagger in sequentially (`0.06s` apart).

9. **Scroll Progress Telemetry Hairline:**

- A razor-thin `2px` `#E84C1E` scroll-progress bar docked beneath the sticky navbar (`useScroll` + `scaleX`), reinforcing live operational precision.

---

## 5. Technical Stack & Code Architecture

- **Framework:** React 18+ with TypeScript (strict mode) & Vite
- **Styling:** Tailwind CSS + custom CSS variables (`src/index.css`)
- **Motion:** `framer-motion` (optional: `lenis` for silky desktop wheel smoothing, disabled on touch devices for native mobile feel)
- **Icons:** `lucide-react` (strictly thin `strokeWidth={1.5}` technical styling)
- **Forms:** Controlled React state with strict inline validation (or `react-hook-form` + `zod`)

### Directory Structure

```text
src/
├── main.tsx
├── App.tsx                          # Wraps app in <MotionConfig reducedMotion="user"> & manages shared state (selectedService, trackingDrawerOpen, activeTrackingId, prefilledQuote)
├── index.css                        # Fonts, design tokens, hairline utilities, architectural grid overlay
├── data/
│   └── siteConfig.ts                # Single Source of Truth (Brand, KPIs, 6 Services, 8 Verticals, India Hubs/Corridors, Sample Tracking Data, Contact Ledger, Legal)
├── components/
│   ├── motion/
│   │   └── MotionPrimitives.tsx     # MaskedHeading, HairlineRule, RevealBlock, ArrowButton, CountUpMetric
│   ├── layout/
│   │   ├── Navbar.tsx               # 64px translucent sticky header, scroll progress bar, mobile slide-over drawer
│   │   └── Footer.tsx               # 4-column enterprise footer + monumental full-width WAHAN wordmark
│   ├── sections/
│   │   ├── HeroCommand.tsx          # Asymmetric full-viewport hero + parallax + anchored Dual-Tab Dispatch Console
│   │   ├── TelemetryStrip.tsx       # Full-width hairline-divided KPI band with animated tabular numerals
│   │   ├── ServicesShowcase.tsx     # Asymmetric editorial/bento showcase for all 6 core logistics capabilities
│   │   ├── ExecutionProtocol.tsx    # Dark contrast 4-stage scroll-linked pipeline
│   │   ├── NetworkMatrix.tsx        # 12-col split: interactive dark India SVG corridor schematic + vertical capability matrix
│   │   └── QuoteContactHub.tsx      # 12-col split: direct executive contact ledger + validated B2B RFQ form & receipt
│   └── overlays/
│       └── TrackingDrawer.tsx       # Slide-over Live Freight Telemetry Drawer (Demo Preview + Portal handoff)
└── public/
    └── images/
        ├── hero-terminal.webp
        └── warehouse-bay.webp
```

---

## 6. Domain Content & Data Model (`src/data/siteConfig.ts`)

Model **Wahan India Logistics** cleanly on an integrated pan-India B2B supply-chain architecture. Keep all numerical claims and contact endpoints clearly annotated as editable config fields.

### 6.1 Core Service Catalog (6 Capabilities)

1. **`01` Warehousing & WMS Infrastructure**

- _Summary:_ Built-to-suit, dedicated, and multi-user fulfillment centers engineered for high-throughput inventory control.
- _Specs:_ Barcode & HHT bin-level tracking · SAP-compatible FIFO & FEFO expiry control · Zone/bin optimization, kitting/de-kitting & perpetual cycle counts.

2. **`02` Pan-India Transportation & TMS**

- _Summary:_ Containerized and open-fleet long-haul, middle-mile, last-mile, and reverse logistics across ambient and refrigerated lanes.
- _Specs:_ Live GPS tracking with automated geofence ETAs · Mobile e-PoD capture with consignee e-signature & geo-stamp · Dedicated, ad-hoc & Transport Desk takeover models.

3. **`03` Carrying & Forwarding (CFA)**

- _Summary:_ End-to-end consignment agency managing railway siding unloading, compliant stockyards, and verified dealer dispatch.
- _Specs:_ Bulk railway wagon unloading & siding clearance · Safety-compliant high-volume depot storage · Order-verified distributor & dealer fulfillment.

4. **`04` Integrated 3PL Management**

- _Summary:_ Unified inbound-to-outbound supply chain execution tailored for high-volume enterprises and manufacturing lines.
- _Specs:_ Seasonal, festive & procurement spike forecasting · Flexible centralized & local surge workforce · Single-SLA warehouse-to-lane accountability.

5. **`05` Value-Added Services (VAS)**

- _Summary:_ Specialized operational layers built directly on top of core warehousing and transit contracts.
- _Specs:_ 24/7 Control Room & Decision Support System (DSS) monitoring · Fragile-item special packaging & priority end-customer delivery · High-density urban runner/biker last-mile & workforce ops.

6. **`06` Agri-Logistics & Cold/Ambient Chains**

- _Summary:_ Specialized handling and temperature-disciplined distribution connecting agricultural centers, seed plants, and retail markets.
- _Specs:_ Dedicated ambient & refrigerated grocery/perishable corridors · Seed-processing plant handling & seasonal crop logistics · Direct farm-to-distributor transit planning.

### 6.2 Industry Verticals Matrix (Interactive Tabs)

Populate clean interactive capability specs for:

1. **E-Commerce & Quick-Commerce** (Hyperlocal last-mile, dark-store replenishment, ambient & cold-chain grocery lanes)
2. **Pharmaceuticals & Healthcare** (Long-haul & middle-mile pharma/OTC transport, distributor reverse pickups, temperature discipline)
3. **Consumer Durables & IT (CDIT)** (FIFO warehousing to prevent price-drop depreciation, fragile packaging, reverse returns, priority home delivery)
4. **Cement, Steel & Heavy Manufacturing** (Railway siding CFA unloading, industrial MRO & ferro-alloy haulage, stockyard management)
5. **FMCG, Food & Dairy** (Factory-out primary corridors, FEFO batch traceability, high-frequency regional distribution)
6. **Retail, Fashion & Apparel** (Dedicated & ad-hoc pan-India primary/secondary lanes, smart tagging, barcode sorting)
7. **Telecom & Infrastructure** (High-value networking hardware transit, controlled hub handoffs, geo-verified e-PoD)
8. **Agribusiness & Seed Processing** (Seasonal crop support, processing plant handling, rural-to-urban distribution)

### 6.3 Network Hubs & Corridors (Interactive SVG Map)

- **Primary Anchor Hubs (Eastern & Pan-India Trunk Network):** Kolkata (Eastern HQ Hub), Ranchi, Patna, Siliguri, Guwahati, Delhi NCR, Mumbai / West Corridor, Bengaluru / South Corridor, Chennai, Hyderabad, Ahmedabad.
- Each hub node stores `{ id, city, region, role, coordinates: { x, y }, corridors: string[] }` for clean rendering on a custom minimalist dark-mode India SVG map.

---

## 7. Section-by-Section Functional & UI Blueprint

### Section 0: Precision Sticky Header (`Navbar.tsx`)

- **Height:** `64px`, fixed top, translucent `#090B0E/80` with `backdrop-blur-md` and bottom `1px solid var(--border-dark)`.
- **Left:** Custom geometric Wahan SVG monogram + uppercase `WAHAN INDIA` display wordmark + subtle live monospace status indicator (`● PAN-INDIA OPS`).
- **Center:** 5 crisp uppercase `JetBrains Mono` links (`SERVICES`, `PROTOCOL`, `NETWORK`, `VERTICALS`, `CONTACT`) with subtle underline reveal on hover and active section highlighting via IntersectionObserver.
- **Right:** `TRACK` ghost button (opens `TrackingDrawer`) + `#E84C1E` sharp `REQUEST QUOTE` `ArrowButton` (scrolls smoothly to `#quote-hub`).
- **Mobile:** Clean hamburger toggle opening a full-height obsidian slide-over drawer with staggered link entrance.

### Section 1: Cinematic Asymmetric Hero (`HeroCommand.tsx`)

- **Layout:** Full-viewport (`min-h-[92vh]`), `#090B0E` canvas, asymmetric 12-column desktop split (`7 cols` left editorial copy / `5 cols` right anchored Dispatch Console).
- **Left Editorial Block:**
- Monospace eyebrow: `00 // INTEGRATED 3PL, WAREHOUSING & FREIGHT INFRASTRUCTURE`
- Masked H1 (`Space Grotesk`): e.g., **Freight Built for Pan-India Scale.** (crisp, 2–3 tight lines, zero fluff)
- Concise 2-line subheadline detailing Wahan's warehousing, CFA, containerized freight, and real-time TMS execution.
- Secondary micro-strip below subheadline: quick jump links or live operational highlights (`24/7 Control Room · GPS + e-PoD · FIFO/FEFO WMS`).

- **Right Anchored Dispatch Console (`#11151B/92`, `1px solid var(--border-dark-strong)`):**
- Top terminal bar with monospace label `DISPATCH CONSOLE // LIVE` and subtle status LED.
- **Dual-Tab Switcher (`layoutId` animated underline):**
- **Tab 1 — `TRACK SHIPMENT`:** Monospace input for Consignment / LR / AWB ID (`e.g., WHN-KOL-84920`), primary `Locate Freight →` action, plus two quick-test demo chips (`Try Sample: WHN-KOL-84920` and `WHN-DEL-31044`) that open the **Live Tracking Drawer** immediately. Also includes a clean secondary link for `Client TMS Portal Login ↗` (wired to `siteConfig.portalUrl`).
- **Tab 2 — `QUICK RATE`:** Compact 4-field selector (`Origin City`, `Destination City`, `Service Mode` [populated from the 6 services], `Est. Weight / Load`). Submitting captures these values into shared app state, smoothly scrolls to `#quote-hub`, highlights the pre-filled form with a subtle pulse border, and focuses the user's name field.

### Section 2: Architectural Telemetry Strip (`TelemetryStrip.tsx`)

- Full-width dark-to-light transition band (`#090B0E` or `#11151B`, `1px` top and bottom hairlines) divided into 4 equal columns separated by vertical `1px` architectural rules—no floating boxes.
- Oversized `JetBrains Mono` (`tabular-nums`) animated count-up metrics (from `siteConfig.metrics`, clearly marked editable in code): e.g., `18+` States & UTs Covered, `99.2%` On-Time SLA Target, `24/7` Control Tower Visibility, `6` Integrated Supply-Chain Modes.

### Section 3: Asymmetric Services Index & Showcase (`ServicesShowcase.tsx`)

- **Canvas:** `#F6F6F3` Alabaster.
- **Header:** `01 // CORE CAPABILITIES` + bold editorial H2 + concise right-aligned operational statement.
- **Layout:** Asymmetric 12-column architectural grid (e.g., first two flagship services—Warehousing/WMS and Transportation/TMS—span 6 columns each with expanded technical spec rows; remaining four—CFA, 3PL, VAS, Agri/Cold-Chain—sit in a razor-sharp 2x2 hairline grid with zero gap overlap using negative border collapsing or clean `1px` `#E2E2DC` grid lines).
- **Card Anatomy & Hover Choreography:**
- Monospace index (`01`, `02`...) + crisp `1.5px` stroke icon (no pastel circles).
- Title (`Space Grotesk`), 1-sentence operational summary, 3 structured spec bullets prefixed with monospace markers (`—`).
- Subtle top-edge `#E84C1E` `2px` accent bar slides in (`scaleX: 0 -> 1`) on hover.
- Footer action: `"Quote This Service →"` button that pre-selects that exact service in the Quote Form and smoothly scrolls to `#quote-hub`.

### Section 4: The Execution Protocol (`ExecutionProtocol.tsx`)

- **Canvas:** `#090B0E` Deep Obsidian (high-contrast rhythm break).
- **Header:** `02 // EXECUTION PROTOCOL` + editorial headline (`How Freight Moves — From Indent to Verified POD`).
- **Interactive Scroll-Linked 4-Stage Pipeline:**
- Connected horizontally on desktop (vertically on mobile) by a `1px` background track overlaid with a scroll-animated `#E84C1E` progress bar:

1. `01 / INDENT & SLA LOCK` — Lane mapping, vehicle allocation, and rate confirmation via structured RFQ.
2. `02 / SCHEDULED PICKUP & VERIFICATION` — Dock-in barcode scan, weight/seal verification, and automated LR generation.
3. `03 / MONITORED CORRIDOR TRANSIT` — Live GPS telemetry, geofence checkpoint alerts, and 24/7 control room oversight.
4. `04 / VERIFIED E-POD & SETTLEMENT` — Consignee digital signature, geo-stamped delivery confirmation, and instant MIS sync.

### Section 5: Network Coverage & Verticals Matrix (`NetworkMatrix.tsx`)

- **Canvas:** `#F6F6F3` Alabaster.
- **Header:** `03 // NETWORK & INDUSTRY VERTICALS`.
- **12-Column Editorial Split:**
- **Left (6 cols) — Interactive Dark-Mode India Corridor Schematic (`#090B0E` framed architectural panel):**
- Custom crisp vector outline/grid of India with plotted hub coordinates (Kolkata, Ranchi, Patna, Siliguri, Guwahati, Delhi NCR, Mumbai, Ahmedabad, Hyderabad, Bengaluru, Chennai) and animated SVG corridor arcs connecting trunk routes.
- Clicking or hovering a hub highlights its connected corridors in `#E84C1E` and updates a bottom monospace telemetry readout (`ACTIVE HUB: KOLKATA // EASTERN CORRIDOR HQ // WMS + CFA + LINE-HAUL`).

- **Right (6 cols) — Interactive Verticals Capability Panel (`#FFFFFF`, `1px solid #E2E2DC`):**
- Segmented filter pills for all 8 verticals with `layoutId` active indicator.
- Switching verticals smoothly cross-fades (`AnimatePresence`) a sharp operational dossier: vertical headline, specific handling discipline (e.g., FIFO/FEFO, cold-chain, railway siding, reverse logistics), and a direct `"Request [Vertical] Solution →"` CTA that pre-fills the quote form with a relevant note.

### Section 6: Executive Quote Request & Direct Command Hub (`QuoteContactHub.tsx`)

- **Canvas:** `#FFFFFF` / `#F6F6F3`, `id="quote-hub"`.
- **Header:** `04 // DISPATCH & INQUIRIES`.
- **12-Column Split:**
- **Left (5 cols) — Executive Contact Ledger:** Clean hairline-separated table/list displaying Wahan India Logistics' HQ address, sales desk phone (clickable `tel:`), dispatch email (clickable `mailto:`), 24/7 Control Room indicator, and WhatsApp dispatch trigger (pulled strictly from `siteConfig.ts`).
- **Right (7 cols) — Validated B2B RFQ Form:**
- Fields: `Full Name *`, `Company Name *`, `Work Email *`, `Phone Number *`, `Service Type *` (auto-synced from Hero Quick Rate & Services cards), `Origin City *`, `Destination City *`, `Cargo Weight / Frequency / Handling Notes`.
- Sharp input styling (`rounded-sm`, `1px` border, `#E84C1E` focus border, clean inline validation errors).
- **Confirmation Receipt State:** On valid submit, smoothly transitions via `AnimatePresence` into an executive monospace **RFQ Dispatch Receipt** showing a generated reference ticket (e.g., `WHN-RFQ-2026-4918`), timestamp, summary of submitted route/service, copy-ticket button, and `"Submit Another Inquiry"` reset button.

### Section 7: Interactive Live Tracking Drawer (`TrackingDrawer.tsx`)

- Triggered from Navbar `TRACK`, Hero `Track Shipment` submit, or Hero Sample ID chips.
- Displays a crisp `DEMO TELEMETRY PREVIEW` badge when testing sample IDs (and shows an instant external portal handoff button if `siteConfig.portalUrl` is configured).
- Contains:
- Monospace Consignment Header (`ID`, `Mode`, `Origin → Destination`, `ETA`, `Current Status Pill`).
- Animated horizontal route completion bar (`0% -> 72%`).
- Vertical timeline with completed, active (pulsing `#E84C1E` node), and upcoming milestones (`Dock Pickup`, `Hub Sortation`, `Corridor Transit`, `Geofence Arrival`, `Consignee e-PoD`).
- Ability to switch between 2–3 pre-loaded sample shipments inside the drawer to showcase different freight modes (e.g., Refrigerated Cold-Chain vs. Full-Truckload Industrial).

### Section 8: Monumental Editorial Footer (`Footer.tsx`)

- **Canvas:** `#090B0E`, top `1px solid var(--border-dark)`.
- 4-column structured navigation: Brand positioning, Capabilities index, Network & Verticals links, Corporate/Legal placeholders (`Privacy Policy`, `Terms of Service`, editable GST/Corporate registration row).
- Anchored across the bottom edge by a massive, edge-to-edge low-opacity (`rgba(255,255,255,0.06)`) `Space Grotesk` display wordmark: **`WAHAN INDIA`** for an unmistakable international architectural finish.

---

## 8. Quality, Accessibility & Verification Checklist

Before marking the build complete, verify every item below:

- **Responsive Integrity:** Zero horizontal overflow (`scrollWidth <= innerWidth`) across `375px` (mobile), `768px` (tablet), and `1440px` (desktop).
- **End-to-End Interactive State:**
- Hero `Quick Rate` tab correctly pre-fills Origin, Destination, Service Mode, and Weight in `#quote-hub` and scrolls smoothly.
- Clicking `"Quote This Service →"` on any of the 6 service cards selects that service in `#quote-hub` and scrolls smoothly.
- Clicking any Industry Vertical tab smoothly animates the panel and updates its CTA.
- Clicking/hovering every hub on the India SVG map updates the active corridor telemetry readout.
- `TrackingDrawer` opens via Navbar, Hero input, and Sample ID buttons, closes via `Esc` key / backdrop click / close button, and traps focus cleanly.
- RFQ Form validates required fields and email/phone format, displays loading state, and renders the generated ticket receipt.

- **Accessibility & Contrast:** WCAG AA contrast verified on both `#090B0E` and `#F6F6F3` sections; proper `<header>`, `<main>`, `<section>`, `<footer>` landmarks and single `<h1>`.
- **Zero Leaked Reference Data:** Grep the entire `src/` directory to guarantee zero occurrences of any third-party reference brand name, ticker, or contact info.

---

## 9. Antigravity Phased Execution Plan

Save this entire document as `PRD.md` in your Antigravity workspace root, then give Antigravity this exact kickoff instruction:

```markdown
Read `PRD.md` thoroughly and execute the build in 5 disciplined phases without cutting corners on visual craft, typography, or motion choreography:

1. **Phase 1 — Foundation & Design Tokens:** Initialize/verify React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide React. Load Space Grotesk, Inter, and JetBrains Mono in `index.html`, configure all CSS variables and architectural grid utilities in `src/index.css`, and generate/add high-contrast moody editorial freight imagery (`public/images/hero-terminal.webp`).
2. **Phase 2 — Data & Motion Engine:** Build `src/data/siteConfig.ts` (100% Wahan India Logistics, zero third-party brand leaks, clearly commented editable slots) and `src/components/motion/MotionPrimitives.tsx` (`MaskedHeading`, `HairlineRule`, `ArrowButton`, `CountUpMetric`, `EASE_EDITORIAL`).
3. **Phase 3 — Shell, Hero & Live Telemetry Drawer:** Build `Navbar.tsx` (with scroll progress hairline & mobile drawer), `HeroCommand.tsx` (asymmetric parallax hero + dual-tab Dispatch Console), `TelemetryStrip.tsx`, and `TrackingDrawer.tsx`.
4. **Phase 4 — Capabilities, Scroll Pipeline & Interactive India Map:** Build `ServicesShowcase.tsx` (asymmetric 6-service architectural grid), `ExecutionProtocol.tsx` (dark scroll-linked 4-stage pipeline), and `NetworkMatrix.tsx` (interactive dark SVG India hub/corridor map + 8-vertical segmented capability panel).
5. **Phase 5 — Quote Hub, Footer & Browser Verification:** Build `QuoteContactHub.tsx` (wired to shared pre-fill state + RFQ confirmation receipt) and `Footer.tsx` (with monumental bottom wordmark). Run the dev server, inspect `375px`, `768px`, and `1440px` viewports in the browser, verify every interactive flow and animation runs smoothly with zero console errors or horizontal overflow, and run a grep check to confirm zero third-party brand leakage.
```
