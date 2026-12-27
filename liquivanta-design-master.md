# Liquivanta — Dark fintech design master prompt

Design and implement a premium, dark-only financial intelligence SaaS. Apply this design system to the complete public website and workspace described in the product master prompt. The visual identity should feel precise, calm, analytical and commercially credible, not like a generic AI landing page or cryptocurrency exchange.

## Art direction

Use deep ink backgrounds, restrained mint accents, crisp financial charts, editorial typography and subtle technical grid textures. Establish visual hierarchy through spacing, typography and contrast rather than excessive gradients, glow or glass effects. No light-mode toggle. Use a bespoke abstract brand mark inspired by converging cash flow paths; create a matching SVG favicon. Avoid dollar-sign logos and generic robot imagery.

## Design tokens

- Canvas #090E13; surface #101820; elevated #15212B; border #26343E.
- Primary text #F2F6F5; secondary #A7B6BF; muted #8496A2.
- Accent mint #70E6B2; accent ink #09251B; informational blue #79A9FF; warning amber #F5C36A; danger coral #FF8585.
- Use semantic colours consistently and never communicate status by colour alone. Verify WCAG AA contrast for actual text/background pairs.
- Typography: Space Grotesk for headings, Inter for body, IBM Plex Mono for numeric labels and tabular data. Use local or framework-managed fonts with fallbacks.
- Spacing scale 4/8/12/16/24/32/48/64/96 px. Marketing max width 1240px. Use 12-column desktop grid, 6 tablet, 4 mobile. Card radius 12–16px, controls 8–10px. Avoid excessive pills.

## Marketing composition

Header: compact brand, Features, How It Works, Pricing, About, Contact; right aligned sign-in and primary CTA where supported. Mobile accessible menu. Hero: asymmetric two-column composition, left editorial copy, right product visual. Desktop headline roughly 60–72px, mobile 38–44px, responsive fluid scaling. Eyebrow with restrained mint text. Use a faint grid behind the product visual, not behind every section.

Hero visual: build a real responsive HTML/SVG chart illustration rather than a generic stock photo. Show an example cash balance trajectory, forecast boundary, dashed projected line, uncertainty range, zero threshold and a clearly marked liquidity risk. Add compact example metric tiles and a short insight. Label it 'Illustrative forecast' visibly. Use coherent sample values and dates; no fake live indicators.

Below hero: editorial problem section; asymmetric feature grid with distinct visuals (record categorisation, forecast chart, scenario comparison, obligations timeline, risk insight, report); five-step workflow with colourful but restrained icons; a wide scenario comparison visual; audience section; pricing; FAQ; final CTA and footer. Alternate open sections and contained panels. Do not wrap every paragraph in a card. Avoid repeated layouts and excessive decorative badges.

Features page: capability sections with concrete UI illustrations and clear business outcomes. How It Works: five numbered stages with meaningful diagrams and short copy. Pricing: clean aligned plan cards, transparent rates only when approved, clear enquiry CTA, no fake checkout. About: editorial mission/vision and product rationale. Contact: balanced form and contact information, no invented address or response SLA. Legal pages: narrow readable column, clear headings, restrained typography.

## Workspace

Desktop sidebar 240px with brand, navigation, active indicator and account area; mobile collapsible navigation. Top bar with page title, reporting currency, date range and relevant actions. Overview: four compact metrics (current balance, projected closing balance, lowest projected balance, next shortfall), prominent cash forecast chart, upcoming obligations and prioritised insights. Empty metrics show a dash and clear next action, not random numbers.

Financial Records: upload dropzone, mapping wizard, filterable table, source and category labels, validation warnings, accessible edit controls. Forecasts: large interactive chart, horizon selector, assumptions panel and cash movement table. Scenarios: baseline vs alternative chart, editable assumptions, outcome comparison. Insights: severity, evidence, explanation and review action. Reports: report preview and functional export. Settings: simple grouped forms. Use right-side drawers for contextual editing where useful, full-screen dialogs on small screens.

## Charts and interaction

Use accessible SVG or a maintained chart library. Format currency and dates consistently. Distinguish actual from projected values with line styles and labels. Use mint for baseline, blue for alternatives, coral for negative balances; provide legends, tooltips and accessible textual summaries. Avoid misleading truncated axes or invented confidence intervals. Tables need sticky headers where useful, horizontal scrolling on small screens and numeric alignment.

Buttons must have visible hover, focus, disabled and loading states. Use 150–220ms transitions and respect reduced-motion preferences. Animate chart entry subtly, never delay essential content. Use Lucide icons consistently, no emoji as interface icons. Forms need explicit labels, inline errors and keyboard navigation. Target 44px touch controls where practical.

## Implementation standards

Use reusable design tokens, shared layout components, accessible primitives and consistent responsive breakpoints. Avoid unnecessary dependencies and heavy decorative assets. Ensure all pages look complete with real copy, no lorem ipsum, fake testimonials, invented client logos, placeholder links or development banners. Clearly label illustrative data. Preserve honest functionality states and never simulate successful submissions or AI analysis. Verify at 375, 768, 1024 and 1440px widths, keyboard navigation, contrast, reduced motion and production build. Report any unimplemented functionality or configuration blockers privately to the owner rather than hiding them through misleading marketing.
