import Image from "next/image";
import { ChevronDown, Flag } from "lucide-react";

export function BookingColumn() {
  return (
    <aside className="booking-column" aria-label="Booking">
      <div className="coupon">
        <Image src="/assets/images/ui/discount.svg" alt="" width={32} height={32} />
        <div>
          <p>Get 10% off your next stay.</p>
          <a href="#">Terms apply</a>
        </div>
        <button type="button">Claim</button>
      </div>
      <div className="booking-card" id="bookingCard">
        <div className="price-line">
          <strong>₹28,499</strong>
          <span>for 5 nights</span>
        </div>
        <div className="date-box">
          <div>
            <span>CHECK-IN</span>
            10/18/2026
          </div>
          <div>
            <span>CHECKOUT</span>
            10/23/2026
          </div>
          <button type="button">
            <span>
              GUESTS
              <b>2 guests</b>
            </span>
            <ChevronDown size={18} />
          </button>
        </div>
        <div className="cancel-pill">Free cancellation before 17 October</div>
        <button type="button" className="reserve-button" id="reserveBtn">
          Reserve
        </button>
        <p>You won&apos;t be charged yet</p>
      </div>
      <a className="report-link" href="#">
        <Flag size={13} />
        Report this listing
      </a>
    </aside>
  );
}
