"use client";

import Image from "next/image";
import { Globe2, Menu, Search } from "lucide-react";
import { AirbnbLogo } from "@/components/common/airbnb-logo";

export function SiteHeader() {
  return (
    <header className="site-header" id="siteHeader">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="site-header-inner">
        <a className="logo-link" href="#" aria-label="Airbnb homepage">
          <AirbnbLogo />
        </a>
        <div className="search-pill" role="search">
          <button type="button" className="search-segment search-place">
            <Image
              src="/assets/images/ui/searchbar-house.png"
              alt=""
              aria-hidden="true"
              width={48}
              height={48}
            />
            Anywhere
          </button>
          <span className="search-divider" />
          <button type="button" className="search-segment">
            Anytime
          </button>
          <span className="search-divider" />
          <button type="button" className="search-segment muted">
            Add guests
          </button>
          <button type="button" className="search-button" aria-label="Search">
            <Search size={14} strokeWidth={4} />
          </button>
        </div>
        <nav className="top-actions" aria-label="Account">
          <a href="#">Become a host</a>
          <button type="button" aria-label="Choose a language and currency">
            <Globe2 size={18} />
          </button>
          <button type="button" aria-label="Main navigation menu">
            <Menu size={18} />
          </button>
        </nav>
      </div>
    </header>
  );
}
