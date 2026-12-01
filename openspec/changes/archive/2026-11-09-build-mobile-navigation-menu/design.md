## Context

See `proposal.md` for motivation and `specs/mobile-navigation-menu/spec.md` for observable behavior. The current Next.js App Router site renders static pages with Server Components by default, while `MenuTrigger` is an isolated controlled Client Component. `SiteHeader` currently renders that trigger disabled, `homeContent` already defines the five confirmed in-page destinations, and the shared catalog supplies the brand, buttons, botanical decoration, semantic color roles, touch target, focus, breakpoint, and motion tokens needed by the menu.

`docs/UI-MAP-MENU-MOBILE.md` is the implementation contract derived from one visual reference. It directly supports the right-hand panel, backdrop, five navigation items, two contact actions, brand and editorial footer, but it does not validate CSS pixel density, final phone/WhatsApp destinations, official WhatsApp artwork or behavior outside mobile. The design therefore must preserve replaceable content, avoid false links and keep all browser state inside the smallest interactive boundary.

## Goals / Non-Goals

**Goals:**

- Introduce one serializable navigation model shared by the header and menu without making a page or layout a Client Component.
- Use native modal behavior where it reduces custom accessibility machinery, while retaining explicit control over focus return, exit presence and cleanup.
- Extend the current design system through backward-compatible variants and a minimal icon set.
- Make every state transition, close path, configured/unconfigured contact state and cleanup path testable.
- Preserve the “jardim noturno editorial” identity inside a compact utility surface rather than producing a generic application drawer.

**Non-Goals:**

- Add a desktop navigation pattern, new App Router destinations, route prefetch behavior, analytics or remote content.
- Introduce a headless-dialog package, animation library, state manager or portal dependency.
- Infer telephone data, WhatsApp URLs, official brand assets or exact dimensions from the screenshot.
- Move all site content into a generalized content platform or refactor unrelated Home components.

## Decisions

### 1. Place the complete interactive boundary in `MobileNavigation`

`SiteHeader` remains a Server Component and renders `MobileNavigation` with readonly, serializable navigation, contact and editorial data. `MobileNavigation.tsx` owns the open/presence state and contains the existing `MenuTrigger` plus `MobileMenu`. Static page sections, `SiteFrame` and route files do not gain `"use client"`.

`MobileMenu` owns the modal surface and focused subcompositions. `MobileMenuItem` is a small reusable link because its full-row interaction, active state and icon contract repeat five times. Navigation list, contact group and editorial footer remain private slots until another consumer proves a separate public abstraction is useful. `MenuTrigger` gains a forwarded button ref, or an equivalent typed ref contract, so focus restoration never depends on querying the DOM.

Alternatives considered:

- Convert `SiteHeader` to a Client Component: rejected because only the trigger/panel coordination needs browser state and effects.
- Lift open state into each route: rejected because it duplicates shell behavior and makes correctness depend on every page.
- Create public components for every visual row and footer fragment: rejected because those parts have one owner and no independent reuse yet.

### 2. Use a native modal `dialog` as the top-layer container

The menu uses `<dialog aria-label="Menu principal">` and opens it with `showModal()`. A child panel supplies the right-anchored surface; the transparent full-viewport dialog area and `::backdrop` provide the contextual overlay. A click whose target is the dialog container, rather than the panel, requests backdrop closure. The `cancel` event is intercepted so `Escape` enters the same controlled closing path instead of bypassing animation and cleanup.

Native modal presentation moves the menu above `SiteFrame`'s clipped stacking context, makes the rest of the document inert and provides browser focus containment. The component still explicitly focuses “Fechar menu” after opening and restores the trigger after non-navigation closure. Tests will provide a narrow JSDOM stub for `showModal`/`close`; production behavior remains native.

The component keeps the dialog mounted only during `opening`, `open` and `closing`. A transition-completion handler closes the native dialog and removes it after the exit state, with a duration-based fallback so a missing transition event cannot leave the page blocked. Cleanup on unmount always closes the dialog and releases page scroll. Under reduced motion, the same state path completes effectively immediately through the global motion rule rather than maintaining a second behavior model.

Alternatives considered:

- Build `role="dialog"`, `aria-modal`, inert management and a custom focus trap on ordinary elements: rejected because it recreates browser modality and increases failure modes.
- Toggle only the `open` attribute: rejected because that creates a non-modal dialog and does not make the background inert.
- Remove the dialog immediately on close: rejected because it eliminates the specified exit state and can make focus/scroll cleanup race navigation.

### 3. Treat scroll locking and focus restoration as reversible resources

On successful `showModal()`, the component records the prior inline overflow value of the document root and applies the lock. One idempotent cleanup function restores exactly that prior value; it runs after every close path and during unmount. It must not blindly set an empty value that could destroy a pre-existing inline style.

The close request records its reason (`control`, `escape`, `backdrop` or `navigation`). Control, escape and backdrop closures restore focus to the trigger after the dialog is removed. Navigation closure lets the destination change context and skips forced focus restoration if the route is already leaving. Opening focuses the close button, followed by the navigable brand, menu links, WhatsApp and phone in DOM order.

Alternatives considered:

- Rely exclusively on native focus return and scroll behavior: rejected because those details vary and do not cover component unmount cleanup explicitly.
- Apply a permanent class to `body`: rejected because shared mutable state without prior-value restoration can conflict with another overlay in the future.

### 4. Centralize site navigation without depending on another unfinished change

A neutral `app/_content/siteContent.ts` module (or the equivalent module already created if `build-about-page` lands first) owns readonly global navigation and contact data. The menu consumes route-safe values for the currently existing experience: `/`, `/#sobre`, `/#projetos`, `/#beneficios` and `/#contato`. This keeps links valid both on Home and on future routes without requiring the new `/sobre` page.

Each item has a stable ID, label, href and finite `LineIconName`. The active item is computed from the current pathname or supplied through a serializable active ID when route composition has more context; fragments do not falsely mark several links as current pages. A link corresponding to the current page receives `aria-current="page"`. Link activation requests closure before allowing the native navigation event to continue.

Contact actions use a discriminated union between configured and unavailable states. Configured WhatsApp accepts an approved HTTPS destination and configured phone accepts an approved `tel:` destination. Unavailable actions do not render as anchors. This allows the panel structure and tests to ship without publishing fictitious business data; when approved values arrive, only the content module changes.

The active `build-about-page` proposal also anticipates a neutral site-content module. If it is implemented first, this change extends that module in place and preserves its types. If not, this change introduces only the navigation/contact subset needed here, avoiding duplicated ownership.

Alternatives considered:

- Import `homeContent` directly into the shared menu: rejected because a global shell must not depend on a route-owned module.
- Hardcode menu labels and links inside JSX: rejected because the footer already consumes related navigation and the data must be reviewable in one place.
- Publish placeholder WhatsApp or telephone values: rejected because the reference does not validate them and a plausible-looking contact destination is harmful.

### 5. Extend current primitives instead of restyling them locally

`BrandLockup` gains a finite stacked presentation while its horizontal default remains unchanged. `LineIcon` adds only `home`, `user`, `sprout`, `phone`, `chevronRight` and `close`; `leaf` and `mail` are reused. The WhatsApp mark is not approximated with `LineIcon`: until an approved asset is available, the primary action may use the existing neutral message icon or no icon without changing its accessible label. `ButtonLink` already supports the required `accent` and `outlineInverse` variants and only needs a full-width contextual class owned by the menu.

New CSS consumes current functional tokens first. Layer roles may add `--z-overlay` and `--z-modal` because the existing scale stops at decoration and cannot name a full-viewport modal responsibly. A backdrop color alias is added only if the existing media overlay roles do not describe interactive modality. Component geometry is expressed through existing spacing, radius, border, touch and motion roles; the panel width uses a content-safe `clamp()`/`min()` expression refined by visual validation rather than a screenshot pixel ratio.

The visual plan remains an extension of the existing system:

| Role | Existing value | Menu use |
| --- | --- | --- |
| Deep forest | `#0f180e` / `#132415` | panel field and raised close control |
| Ivory | `#f9f7f4` | inactive labels, borders and secondary action |
| Olive | `#a5aa6c` | active destination, primary action and editorial emphasis |
| Warm focus | `#edd6ab` | keyboard focus on the dark surface |
| Display serif | Georgia fallback | invitation heading only |
| Utility sans | Inter/system stack | navigation, buttons and statements |

```text
mobile viewport
┌───────────────┬──────────────────────────┐
│ dimmed page   │                     [×]  │
│ context       │       stacked brand      │
│               │  home             ›      │
│               │  about            ›      │
│               │  projects         ›      │
│               │  why a project    ›      │
│               │  contact          ›      │
│               │  [primary contact]       │
│               │  [secondary contact]     │
│               │ ───────────────────────  │
│               │ editorial invitation     │
│               │   botanical linework     │
└───────────────┴──────────────────────────┘
```

The signature is the quiet editorial coda inside a functional navigation surface: botanical linework crosses the two uppercase brand statements while the invitation stays readable and restrained. This is the one expressive gesture; rows, buttons and motion remain disciplined. It ties the overlay to landscape practice rather than a generic dashboard drawer.

Self-critique: a forest drawer with serif copy can become a generic “premium” pattern. Keeping the navigation taxonomy, botanical contour, stacked Sobreiro mark, asymmetric crop and existing color roles specific to this brand avoids that drift. No gradient glow, staggered item animation or unrelated ornament is added.

### 6. Let content failure determine responsive geometry

The mobile capability ends below the existing `40rem` breakpoint. Below it, panel width is bounded by viewport width, a readable inner measure and a visible contextual strip when space permits. At the 320-pixel minimum, preserving the full label and 44-pixel controls takes priority over exposing backdrop width. The panel uses `100dvh` with a safe fallback, internal `overflow-y: auto`, safe-area-aware top/bottom padding and no fixed content height.

The close control remains at the start of the DOM and sticky only if visual testing shows that a long panel can otherwise make it unreachable after scrolling. The content order never changes across widths. Panel transform and backdrop opacity share `--motion-base` and `--ease-standard`; menu items do not animate individually. At `40rem` or above, CSS hides the mobile boundary, and a media-query listener requests safe closure if the viewport crosses the breakpoint while the menu is open.

Alternatives considered:

- Infer a 50% width from the 863-pixel source image: rejected because its device density and CSS viewport are unknown.
- Give the panel a fixed viewport height: rejected because browser chrome, safe areas and landscape height vary.
- Leave an open modal active after resizing to desktop: rejected because invisible modal state would trap focus and scroll.

### 7. Test behavior at the public contract

Testing Library and `userEvent` tests query the trigger, dialog, close control, nav and links by roles and accessible names. They cover open state, initial focus, tab containment at both ends, `Escape`, backdrop, explicit close, link-driven close, active item, configured/unconfigured contact actions, resize closure, exact scroll-style restoration and unmount cleanup. Existing `MenuTrigger`, primitive and Home tests become regression coverage for backward-compatible defaults.

CSS-only facts—panel geometry, opacity, overflow, focus visibility, contrast, touch size and reduced motion—are verified through a documented visual/accessibility checklist at 320 pixels, a reference mobile width and landscape. No large snapshots or assertions against private phase variable names are added.

Alternatives considered:

- Test internal state or animation class names: rejected because those can change without altering the contract.
- Add an E2E framework for one overlay: rejected because no project-wide E2E decision exists and component behavior is coverable with the current stack.

## Risks / Trade-offs

- [Native `dialog` and JSDOM differ] → keep production code on browser APIs, install no polyfill dependency, and stub only the missing native methods in focused tests.
- [Exit transitions can miss completion events] → use idempotent cleanup plus a short fallback aligned with the motion token and clear both paths on unmount.
- [An open menu could survive a breakpoint change] → observe the existing media query and request normal closure before the mobile boundary is hidden.
- [Global scroll style could conflict with another future overlay] → preserve the exact previous inline value and centralize acquisition/release within the menu boundary.
- [The parallel About change may edit the same header and content ownership] → consume its neutral content module and compatible header variants when present; resolve overlap without duplicating modules or reverting either change.
- [Long Portuguese labels can force cramped geometry] → validate the real copy at 320 pixels and favor panel width/line wrapping over shrinking type or touch targets.
- [Contact actions may initially be absent] → keep their layout optional and publish them only when approved destinations are provided.
- [The editorial footer can dominate a utility task] → constrain it below a divider, keep navigation first in DOM/visual order and spend decorative emphasis only there.

## Migration Plan

1. Add regression coverage for current header, trigger and shared site links before extracting navigation data.
2. Establish or extend the neutral global content model, preserving every existing Home destination and contact value.
3. Extend the shared brand, icon and trigger contracts with unchanged defaults and document them.
4. Build and test the native dialog lifecycle and `MobileNavigation` integration while the trigger remains scoped to mobile.
5. Add visual styles, responsive behavior, reduced motion and editorial content, then enable the menu in `SiteHeader`.
6. Validate all close paths, resize/unmount cleanup, existing routes and production rendering before considering configured contact endpoints ready.

Rollback removes the `MobileNavigation` composition and returns `SiteHeader` to the current disabled trigger. Backward-compatible primitive additions and neutral content extraction may remain because defaults and rendered Home values do not change; they can also be reverted independently if no other change consumes them.

## Open Questions

- Which approved WhatsApp URL and `tel:` destination should activate the two contact actions?
- Will an official WhatsApp asset be supplied, or should the action ship with the existing message glyph/no glyph?
- Are the current fallback wordmark and botanical SVG approved for the first release, or will final assets replace them before visual sign-off?
