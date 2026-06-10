# Technical Preferences

<!-- Populated by /setup-engine. Updated as the user makes decisions throughout development. -->
<!-- All agents reference this file for project-specific standards and conventions. -->

## Engine & Language

- **Engine**: Unreal Engine 5.7
- **Language**: Blueprint (primary — prototyping and early development), C++ (introduced post-prototype for performance-critical systems)
- **Rendering**: Unreal Engine Renderer (Lumen + Nanite available; Bio-Mechanical Minimalism art direction is low-poly/low-detail by design and may not require full Nanite density)
- **Physics**: Chaos Physics

## Input & Platform

<!-- Written by /setup-engine. Read by /ux-design, /ux-review, /test-setup, /team-ui, and /dev-story -->
<!-- to scope interaction specs, test helpers, and implementation to the correct input methods. -->

- **Target Platforms**: PC (Steam / Epic)
- **Input Methods**: Keyboard/Mouse, Gamepad
- **Primary Input**: Keyboard/Mouse
- **Gamepad Support**: Partial
- **Touch Support**: None
- **Platform Notes**: First-person camera uses mouse-look as the primary aiming method. Gamepad support should include aim-assist if added later.

## Naming Conventions

- **Classes**: Prefixed PascalCase per Unreal convention (`A` for Actor, `U` for UObject/Component, `F` for struct, `I` for interface) — e.g., `AAbsorbingHandsCharacter`, `UAbilityComponent`, `FAbsorbedAbilityData`
- **Variables**: PascalCase (e.g., `MoveSpeed`, `CurrentAbility`); booleans use `b` prefix (e.g., `bIsAbsorbing`, `bHasAbility`)
- **Signals/Events**: Delegate types named with `F...Signature` suffix; instances named with `On` prefix, PascalCase (e.g., `OnAbilityAbsorbed`)
- **Files**: Match class name without prefix (e.g., `AbsorbingHandsCharacter.h` / `.cpp`)
- **Scenes/Prefabs**: Levels (`.umap`) prefixed `L_`; Blueprint classes prefixed `BP_`; both PascalCase (e.g., `L_GauntletArena`, `BP_RocketEnemy`)
- **Constants**: PascalCase for static const members (e.g., `MaxAbsorbDuration`); `UPPER_SNAKE_CASE` reserved for preprocessor `#define` macros only

## Performance Budgets

- **Target Framerate**: 60 FPS
- **Frame Budget**: 16.6 ms
- **Draw Calls**: ~2000 (PC mid-range target)
- **Memory Ceiling**: [TO BE CONFIGURED — set once target hardware is known]

## Testing

- **Framework**: Unreal Automation System (Automation Spec for unit/logic tests, Functional Tests for in-level integration tests)
- **Minimum Coverage**: [TO BE CONFIGURED]
- **Required Tests**: Balance formulas, gameplay systems, networking (if applicable)

## Forbidden Patterns

<!-- Add patterns that should never appear in this project's codebase -->
- [None configured yet — add as architectural decisions are made]

## Allowed Libraries / Addons

<!-- Add approved third-party dependencies here -->
- [None configured yet — add as dependencies are approved]

## Architecture Decisions Log

<!-- Quick reference linking to full ADRs in docs/architecture/ -->
- [No ADRs yet — use /architecture-decision to create one]

## Engine Specialists

<!-- Written by /setup-engine when engine is configured. -->
<!-- Read by /code-review, /architecture-decision, /architecture-review, and team skills -->
<!-- to know which specialist to spawn for engine-specific validation. -->

- **Primary**: unreal-specialist
- **Language/Code Specialist**: ue-blueprint-specialist (Blueprint graphs) or unreal-specialist (C++)
- **Shader Specialist**: unreal-specialist (no dedicated shader specialist — primary covers materials)
- **UI Specialist**: ue-umg-specialist (UMG widgets, CommonUI, input routing, widget styling)
- **Additional Specialists**: ue-gas-specialist (Gameplay Ability System, attributes, gameplay effects — directly relevant to the absorb-replace ability mechanic), ue-replication-specialist (property replication, RPCs, client prediction, netcode — only if multiplayer is added)
- **Routing Notes**: Invoke primary for C++ architecture and broad engine decisions. Invoke Blueprint specialist for Blueprint graph architecture and BP/C++ boundary design. Invoke GAS specialist for all ability and attribute code. Invoke replication specialist for any multiplayer or networked systems. Invoke UMG specialist for all UI implementation.

### File Extension Routing

<!-- Skills use this table to select the right specialist per file type. -->
<!-- If a row says [TO BE CONFIGURED], fall back to Primary for that file type. -->

| File Extension / Type | Specialist to Spawn |
|-----------------------|---------------------|
| Game code (.cpp, .h files) | unreal-specialist |
| Shader / material files (.usf, .ush, Material assets) | unreal-specialist |
| UI / screen files (.umg, UMG Widget Blueprints) | ue-umg-specialist |
| Scene / prefab / level files (.umap, .uasset) | unreal-specialist |
| Native extension / plugin files (Plugin .uplugin, modules) | unreal-specialist |
| Blueprint graphs (.uasset BP classes) | ue-blueprint-specialist |
| General architecture review | unreal-specialist |
