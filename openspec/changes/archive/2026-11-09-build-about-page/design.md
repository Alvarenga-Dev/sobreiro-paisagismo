## Context

See `proposal.md` for motivation and `specs/about-page-experience/spec.md` for observable behavior. The project already has a working Home, a documented “jardim noturno editorial” design system, native global CSS, typed shared components in `app/_components/`, route-owned Home components in `app/_home/`, and Jest/Testing Library coverage. `docs/UI-MAP-SOBRE.md` supplies a single wide visual reference and distinguishes observed structure from inferred responsive behavior.

The current shell renders an inset framed page, the header always includes a contact CTA, global footer data lives inside `homeContent`, and the icon catalog lacks some symbols used by the About page. The source image does not validate final biography, credentials, photographs, signature, contact destinations, viewport density, or menu behavior. These uncertainties must remain replaceable without changing the page structure.

## Goals / Non-Goals

**Goals:**

- Add `/sobre` as a mostly static Server Component route whose components have clear route or shared ownership.
- Reproduce the visual hierarchy and region rhythm documented by the UI MAP while preserving the established design system.
- Introduce the smallest backward-compatible shared variants required by the new composition.
- Keep editorial data and media contracts typed, centralized, reviewable, and replaceable.
- Make responsive, accessibility, and Home-regression behavior directly testable or auditable.

**Non-Goals:**

- Implement any functional menu, including its panel, navigation model, open/close state, focus management, or motion.
- Add client state to the About route, invent animations, or make the header sticky.
- Add a CMS, API client, analytics, form, WhatsApp integration, scheduling integration, or external UI dependency.
- Reuse Home-only sections whose anatomy differs from the About page or generalize every local subcomponent.
- Treat mockup biography, credentials, imagery, signature, or contact data as approved production content.

## Decisions

### 1. Keep the route composition and its content under `app/sobre/`

`app/sobre/page.tsx` will own metadata and compose route-local sections from `app/sobre/_components/`. `app/sobre/aboutContent.ts` will define readonly, explicit contracts for hero copy, media, values, professional profile, credentials, and contact methods. The page and all static sections remain Server Components; the existing `MenuTrigger` is the only inherited client boundary.

Small named parts may remain private within their owning section file. They become separate exports only when they have an independent contract, focused tests, or a second consumer. About code will reuse shared primitives but will not import `app/_home/HeroSection.tsx` or `app/_home/AboutPanel.tsx`.

Alternatives considered:

- Put all markup in `page.tsx`: rejected because the five semantic regions have distinct responsibilities and validation needs.
- Promote every About component to `app/_components/`: rejected because one route does not establish general reuse.
- Make the page a Client Component: rejected because its content and layout do not require browser state.

### 2. Add typed, backward-compatible variants to the shared shell

`SiteFrame` will gain a finite `fullBleed` presentation (or equivalent typed variant) while retaining the current inset frame as its default. `SiteHeader` will gain a `floating` presentation and an explicit way to omit the contact CTA while retaining the brand and disabled menu trigger. These variants will be activated only by `/sobre`; existing Home calls require no behavior change.

`LineIcon` will add only the icons selected for the values, credentials, and contact methods. `SiteFooter` will keep its existing semantic groups; it will gain optional icon support or a narrow contact-group slot only if the approved About footer cannot be represented by the current data contract. All new variants will be documented in `docs/DESIGN-SYSTEM.md` and covered by regression tests.

Alternatives considered:

- Duplicate the shell and header inside the route: rejected because brand, skip link, header semantics, and menu state are already global responsibilities.
- Change the default shell to full-bleed: rejected because the About reference does not authorize redesigning the Home.
- Generalize `ContactBanner` into three equal methods: rejected because its current one-primary-action anatomy remains valid and materially differs from this page.

### 3. Move only truly global content out of Home ownership

A neutral module such as `app/_content/siteContent.ts` will own shared contact, footer, legal, and navigation data. `homeContent` and `aboutContent` will consume that neutral data while keeping route-specific copy and media local. The extraction must preserve current Home values and observable output.

Contact methods will use a discriminated union between configured links and unavailable informational entries so invalid combinations are not representable. Unapproved destinations will not become placeholder anchors. Professional facts and media will likewise be centralized behind explicit fields so approved replacements do not require JSX edits.

Alternatives considered:

- Import `homeContent` from `/sobre`: rejected because it reverses ownership and couples one route to another.
- Introduce a CMS or repository layer: rejected because all current content is static.
- Fabricate `wa.me` or scheduling URLs from the mockup: rejected because the source explicitly does not confirm destinations.

### 4. Extend the existing visual language instead of creating a second theme

The visual plan reuses the current tokens and assigns them to the About composition:

| Role | Existing palette value | Use on `/sobre` |
| --- | --- | --- |
| Nocturnal forest | `#0f180e` / `#132415` | hero fallback, profile, footer |
| Ivory paper | `#f9f7f4` / `#f5f1ec` | essence, values, contact |
| Olive accent | `#a5aa6c` / `#5c632e` | emphasized title fragments, icons, labels, dividers |
| Soft neutral | `#c4c1b9` / `#70716a` | supporting text according to surface |
| Warm focus | `#edd6ab` | focus indication on dark or photographic surfaces |

Display and section titles continue to use the restrained Georgia serif fallback; body and utility roles continue to use the existing Inter/system sans stack. This page does not introduce a decorative script font: until an official signature asset exists, identity remains readable text. Existing spacing, width, radius, focus, and motion tokens are reused; a new alias is justified only when an About-specific hardcoded value would otherwise repeat.

The wide layout is intentionally asymmetric, matching the evidence:

```text
┌──────────────────────────────────────────────────────────────┐
│  floating header                                             │
│  breadcrumb + editorial thesis       hero garden photograph  │
├──────────────────────────────────────────────────────────────┤
│  process image              essence copy                     │
│  value        value         value         value               │
├──────────────────────────────────────────────────────────────┤
│  introduction              portrait       credentials         │
├──────────────────────────────────────────────────────────────┤
│  contact thesis       WhatsApp       e-mail       conversation│
├──────────────────────────────────────────────────────────────┤
│  global footer                                                │
└──────────────────────────────────────────────────────────────┘
```

The signature is one orchestrated contrast: immersive garden photography gives way to quiet ivory “field notes,” then returns to deep forest around the human author. Low-opacity botanical linework appears only at the hero/contact thresholds and never competes with content. This follows the supplied brand reference rather than adding the generic gradients, oversized statistics, numbered decoration, or scattered motion common to unrelated landing pages.

Self-critique: the forest/ivory/serif combination can resemble a generic premium editorial template in isolation. The design avoids that result by tying asymmetry, botanical linework, photographic crop, value taxonomy, and professional field-note layout directly to landscape practice, while spending visual boldness only on the photo-to-field-note transition.

### 5. Model responsive behavior by content failure points

The DOM order will always match the narrative. CSS Grid and flexible containers may create the wide composition without reordering content. At narrow widths, all principal regions stack, values use one column, and contact methods use one column. At intermediate widths, essence can use two columns, values become 2 × 2, profile content can wrap across two rows, and contacts can expand only while labels and 44-pixel targets remain intact. Wide layouts cap their inner content at `--width-content` and increase gutters instead of unbounded type or image scaling.

Media reserves space with intrinsic dimensions or `aspect-ratio`; sections do not receive fixed heights. `object-position` is data-driven per image and may change by breakpoint to protect the portrait face and the architectural or horticultural focal point. The implementation will validate at 320, 640, 896 pixels, the visual-reference width, and a wide desktop viewport without claiming pixel-perfect equivalence to an unknown CSS viewport.

Alternatives considered:

- Infer exact CSS dimensions from the 842 × 1869 export: rejected because pixel density and viewport width are unknown.
- Use horizontal scrolling for mobile values: rejected for this implementation because four concise cards form a clearer single reading column; this can be revisited only with new evidence.

### 6. Make semantics and fallbacks structural, not cosmetic

Each principal section will reference its heading with `aria-labelledby`; the hero owns the only `h1`; value and credential collections use lists; the breadcrumb is a named navigation list; contact links are native anchors; informative process and portrait images receive contextual alternatives; hero atmosphere and repeated icons remain hidden from assistive technology.

The hero overlay must pass contrast regardless of the final crop. On dark and photographic surfaces, focus uses the existing warm focus token; on ivory, it uses the existing olive focus token. The disabled menu trigger exposes its unavailable state and remains non-operational. Motion is limited to existing hover/focus transitions and follows the global reduced-motion rule.

Tests will assert landmarks, heading hierarchy, breadcrumb current state, list semantics, truthful contact states, disabled menu behavior, configured link destinations, region order, metadata, and Home compatibility. Visual inspection will cover layout, focus visibility, contrast, crop, overflow, and reduced motion.

Alternatives considered:

- Make informational cards focusable for visual consistency: rejected because focus would promise an action that does not exist.
- Encode meaning in icons or accent color: rejected because both are supplementary visual signals.

## Risks / Trade-offs

- [Unapproved biography or contact data could be published as fact] → keep all such values centralized, require content-owner approval before production completion, and use neutral/omitted states where approval is absent.
- [Final photography may not support the planned crop or text contrast] → define per-media position fields, reserve stable aspect ratios, use robust overlays/fallback surfaces, and revalidate every approved asset.
- [Shared variants could regress the Home] → retain current defaults, avoid required new props, and run Home regression tests and visual comparison.
- [Global CSS additions could collide or override base component spacing] → use low-specificity component-scoped names, reuse tokens, and review selectors at each breakpoint.
- [Olive accents may fail on small text] → use role-specific accessible aliases, measure contrast, and reserve insufficient tones for large text or decoration.
- [The source proves only one wide composition] → treat non-reference breakpoints as content-led adaptations and record the viewport widths used during validation.

## Migration Plan

1. Extract shared site content without changing the Home's rendered values and add regression coverage.
2. Add backward-compatible shell/header variants and the minimum icon set, then update their design-system documentation and tests.
3. Add typed About content and route-local sections in narrative order, using neutral or omitted states for unapproved facts and destinations.
4. Add route metadata, responsive styles, media fallbacks, and accessibility relationships.
5. Validate TypeScript, Jest, lint, production build, Home compatibility, target viewport widths, keyboard behavior, contrast, alternatives, and reduced motion.

Rollback consists of removing the `/sobre` segment and unused variant calls; because current shared defaults remain unchanged, the Home can continue using the extended components. Neutral content extraction can remain if it preserves output, or be reverted independently if it has no other consumer.

## Open Questions

- Which final biography, credentials, professional registration, signature treatment, and contact destinations will the content owner approve?
- Which licensed photographs and crop positions will replace the provisional media, and is the hero image purely atmospheric or semantically informative?
- Which final footer destinations should replace the current Home anchors once global navigation is separately specified?
