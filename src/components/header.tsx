"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/navigation";
import { personal } from "@/data/personal";

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

function isActiveRoute(pathname: string, href: string) {
  const currentPath = normalizePath(pathname);
  const linkPath = normalizePath(href);
  return linkPath === "/"
    ? currentPath === "/"
    : currentPath === linkPath || currentPath.startsWith(`${linkPath}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [underline, setUnderline] = useState({ x: 0, scaleX: 0 });
  const navRef = useRef<HTMLElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() =>
        setScrolled(window.scrollY > 8),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setOpen(false));
    const update = () => {
      const nav = navRef.current;
      const active = activeLinkRef.current;
      if (!nav || !active) return;
      const navRect = nav.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      setUnderline({
        x: activeRect.left - navRect.left,
        scaleX: navRect.width > 0 ? activeRect.width / navRect.width : 0,
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const nav = navRef.current;
    const root = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const rootOverflow = root.style.overflow;
    const bodyOverflow = body.style.overflow;
    const rootScrollBehavior = root.style.scrollBehavior;
    root.style.overflow = "hidden";
    root.style.scrollBehavior = "auto";
    body.style.overflow = "hidden";

    const focusable = nav?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    focusable?.[0]?.focus({ preventScroll: true });
    window.scrollTo(0, scrollY);

    const preventBackgroundScroll = (event: TouchEvent) => {
      if (!nav?.contains(event.target as Node)) event.preventDefault();
    };
    const preventBackgroundWheel = (event: WheelEvent) => {
      if (!nav?.contains(event.target as Node)) event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });
    window.addEventListener("wheel", preventBackgroundWheel, {
      passive: false,
    });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchmove", preventBackgroundScroll);
      window.removeEventListener("wheel", preventBackgroundWheel);
      root.style.overflow = rootOverflow;
      root.style.scrollBehavior = rootScrollBehavior;
      body.style.overflow = bodyOverflow;
      previous?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="nav-shell">
        <Link className="wordmark" href="/" aria-label="Sachin Gyawali home">
          <span>SG</span>
          <strong>{personal.name}</strong>
        </Link>
        <nav
          id="primary-navigation"
          ref={navRef}
          className={open ? "nav-links nav-open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            const isActive = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
                ref={isActive ? activeLinkRef : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <span
            className="nav-active-line"
            style={{
              transform: `translateX(${underline.x}px) scaleX(${underline.scaleX})`,
            }}
            aria-hidden="true"
          />
        </nav>
        <div className="nav-actions">
          <button
            className="menu-button"
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
