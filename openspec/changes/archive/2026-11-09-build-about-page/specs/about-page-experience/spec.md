## Purpose

Define the complete, accessible and responsive institutional experience available at `/sobre`, including its narrative regions, content states and compatibility with the existing site shell.

## ADDED Requirements

### Requirement: About route availability and narrative order
The system SHALL provide a statically renderable `/sobre` page with route-specific Portuguese metadata and SHALL present the narrative regions in this order: contextual hero, essence and values, professional profile, contact methods, and global footer.

#### Scenario: Visitor opens the About page
- **WHEN** a visitor requests `/sobre`
- **THEN** the system renders the About page with a single main landmark and all five regions in the defined narrative order

#### Scenario: Search metadata identifies the route
- **WHEN** the `/sobre` document metadata is inspected
- **THEN** its title and description identify the Sobreiro Paisagismo About page in Brazilian Portuguese

### Requirement: Contextual hero and closed menu state
The page SHALL open with an immersive photographic hero that preserves readable contrast, displays the Sobreiro brand, identifies the current page, and introduces the brand's view of landscaping. The header SHALL expose only the existing closed, unavailable menu trigger until a separate menu capability is specified.

#### Scenario: Visitor identifies the current page
- **WHEN** the hero is rendered
- **THEN** it contains one level-one heading, introductory copy, and a breadcrumb whose `Início` item links to `/` and whose `Sobre` item is marked as the current page

#### Scenario: Menu capability is not available
- **WHEN** the visitor reaches the header menu trigger
- **THEN** the trigger is presented as unavailable and no drawer, expanded navigation, focus trap, or menu animation is created

#### Scenario: Hero photograph is unavailable
- **WHEN** the hero photograph has not loaded or cannot be displayed
- **THEN** the hero retains its hierarchy, readable text contrast, and dark visual surface without depending on the image for meaning

### Requirement: Essence and values communicate the practice
The page SHALL present the brand's essence through editorial copy, an informative process image, and four distinct values: Personalização, Sustentabilidade, Bem-estar, and Qualidade.

#### Scenario: Visitor explores the brand values
- **WHEN** the essence region is rendered
- **THEN** the four values appear as non-interactive list items with a title, description, and decorative icon that does not duplicate accessible content

#### Scenario: Process image conveys useful context
- **WHEN** assistive technology encounters the process image
- **THEN** the image has alternative text describing its relevant landscaping context

### Requirement: Professional profile communicates authorship responsibly
The page SHALL contain a distinct dark profile region with an introduction, professional identity, portrait, registration area, and four credentials covering education, specialization, experience, and service approach. Biographical facts SHALL only be published as definitive after approval by the content owner.

#### Scenario: Approved professional profile is rendered
- **WHEN** approved identity and credential content is configured
- **THEN** the page presents the professional's name, role, registration, portrait, and four credentials as readable text in a logical sequence

#### Scenario: A professional fact is not approved
- **WHEN** a name, registration, credential, signature, or portrait is still unconfirmed
- **THEN** the page uses an explicitly approved neutral fallback or omits that optional detail instead of presenting mockup data as verified fact

### Requirement: Contact methods have truthful interaction states
The page SHALL present WhatsApp, email, and conversation scheduling as three equivalent contact methods. A method SHALL be an interactive native link only when its real destination is configured; otherwise it SHALL remain clearly informational and SHALL not imitate an enabled control.

#### Scenario: Contact destination is configured
- **WHEN** a contact method has an approved destination
- **THEN** the entire method card is one keyboard-accessible native link with a visible label, supporting detail, and visible focus state

#### Scenario: Contact destination is absent
- **WHEN** a contact method has no approved destination
- **THEN** its card remains readable but is not focusable, does not expose a fabricated URL, and does not suggest that activating it will perform an action

#### Scenario: Visitor reaches the footer
- **WHEN** the contact region ends
- **THEN** the page renders the same global brand, navigation, contact, social, and legal information used by the rest of the site without depending on Home-owned content

### Requirement: Responsive composition follows content needs
The page SHALL preserve narrative order, legibility, image focus, and minimum target sizes from 320 CSS pixels through wide desktop layouts without fixed section heights or horizontal page overflow.

#### Scenario: Narrow mobile layout
- **WHEN** the viewport is 320 CSS pixels wide
- **THEN** the hero remains readable, essence content stacks, value cards form a single column, profile content stacks in reading order, and contact methods form a single column

#### Scenario: Intermediate layout
- **WHEN** available width can support multiple columns without reducing readable text or touch targets
- **THEN** essence may use two columns, values form a two-by-two grid, profile content distributes across rows, and contact methods use up to three columns

#### Scenario: Wide layout
- **WHEN** the viewport exceeds the content's useful reading width
- **THEN** inner content remains bounded while gutters grow and typography and imagery do not scale without limit

### Requirement: About page is perceivable and operable
The page SHALL meet WCAG 2.2 AA expectations for its implemented scope, use semantic landmarks and heading levels, preserve visible keyboard focus, provide appropriate image alternatives, and respect reduced-motion preferences.

#### Scenario: Heading and region semantics are inspected
- **WHEN** the accessibility tree is evaluated
- **THEN** the page has one `h1`, each principal region is named by its `h2`, the breadcrumb is a named navigation landmark, and informational card collections use list semantics

#### Scenario: Visitor navigates by keyboard
- **WHEN** a keyboard visitor tabs through the page
- **THEN** only actionable elements receive focus, focus order follows reading order, every focused element is visible, and interactive targets provide at least a 44 by 44 CSS pixel area

#### Scenario: Visitor requests reduced motion
- **WHEN** `prefers-reduced-motion: reduce` is active
- **THEN** no essential information depends on animation and non-essential transitions are removed or reduced according to the existing site policy

#### Scenario: Color contrast is audited
- **WHEN** text, links, icons, and focus indicators are evaluated on dark, photographic, and ivory surfaces
- **THEN** all information and controls meet WCAG 2.2 AA contrast requirements for their role and size

### Requirement: Existing Home experience remains compatible
Extensions made to the shared shell, header, footer, typography, cards, and icon system for `/sobre` SHALL preserve the Home's existing rendering, public defaults, landmarks, and interaction behavior.

#### Scenario: Home renders after shared extensions
- **WHEN** the existing `/` route is rendered after the About page is added
- **THEN** its region order, default frame and header presentation, content, footer, and current interactive behavior remain unchanged

