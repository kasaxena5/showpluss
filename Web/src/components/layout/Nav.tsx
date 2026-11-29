"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import "@/styles/nav.css";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1201px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <nav
      className="navbar"
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMenuOpen) {
          event.preventDefault();
          setIsMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <Link
        href={ROUTES.home}
        className="navbar-brand"
        onClick={() => setIsMenuOpen(false)}
      >
        <Image
          className="navbar-logo"
          src={ASSETS.brand.symbol}
          alt=""
          width={50}
          height={57}
        />
        <span>Show Pluss Expo</span>
      </Link>
      <button
        ref={toggleRef}
        type="button"
        className="navbar-toggle"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls={menuId}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <ul
        id={menuId}
        className="navbar-links"
        data-open={isMenuOpen}
        onClick={() => setIsMenuOpen(false)}
      >
        <li>
          <Link href={ROUTES.sections.about} className="navbar-link">About Us</Link>
        </li>
        <li>
          <Link href={ROUTES.sections.services} className="navbar-link">Services</Link>
        </li>
        <li>
          <Link href={ROUTES.sections.designProjects} className="navbar-link">Design &amp; Projects</Link>
        </li>
        <li>
          <Link href={ROUTES.sections.travel} className="navbar-link">Travel</Link>
        </li>
        <li>
          <Link href={ROUTES.sections.contact} className="navbar-link">Get in touch</Link>
        </li>
      </ul>
    </nav>
  );
}
