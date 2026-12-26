---
name: editorial-illustrations
description: Create editorial illustrations for UI. Use when a screen needs ornaments, botanicals, storybook art, watercolor, wax seals, glassware, or other painterly or line-art assets.
---

# Editorial illustrations

Use this skill when you create illustration assets for a UI. Follow `ui-stack` for artwork discipline. Follow `verify-polish` for the visual inspection gate.

## Hard ban

Never hand-code an organic, painterly, watercolor, embossed, tactile, or figurative SVG illustration. This ban covers flowers, animals, bows, ribbons, balloons, and wax seals.

## Choose a route

```mermaid
flowchart TD
  need["Need an illustration"] --> kind{"Asset kind"}
  kind -->|"crisp line art"| route1["Route 1 fine-line SVG"]
  kind -->|"painterly or tactile"| route2["Route 2 transparent WebP"]
  route1 --> qa["Contact-sheet visual QA"]
  route2 --> qa
```

| Route | Use for | Output | Size |
| --- | --- | --- | --- |
| 1 | Monochrome ornaments, dividers, crests, French botanical engraving, airy minimal botanical, editorial linocut, warm storybook ink sketch | Fine-line `currentColor` SVG | 10–45 KB |
| 2 | Watercolors, baby or nursery stationery, embossed wax seals, editorial glassware, tactile art | Transparent WebP on light-paper backgrounds | 70–290 KB |

## Route 1 — Fine-line `currentColor` SVG

```mermaid
sequenceDiagram
  participant Agent
  Agent->>Agent: GenerateImage black on white
  Agent->>Agent: Grayscale threshold 50 to 65 percent
  Agent->>Agent: Potrace
  Agent->>Agent: SVGO
```

1. Call `GenerateImage` with pure `#000` art on a `#FFF` field.
2. Convert the image to grayscale.
3. Apply a threshold of 50 to 65 percent.
4. Trace the bitmap with `Potrace`.
5. Optimize the SVG with `SVGO`.
6. Set `fill="currentColor"`.
7. Set a tight `viewBox`.
8. Omit `width` and `height`.
9. Omit a background `<rect>`.

Keep the file at 10 to 45 KB.

## Route 2 — Painterly watercolor and tactile transparent WebP

```mermaid
sequenceDiagram
  participant Agent
  Agent->>Agent: GenerateImage on white
  Agent->>Agent: Clean alpha matte
  Agent->>Agent: Transparent WebP
```

1. Call `GenerateImage` on `#FFF`.
2. Build a clean alpha matte.
3. Export a transparent WebP.
4. Place the asset only on a light-paper background.

Keep the file at 70 to 290 KB.

Never run `vtracer` on a watercolor. That path bloats to 1.2 MB, or it degrades at 614 KB. A crisp WebP stays at 73 to 288 KB.

## Art-direction taste guardrails

| Case | Do this |
| --- | --- |
| Botanicals | Offer a sparse airy twig and a maximalist botanical. Never default to a dense botanical when the layout needs negative space. |
| Baby or character art | Use a warm hand-painted European storybook look. Use a natural sleeping pose or a three-quarter pose. Use closed or gentle eyes. Use soft watercolor washes. Never use a symmetrical coloring-book outline. Never use a stiff 3D plush. |
| Hero objects | Let glassware, a cocktail coupe, or a wax seal dominate. Never add a heavy saturated background wash that competes with the subject. |
| Text over art | Keep a translucent wash or an explicit clean zone. Never let artwork overlap text. |

## Mandatory contact-sheet visual QA

1. Render every asset on its target card background.
2. Render each asset at full scale and at thumbnail scale.
3. Place long localized text beside each asset.
4. Inspect the rendered PNG yourself before you ship.

Done when every asset used the correct route, the taste guardrails passed, and the contact-sheet PNG passed inspection.
