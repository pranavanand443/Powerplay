"use client";

import { useEffect, useState } from "react";

export function StickyNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 690);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`listing-sticky-nav ${visible ? "is-visible" : ""}`} id="_ZltfzZ">
      <div className="sticky-nav-inner">
        <nav aria-label="Listing sections">
          <a href="#photos">Photos</a>
          <a href="#amenities">Amenities</a>
          <a href="#reviews">Reviews</a>
          <a href="#location">Location</a>
        </nav>
        <div className="sticky-reserve">
          <div>
            <strong>₹28,499</strong> <span>for 5 nights</span>
            <small>★ 4.95 · 19 reviews</small>
          </div>
          <button type="button">Reserve</button>
        </div>
      </div>
    </div>
  );
}
