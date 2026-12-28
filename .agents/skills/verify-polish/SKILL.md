---
name: verify-polish
description: Polish step in the verify phase, before ship. Use when a change has UI and the next step is the pull request. Run break-ui, fix-layout-shift, mobile-native, review-animations, and emil-design-eng in that order. Enforce the adversarial UI stress-test and the visual inspection gate before any UI work, mockup, or screenshot is delivered.
---

# Polish

In an Effect or modulith repo, run this after `verify-module-fsm`. In every repo, run this before `ship-pr-evidence`. Skip it when the change has no UI, no mockup, and no screenshot. Say that in the pull request.

The product's motion tokens and interaction spec win when a skill disagrees. In a private repo, that spec is the Emil Kowalski skills in `.cursor/skills/` until the product defines its own tokens. Apply the product value. List each conflict in the pull request.

```mermaid
sequenceDiagram
  participant Agent
  Agent->>Agent: verify-module-fsm
  Agent->>Agent: break-ui
  Agent->>Agent: fix-layout-shift
  Agent->>Agent: mobile-native
  Agent->>Agent: review-animations
  Agent->>Agent: emil-design-eng
  Agent->>Agent: visual inspection gate
  Agent->>Agent: ship-pr-evidence
```

Verify the module, then polish, then inspect every output image, then ship. Apply each skill's fixes before the next skill starts.

| Order | Skill | Job |
| --- | --- | --- |
| 1 | `break-ui` | Worst-case data, the adversarial UI stress-test, then the fixes you apply |
| 2 | `fix-layout-shift` | Layout shift on load and after a click |
| 3 | `mobile-native` | Phone input, safe area, and sticky hover |
| 4 | `review-animations` | Motion against the craft bar |
| 5 | `emil-design-eng` | Press, delay, alignment, and the remaining details |

## Adversarial UI Stress-Test

This rule sits with `break-ui`. It wins over a short happy-path fixture.

Never verify a UI using only short, naive happy-path fixture data. Before calling any UI work verified, try to break layouts with adversarial realistic edge cases.

| Check | Do this |
| --- | --- |
| Long names, double surnames, and long localized strings | Require zero mid-word breaks. Never split a word across lines, for example `petre-cere`. Verify wrapping and truncation for long names, double surnames, and diacritics. Check overflow in columns, cards, headers, and pills. |
| Text-over-art legibility | Verify that artwork never obscures or collides with text. Enforce a translucent background wash or an explicit safe zone around typography. |
| Large lists and datasets | Verify pagination, scroll containers, sticky footers and headers, and zero broken infinite scroll or clipped CTAs. |
| Narrow mobile and desktop viewports | Verify `375×812` and `390×844`, and desktop `1280×800`. |
| Boundary states | Verify empty, single-item, and max-length states. |

`break-ui` still runs its worst-case catalog. Call the UI verified only after these six checks pass.

## Pre-delivery Visual Inspection Gate

This gate covers a visual proposal, a mockup, a pull request screenshot, and final UI code.

Never deliver a rendered PNG, mockup, or screenshot from a subagent or script until you inspect every output image yourself.

Reject low-taste art, broken wrapping, a legibility collision, or UI noise before the user sees the image.

On a framed illustration, card, or pill, inspect a zoomed crop. Confirm the subject stays inside the frame and sits on center. Reject a clipped subject or an off-center subject.

When you remove a cluttered badge, pill, or label, delete that element. Leave the space empty. Do not put another label in its place.

## Local overrides (win over upstream)

`review-animations` is the only animation skill. These rules win over that skill.

| Rule | Bound |
| --- | --- |
| Hover scale | 1 to 2 percent (`scale(1.02)`). Duration 100 to 150ms. |
| Tens-per-day hover | A 200ms hover is a finding. |
| Arrow-key list navigation | No animation. |
| Selection highlight | Instant when it tracks a cursor or a key. |
| Strong ease-out | `--ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1)`. |
| Button-press easing | `--ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94)`. |
| Drawer height easing | `--ease-drawer-height: cubic-bezier(0.25, 1, 0.5, 1)`. |
| Press with hover | A hovered control also uses press `scale(0.97)`. |
| UI spring | `{ type: "spring", duration: 0.3, bounce: 0 }`. Bounce stays 0 unless the motion is a drag or playful on purpose. |
| Bounce when it is intentional | Smaller elements use more: idle 0.5, timer-ring 0.35, timer-idle 0.3. |
| 1:1 gesture | `useMotionValue`, not a spring. |
| Over 300ms | Only for size, distance, or a steep curve (`cubic-bezier(0.32, 0.72, 0, 1)`). A weak curve is shorter. An exit is shorter than the entry. |
| Small floating drawer | About 270ms. |
| Crossfade duration | 0.15s to 0.27s, scaled by `delta / 500`. |
| Entrance scale | `scale(0.9)` to `scale(0.95)`. A nav menu uses `scale(0.98)`. |
| Hover lift | Move an inner element, not the hovered element. |
| Animated properties | `transform` and `opacity` only. `height` and `clip-path` need `position: absolute` or very few children. |
| Motion shorthands | `x`, `y`, and `scale` stay off the GPU. Use the full `transform` string. |
| Frame budget | 16.7ms. Add `will-change` only after dropped frames. Do not drive a frame from React state. |
| Animated blur | 2 to 5px. |
| Layout radius | Inline pixels. |
| `AnimatePresence` | The child has a `key`. |
| SVG origin | `transform-box: fill-box`. Set a Motion origin in `initial`. |
| Radix popover origin | `--radix-popover-content-transform-origin`. |
| Tap target | At least 44 by 44px. |
| Reduced motion | Decorative motion is off. A loop pauses on a hero frame (`animation-delay: -0.4s`). `scroll-behavior: smooth` only under `prefers-reduced-motion: no-preference`. |
| One component | One duration. Exit direction matches entry. Forward is left. Back is right. |
| Changing digits | `font-variant-numeric: tabular-nums`. |
| Dates and times in editorial serif type | `font-variant-numeric: lining-nums tabular-nums`. |

Done when the five skills have run in this order, the adversarial UI stress-test has passed, the visual inspection gate has passed, these overrides have won over `review-animations`, and every remaining conflict is in the pull request. A change with no UI, no mockup, and no screenshot skips this skill and says so.
