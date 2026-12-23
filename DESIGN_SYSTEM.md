# Nezuko Design System

A unified design language for both the **external marketing site** (landing, pricing, services, blogs, book-demo, auth) and the **internal HR workspace** (dashboard, employees, payroll, leave, company settings, etc.).

The system is implemented with **Tailwind CSS v4** theme tokens in `src/app/globals.css`, a JavaScript mirror in `src/lib/design-tokens.ts`, and reusable primitives in `src/components/ui/` and `src/components/marketing/`.

---

## 1. Principles

1. **One palette, two surfaces.** Marketing is dark, immersive and expressive; the HR app is light, calm and dense. Both share the same mint/ink/neutral scales and semantic colors.
2. **Tokens over hex.** Never hardcode brand colors (`#000028`, `#00FFB9`, `bg-gray-200`, etc.) in components. Use `bg-secondary`, `text-primary-700`, `border-border`, `bg-surface-muted`.
3. **Mint is an accent, not a background for white text.** Primary mint (`#00c496`) has strong contrast with dark ink (`text-secondary`) but low contrast with white. Use `bg-primary text-secondary` for mint buttons; use `primary-700` (`#008363`) for mint text on light surfaces.
4. **RTL and Arabic are first-class.** Use logical utilities (`ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `border-s`, `text-start`) and `rtl:rotate-180` for directional icons.
5. **Accessible by default.** Focus rings, `aria-*` labels, semantic roles, keyboard-dismissable overlays, and reduced-motion support are built into the primitives.
6. **Compose, don't fork.** Prefer `Button`, `Badge`, `Card`, `Input`, `Field`, `Table`, `Dialog`, `Drawer` over ad-hoc markup.

---

## 2. Color Tokens

All colors are Tailwind v4 theme variables (`@theme` in `src/app/globals.css`), so `bg-primary-500`, `text-content-muted`, `border-border-strong` work automatically.

### Brand — Nezuko Mint

| Step | Hex | Typical use |
| --- | --- | --- |
| `primary-50` | `#eafff9` | Subtle brand tint, selected rows, icon wells |
| `primary-100` | `#cffeee` | Brand borders on light surfaces |
| `primary-200` | `#a2f9de` | Hover borders, soft outlines |
| `primary-300` | `#67efc8` | Accent text/icons on dark |
| `primary-400` | `#2eddb0` | Focus rings on dark, highlights |
| `primary-500` | `#00c496` | Brand base, active nav, chart primary |
| `primary-600` | `#00a37c` | Button hover |
| `primary-700` | `#008363` | Mint text on light (AA contrast) |
| `primary-800` | `#00674f` | Strong mint text |
| `primary-900` | `#005240` | Deep mint surfaces |
| `primary-950` | `#002b22` | Deepest mint |

Legacy aliases: `primary` = `#00c496`, `primary-hover` = `#00a37c`, `primary-light` = `#cffeee`.

### Ink Navy

| Step | Hex | Typical use |
| --- | --- | --- |
| `ink-50` | `#f2f4fb` | Tinted light surfaces |
| `ink-100` | `#e4e8f5` | Tinted borders |
| `ink-200` | `#c9d1e8` | Muted ink borders |
| `ink-300` | `#a2afd3` | Secondary text on dark |
| `ink-400` | `#7686b6` | Muted text on dark |
| `ink-500` | `#526297` | Mid ink |
| `ink-600` | `#3c4a79` | Strong ink accents |
| `ink-700` | `#2b375e` | Chart secondary, dark cards |
| `ink-800` | `#1c2645` | Elevated dark surfaces |
| `ink-900` | `#111930` | Hover on dark |
| `ink-950` | `#070b1f` | Deepest ink |

Legacy aliases: `secondary` = `#070b1f`, `secondary-hover` = `#111930`, `secondary-light` = `#1c2645`.

### Neutral (also mapped to `gray-*` and `zinc-*`)

`neutral-0` `#ffffff`, `25` `#fbfcfd`, `50` `#f6f8fa`, `100` `#eef2f5`, `200` `#e1e7ec`, `300` `#c9d3dc`, `400` `#9aa8b6`, `500` `#6d7c8c`, `600` `#526170`, `700` `#3d4a57`, `800` `#28323d`, `900` `#161d25`, `950` `#0a0f15`.

Existing `gray-*` / `zinc-*` utilities now resolve to this slate palette automatically.

### Semantic scales

Each has 50–950: `success` (emerald), `warning` (amber), `error` (red), `info` (blue).

Legacy status aliases kept: `status-success`, `status-success-strong`, `status-success-soft`, and equivalents for `warning`, `error`, `info`.

### Surface & content tokens

| Token | Light value | Purpose |
| --- | --- | --- |
| `background` | `#f6f8fa` | App/page background |
| `card` | `#ffffff` | Cards, dialogs, inputs |
| `surface` / `surface-raised` | `#ffffff` | Elevated surfaces |
| `surface-muted` | `#eef2f5` | Hover rows, inset panels |
| `surface-sunken` | `#e7ecf0` | Deeper inset areas |
| `border` | `#e1e7ec` | Default borders/dividers |
| `border-strong` | `#c9d3dc` | Input borders, emphasis |
| `content` | `#3d4a57` | Default body text |
| `content-muted` | `#6d7c8c` | Secondary text |
| `content-subtle` | `#9aa8b6` | Placeholders, hints |
| `content-dark` | `#161d25` | Headings, strong text |
| `content-inverse` | `#f6f8fa` | Text on dark |
| `overlay` | `rgb(7 11 31 / 0.55)` | Modal/drawer scrims |

### Chart tokens

CSS: `chart-1`…`chart-6`, `chart-grid`, `chart-axis`, `chart-surface`.
JS mirror (`chart` from `@/lib/design-tokens`):

```ts
chart.palette // ["#00c496", "#2b375e", "#f59e0b", "#3b82f6", "#8b5cf6", "#ef4444"]
chart.grid    // "#e1e7ec"
chart.axis    // "#6d7c8c"
chart.surface // "#f6f8fa"
chart.status  // { todo, inProgress, done, cancelled, success, warning, error, info }
```

Use these in Recharts instead of hardcoded arrays. See `src/app/(hr-system)/dashboard/components/dashboard.tsx`.

---

## 3. Typography

### Fonts

| Role | Family | Variable | Notes |
| --- | --- | --- | --- |
| Latin / display / UI | **Plus Jakarta Sans** | `--font-jakarta` | Loaded via `next/font/google`, weights 400–800 |
| Arabic | **IBM Plex Sans Arabic** | `--font-plex-arabic` | Weights 300–700; designed for UI legibility and pairs with Jakarta |
| Mono | system mono | `--font-mono` | Codes, IDs, currency where needed |

`--font-sans` and `--font-display` stack Jakarta first, then Plex Arabic, so Arabic glyphs fall back correctly even before the locale-specific rule. `--font-arabic` is Plex Arabic only.

Arabic adjustments in `globals.css`:

```css
html[lang="ar"] body {
  font-family: var(--font-arabic);
  line-height: 1.75;
}
html[lang="ar"] body * {
  letter-spacing: 0 !important;
}
```

Never apply positive tracking to Arabic text; it breaks cursive joining.

### Type scale

| Class | Size / line-height | Weight | Use |
| --- | --- | --- | --- |
| `text-display-2xl` | 4.5rem / 1.04 | 800 | Hero (large screens) |
| `text-display-xl` | 3.75rem / 1.06 | 800 | Hero |
| `text-display-lg` | 3rem / 1.1 | 800 | Page hero |
| `text-display-md` | 2.25rem / 1.16 | 700 | Section hero |
| `text-display-sm` | 1.875rem / 1.22 | 700 | Auth/marketing headings |
| `text-title-lg` | 1.5rem / 1.3 | 700 | Card/dialog titles |
| `text-title-md` | 1.25rem / 1.4 | 700 | Section titles |
| `text-title-sm` | 1.125rem / 1.45 | 600 | Card headers |
| `text-body-lg` | 1.125rem / 1.7 | 400 | Lead paragraphs |
| `text-body-md` | 1rem / 1.65 | 400 | Default body |
| `text-body-sm` | 0.875rem / 1.6 | 400 | Secondary body |
| `text-caption` | 0.75rem / 1.5 | 400 | Captions, metadata |
| `text-overline` | 0.6875rem / 1.4, tracking 0.12em | 700 | Eyebrows, table headers, chart labels |

Use `font-sans` on the body (already applied in `layout.tsx`). Headings inherit dark content color by default via the base layer.

---

## 4. Spacing, Layout & Breakpoints

- Spacing uses the default Tailwind 4px scale. Prefer even steps (`gap-2`, `p-4`, `p-6`, `space-y-6`).
- Marketing section wrapper: `.section-padding` + `Container` from `@/components/marketing/section`.
- Internal pages: content lives inside the `(hr-system)` shell (`Sidebar` + `Navbar`); page wrappers typically use `p-4 md:p-6` or `mx-auto max-w-*`.
- Breakpoint `xs` = `30rem` is added; defaults: `sm 40rem`, `md 48rem`, `lg 64rem`, `xl 80rem`, `2xl 96rem`.
- `Container` sizes: `sm`, `md`, `lg`, `xl`, `full` (see `src/components/marketing/section.tsx`).

---

## 5. Radius, Shadows & Motion

### Radius (`rounded-*`)

| Token | Value | Use |
| --- | --- | --- |
| `rounded-md` | 0.375rem | Small chips, code |
| `rounded-lg` | 0.625rem | Compact buttons, inputs in dense UI |
| `rounded-xl` | 0.875rem | Default buttons/inputs (via components) |
| `rounded-2xl` | 1.125rem | Cards, dialogs, tables |
| `rounded-3xl` | 1.5rem | Feature cards, hero panels |
| `rounded-4xl` | 2rem | Large marketing panels |
| `rounded-full` | 9999px | Pills, avatars, badges |

### Shadows

`shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, plus semantic `shadow-card` (soft layered card shadow) and `shadow-brand` / `shadow-brand-sm` (mint glow). Prefer `shadow-card` for internal cards and `shadow-brand*` for mint CTAs.

### Motion

Easing tokens: `ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`), `ease-emphasized`, `ease-out-expo`.
Animations/keyframes: `animate-fade-in`, `animate-fade-up`, `animate-scale-in`, `animate-slide-in-right`, `animate-slide-in-left`, `animate-shimmer`, `animate-marquee`, `animate-pulse-soft`, `animate-float`.
Framer Motion helpers: `motion.fadeUp(delay)` from `@/lib/design-tokens` (duration 0.45s, ease-out-expo). Reduced-motion disables animations globally.

### Z-index

`base 0`, `dropdown 30`, `sticky 40`, `overlay 50`, `modal 60`, `toast 80`, `tooltip 90`. `Dialog`/`Drawer` use `z-[60]`, internal nav `z-10`, sidebar `z-20`, marketing navbar `z-50`.

---

## 6. Component Library

Import from `@/components/ui` (barrel) or directly. All components are typed, forward refs where relevant, and use logical properties for RTL.

### Buttons — `src/components/ui/button.tsx`

```tsx
<Button variant="primary" size="md" shape="rounded" loading={pending} leftIcon={<Plus />}>
  Save
</Button>
```

- Variants: `primary` (mint bg, ink text), `default` (alias of primary), `secondary` (ink bg, white text), `outline`, `ghost`, `subtle`, `danger`, `link`.
- Sizes: `xs`, `sm`, `md` (h-11), `lg` (h-12), `xl` (h-14), `icon` (40px), `icon-sm` (32px).
- Shapes: `rounded` (default, `rounded-xl`), `pill` (`rounded-full`).
- Props: `fullWidth`, `loading` (spinner + disabled + `aria-busy`), `leftIcon`, `rightIcon`.
- `buttonVariants({ variant, size, shape, fullWidth, className })` styles `Link` elements. Marketing CTAs use `shape="pill"`.

### Badges — `src/components/ui/badge.tsx`

- `Badge`: `variant` = `neutral | primary | success | warning | error | info | outline | dark`, `size` = `sm | md`, `dot`, `pill`.
- `StatusBadge`: semantic wrapper with `tone` = `success | warning | error | info | neutral | primary` and a leading dot by default.

Use `StatusBadge` for statuses (leave, timesheets, payroll, incentives). Example:

```tsx
<StatusBadge tone="success">Approved</StatusBadge>
```

### Cards — `src/components/ui/card.tsx`

`Card` (`variant`: `default | elevated | subtle | interactive | dark`) plus `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. Default radius `rounded-2xl`, `shadow-card`.

### Forms

- `Input`: sizes `sm | md | lg`, `error`, `leadingIcon`, `trailingIcon`; renders a wrapper when icons are present.
- `Textarea`: matching styles; `error`.
- `Select`: native select with chevron; sizes `sm | md | lg`, `error`.
- `Field`: composes `Label` + control + `hint`/`error`; `Label` supports `required`.
- `Checkbox`: custom check mark, `label`, `description`.
- `Toggle` / `Switch`: `checked`, `onChange`, `disabled`, `size` (`sm | md`), `label` (aria-label). Default export is `Toggle`; named export `Switch`.

Always associate labels with controls. For custom controls (working-day chips), set `aria-pressed`.

### Tabs & Segmented Control — `src/components/ui/tabs.tsx`

```tsx
<Tabs items={[{ value: "info", label: "Info" }]} value={tab} onChange={setTab} variant="underline" />
<SegmentedControl options={[...]} value={value} onChange={setValue} ariaLabel="Language" />
```

- `Tabs`: `variant="underline" | "pills"`, `fullWidth`, `ariaLabel`.
- `SegmentedControl`: radio-group semantics, `disabled`, `ariaLabel`.

### Overlays

- `Dialog`: portal, backdrop, Escape/backdrop close, body scroll lock, `title`, `description`, `footer`, `size` (`sm | md | lg | xl`), `closeOnBackdrop`. Renders `role="dialog"`, `aria-modal`, `aria-labelledby`.
- `Drawer`: portal side panel, `side="end" | "start"`, `title`, `description`, `footer`, Escape/backdrop close, scroll lock.
- `Tooltip`: hover/focus tooltip with `side` (`top | bottom | start | end`) and `content`.

Use `Dialog` for confirmations/forms and `Drawer` for detail/edit panels. Pass actions via `footer`.

### Data display

- `Table`, `TableContainer`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`. `TableContainer` provides rounded border + horizontal scroll; `TableHeader` uses overline uppercase muted labels.
- `Pagination`: `currentPage`, `totalPages`, `onPageChange`, `label`; RTL-aware chevrons, ellipsis logic.
- `Avatar`: `src`, `name` (initials fallback), `size` (`xs | sm | md | lg | xl`), `ring`. Uses `next/image` with `unoptimized` for base64/data URLs.
- `Progress`, `Separator`, `Skeleton`.

### Feedback & states

- `Alert`: `variant` = `info | success | warning | error`, optional `title`, `icon` (or `false`). `role="alert"` for errors.
- `Toast`: `ToastProvider` + `useToast()` (mounted in `Providers`).
- `data-states.tsx`: `TableSkeleton`, `ErrorState` (with retry), `EmptyState`, `SpinnerIndicator`.
- `Tooltip`, `Skeleton`, `Progress`.

### Select with search

`SelectWithSearch` in `src/components/ui/select-with-search.tsx` for searchable dropdowns.

---

## 7. Marketing Primitives — `src/components/marketing/`

- `Container`: responsive max-width wrapper (`size`: `sm | md | lg | xl | full`).
- `Section`: vertical rhythm + optional `dark`/`muted` background + optional grid/glow decoration.
- `SectionHeader`: `eyebrow`, `title`, `description`, `align`.
- `Eyebrow`: uppercase overline pill/label.
- `FeatureCard`, `TestimonialCard`, `StatCard`: pre-styled cards using tokens and shared primitives.

Landing sections live in `src/app/components/` (`HeroSection`, `BridgeSection`, `RolesSection`, `MenaSection`, `TestimonialsSection`, `CTASection`). Marketing nav/footer live in `src/components/layout/`.

Marketing pages (`pricing`, `services`, `blogs`, `book-demo`, `login`) use a dark ink (`bg-secondary`) + mint accent hero and light (`bg-background`/`bg-card`) content sections. Use `bg-grid-dark` and mint blur orbs for atmosphere; use `text-gradient-primary` sparingly for emphasis.

---

## 8. Internal HR Patterns

- Shell: `src/app/(hr-system)/layout.tsx` — icon-rail `Sidebar` (`bg-secondary`, tooltips, active mint pill) + sticky glass `Navbar` (`bg-secondary/95`).
- Dashboard: `src/app/(hr-system)/dashboard/components/dashboard.tsx` — metric cards with colored inline-start accent, Recharts using `chart` tokens, `StatusBadge` for metric chips.
- Employees: `EmployeeTable` uses `Input` (search icon), `Select` filters, `Table` primitives, `Avatar`, `Badge`, `StatusBadge`, `Button` icon actions, `Pagination`, and `TableSkeleton` while loading.
- Modals/forms: `AddEmployeeModal` uses `Dialog` + `Alert` + `Field` + `Input` + `Select` + `Button`.
- Company settings: `Tabs` underline navigation, `SegmentedControl` for language/date format, `Card` sections, `Field` + `Input`/`Select`, `Toggle` for switches, `Alert` for geolocation errors.
- Status badges: `LeaveStatusBadge`, `TimesheetStatusBadge`, `PayrollStatusBadge`, `IncentiveTypeBadge` all delegate to `StatusBadge`.
- Loading/error/unauthorized screens use `Loader2`, `Card`, `Button`, `ErrorState`, `Skeleton`.

Page padding: wrap page content in `p-4 md:p-6` (or `mx-auto max-w-* p-4 md:p-6`). Keep tables in `TableContainer` and forms in `Card`.

---

## 9. RTL & Arabic Checklist

- Use logical properties: `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `border-s-*`, `border-e-*`, `text-start`, `text-end`.
- Flip directional icons with `rtl:rotate-180` (back arrows, chevrons, logout).
- `LocaleProvider` sets `dir`/`lang` on `<html>`; root layout also sets them server-side from `getDir(locale)`.
- Avoid fixed left/right positioning for overlays; `Dialog` centers and `Drawer` uses `end`/`start`.
- Test long Arabic labels in buttons (allow wrapping or use `whitespace-nowrap` carefully), tabs, and table headers.
- Keep letter-spacing at zero for Arabic (global override already enforces it).

---

## 10. Dark Mode

- `@custom-variant dark` is defined; toggling `.dark` on `<html>` switches surface/content/border tokens via the `.dark` override block in `globals.css`.
- Components consume semantic tokens (`bg-card`, `text-content-dark`, `border-border`), so they adapt without per-component dark classes.
- Brand/marketing dark sections use `bg-secondary` explicitly rather than the `.dark` variant; they are always dark regardless of theme.
- Verify custom illustrations/images and `shadow-*` contrast in dark mode.

---

## 11. Accessibility

- Visible focus rings are built into buttons, inputs, tabs, toggles and icon links (`focus-visible:ring-2 ring-primary-500/40`).
- Icon-only controls must have `aria-label` (or visible tooltip + accessible name).
- Use `aria-current="page"` for active navigation, `aria-pressed` for toggle chips, `aria-expanded` for disclosure buttons, `role="switch"`/`aria-checked` for switches.
- Overlays close on Escape and lock body scroll. `Dialog` labels itself with the title id.
- Respect reduced motion (global media query disables animation/transition).
- Do not rely on color alone: `StatusBadge` includes text and a dot; alerts include icons and roles.
- Maintain AA contrast: mint text on light surfaces should use `primary-700` or darker; white text on mint is not allowed for body/UI text.

---

## 12. Migration Notes

- `Button` default size changed from `h-14 rounded-full` to `h-11 rounded-xl`. Marketing CTAs explicitly pass `shape="pill"` and often `size="lg"`/`xl`. Internal buttons use the new default.
- Existing pages that still contain `bg-primary text-white` or `text-primary` on light should be migrated to `bg-primary text-secondary` / `text-primary-700`.
- Legacy aliases (`primary`, `primary-hover`, `primary-light`, `secondary`, `secondary-hover`, `secondary-light`, `status-*`) remain valid, so untouched pages continue to render with the refined palette.
- `gray-*` and `zinc-*` classes automatically map to the neutral slate scale.
- Hardcoded hex values were removed from the main marketing pages, blog article view, dashboard charts, and company settings. If adding charts or canvas/email output, import values from `@/lib/design-tokens`.

---

## 13. File Map

| Path | Purpose |
| --- | --- |
| `src/app/globals.css` | Token source of truth, dark overrides, base layer, Arabic/RTL rules, utilities |
| `src/app/layout.tsx` | Font loading (Jakarta + IBM Plex Sans Arabic), viewport theme color, root providers |
| `src/lib/design-tokens.ts` | JS mirror: palette, semantic, chart, radii, shadows, motion, breakpoints, z-index |
| `src/lib/utils.ts` | `cn` (clsx + tailwind-merge) |
| `src/components/ui/` | Core primitives + barrel `index.ts` |
| `src/components/marketing/` | Marketing layout/cards + barrel `index.ts` |
| `src/components/layout/` | External `Navbar`, `Footer` |
| `src/components/i18n/` | `LanguageSwitcher` (`tone: "light" \| "dark"`), `LocaleProvider` |
| `src/app/components/` | Landing sections |
| `src/app/(hr-system)/` | Internal HR app shell, pages, forms, tables |
| `src/app/(auth)/`, `src/app/book-demo/`, `pricing/`, `services/`, `blogs/` | External/auth surfaces |
