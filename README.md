# Wahan Freight Command

You are a Principal Design Engineer and Creative Director at an elite international digital studio (think Stripe, Linear, Maersk, and Flexport). Build a bespoke, international-grade corporate website for the logistics company below.

CRITICAL DIRECTIVE — ZERO "AI SLOP":
Do NOT build a generic SaaS template. Do NOT replicate the old website's layout. Build an ultra-charismatic, Swiss-industrial editorial logistics platform that commands immediate enterprise authority while staying 100% faithful to the extracted business facts.

==================================================
COMPANY NAME: WAHAN INDIA LOGISTICS 


EXTRACTED COMPANY DATA[old website]:

==================================================

### 1. STRICT "ANTI-SLOP" BLACKLIST (NEVER VIOLATE)
- NO generic Tailwind blue/indigo/purple gradients (`from-blue-600 to-purple-600` is strictly banned).
- NO generic centered 3-column grids with Lucide icons sitting inside pastel circles.
- NO bubbly `rounded-2xl` / `rounded-3xl` cards or heavy muddy drop shadows (`shadow-xl`). Use sharp, architectural precision (`rounded-none` to `rounded-sm` / `2px–4px` max) with crisp `1px` structural borders.
- NO sparkle emojis, generic stock photos of smiling people holding clipboards, or cliché AI copy ("Revolutionizing Logistics", "Seamless Solutions", "Elevate Your Supply Chain").
- NO fabricated data. Never invent metrics, certifications, client names, or branches. If a field is `[NOT FOUND]`, cleanly omit that sub-block instead of inserting placeholders or lorem ipsum.

### 2. DESIGN SYSTEM & VISUAL TOKENS (CONFIGURE FIRST)
Before building components, load Google Fonts in `index.html` and define semantic CSS variables in `src/index.css`:

- **Typography Pairing:**
  - Display / Headings: `'Space Grotesk', sans-serif` — bold, tight negative letter-spacing (`-0.035em`), tight line-height (`0.98` to `1.08`), authoritative editorial scale.
  - Body Copy: `'Inter', sans-serif` — clean, high legibility, muted ink tones for secondary text.
  - Technical / Telemetry: `'JetBrains Mono', monospace` — strictly used for shipment IDs, route codes, SLA metrics (`tabular-nums`), section indices (`01 // SERVICES`), and uppercase micro-labels (`text-[11px] tracking-[0.18em] uppercase`).
- **Color Architecture (High-Contrast Industrial Editorial):**
  - Deep Obsidian Canvas (Hero, Workflow, Footer): `#090B0E`
  - Dark Elevated Surface: `#11151B` with `1px solid rgba(255, 255, 255, 0.09)` borders
  - Crisp Alabaster Light Canvas (Main Sections): `#F6F6F3`
  - Pure Surface Cards: `#FFFFFF` with `1px solid #E2E2DC` hairline borders
  - Primary Dark Ink: `#0C0E12` | Muted Ink: `#5A606B`
  - Industrial Accent: Use the extracted brand primary color ONLY if it is bold and high-contrast; otherwise refine it into a razor-sharp international logistics accent (e.g., Signal Vermilion `#E84C1E` or Deep Maritime Cobalt `#1446E6`). Use the accent sparingly for primary CTAs, active indicators, and live telemetry highlights.
- **Photography & Visual Direction:**
  - Generate or use moody, architectural, high-contrast editorial freight photography (aerial container terminals at dusk, precision automated warehouses, cargo freight in motion) with dark vignette overlays where text sits on top. Never use broken scraped image URLs.
- **Motion Choreography:**
  - Restrained, executive motion using `framer-motion` (custom cubic-bezier `[0.16, 1, 0.3, 1]`, `viewport={{ once: true, amount: 0.2 }}`). Smooth hairline reveals, subtle image parallax, and tactile button hover states—zero bouncy or cartoonish animations.

### 3. CODE ARCHITECTURE
- Create `src/data/siteConfig.ts` as the **Single Source of Truth** containing all extracted company details (identity, services, verticals, metrics, hubs, contact details, tracking config, legal info).
- Build modular components (`Navbar`, `HeroCommand`, `TelemetryStrip`, `ServicesShowcase`, `ExecutionProtocol`, `NetworkMatrix`, `QuoteContactHub`, `Footer`, `TrackingDrawer`) with clean TypeScript interfaces.

### 4. SECTION-BY-SECTION ARCHITECTURAL BLUEPRINT

1. **Precision Sticky Header (`64px`)**
   - Translucent dark obsidian backdrop (`backdrop-blur-md`) that adapts smoothly on scroll, framed by a bottom `1px` hairline border.
   - Left: Refined geometric wordmark/logo + subtle monospace operational badge (e.g., pulsing green dot + primary operating scope).
   - Center: Max 5 clean uppercase micro-links (`Services`, `Industries`, `Network`, `About`, `Contact`).
   - Right: Crisp `Track` ghost button (opens/focuses tracker) + sharp high-contrast `Request Quote` button with directional arrow hover micro-interaction.
   - Full-height slide-over mobile navigation drawer.

2. **Cinematic Asymmetric Hero (`#090B0E` Full-Viewport)**
   - Left-aligned editorial composition (NOT centered) over a moody dark-graded freight/terminal background with subtle architectural coordinate grid lines.
   - Monospace eyebrow tag (e.g., `GLOBAL & REGIONAL FREIGHT INFRASTRUCTURE` tailored to actual scope).
   - Massive editorial H1 (`text-5xl sm:text-6xl lg:text-[5.25rem]`) written with punchy executive clarity based on what the company actually moves.
   - Concise 2-line concrete subheadline stripping away legacy corporate fluff.
   - **Anchored Interactive Dispatch Console** (right side on desktop, stacked cleanly below on mobile; `#11151B/90` surface, `1px` border):
     - *Tab 1 — Track Shipment*: Monospace input for AWB/LR/Docket/Container ID. If an external tracking URL was extracted, wire a direct redirect with the ID parameter; ALSO provide a `"Try Sample ID"` button that opens a sleek interactive slide-over **Live Tracking Drawer** displaying a realistic multi-stage freight timeline (Origin Scan -> In Transit -> Hub Clearance -> Out for Delivery) with timestamps, route progress bar, and clear `DEMO PREVIEW` badge.
     - *Tab 2 — Quick Rate / Dispatch*: Origin, Destination, Service Mode (strictly populated from extracted services), and Est. Weight -> smoothly scrolls to and pre-fills the full Quote Request form.

3. **Architectural Telemetry Strip (Proof & Scale)**
   - Full-width band directly beneath the hero separated by crisp `1px` vertical architectural hairlines (no floating cards).
   - Displays extracted hard metrics in oversized `JetBrains Mono` (`tabular-nums`) with uppercase micro-labels.
   - If certifications or named clients were extracted, display a clean monochrome trust bar immediately below; if `[NOT FOUND]`, omit cleanly.

4. **Asymmetric Services Index & Showcase (`#F6F6F3`)**
   - Section header with monospace index (`01 // CAPABILITIES`) and bold editorial headline.
   - Replace generic uniform cards with an **Interactive Architectural Split or Asymmetric Bento Grid**:
     - Numbered service blocks (`01`, `02`, `03`...) with razor-sharp `1px` borders, crisp hover border-accent transitions, concise 1-sentence operational summary, 3 concrete capability specs in clean monospace/sans pairings, and a `"Quote This Service →"` button that pre-selects that exact service in the quote form and scrolls to it.

5. **The Execution Protocol (`#090B0E` Dark Contrast Section)**
   - Breaks visual monotony with a high-contrast dark architectural band (`02 // HOW FREIGHT MOVES`).
   - 4-stage horizontal precision pipeline connected by a sharp `1px` progress track:
     `01 Quote & SLA Lock` → `02 Scheduled Pickup & Verification` → `03 Monitored Corridor Transit` → `04 Verified Proof of Delivery (POD)`.
   - Tailor the concise micro-descriptions to the company's actual freight modes.

6. **Network Coverage & Industries Matrix (`#F6F6F3`)**
   - Split 12-column editorial layout (`03 // NETWORK & VERTICALS`):
     - **Left (Coverage & Hubs):** Clean dark-mode stylized SVG route/node schematic showcasing the company's real extracted operating regions, hubs, and corridors (hovering a hub highlights its city/role).
     - **Right (Verticals Served):** Interactive segmented filter pills for every extracted industry (e.g., Pharma, Manufacturing, Retail, Auto). Selecting an industry updates a sharp architectural detail panel showing compliance/handling capabilities. (If industries are `[NOT FOUND]`, pivot this side cleanly into Key Operational Advantages derived from extracted data.)

7. **Executive Quote Request & Direct Command Hub (`#FFFFFF` / `#F6F6F3`)**
   - Split 12-column layout (`04 // DISPATCH & INQUIRIES`):
     - **Left (5 cols):** Direct executive contact ledger—clickable phone numbers, department emails, WhatsApp CTA (if extracted), business hours, and clean tabbed/stacked HQ & Branch addresses.
     - **Right (7 cols):** High-trust B2B Quote Form (`Full Name`, `Company`, `Work Email / Phone`, `Service Type` [auto-synced with service buttons & hero console], `Origin`, `Destination`, `Cargo Weight / Notes`). Include crisp inline validation, loading state, and an executive **RFQ Confirmation Receipt** state displaying a generated reference ticket (e.g., `RFQ-2026-8492`) and option to submit another request.

8. **Monumental Editorial Footer (`#090B0E`)**
   - Crisp 4-column structured navigation, services index, contact/branch summary, legal links, and extracted compliance/registration IDs (GST/ISO/DOT/etc. if present).
   - Anchored at the bottom by an oversized, low-opacity full-width display wordmark of the company name for an unmistakable international finish.

### 5. QUALITY & RESPONSIVE VERIFICATION
- Zero horizontal overflow at `375px`, `768px`, and `1440px`.
- Every interactive control (hero tabs, sample tracking drawer, service-to-quote pre-fill, industry tabs, form validation, mobile drawer) must be fully functional.
- Double-check contrast ratios across both dark `#090B0E` and light `#F6F6F3` sections.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/79306def-ba77-4d91-ba72-7c3dd6c57e68).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
