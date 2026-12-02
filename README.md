# Cinematic Code Motion Video

Cinematic motion-graphics video of a futuristic code editor (dark atmosphere, syntax highlighting, typewriter, extreme close-up 3D camera, depth of field, subtle neon bloom). Built with Remotion and produced with Claude Code.

Visual source of truth: `references/references.mp4` (local only, git-ignored).

## Stack
Remotion 4.0.548 · React 19 · TypeScript · CSS 3D · npm. Details: [docs/TECH_STACK.md](docs/TECH_STACK.md).

## Install
Requires Node `^20.19.0 || ^22.13.0 || >=24`.
```console
npm i
```
Put the reference video at `references/references.mp4`.

## Remotion Studio
```console
npm run dev
```

## Render
```console
npx remotion still <CompositionId> out/frame.png --frame=30   # single frame
npx remotion render <CompositionId> out/<CompositionId>.mp4    # full video
npx remotion compositions                                      # list ids
```
Then validate with the `render-quality-check` skill.

## Working with Claude Code
Open Claude Code in this folder. `CLAUDE.md` loads automatically.

Typical flow:
1. "Use the reference-analyst agent to analyze the reference video."
2. "Use the motion-design-director agent to write the motion design guideline."
3. "Use the remotion-engineer agent to build scene 1."
4. "Use the visual-qa-engineer agent to check scene 1."

### Skills (`.agents/skills/`, exposed via `.claude/skills` symlink)
| Skill | Source | Purpose |
|---|---|---|
| remotion-best-practices | Remotion official | Router to all Remotion knowledge |
| remotion-markup | Remotion official | Animation, timing, 3D, effects |
| remotion-render / remotion-studio / remotion-docs | Remotion official | Render, preview, docs lookup |
| remotion-create / remotion-interactivity / remotion-upgrade | Remotion official | New compositions, Studio-editable markup, upgrades |
| cinematic-style-guide | Project | Visual identity + anti-generic rules |
| reference-analysis | Project | Reference video breakdown procedure |
| render-quality-check | Project | QA checklist and export validation |

### Agents (`.claude/agents/`)
reference-analyst, motion-design-director, remotion-engineer, visual-qa-engineer. See [docs/AGENT_ARCHITECTURE.md](docs/AGENT_ARCHITECTURE.md).

### Guardrails (`.claude/settings.json`)
- PostToolUse hook: after editing a `.ts`/`.tsx` file, runs Prettier on it and `tsc --noEmit`; type errors are fed back to Claude. No rendering.
- Deny rules: editing `references/**`, `rm -rf`, `git push --force`, `git reset --hard`, `git clean`.

## Docs
`docs/`: ENVIRONMENT_AUDIT, SKILL_EVALUATION, AGENT_ARCHITECTURE, REFERENCE_ANALYSIS, MOTION_DESIGN_GUIDELINE, VISUAL_QA_GUIDELINE, TECH_STACK, SETUP_REPORT.
