## Purpose

Define the reconciled desktop experience for `/sobre` so its editorial composition, truthful content states, shell integration, responsiveness, and accessibility match the approved UI Map.

## ADDED Requirements

### Requirement: About page uses the global shell and the target narrative order
The system SHALL render `/sobre` inside the shared site shell with exactly one global header, one main landmark, and the narrative order hero, Essência, values, institutional team profile, contact methods, and global footer. The page SHALL NOT create a route-owned copy of the global Navbar once the persistent shell capability is available.

#### Scenario: Visitor opens the About page with the persistent shell
- **WHEN** a visitor requests `/sobre` after the persistent site navigation is integrated
- **THEN** the page presents one global header outside the route content, one main landmark containing the About narrative, and the shared footer after that landmark

#### Scenario: Route content is inspected in reading order
- **WHEN** the children of the About page main landmark are inspected
- **THEN** the hero is followed by Essência and values, the institutional team profile, and contact methods without visual reordering that changes the DOM reading order

### Requirement: Hero identifies the page and provides real history navigation
The hero SHALL use an atmospheric full-bleed media surface with a readable overlay, eyebrow `SOBRE`, the page's single level-one heading, introductory copy, the textual statement `Paisagens que inspiram vidas melhores.` and one native link labeled `Conheça nossa história` whose destination is the Essência section. The hero SHALL NOT display the previous visual breadcrumb.

#### Scenario: Visitor identifies the About page
- **WHEN** the hero is rendered
- **THEN** it exposes the eyebrow, one level-one heading, the introduction and the editorial statement as readable text over a contrast-safe surface without a breadcrumb navigation landmark

#### Scenario: Visitor follows the history link
- **WHEN** the visitor activates `Conheça nossa história`
- **THEN** the browser navigates to the stable Essência fragment on the same page and the destination remains identifiable by its section heading

#### Scenario: Hero media is unavailable
- **WHEN** the hero image has not loaded or cannot be displayed
- **THEN** the eyebrow, heading, introduction, statement and history link remain readable and no essential meaning depends on the image

### Requirement: Essência combines story, approved indicators and values
The Essência region SHALL present process media, the callout `Natureza que faz sentido`, supporting callout copy, editorial narrative, an indicator collection and the four values Personalização, Sustentabilidade, Bem-estar and Qualidade. Factual indicators SHALL be published only when approved; an unapproved indicator SHALL be omitted or represented by explicitly approved neutral content rather than asserted as fact.

#### Scenario: Desktop composition has sufficient width
- **WHEN** the viewport can accommodate the desktop composition without compressing readable content
- **THEN** process media, narrative and indicators occupy three coordinated zones and the four value cards form one subsequent row

#### Scenario: Visitor explores the values
- **WHEN** the values collection is rendered
- **THEN** it contains four non-interactive list items, each with a title, description and decorative icon, and none receives link, button or tab semantics

#### Scenario: Indicator fact is not approved
- **WHEN** an indicator such as `+100` or `100%` is marked as pending editorial approval
- **THEN** the page does not present that value as an established claim and does not animate or fabricate a replacement number

#### Scenario: Process media conveys useful context
- **WHEN** assistive technology encounters the process image
- **THEN** the image has contextual alternative text and the overlapping callout remains available as ordinary text outside the image alternative

### Requirement: Team profile uses institutional rather than personal identity
The dark profile region SHALL represent `Equipe Sobreiro Paisagismo` and `Estúdio de paisagismo` as an institutional identity, use configurable botanical media, include the textual callout `Beleza, equilíbrio e propósito em cada detalhe.` and present the credential categories Formação, Especialização, Experiência and Atendimento without implying an unapproved person, portrait, registration or biography.

#### Scenario: Institutional profile is rendered
- **WHEN** a visitor reaches the team profile region
- **THEN** the heading, introduction, team identity, role, botanical media or truthful fallback, callout and credential collection appear in a logical text-first reading order

#### Scenario: Professional detail is pending approval
- **WHEN** a credential detail or media asset is not approved
- **THEN** the page labels the detail as pending, uses an approved neutral fallback, or omits the optional detail instead of presenting mockup content as verified fact

#### Scenario: Profile semantics are inspected
- **WHEN** the accessibility tree is evaluated
- **THEN** the region and its labels refer to the team or institutional profile and do not expose the former fundadora or personal portrait terminology

### Requirement: Contact region introduces truthful action states
The contact region SHALL place its section heading alongside introductory copy and a list of WhatsApp, email and scheduling methods with equivalent visual weight. A method SHALL be one native link only when an approved destination exists; otherwise it SHALL be a non-focusable informational surface that communicates unavailability.

#### Scenario: Contact destination is configured
- **WHEN** a contact method has an approved destination
- **THEN** its entire card is one keyboard-accessible native link with visible label, supporting detail and focus indication

#### Scenario: Contact destination is unavailable
- **WHEN** a contact method has no approved destination
- **THEN** its card has no fabricated URL, link or button semantics, does not receive focus, and communicates its unavailable state in text

#### Scenario: Contact region is rendered on desktop
- **WHEN** the viewport can support the intended asymmetric layout
- **THEN** the heading occupies the left area while the introduction and three equal-height method cards occupy the right area

### Requirement: Shared footer content remains the single source of truth
The page SHALL reuse the global footer and its shared navigation, contact, social and legal content rather than maintaining route-local copies. The footer's navigation SHALL reflect only destinations configured by the global navigation capability.

#### Scenario: Visitor reaches the footer
- **WHEN** the About contact region ends
- **THEN** the same global footer used by other routes follows it with no duplicate or About-owned contact data

### Requirement: Composition adapts without losing content or semantics
The page SHALL preserve content, reading order, image focus, visible focus and a minimum 44 by 44 CSS pixel target size from 320 CSS pixels through wide desktop layouts. Sections SHALL size from their content, the page SHALL NOT overflow horizontally, and overlapping callouts SHALL return to normal flow before they collide with or clip other content.

#### Scenario: Narrow layout is required
- **WHEN** the available width cannot support the desktop grids
- **THEN** hero content, Essência zones, values, team profile and contact methods stack in DOM order without hiding editorial content or clipping callouts

#### Scenario: Wide desktop exceeds the useful reading width
- **WHEN** the viewport is wider than the configured editorial content width
- **THEN** inner content remains bounded and centered while full-bleed surfaces and gutters expand without unbounded typography or image growth

#### Scenario: Desktop grid approaches collision
- **WHEN** navigation, indicators, copy or callouts would collide at the current width
- **THEN** the affected composition changes layout before text, controls or media are compressed below their readable or operable limits

### Requirement: About content remains perceivable, operable and still by default
The About page SHALL meet WCAG 2.2 AA expectations for its scope, keep one level-one heading, associate each principal section with its level-two heading, model indicators, values, credentials and contacts as lists, hide purely decorative graphics from assistive technology and preserve visible focus across photographic, ivory and dark-green surfaces. Content movement, parallax, entrance reveals, bouncing arrows and animated counters SHALL NOT be introduced by this change.

#### Scenario: Semantic structure is inspected
- **WHEN** the accessibility tree is evaluated
- **THEN** the page has one `h1`, named principal sections, list semantics for repeated informational items, contextual alternatives for informative images, and no focusable decorative element

#### Scenario: Visitor navigates with a keyboard
- **WHEN** a visitor tabs through `/sobre`
- **THEN** only real links and controls receive focus, focus follows DOM order, and each focused item is visibly indicated on its current surface

#### Scenario: Visitor requests reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** the page remains complete and usable while non-essential hover or scroll transitions follow the site's reduced-motion policy
