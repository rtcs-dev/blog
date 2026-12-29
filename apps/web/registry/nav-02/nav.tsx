"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconPlaceholder } from "@/components/icon-placeholder";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { useNavScrolled } from "@/hooks/use-nav-scrolled";

type NavContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  menuId: string;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  panelNode: HTMLDivElement | null;
  setPanelNode: (node: HTMLDivElement | null) => void;
  scrolled: boolean;
};

const NavContext = createContext<NavContextValue | null>(null);

function useNav() {
  const context = useContext(NavContext);
  if (!context) {
    throw new Error("useNav must be used within Nav.");
  }
  return context;
}

function formatStarCount(stars: number | string) {
  if (typeof stars === "string") return stars;
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1,
  })
    .format(stars)
    .replace(/[KMBT]$/, (unit) => unit.toLowerCase());
}

function GithubMark({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.486 2 12.021c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.221-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.847-2.337 4.695-4.566 4.943.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.021C22 6.486 17.523 2 12 2Z" />
    </svg>
  );
}

function Nav({
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  className,
  children,
  ...props
}: ComponentProps<"header"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;
  const rootRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const [panelNode, setPanelNode] = useState<HTMLDivElement | null>(null);
  const scrolled = useNavScrolled(rootRef);

  const setOpen = useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (!root || !(event.target instanceof Node)) return;
      if (!root.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, setOpen]);

  return (
    <NavContext.Provider
      value={{
        open,
        setOpen,
        menuId,
        menuButtonRef,
        panelNode,
        setPanelNode,
        scrolled,
      }}
    >
      <header
        {...props}
        ref={rootRef}
        data-slot="nav"
        data-state={open ? "open" : "closed"}
        data-scrolled={scrolled ? "true" : "false"}
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-30 w-full px-3 pt-3 [--nav-border:#E5E5E5] [--nav-cta-bg:#171717] [--nav-cta-fg:#FAFAFA] [--nav-fg:#111111] [--nav-fg-muted:#6B6B6B] [--nav-pill:#E4E4E4] [--nav-surface:#F2F2F2] dark:[--nav-border:#2E2E2E] dark:[--nav-cta-bg:#EDEDED] dark:[--nav-cta-fg:#111111] dark:[--nav-fg:#FFFFFF] dark:[--nav-fg-muted:#BBBBBB] dark:[--nav-pill:#323232] dark:[--nav-surface:#222222]",
          className,
        )}
      >
        <nav
          data-slot="nav-bar"
          aria-label="Primary"
          className="@container pointer-events-auto mx-auto w-full max-w-6xl"
        >
          <div
            data-slot="nav-surface"
            className={cn(
              "rounded-full border border-[var(--nav-border)] bg-[var(--nav-surface)] shadow-[inset_0_1px_0_0_rgb(255_255_255_/_0.08)] backdrop-blur-xl transition-[box-shadow,background-color] duration-200 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none",
              scrolled && "shadow-lg shadow-black/10",
            )}
          >
            <div className="relative flex items-center gap-2 px-2 py-1.5 @3xl:gap-3 @3xl:px-3">
              {children}
            </div>
          </div>
        </nav>
      </header>
    </NavContext.Provider>
  );
}

function NavBrand({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a"> & ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "data-slot": "nav-brand",
        className: cn(
          "order-1 flex min-w-0 shrink-0 items-center gap-2 rounded-full px-2 py-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          className,
        ),
      } as ComponentProps<"a">,
      props,
    ),
  });
}

function NavTitle({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="nav-title"
      className={cn(
        "truncate text-[15px] font-semibold leading-none tracking-tight text-[var(--nav-fg)]",
        className,
      )}
      {...props}
    />
  );
}

function NavMenu({ className, onClick, ...props }: ComponentProps<"button">) {
  const { open, setOpen, menuId, menuButtonRef } = useNav();

  return (
    <button
      type="button"
      data-slot="nav-menu"
      aria-expanded={open}
      aria-controls={menuId}
      aria-label={open ? "Close menu" : "Open menu"}
      {...props}
      ref={menuButtonRef}
      className={cn(
        "relative order-5 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--nav-fg)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 @3xl:hidden",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        setOpen(!open);
      }}
    >
      <span
        className={cn(
          "grid size-5 place-items-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none [&_svg]:size-5",
          open
            ? "scale-0 rotate-180 opacity-0 motion-reduce:scale-100 motion-reduce:rotate-0"
            : "scale-100 rotate-0 opacity-100",
        )}
      >
        <IconPlaceholder
          lucide="MenuIcon"
          tabler="IconMenu2"
          hugeicons="Menu01Icon"
          phosphor="ListIcon"
          remixicon="RiMenuLine"
          aria-hidden="true"
        />
      </span>
      <span
        className={cn(
          "absolute inset-0 m-auto grid size-5 place-items-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none [&_svg]:size-5",
          open
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-180 scale-0 opacity-0 motion-reduce:rotate-0 motion-reduce:scale-100",
        )}
      >
        <IconPlaceholder
          lucide="XIcon"
          tabler="IconX"
          hugeicons="Cancel01Icon"
          phosphor="XIcon"
          remixicon="RiCloseLine"
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

function NavLinks({ className, children, ...props }: ComponentProps<"ul">) {
  const { open, menuId, setPanelNode } = useNav();

  return (
    <>
      <ul
        data-slot="nav-links"
        data-placement="desktop"
        className={cn(
          "group/links order-2 hidden min-w-0 flex-1 items-center justify-center gap-4 @3xl:flex",
          className,
        )}
        {...props}
      >
        {children}
      </ul>
      <div
        id={menuId}
        ref={setPanelNode}
        data-slot="nav-panel"
        className={cn(
          "absolute inset-x-0 top-[calc(100%+0.5rem)] z-10 max-h-[min(24rem,calc(100dvh-6rem))] origin-top overflow-y-auto rounded-3xl border border-[var(--nav-border)] bg-[var(--nav-surface)] p-3 shadow-lg shadow-black/10 @3xl:hidden",
          open
            ? "flex flex-col gap-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150"
            : "hidden",
        )}
      >
        <ul
          data-slot="nav-links"
          data-placement="mobile"
          className={cn("group/links flex flex-col gap-1", className)}
        >
          {children}
        </ul>
      </div>
    </>
  );
}

function NavLink({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a"> & ComponentProps<"a">) {
  const { setOpen } = useNav();

  return (
    <li data-slot="nav-item" className="min-w-0">
      {useRender({
        defaultTagName: "a",
        render,
        props: mergeProps<"a">(
          {
            "data-slot": "nav-link",
            className: cn(
              "block truncate rounded-full px-2 py-1.5 text-[15px] whitespace-nowrap text-[var(--nav-fg-muted)] transition-colors duration-150 ease-out outline-none hover:text-[var(--nav-fg)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-[current=page]:bg-[var(--nav-pill)] aria-[current=page]:text-[var(--nav-fg)] dark:aria-[current=page]:bg-transparent group-data-[placement=mobile]/links:px-3 group-data-[placement=mobile]/links:py-2 group-data-[placement=mobile]/links:text-base",
              className,
            ),
            onClick: () => {
              setOpen(false);
            },
          } as ComponentProps<"a">,
          props,
        ),
      })}
    </li>
  );
}

function NavGithubLink({
  stars,
  label,
  className,
  render,
  children,
  placement,
  ...props
}: useRender.ComponentProps<"a"> &
  ComponentProps<"a"> & {
    stars: number | string;
    label?: string | undefined;
    placement: "desktop" | "mobile";
  }) {
  const { setOpen } = useNav();
  const starLabel = label ?? formatStarCount(stars);
  const content = children ?? (
    <>
      <GithubMark />
      <span className="tabular-nums">{starLabel}</span>
    </>
  );

  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "data-slot": "nav-github",
        "data-placement": placement,
        "aria-label": `GitHub, ${starLabel} stars`,
        className: cn(
          "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[var(--nav-pill)] px-3 text-[15px] font-medium whitespace-nowrap text-[var(--nav-fg)] outline-none transition-colors duration-150 ease-out hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-4",
          placement === "desktop" && "order-3 hidden @3xl:inline-flex",
          placement === "mobile" && "w-full justify-center @3xl:hidden",
          className,
        ),
        onClick: () => {
          setOpen(false);
        },
        children: content,
      } as ComponentProps<"a">,
      props,
    ),
  });
}

function NavGithub({
  stars,
  label,
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"a"> &
  ComponentProps<"a"> & {
    stars: number | string;
    label?: string | undefined;
  }) {
  const { open, panelNode } = useNav();

  return (
    <>
      <NavGithubLink
        stars={stars}
        label={label}
        className={className}
        render={render}
        placement="desktop"
        {...props}
      >
        {children}
      </NavGithubLink>
      {open && panelNode
        ? createPortal(
            <NavGithubLink
              stars={stars}
              label={label}
              className={className}
              render={render}
              placement="mobile"
              {...props}
            >
              {children}
            </NavGithubLink>,
            panelNode,
          )
        : null}
    </>
  );
}

function NavCta({
  className,
  icon,
  children,
  render,
  ...props
}: useRender.ComponentProps<"a"> &
  ComponentProps<"a"> & {
    icon?: ReactNode;
  }) {
  const { setOpen } = useNav();

  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "data-slot": "nav-cta",
        className: cn(
          "order-4 ml-auto inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[var(--nav-cta-bg)] px-3 text-[15px] font-medium whitespace-nowrap text-[var(--nav-cta-fg)] outline-none transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 @3xl:ml-0 [&_svg]:size-4",
          className,
        ),
        onClick: () => {
          setOpen(false);
        },
        children: (
          <>
            {icon}
            {children}
          </>
        ),
      } as ComponentProps<"a">,
      props,
    ),
  });
}

export {
  Nav,
  NavBrand,
  NavCta,
  NavGithub,
  NavLink,
  NavLinks,
  NavMenu,
  NavTitle,
  useNav,
};
