# Game Concept: GRASP (working title)

*Created: 2026-06-10*
*Status: Draft*

---

## Elevator Pitch

> It's a first-person Metroidvania where your only weapon is a pair of hands
> that absorb enemy abilities on contact — grab a rocket-enemy's power to
> fly, a shield-enemy's power to block hazards — but holding a new power
> means giving up whatever you held before.

---

## Core Identity

| Aspect | Detail |
| ---- | ---- |
| **Genre** | Action-Platformer / Metroidvania (First-person 3D) |
| **Platform** | PC (Steam / Epic) |
| **Target Audience** | Skill-focused action players (Ultrakill / DOOM Eternal / Prey audience), secondary appeal to Metroidvania exploration fans |
| **Player Count** | Single-player |
| **Session Length** | 10-30 min (vertical slice gauntlet); 30-90 min (full vision) |
| **Monetization** | Premium / none yet |
| **Estimated Scope** | Large (18-36 months, solo) — full vision; vertical slice itself is weeks |
| **Comparable Titles** | Prey (2017), Kirby series, Metroid Prime, Ultrakill |

---

## Core Fantasy

You are a living conduit of stolen power. Every enemy you face is also a tool
you might desperately need a moment later. Your hands are never empty and
never permanent — they physically transform to show exactly what you've just
become, and that transformation is the only inventory you have.

---

## Unique Hook

It's like *Prey*'s Mimic Matter, AND ALSO Kirby's Copy Ability — but
single-slot, entirely physical (no menus, no UI), and your hands visibly
change shape and color to show the one power you currently hold. Gaining a
new ability always means losing the one you have, which turns every
absorption into a real strategic decision rather than a free upgrade.

---

## Player Experience Analysis (MDA Framework)

### Target Aesthetics (What the player FEELS)

| Aesthetic | Priority | How We Deliver It |
| ---- | ---- | ---- |
| **Sensation** (sensory pleasure) | 1 | Heavy hit-stop, screen shake, and audio "thunk" on every hit and absorption; instant glove transformation VFX |
| **Challenge** (obstacle course, mastery) | 2 | Single-slot absorb-replace tension + telegraphed enemy abilities that reward pattern-reading |
| **Discovery** (exploration, secrets) | 3 | Ability-gated paths drive exploration (full Metroidvania vision) |
| **Expression** (self-expression, creativity) | 4 | Choosing what to absorb and when shapes moment-to-moment playstyle |
| **Fantasy** (make-believe, role-playing) | 5 | Visual transformation of the gloves embodies "becoming" what you've absorbed |
| **Narrative** (drama, story arc) | N/A | Explicitly excluded from the vertical slice (anti-pillar) |
| **Fellowship** (social connection) | N/A | Single-player, no social systems planned |
| **Submission** (relaxation, comfort zone) | N/A | Not a relaxation-focused game |

### Key Dynamics (Emergent player behaviors)

- Players will weigh "keep my current useful ability" against "absorb this
  new one I might need" before every absorption — a constant cost/benefit
  read.
- Players will learn enemy "tells" to predict what ability an enemy grants
  before engaging, shaping which enemies they seek out or avoid.
- Players will backtrack to find a specific enemy type when they need a
  specific ability for a gated obstacle (full vision Metroidvania loop).

### Core Mechanics (Systems we build)

1. **Absorb-Replace System** — melee contact with a weakened enemy grants
   their ability, immediately replacing the currently held ability
   (single-slot).
2. **Default Melee + Absorbed Ability dual-moveset** — every enemy or
   obstacle can be approached with the weak default punch or the currently
   held absorbed ability.
3. **Visual Glove Transformation** — gloves instantly change shape, color,
   and texture on absorption, serving as the only "UI" for current ability
   state.
4. **Ability-Gated Traversal/Combat Objects** — doors, gaps, and hazards that
   require a specific absorbed ability type to pass (*Power Opens Paths*).
5. **Enemy Telegraph System** — each enemy type has a clear visual/audio tell
   indicating both their attack pattern and the ability they grant on
   absorption.

---

## Player Motivation Profile

### Primary Psychological Needs Served

| Need | How This Game Satisfies It | Strength |
| ---- | ---- | ---- |
| **Autonomy** (freedom, meaningful choice) | Player chooses which enemy to absorb from and when to commit, shaping their own path through every encounter | Core |
| **Competence** (mastery, skill growth) | Mastery comes from reading enemy tells, learning each ability's moveset, and sequencing absorb/replace decisions under pressure | Core |
| **Relatedness** (connection, belonging) | Minimal in the vertical slice (no NPCs/social systems); could grow via "becoming" the world's creatures in the full vision | Minimal |

### Player Type Appeal (Bartle Taxonomy)

- [x] **Achievers** (goal completion, collection, progression) — How: trial
      rooms with clear "you've mastered this ability" completion criteria
- [x] **Explorers** (discovery, understanding systems, finding secrets) —
      How: (full vision) ability-gated Metroidvania world rewards
      backtracking with new powers; locked areas visible early, accessible
      once the right ability is absorbed
- [ ] **Socializers** (relationships, cooperation, community) — Not a focus
- [x] **Killers/Competitors** (domination, PvP, leaderboards) — How: punchy,
      skill-expressive combat invites time-attack/no-hit challenge runs on
      trial rooms

### Flow State Design

- **Onboarding curve**: The first room teaches the default punch only (no
  absorption yet). The second room introduces a weakened enemy and the
  absorb prompt, immediately followed by an obstacle solvable only with that
  ability.
- **Difficulty scaling**: Later rooms combine multiple enemy types, requiring
  sequenced absorb-replace decisions under combat pressure.
- **Feedback clarity**: Glove transformation (visual + audio) instantly
  communicates "you now have X"; enemy tells communicate "this enemy grants
  Y."
- **Recovery from failure**: Fast respawn at room start with a full enemy
  reset. Failure should feel like "I made the wrong absorb choice"
  (educational), not punishing.

---

## Core Loop

### Moment-to-Moment (30 seconds)

Engage an enemy — read its tell to know what ability it grants — decide to
fight with your current ability or default punch, or commit to absorbing
(briefly vulnerable) and gain their ability while losing your current one.
Every hit, default or absorbed, lands with heavy visual and audio feedback.

### Short-Term (5-15 minutes)

Clear a room or encounter combining 2-4 enemies of different types. An
ability-gated obstacle (door/gap) ahead requires a specific ability — if you
don't currently hold it, you may need to retreat to find the right enemy.
"One more try" comes from re-attempting a tight absorb-timing under pressure.

### Session-Level (30-120 minutes)

*(Full vision target)* Clear a "wing" of interconnected rooms, each testing a
different ability or combo, ending at a checkpoint. The vertical slice target
is shorter — clear the full gauntlet (5-8 rooms) in one sitting.

### Long-Term Progression

*(Full vision)* New absorbed abilities permanently open new map regions in a
Metroidvania structure — hunt creatures, absorb their traits, and use them to
reach previously inaccessible areas. A future "small inventory" of
absorptions may let players swap between previously-learned powers (deferred
beyond the vertical slice).

### Retention Hooks

- **Curiosity**: An ability glimpsed through a gap or window but not yet
  obtainable.
- **Investment**: *(Full vision)* Map traversal progress and unlocked
  regions.
- **Social**: Not a focus for this game.
- **Mastery**: Trial rooms with clear no-hit or time-attack completion
  criteria.

---

## Game Pillars

### Pillar 1: Your Hands Are Your Loadout

The equipped ability is always visible on the player's hands — no menus, no
ability lists, no inventory screens.

*Design test*: If we're debating between a UI ability-select menu and relying
on physical/visual feedback on the gloves, this pillar says we choose the
gloves — looking at your hands should always be enough.

### Pillar 2: One Power, One Choice

The player holds exactly one absorbed ability at a time. Absorbing something
new means giving up what they currently have.

*Design test*: If we're debating between letting players save/stack multiple
abilities and keeping it strictly single-slot, this pillar says single-slot —
every absorption must be a meaningful trade.

### Pillar 3: Every Hit Lands

Combat and absorption feel weighty and immediate, with heavy audiovisual
feedback on every impact and transformation.

*Design test*: If we're debating between a flashy-but-floaty animation and a
simpler-but-impactful one, this pillar says impactful wins.

### Pillar 4: Read, Then Act

Enemies telegraph the ability they grant clearly enough that skilled players
can plan their absorb-and-use sequence in advance.

*Design test*: If we're debating between a surprise/random ability trigger
and a clearly telegraphed one, this pillar says telegraphed wins — mastery
requires fairness.

### Pillar 5: Power Opens Paths

Every absorbable ability has a use beyond combat — it can also unlock
traversal options or access to new areas.

*Design test*: If we're debating between a combat-only ability and a
dual-purpose (combat + traversal/exploration) ability, this pillar says
dual-purpose wins.

### Anti-Pillars (What This Game Is NOT)

- **NOT a multi-slot inventory game (for the vertical slice)**: We will not
  let players hold more than one absorbed ability at a time in the slice,
  because it would compromise *One Power, One Choice* — the single-slot
  trade-off IS the hook. (A small inventory is a possible *future* addition
  post-slice.)
- **NOT an unfair/unreadable combat game**: We will not include enemy
  abilities that trigger without a visual tell, because it would compromise
  *Read, Then Act* — mastery requires learnable, fair patterns.
- **NOT a large open world (for the vertical slice)**: We will not build a
  large multi-biome world for this slice, because it would compromise the
  realistic "weeks" timeline for a first project — the full Metroidvania is
  the long-term vision, not the prototype's job.
- **NOT a story-driven game (for the vertical slice)**: We will not add
  narrative, dialogue, or story systems to the vertical slice, because it
  would divert effort from proving *Every Hit Lands* and *Read, Then Act* —
  the slice's only job is to prove the absorb-replace-apply loop is fun.

---

## Inspiration and References

| Reference | What We Take From It | What We Do Differently | Why It Matters |
| ---- | ---- | ---- | ---- |
| Prey (2017) | Mimic Matter — "become what you fight" power fantasy | Single-slot, melee-focused, visible on the player's body instead of a menu/power-wheel | Validates that first-person ability-absorption has audience appeal |
| Kirby series | Core verb of "absorb enemy ability and use it" | 3D first-person instead of 2D side-view; single-slot creates trade-off tension instead of free-stacking | Validates "absorb enemy ability" as a beloved, intuitive core verb |
| Metroid Prime | Ability-gated non-linear exploration in first-person 3D | Abilities come from defeating/absorbing creatures, not item pickups | Validates the first-person ability-gated exploration structure |
| Ultrakill / DOOM Eternal | Punchy, percussive combat feedback; movement-driven mastery | Combat toolkit constantly shifts via absorption rather than a fixed weapon wheel | Validates that visceral first-person combat feedback drives mastery-focused audiences |

**Non-game inspirations**: Hermit crabs swapping shells and insects molting
or undergoing metamorphosis — the idea of physically "becoming" something new
by shedding the old. The practical, bio-mechanical creature and prop design
of *Alien* informs the tone of the Bio-Mechanical Minimalism visual identity:
forms that feel grown rather than manufactured.

---

## Target Player Profile

| Attribute | Detail |
| ---- | ---- |
| **Age range** | 16-35 |
| **Gaming experience** | Mid-core to Hardcore |
| **Time availability** | Short bursts (15-30 min) for the vertical slice; could support longer sessions in the full vision |
| **Platform preference** | PC (Steam) |
| **Current games they play** | Ultrakill, DOOM Eternal, Prey, Hollow Knight, Metroid Dread/Prime |
| **What they're looking for** | Combat systems with depth and build variety, mastery-based challenge, a fresh take on familiar genres |
| **What would turn them away** | Heavy narrative/dialogue requirements, slow pacing, lack of combat depth or feedback |

---

## Technical Considerations

| Consideration | Assessment |
| ---- | ---- |
| **Recommended Engine** | Unreal Engine 5 (developer's stated preference). Strong out-of-the-box first-person character framework, robust Animation Blueprints for first-person arms, and Niagara for absorption VFX. Note: steep learning curve for a first-time solo developer — a prototype-first approach is recommended to de-risk before deep UE5 investment. |
| **Key Technical Challenges** | First-person ability-swap animation system (multiple "glove" movesets sharing one rig); enemy AI with readable telegraphs; ability-specific traversal mechanics (flight, dash, etc.) integrated with the first-person controller; real-time "absorption" transformation VFX |
| **Art Style** | 3D stylized — near-monochrome environments with saturated per-ability accent colors (Bio-Mechanical Minimalism) |
| **Art Pipeline Complexity** | Medium (custom 3D, but minimalist/low-detail environments keep cost manageable; enemy and ability VFX are the main investment) |
| **Audio Needs** | Moderate — heavy emphasis on impact/hit feedback (*Every Hit Lands*) and absorption transformation stingers |
| **Networking** | None (single-player) |
| **Content Volume** | Vertical slice: 1 arena (5-8 rooms), 3 enemy/ability types. Full vision: multi-biome Metroidvania, 8-12+ enemy/ability types, est. 6-10 hours |
| **Procedural Systems** | None planned |

---

## Risks and Open Questions

### Design Risks

- The single-slot absorb-replace mechanic might feel punishing rather than
  strategic if not tuned carefully — it could read as "losing" a power
  rather than "trading" it.
- Balancing *Every Hit Lands* (visceral, fast) against *Read, Then Act*
  (telegraphed, fair) is a known hard problem in action game design.

### Technical Risks

- First-person ability-swap requires a flexible animation/ability
  architecture in UE5 — unproven for a first-time solo developer.
- Enemy AI needs clear, fair telegraphs while still feeling punchy and
  percussive — likely to need multiple iteration passes.

### Market Risks

- The mastery-focused FPS-action niche is smaller than mainstream
  action-adventure audiences. Acceptable for a first project/portfolio piece,
  but worth tracking if scope expands toward commercial release.

### Scope Risks

- Even 3 enemy/ability types with dual combat+traversal use is significant
  systems work for a "weeks" timeline as a first UE5 project.
- The full Metroidvania vision (multi-year) must not influence vertical-slice
  scope decisions.

### Open Questions

- Does the absorb-replace single-slot tension feel strategic or frustrating
  in practice? → Resolve via `/prototype`.
- How should "weakening" an enemy before absorption work (timing window,
  health threshold, specific input)? → Resolve via `/prototype`.
- What's the minimum viable animation approach for swapping "glove" movesets
  in UE5 first-person? → Resolve via `/prototype` and a technical-director
  consultation.

---

## MVP Definition

**Core hypothesis**: Players find the absorb-replace-apply loop strategically
engaging — they hesitate before absorbing because they value what they
currently hold, and they feel the cost when they let it go.

**Required for MVP**:
1. First-person controller with a default punch (always available)
2. One enemy type with a clear telegraph, a "weakened" state, and one
   absorbable ability (e.g., an explosive/launch ability)
3. Glove visual transformation on absorb (even a simple color/shape swap),
   plus one obstacle solvable only with the absorbed ability

**Explicitly NOT in MVP** (defer to later):
- Multiple enemy/ability types (defer to vertical slice)
- Any inventory/loadout system
- Narrative, dialogue, or story framing
- Full Metroidvania map/exploration structure

### Scope Tiers (if budget/time shrinks)

| Tier | Content | Features | Timeline |
| ---- | ---- | ---- | ---- |
| **MVP** | 1 room, 1 enemy/ability type | Punch + absorb-replace + 1 ability-gated obstacle | 1-2 weeks |
| **Vertical Slice** | 1 arena (5-8 rooms) | 3 enemy/ability types, 1-2 ability-gated obstacles, Bio-Mechanical Minimalism art pass | 3-6 weeks |
| **Alpha** | 2-3 interconnected zones, placeholder art | 5 enemy/ability types, polished feedback/juice | 3-6 months |
| **Full Vision** | Multi-biome Metroidvania | 8-12+ enemy/ability types, hunt-explore-become loop, ability inventory | 18-36 months (solo) |

---

## Visual Identity Anchor

**Selected Direction**: Bio-Mechanical Minimalism

**Visual Rule**: *"Color exists only where power exists."*

**Supporting Principles**:

1. **Enemies are the palette** — environments stay desaturated (grays,
   concrete, muted industrial tones); only enemies and absorbed abilities
   carry saturated color.
   *Design test*: If we're debating between adding decorative colored
   environment art and keeping it neutral, this principle says neutral —
   saturation is reserved for power.

2. **Hands tell the story** — the gloves are the primary feedback surface for
   ability state; minimal or no HUD.
   *Design test*: If we're debating between an on-screen ability icon and
   relying on the glove's appearance, this principle says the glove wins.

3. **One color, one ability** — each absorbable ability gets exactly one
   signature color, used consistently on the source enemy, the absorption
   VFX, the transformed glove, and any ability-gated object.
   *Design test*: If we're debating between reusing a color across two
   abilities (to save art budget) and giving each ability a unique color,
   this principle says unique — color is the primary *Read, Then Act*
   information channel.

**Color Philosophy**: The world is a near-monochrome canvas so that color
becomes information, not decoration. Each ability claims one saturated hue
(e.g., orange = explosive/rocket, blue = shield/barrier, green =
mobility/dash) that travels everywhere it appears — on the enemy, in the
absorption VFX, on the player's gloves, and on any door, switch, or obstacle
that requires it — creating a near-wordless visual language players learn
through play.

---

## Next Steps

- [ ] Get concept approval from creative-director
- [ ] Fill in CLAUDE.md technology stack based on engine choice (`/setup-engine`)
- [ ] Create game pillars document (`/design-review` to validate)
- [ ] **Prototype core idea** (`/prototype absorb-replace-apply loop`) —
      before writing GDDs, validate that the single-slot absorb-replace
      mechanic feels strategic and fun
- [ ] If prototype PROCEEDS: Decompose concept into systems (`/map-systems`)
- [ ] Design each system (`/design-system [system-name]`) — use prototype
      learnings in Tuning Knobs and Formulas sections
- [ ] Build vertical slice in Pre-Production (`/vertical-slice`) — validate
      full game loop before committing to Production
- [ ] Validate core loop with playtest (`/playtest-report`)
- [ ] Plan first milestone (`/sprint-plan new`)
