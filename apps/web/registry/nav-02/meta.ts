import type { RegistryPropRow } from "@/components/registry/registry-modules";

export const props: RegistryPropRow[] = [
  {
    component: "Nav",
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Whether the mobile menu starts open.",
  },
  {
    component: "Nav",
    name: "open",
    type: "boolean",
    defaultValue: "—",
    description:
      "Controls the mobile menu. Leave it unset to let the bar manage itself.",
  },
  {
    component: "Nav",
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "—",
    description: "Called when the mobile menu opens or closes.",
  },
  {
    component: "Nav",
    name: "className",
    type: "string",
    defaultValue: "—",
    description:
      "Classes on the header. Use this for fixed, sticky, or absolute, or to override --nav-surface, --nav-pill, --nav-fg-muted, --nav-fg, --nav-cta-bg, and --nav-cta-fg. Any other header prop is passed through too.",
  },
  {
    component: "NavBrand",
    name: "href",
    type: "string",
    defaultValue: "—",
    description:
      "Where the logo and name go. Pass render to use a different link component.",
  },
  {
    component: "NavTitle",
    name: "children",
    type: "ReactNode",
    defaultValue: "—",
    description: "The name next to the logo.",
  },
  {
    component: "NavLinks",
    name: "children",
    type: "ReactNode",
    defaultValue: "—",
    description:
      "The links. Place them in the bar. They stay inline when there is room, and the same links open in the menu when there is not.",
  },
  {
    component: "NavLink",
    name: "href",
    type: "string",
    defaultValue: "—",
    description:
      "The link target. Pass aria-current for the active page. Clicking it closes the menu.",
  },
  {
    component: "NavGithub",
    name: "href",
    type: "string",
    defaultValue: "—",
    description: "The repository URL.",
  },
  {
    component: "NavGithub",
    name: "stars",
    type: "number | string",
    defaultValue: "—",
    description:
      "The star count beside the GitHub mark. A number uses compact form, so 4600 shows as 4.6k.",
  },
  {
    component: "NavGithub",
    name: "label",
    type: "string",
    defaultValue: "—",
    description:
      "A preformatted star label. When set, it replaces the compact count.",
  },
  {
    component: "NavCta",
    name: "href",
    type: "string",
    defaultValue: "—",
    description: "Where the action goes.",
  },
  {
    component: "NavCta",
    name: "icon",
    type: "ReactNode",
    defaultValue: "—",
    description: "The mark before the action label.",
  },
  {
    component: "NavCta",
    name: "children",
    type: "ReactNode",
    defaultValue: "—",
    description: "The action label.",
  },
  {
    component: "NavMenu",
    name: "className",
    type: "string",
    defaultValue: "—",
    description:
      "The menu button. Place it in the bar. It hides when there is room, and it uses your project's icon set.",
  },
];
