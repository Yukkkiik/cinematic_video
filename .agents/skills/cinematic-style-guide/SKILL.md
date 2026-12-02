---
name: cinematic-style-guide
description: Visual identity and anti-generic rules for the cinematic code-editor motion video - color, typography, lighting, camera, composition. Use whenever designing, implementing or reviewing any scene.
---

# Cinematic style guide

Concrete values live in `docs/MOTION_DESIGN_GUIDELINE.md`; read it. Shot-level truth lives in `docs/REFERENCE_ANALYSIS.md`. When they conflict, the reference wins and the guideline must be updated with a reason.

## Identity
A futuristic code editor filmed like a product macro shot: dark space, glowing syntax, a camera that glides over the code in extreme close-up. The code is the subject. Everything else supports legibility and depth.

## Rules
- Dark base, never pure #000 flat: subtle vignette and depth gradient.
- Color comes from syntax highlighting and neon light, not from decorative shapes.
- One monospace typeface. Code must stay readable in the focus plane in every frame.
- Text appears by typewriter at a steady, believable rate; solid glowing cursor, no blink (reference never blinks).
- Camera: slow, eased moves (push-in, lateral pan, vertical pan) through CSS 3D perspective. No snap cuts unless the reference has them.
- Depth of field separates the focus line from the rest; blur never hits the focus line.
- Bloom and reflection are subtle: removing them should feel like a loss, adding more should feel cheap.

## Never
Dashboard, landing page, slideshow, tutorial overlay, PowerPoint transitions, stock promo templates, random particles, lens flares, glitch spam, rainbow gradients, generic "AI" visuals.

## Effect admission test
Before adding an effect, answer: Which reference shot shows it? What does the frame lose without it? No answer = do not add.
