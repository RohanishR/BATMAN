# BATMAN Landing Page Design Specification

## 1. Project

**BATMAN --- Battlefield Analytics & Tactical Mission Assistance
Network**

The landing page should take inspiration from the visual language,
pacing, typography scale, information density, and premium
defense-technology feel of Palantir Gotham, but it must **not copy the
Gotham website**.

BATMAN must have its own identity based on the project's architecture: -
Human-in-the-Loop command decision support - Indigenous / offline-first
AI - Terrain and environmental intelligence - Threat intelligence -
Own-force readiness and logistics - Mission knowledge - COA generation -
Digital-twin war gaming - Explainable AI - Mission memory and learning

The result should feel like:

> **A premium defense-tech product website crossed with a real tactical
> command interface.**

------------------------------------------------------------------------

# 2. Design Direction

## Overall Feel

-   Premium
-   Serious
-   Technical
-   Military / defense oriented
-   Minimal but information-rich
-   High contrast
-   Editorial typography
-   Data-driven
-   Cinematic without looking like a movie website
-   No generic SaaS appearance
-   No excessive gradients
-   No generic stock military photography
-   No cartoonish military graphics

The landing page should feel like a **real operational intelligence
platform**, not a marketing template.

Use large typography, generous whitespace, dark surfaces, thin technical
borders, tactical-map visualizations, system labels, coordinates,
probabilities, status indicators, and subtle motion.

------------------------------------------------------------------------

# 3. Reference Direction

Use the Palantir Gotham platform page only as a **design reference**
for:

-   Overall premium defense-tech tone
-   Large editorial typography
-   Strong visual hierarchy
-   Minimal navigation
-   Full-width sections
-   Large visual storytelling
-   Technical diagrams
-   Scroll-driven transitions
-   Restrained color usage
-   High-quality spacing and composition

Do NOT: - Copy the Gotham layout section-for-section - Copy text - Copy
illustrations - Copy graphics - Copy logos - Copy exact components -
Recreate the website - Use Palantir branding

BATMAN must have an original design language.

Reference: https://www.palantir.com/platforms/gotham/

------------------------------------------------------------------------

# 4. Color System

Use the following BATMAN design palette.

## Primary

-   `#0000EE` --- Primary intelligence blue
-   `#3D3DFF` --- Bright blue
-   `#0000D6`
-   `#0000AD`
-   `#08085E`
-   `#05053D`

## Accent

-   `#53AC85` --- Intelligence / readiness green
-   `#469070`
-   `#38755B`
-   `#2B5945`
-   `#172B22`

## Neutral

-   `#050507` --- Main background
-   `#0A0A0C` --- Secondary background
-   `#111116` --- Card / panel surface
-   `#212121`
-   `#333333`
-   `#575757`
-   `#808080`
-   `#9E9E9E`
-   `#FFFFFF`

## Semantic

-   Success: `#22C55E`
-   Warning: `#F59E0B`
-   Critical: `#FF4136`

### Color rule

Do NOT flood the interface with blue.

Use: - Dark neutral backgrounds as the majority - White for primary
typography - Blue for intelligence / active states - Green for readiness
/ positive system states - Amber for warnings - Red only for critical
states

------------------------------------------------------------------------

# 5. Typography

Use a modern, professional sans-serif such as:

-   Inter
-   Geist
-   IBM Plex Sans

Use a monospace font such as:

-   IBM Plex Mono

for: - Coordinates - System IDs - Probabilities - Simulation values -
Status labels - Timestamps - Technical metadata

Typography should have a large editorial hierarchy.

Suggested scale:

-   Hero: `clamp(4rem, 8vw, 8rem)`
-   Section heading: `clamp(3rem, 6vw, 6rem)`
-   Large statement: `clamp(2.5rem, 5vw, 5rem)`
-   Body: 18--20px
-   Small technical label: 11--13px
-   Monospace metadata: 11--13px

Headings should be tight, bold, and highly legible.

------------------------------------------------------------------------

# 6. Navigation

Create a minimal fixed/sticky navigation.

Left:

**BATMAN**

Small descriptor:

`BATTLEFIELD ANALYTICS & TACTICAL MISSION ASSISTANCE NETWORK`

Center/right navigation:

-   PLATFORM
-   CAPABILITIES
-   ARCHITECTURE
-   OPERATIONS
-   ABOUT

Right CTA:

**ENTER SYSTEM →**

Navigation should be extremely clean.

Use a transparent/dark glass effect only if it remains subtle.

Do not create a huge traditional navbar.

------------------------------------------------------------------------

# 7. Hero Section

## Purpose

The hero should immediately communicate that BATMAN is an advanced
command decision-support platform.

## Layout

Full viewport.

Left side:

### Headline

**BATTLEFIELD ANALYTICS &\
TACTICAL MISSION\
ASSISTANCE NETWORK**

Supporting text:

> AI-assisted command decision support for planning, simulation, risk
> analysis and mission understanding.

CTA:

**EXPLORE THE PLATFORM →**

Small secondary metadata below:

`HUMAN-IN-THE-LOOP` `OFFLINE-FIRST` `EXPLAINABLE AI`

## Right / Background Visual

Create a large interactive tactical map / digital-twin visualization.

It should contain:

-   Dark terrain
-   Subtle contour lines
-   Grid coordinates
-   Friendly unit markers
-   Abstract threat zones
-   Route alternatives
-   Communication links
-   Terrain overlays
-   Weather indicators
-   COA indicators
-   Risk regions
-   Small system labels

Example visual information:

``` text
UNIT-07
STATUS: READY

COA-02
SUCCESS: 87%

THREAT PROBABILITY
0.24

COMMS
STABLE
```

The map should feel like an actual command interface.

Do not make it look like Google Maps.

Use a custom tactical visualization.

------------------------------------------------------------------------

# 8. Hero Motion

Use subtle high-quality motion.

On page load:

1.  Grid fades in.
2.  Terrain contours appear.
3.  Unit markers appear.
4.  Data links animate.
5.  Risk zones slowly resolve.
6.  COA indicators appear.
7.  Small metadata values update subtly.

Mouse movement may create slight parallax.

Avoid: - Excessive particle effects - Neon cyberpunk effects - Fast
flashing - Gaming-style animations

The motion should feel like **real-time intelligence processing**.

------------------------------------------------------------------------

# 9. Section --- Mission Intelligence

Transition from the hero into a large editorial statement.

Headline:

# FROM INFORMATION

# TO DECISION ADVANTAGE.

Then present four intelligence streams.

## 01 --- TERRAIN

`GIS • Elevation • Weather • Infrastructure`

Visual: - Terrain raster - Contour lines - Trafficability layer

## 02 --- THREAT

`Sensor Fusion • Probability • Risk`

Visual: - Probability zones - Threat indicators - Confidence values

## 03 --- FORCE

`Readiness • Logistics • Communications`

Visual: - Unit status - Readiness score - Supply indicators -
Communication links

## 04 --- MISSION

`Doctrine • Constraints • Mission Memory`

Visual: - Mission graph - Constraints - Previous mission relationships

Hovering each intelligence stream should update the visualization beside
it.

------------------------------------------------------------------------

# 10. Section --- BATMAN Decision Loop

Create a major visual storytelling section.

Headline:

# FROM SIGNAL

# TO COMMAND.

Show:

``` text
OBSERVE
↓
UNDERSTAND
↓
PLAN
↓
SIMULATE
↓
SCORE
↓
EXPLAIN
↓
COMMANDER
```

Each step becomes active as the user scrolls.

------------------------------------------------------------------------

# 11. PLAN Stage

When PLAN becomes active, display:

``` text
MISSION OBJECTIVE

        ↓

HTN PLANNER

   ↙        ↓        ↘

COA-01    COA-02    COA-03

BOLD      BALANCED  CAUTIOUS
```

Display small technical labels:

-   Constraint validation
-   Doctrine rules
-   Resource availability
-   Mission memory

------------------------------------------------------------------------

# 12. SIMULATE Stage

Show a digital war-gaming interface.

Example:

``` text
COA-01     ███████░░  74%
COA-02     █████████  87%
COA-03     ██████░░░  63%

MONTE CARLO
500 RUNS / COA

SUCCESS DISTRIBUTION
RISK DISTRIBUTION
FAILURE MODES
```

Use animated charts and subtle simulation activity.

The visualization should communicate that BATMAN tests possible outcomes
before presenting a recommendation.

------------------------------------------------------------------------

# 13. SCORE Stage

Show a COA comparison panel.

Example:

``` text
COA / 02

MISSION SUCCESS       87%
EXPECTED RISK         LOW–MODERATE
RESOURCE EFFICIENCY   81%
CONFIDENCE             84%

TIME TO OBJECTIVE
RESOURCE USE
RISK CONCENTRATION
ROE COMPLIANCE
RECOVERABILITY
```

Use clean horizontal metric bars.

------------------------------------------------------------------------

# 14. Human-in-the-Loop Section

This should be one of the most important sections.

Large statement:

# AI ADVISES.

# HUMANS COMMAND.

Then show a commander decision interface.

``` text
COA / 02
RECOMMENDED

Mission Success       87%
Risk                  LOW–MODERATE
Resource Efficiency   81%
Confidence             84%

WHY THIS COA?

+ Reduced terrain exposure
+ Better communications coverage
+ Higher recovery potential

[ MODIFY ]
[ REJECT ]
[ APPROVE ]
```

The interface should visually communicate:

**AI recommends → Human reviews → Human modifies if necessary → Human
approves**

Never imply autonomous execution.

------------------------------------------------------------------------

# 15. Section --- Intelligence Architecture

Headline:

# NOT ONE AI.

# AN INTELLIGENCE SYSTEM.

Build a technical network visualization.

Central node:

**COA ENGINE**

Connected systems:

``` text
KNOWLEDGE GRAPH
       │
       ├── HTN PLANNER
       │
       ├── BAYESIAN NETWORK
       │
       ├── GNN / GAT
       │
       ├── CASE-BASED REASONING
       │
       ├── RULE ENGINE
       │
       ├── MONTE CARLO
       │
       ├── ACO
       │
       └── MULTI-AGENT SIMULATION
```

Animate data flowing through the network.

Use thin lines, nodes, labels and subtle blue highlights.

------------------------------------------------------------------------

# 16. Capabilities Section

Create large numbered operational panels.

## 01 --- BORDER OPERATIONS

Show abstract terrain intelligence.

## 02 --- HIGH-ALTITUDE LOGISTICS

Show mountain terrain, logistics routes and weather.

## 03 --- URBAN OPERATIONS

Show building geometry and route analysis.

## 04 --- CONVOY PROTECTION

Show route risk and logistics.

## 05 --- HUMANITARIAN RESPONSE

Show disaster-area mapping, supply distribution and evacuation planning.

Do not use graphic violence.

The visuals should remain abstract, analytical and professional.

------------------------------------------------------------------------

# 17. Principles Section

Create an extremely minimal section.

Display six principles as large numbered typography:

``` text
01
HUMAN SUPREMACY

02
EXPLAINABILITY FIRST

03
OFFLINE-FIRST

04
INDIGENOUS INTELLIGENCE

05
DOCTRINE-ALIGNED

06
SIMULATION-DRIVEN
```

Use scroll-based reveal animations.

------------------------------------------------------------------------

# 18. Innovation Section

Show BATMAN-specific differentiators.

### Mission Memory

Previous missions represented as semantic/graph embeddings.

### Operational Readiness Score

Personnel + Equipment + Logistics + Communications + Training.

### Terrain Intelligence

Trafficability, chokepoints, cover, LZ analysis and environmental
conditions.

### Communications Planning

RF propagation, communication shadows and relay planning.

### Collaborative Planning

Multiple officers working on the same plan.

### Offline Voice Planning

Air-gapped speech interface.

### Logistics Forecasting

72-hour supply forecasting.

### OPORD Draft Generation

Structured order generation from approved mission data.

Each capability should be presented as a technical interface rather than
a normal marketing card.

------------------------------------------------------------------------

# 19. Footer

Keep the footer minimal.

Display:

**BATMAN**

`BATTLEFIELD ANALYTICS & TACTICAL MISSION ASSISTANCE NETWORK`

Links:

-   Platform
-   Architecture
-   Capabilities
-   Operations
-   Documentation

Small statement:

`AI-ASSISTED. HUMAN-CONTROLLED.`

Include:

`ACADEMIC / RESEARCH PROTOTYPE`

Do not add fake military organization claims.

------------------------------------------------------------------------

# 20. Interaction Design

The landing page should be highly interactive but restrained.

Use:

-   Scroll-triggered animations
-   Parallax on maps
-   Hover states
-   Animated system diagrams
-   Number counters
-   Data visualization
-   Map layer transitions
-   COA comparisons
-   Network graph animations
-   Smooth section transitions

Use Framer Motion or GSAP if appropriate.

Animations should generally be 200--800ms.

Avoid excessive bouncing, scaling or flashy effects.

------------------------------------------------------------------------

# 21. Responsive Design

Desktop is the primary experience.

Must also support tablet and mobile.

On mobile:

-   Collapse navigation into a menu
-   Keep hero typography large but responsive
-   Stack tactical visualization below headline
-   Convert horizontal intelligence panels into vertical cards
-   Simplify network diagrams
-   Preserve the important data
-   Avoid tiny unreadable map labels

------------------------------------------------------------------------

# 22. Technical Direction

Recommended implementation:

-   React
-   TypeScript
-   Vite
-   Tailwind CSS or clean CSS architecture
-   Framer Motion or GSAP
-   MapLibre GL / Leaflet where useful
-   D3.js for custom data visualizations
-   Three.js only where it genuinely improves the digital-twin
    experience

Do not over-engineer the landing page.

Use mock/static data for the prototype.

The landing page should be visually convincing without requiring a real
backend.

------------------------------------------------------------------------

# 23. Critical Design Rules

1.  **Do not clone Palantir Gotham.**
2.  Do not copy its exact layout.
3.  Do not copy Palantir branding.
4.  Do not use generic military stock imagery.
5.  Do not make BATMAN look like a gaming website.
6.  Do not make it look like a generic SaaS dashboard.
7.  Do not overuse blue.
8.  Do not use excessive glassmorphism.
9.  Do not use huge glowing gradients.
10. Do not imply autonomous weapons or autonomous command.
11. Keep the commander visibly in control.
12. Make the tactical visualizations the visual identity of BATMAN.

------------------------------------------------------------------------

# 24. Final Visual Goal

The final landing page should communicate this idea immediately:

> **BATMAN turns battlefield information into explainable decision
> options, tests those options through simulation, and puts the final
> decision in the hands of the commander.**

The page should feel:

**Strategic + Intelligent + Tactical + Premium + Human-Controlled**

not:

**Generic + Gaming + Cyberpunk + SaaS + AI gimmick.**

------------------------------------------------------------------------

# ANTIGRAVITY IMPLEMENTATION PROMPT

Build the BATMAN landing page exactly according to this `Design.md`.

## Product

BATMAN --- Battlefield Analytics & Tactical Mission Assistance Network.

BATMAN is an AI-assisted Command Decision Support System. It generates,
simulates, scores and explains mission options, while the human
commander makes the final decision.

## Primary Design Reference

Use the Palantir Gotham platform page only as visual inspiration:

https://www.palantir.com/platforms/gotham/

DO NOT clone or reproduce the website.

Do not copy: - Layout - Text - Branding - Images - Illustrations -
Components - Logos - Exact section structure

Instead, reproduce the **premium defense-tech visual quality and
editorial storytelling**, while making BATMAN's identity completely
original.

## Non-Negotiable Visual Direction

The website must feel like a real defense intelligence platform.

Use:

-   Almost-black backgrounds
-   White editorial typography
-   Deep blue intelligence accents
-   Green readiness accents
-   Thin technical borders
-   Monospace metadata
-   Tactical maps
-   Terrain contours
-   Data overlays
-   COA visualizations
-   Network graphs
-   Simulation dashboards
-   Subtle technical animation

Avoid:

-   Generic SaaS cards
-   Generic AI gradients
-   Cyberpunk neon
-   Gaming aesthetics
-   Stock military photos
-   Excessive glassmorphism
-   Excessive rounded cards
-   Cartoon graphics

## Hero

Build a full-screen hero.

Left:

"BATTLEFIELD ANALYTICS & TACTICAL MISSION ASSISTANCE NETWORK"

Supporting text:

"AI-assisted command decision support for planning, simulation, risk
analysis and mission understanding."

CTA:

"EXPLORE THE PLATFORM →"

Below CTA:

"HUMAN-IN-THE-LOOP" "OFFLINE-FIRST" "EXPLAINABLE AI"

Right/background:

Create an original animated tactical digital-twin map.

It must show: - terrain - contours - grid - unit markers - abstract
threat zones - routes - communications - COA information - risk
indicators

Example labels:

UNIT-07 STATUS: READY

COA-02 SUCCESS: 87%

THREAT PROBABILITY 0.24

COMMS STABLE

The map must look custom-built for BATMAN, not like Google Maps.

## Section order

Implement exactly this storytelling flow:

1.  Hero
2.  Mission Intelligence
3.  BATMAN Decision Loop
4.  Plan visualization
5.  Simulation / Monte Carlo
6.  COA scoring
7.  Human-in-the-Loop
8.  Intelligence Architecture
9.  Operational Capabilities
10. BATMAN Principles
11. Innovation Features
12. Footer

## Important Headlines

Use these exact headlines:

"FROM INFORMATION TO DECISION ADVANTAGE."

"FROM SIGNAL TO COMMAND."

"AI ADVISES. HUMANS COMMAND."

"NOT ONE AI. AN INTELLIGENCE SYSTEM."

## Decision Loop

Create:

OBSERVE → UNDERSTAND → PLAN → SIMULATE → SCORE → EXPLAIN → COMMANDER

Make this scroll-driven.

## COA Visualization

Show:

COA-01 --- BOLD COA-02 --- BALANCED COA-03 --- CAUTIOUS

Then show:

COA-01 74% COA-02 87% COA-03 63%

and:

MONTE CARLO 500 RUNS / COA

## Human Control

This is mandatory.

Show:

COA / 02 RECOMMENDED

Mission Success 87% Risk LOW--MODERATE Resource Efficiency 81%
Confidence 84%

Buttons:

MODIFY REJECT APPROVE

The interface must make it obvious that BATMAN does not autonomously
execute a mission.

## Architecture Visualization

Create a sophisticated network diagram with:

HTN PLANNER RULE ENGINE BAYESIAN NETWORK CASE-BASED REASONING GNN / GAT
KNOWLEDGE GRAPH MONTE CARLO ACO MULTI-AGENT SIMULATION

feeding into:

COA ENGINE

Use animated connections.

## Operational panels

Include:

01 BORDER OPERATIONS 02 HIGH-ALTITUDE LOGISTICS 03 URBAN OPERATIONS 04
CONVOY PROTECTION 05 HUMANITARIAN RESPONSE

Use abstract analytical visualizations rather than violence or stock
photography.

## Design System

Background: #050507 #0A0A0C #111116

Primary: #0000EE #3D3DFF

Accent: #53AC85

Text: #FFFFFF

Muted: #9E9E9E

Warning: #F59E0B

Critical: #FF4136

Use Inter, Geist or IBM Plex Sans.

Use IBM Plex Mono for technical labels.

## Animation

Use subtle premium motion.

Hero: - terrain fades in - contours resolve - units appear - routes
animate - data values update subtly

Scroll: - sections reveal progressively - diagrams activate - metrics
animate - data flows through architecture

Do NOT use excessive animation.

## Implementation Quality

Build production-quality React + TypeScript code.

Use reusable components.

Suggested components:

-   Navigation
-   TacticalHero
-   TacticalMap
-   IntelligenceStreams
-   DecisionLoop
-   COAGenerator
-   SimulationPanel
-   COAScorePanel
-   CommanderApproval
-   IntelligenceArchitecture
-   OperationsGrid
-   Principles
-   InnovationGrid
-   Footer

Keep data separate from presentation where practical.

Make all interactions functional on the frontend using mock data.

## Responsive

Desktop-first.

Mobile must remain polished.

Do not simply shrink the desktop layout.

Stack visualizations and preserve readability.

## Final acceptance criteria

Before finishing, verify:

-   It does NOT look like a Gotham clone.
-   It DOES have a premium defense-tech feel.
-   BATMAN identity is immediately visible.
-   Tactical map is the hero visual identity.
-   The six BATMAN principles are visible.
-   Human-in-the-loop is clearly communicated.
-   COA generation and simulation are clearly communicated.
-   Architecture is visually represented.
-   Operational use cases are represented.
-   No generic AI landing-page design.
-   No stock military imagery.
-   No cyberpunk/gaming aesthetic.
-   Responsive layout works.
-   Animations are subtle and polished.
-   Typography and spacing feel premium.
-   The result matches this Design.md rather than improvising a
    different design.
