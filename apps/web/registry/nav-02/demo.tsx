import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RegistryDemoProps } from "@/components/registry/registry-modules";
import {
  Nav,
  NavBrand,
  NavCta,
  NavGithub,
  NavLink,
  NavLinks,
  NavMenu,
  NavTitle,
} from "./nav";

const links = [
  { href: "#overview", label: "Overview" },
  { href: "#work", label: "Work" },
  { href: "#notes", label: "Notes" },
  { href: "#studio", label: "Studio" },
  { href: "#journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
];

const sections = [
  {
    id: "overview",
    title: "Overview",
    body: "The bar floats as a pill. Scroll, and the surface picks up a light shadow.",
  },
  {
    id: "work",
    title: "Work",
    body: "Links sit in the middle. The current page uses brighter type.",
  },
  {
    id: "notes",
    title: "Notes",
    body: "GitHub keeps its own pill. A number becomes a compact count, such as 4.6k.",
  },
  {
    id: "studio",
    title: "Studio",
    body: "The last control is the high-contrast action. You choose the label and the icon.",
  },
  {
    id: "journal",
    title: "Journal",
    body: "Shrink the window and the links move into the menu. The action stays in the bar.",
  },
  {
    id: "contact",
    title: "Contact",
    body: "Escape closes the menu and returns focus to the menu button.",
  },
];

export function RegistryDemo({ variant = "page" }: RegistryDemoProps) {
  const page = variant === "page";

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-muted/40 [transform:translateZ(0)]",
        page ? "h-[40rem] rounded-xl border border-border" : "h-72",
      )}
    >
      <div className="h-full overflow-y-auto overscroll-contain [overflow-anchor:none]">
        <div className="h-28 shrink-0" aria-hidden="true" />
        <div className="mx-auto flex max-w-3xl flex-col gap-16 px-6 pb-24">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h3 className="mb-3 text-lg font-semibold text-foreground">
                {section.title}
              </h3>
              <p className="max-w-xl text-sm leading-6 text-muted-foreground">
                {section.body}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <div className="h-3 w-2/3 rounded-full bg-foreground/10" />
                <div className="h-3 w-1/2 rounded-full bg-foreground/10" />
                <div className="mt-2 h-24 rounded-xl bg-background/80" />
              </div>
            </section>
          ))}
        </div>
      </div>
      <Nav>
        <NavBrand href="#overview" onClick={(event) => event.preventDefault()}>
          <img
            src="/assets/logo/orange-1200x1200.svg"
            alt=""
            className="size-7"
          />
          <NavTitle>ACME</NavTitle>
        </NavBrand>
        <NavMenu />
        <NavLinks>
          {links.map((link, index) => (
            <NavLink
              key={link.href}
              href={link.href}
              aria-current={index === 0 ? "page" : undefined}
              onClick={(event) => event.preventDefault()}
            >
              {link.label}
            </NavLink>
          ))}
        </NavLinks>
        <NavGithub
          href="https://github.com/rtcs-dev/blog"
          stars={4600}
          target="_blank"
          rel="noreferrer"
        />
        <NavCta
          href="#contact"
          icon={<Download aria-hidden="true" />}
          onClick={(event) => event.preventDefault()}
        >
          Get the app
        </NavCta>
      </Nav>
    </div>
  );
}
