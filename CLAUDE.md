# CINEMATIC CODE MOTION VIDEO

## Objective
Cinematic motion-graphics video of a futuristic code editor: dark atmosphere, colorful syntax, typewriter text, solid glowing cursor (no blink, per reference), extreme close-up camera with smooth zoom/pan in 3D perspective, depth of field, subtle neon bloom and reflection.
Every task must answer: "Does this help produce the cinematic code motion video?" If not, log it in docs/SETUP_REPORT.md under "Optional improvements" and do not build it.

## Source of truth
`references/references.mp4` drives all visual decisions. Analysis: `docs/REFERENCE_ANALYSIS.md`. Concrete values: `docs/MOTION_DESIGN_GUIDELINE.md`. Do not change visual identity without a written reason tied to the reference. `references/` is read-only (deny rule) and never appears in a render.

## Stack
Remotion 4.0.548, React 19, TypeScript, plain CSS (inline styles), npm. No Tailwind. GSAP/Three.js only with written reason in docs/TECH_STACK.md and user approval.

## Architecture & folders
- `src/index.ts` registerRoot -> `src/Root.tsx` lists compositions.
- Grow as needed (create a folder only when its first file exists): `src/compositions/`, `src/scenes/`, `src/components/` (CodeEditor, Cursor...), `src/camera/`, `src/effects/`, `src/styles/` (tokens from the guideline).
- `public/` = assets loaded via `staticFile()`. `out/` = renders (git-ignored). `docs/` = specs and reports.

## Animation principles
- All motion derives from `useCurrentFrame()` with `interpolate`/`spring`/`Easing`. No CSS transitions/keyframes, no `Math.random()` (use `random(seed)`), no timers.
- Time in frames; define durations as `seconds * fps` from `useVideoConfig()`.
- Camera = CSS 3D (`perspective`, `translateZ`, `rotateX/Y`) on a wrapper; content stays flat inside.
- Load `remotion-best-practices` (router) before writing Remotion code.

## Performance & rendering
- Keep blur/filter layers few; prefer one blurred copy over per-glyph filters.
- Preview: `npm run dev`. Stills: `npx remotion still <Id> out/x.png --frame=N`. Render: `npx remotion render <Id> out/<Id>.mp4` (h264, yuv420p).
- Never render full videos from hooks or automatically.

## Anti-slop rules
No generic templates, dashboards, slideshows, tutorial overlays, decorative particles, effects without a reference reason, invented APIs, placeholder code, or unverified success claims. Minimal dependencies.

## Verification
Done = `npx tsc --noEmit` passes (hook runs it after each TS edit) + changed frames rendered as stills and inspected + `render-quality-check` skill for any render. Report failures as they are.

## Agents
reference-analyst (analysis only) -> motion-design-director (guideline) -> remotion-engineer (code) -> visual-qa-engineer (QA). Main session orchestrates; run agents in parallel only for independent work.
