import Image from "next/image";
import {
  BriefcaseBusiness,
  CalendarDays,
  Camera,
  Car,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Flame,
  Home,
  KeyRound,
  MapPin,
  Medal,
  MessageSquare,
  Shield,
  Star,
  Tv,
  Waves,
  Wifi,
} from "lucide-react";
import { amenities, reviews, rooms, similarStays } from "@/constants/listing";
import type { Review } from "@/types/listing";

const amenityIcons = [ChefHat, Wifi, BriefcaseBusiness, Car, Waves, Flame, Medal, Camera, Shield, Shield];

export function ListingDetails() {
  return (
    <div className="listing-left" id="contentLeft">
      <section className="overview">
        <h2>Entire serviced apartment in Candolim, India</h2>
        <p>3 guests · 1 bedroom · 1 bed · 1 bathroom</p>
        <div className="guest-favourite-card">
          <div className="favourite-mark">❦</div>
          <strong>Guest<br />favourite</strong>
          <p>One of the most loved homes on Airbnb, according to guests</p>
          <div>
            <strong>4.95</strong>
            <span>★★★★★</span>
          </div>
          <div>
            <strong>19</strong>
            <span>Reviews</span>
          </div>
        </div>
        <div className="host-mini">
          <Image src="/assets/images/avatars/host.jpeg" alt="" width={46} height={46} />
          <div>
            <strong>Hosted by Mirashya Homes</strong>
            <span>2 years hosting</span>
          </div>
        </div>
      </section>

      <section className="feature-list">
        <Feature icon={<Home />} title="Outdoor entertainment" text="The pool and alfresco dining are great for summer trips." />
        <Feature icon={<Dumbbell />} title="Designed for staying cool" text="Beat the heat with the A/C and ceiling fan." />
        <Feature icon={<KeyRound />} title="Self check-in" text="You can check in with the building staff." />
      </section>

      <section className="description">
        <div className="translate-note">Some info has been automatically translated. <a href="#">Show original</a></div>
        <p>
          🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it’s ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴
        </p>
        <button type="button" className="text-button">Show more <ChevronRight size={16} /></button>
      </section>

      <section className="sleep-section">
        <h2>Where you&apos;ll sleep</h2>
        <div className="sleep-grid">
          <RoomCard image="/assets/images/67c61c6f-6260-4809-9510-0360e58a345d.jpeg" title="Bedroom" text="1 double bed" />
          <RoomCard image="/assets/images/a9831aeb-f441-44f5-a38f-4cf54e3f0fcf.jpeg" title="Living room" text="1 sofa" />
        </div>
      </section>

      <section className="amenities" id="amenities">
        <h2>What this place offers</h2>
        <div className="amenity-grid">
          {amenities.map((amenity, index) => {
            const Icon = amenityIcons[index];
            const unavailable = amenity.includes("alarm");
            return (
              <div className={unavailable ? "amenity unavailable" : "amenity"} key={amenity}>
                <Icon size={22} />
                <span>{amenity}</span>
              </div>
            );
          })}
        </div>
        <button type="button" className="outline-button">Show all 50 amenities</button>
      </section>

      <CalendarSection />
    </div>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="feature">
      <span>{icon}</span>
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

function RoomCard({ image, title, text }: { image: string; title: string; text: string }) {
  return (
    <article className="sleep-card">
      <Image src={image} alt="" width={318} height={212} />
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function CalendarSection() {
  const october = Array.from({ length: 31 }, (_, i) => i + 1);
  const november = Array.from({ length: 30 }, (_, i) => i + 1);
  return (
    <section className="calendar-section">
      <h2>5 nights in Candolim</h2>
      <p>18 Oct 2026 - 23 Oct 2026</p>
      <div className="calendar-wrap">
        <button type="button" aria-label="Previous month" className="month-nav"><ChevronLeft size={18} /></button>
        <Month title="October 2026" days={october} start={4} selected={[18, 23]} />
        <Month title="November 2026" days={november} start={0} disabledFrom={29} />
        <button type="button" aria-label="Next month" className="month-nav right"><ChevronRight size={18} /></button>
      </div>
      <div className="calendar-footer">
        <CalendarDays size={18} />
        <button type="button" className="text-button">Clear dates</button>
      </div>
    </section>
  );
}

function Month({
  title,
  days,
  start,
  selected = [],
  disabledFrom,
}: {
  title: string;
  days: number[];
  start: number;
  selected?: number[];
  disabledFrom?: number;
}) {
  return (
    <div className="month">
      <h3>{title}</h3>
      <div className="weekdays">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
          <span key={`${day}-${index}`}>{day}</span>
        ))}
      </div>
      <div className="days">
        {Array.from({ length: start }).map((_, index) => <span key={`blank-${index}`} />)}
        {days.map((day) => (
          <span
            className={`${selected.includes(day) ? "selected" : ""} ${
              disabledFrom && day >= disabledFrom ? "disabled" : ""
            }`}
            key={day}
          >
            {day}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const categories = [
    ["Cleanliness", "5.0", "sparkles"],
    ["Accuracy", "5.0", "check"],
    ["Check-in", "5.0", "key"],
    ["Communication", "5.0", "message"],
    ["Location", "4.8", "map"],
    ["Value", "4.8", "tag"],
  ];
  const chips = [
    ["comfort.png", "Comfort", "6"],
    ["accuracy.png", "Accuracy", "5"],
    ["hot-tub.png", "Hot tub", "5"],
    ["condition.png", "Condition", "4"],
    ["hospitality.png", "Hospitality", "8"],
    ["cleanliness.png", "Cleanliness", "4"],
    ["amenities.png", "Amenities", "2"],
  ];
  return (
    <section className="reviews-section wide-section" id="reviews">
      <div className="rating-hero">
        <Image src="/assets/images/ui/laurel-left.png" alt="" width={72} height={110} />
        <strong>4.95</strong>
        <Image src="/assets/images/ui/laurel-right.png" alt="" width={72} height={110} />
        <h2>Guest favourite</h2>
        <p>This home is a guest favourite based on ratings, reviews and reliability</p>
        <button type="button" className="text-button">How reviews work</button>
      </div>
      <div className="rating-categories">
        <div className="overall-rating">
          <strong>Overall rating</strong>
          {[5, 4, 3, 2, 1].map((n, i) => (
            <div key={n}><span>{n}</span><b style={{ width: `${100 - i * 18}%` }} /></div>
          ))}
        </div>
        {categories.map(([name, score]) => (
          <div className="rating-category" key={name}>
            <strong>{name}</strong>
            <span>{score}</span>
            <Star size={28} />
          </div>
        ))}
      </div>
      <div className="review-chips" aria-label="Review filters">
        {chips.map(([file, label, count]) => (
          <button type="button" key={label}>
            <Image src={`/assets/images/chips/${file}`} alt="" width={20} height={20} />
            {label} <span>{count}</span>
          </button>
        ))}
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => <ReviewCard key={review.name} review={review} />)}
      </div>
      <button type="button" className="outline-button">Show all 19 reviews</button>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <div className="review-person">
        {review.avatar ? (
          <Image src={review.avatar} alt="" width={42} height={42} />
        ) : (
          <span>{review.initial}</span>
        )}
        <div>
          <strong>{review.name}</strong>
          <small>{review.meta}</small>
        </div>
      </div>
      <div className="stars">★★★★★ <span>· {review.date}</span></div>
      <p>{review.text}</p>
      {review.more ? <button type="button" className="text-button">Show more</button> : null}
    </article>
  );
}

export function LocationSection() {
  return (
    <section className="location-section wide-section" id="location">
      <h2>Where you&apos;ll be</h2>
      <p>Candolim, Goa, India</p>
      <div className="map-box" aria-label="Map showing approximate location">
        <button type="button" aria-label="Search" className="map-search">⌕</button>
        <button type="button" aria-label="Zoom in" className="map-zoom plus">+</button>
        <button type="button" aria-label="Zoom out" className="map-zoom minus">−</button>
        <div className="water" />
        <div className="map-bubble one" />
        <div className="map-bubble two" />
        <div className="home-pin"><Home size={22} /></div>
      </div>
      <p className="fine-print">Exact location will be provided after booking.</p>
      <h3>Neighbourhood highlights</h3>
      <p>Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.</p>
      <button type="button" className="text-button">Show more <ChevronRight size={16} /></button>
    </section>
  );
}

export function HostSection() {
  const coHosts = [
    ["Sharath", "/assets/images/avatars/co1.jpg"],
    ["Aman Dev Pahwa", "/assets/images/avatars/co2.jpg"],
    ["Maria Karen Priyanka", "/assets/images/avatars/co3.jpg"],
    ["Simran", "/assets/images/avatars/rev5.jpeg"],
    ["Pallavi", "/assets/images/avatars/rev1.jpeg"],
    ["Sanyukta", "/assets/images/avatars/rev2.jpeg"],
  ];
  return (
    <section className="host-section wide-section">
      <h2>Meet your host</h2>
      <div className="host-layout">
        <div>
          <div className="host-card">
            <Image src="/assets/images/avatars/host.jpeg" alt="" width={88} height={88} />
            <h3>Mirashya<br />Homes</h3>
            <p>Host</p>
            <div><strong>1,463</strong><span>Reviews</span></div>
            <div><strong>4.68★</strong><span>Rating</span></div>
            <div><strong>2</strong><span>Years hosting</span></div>
          </div>
          <p className="host-fact">♡ Born in the 80s</p>
          <p className="host-fact">◇ Where I went to school: NICMAR GOA</p>
        </div>
        <div className="host-details">
          <h3>Co-Hosts</h3>
          <div className="cohost-grid">
            {coHosts.map(([name, src]) => (
              <div key={name}>
                <Image src={src} alt="" width={34} height={34} />
                <span>{name}</span>
              </div>
            ))}
            <div><span className="initial-avatar">S</span><span>Shruti</span></div>
            <div><span className="initial-avatar blue">A</span><span>Amisha</span></div>
          </div>
          <h3>Host details</h3>
          <p>Response rate: 100%</p>
          <p>Responds within an hour</p>
          <button type="button" className="message-button">Message host</button>
          <p className="payment-note"><Shield size={18} /> To help protect your payment, always use Airbnb to send money and communicate with hosts.</p>
        </div>
      </div>
    </section>
  );
}

export function ThingsToKnow() {
  return (
    <section className="things-section wide-section">
      <h2>Things to know</h2>
      <div className="things-grid">
        <Thing title="Cancellation policy" icon={<CalendarDays />}>
          Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.
          <br /><br />Review this host&apos;s full policy for details.
        </Thing>
        <Thing title="House rules" icon={<KeyRound />}>
          Check-in after 2:00 pm
          <br /><br />Checkout before 11:00 am
          <br /><br />3 guests maximum
        </Thing>
        <Thing title="Safety & property" icon={<Shield />}>
          Carbon monoxide alarm not reported
          <br /><br />Smoke alarm not reported
          <br /><br />Exterior security cameras on property
        </Thing>
      </div>
    </section>
  );
}

function Thing({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="thing">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{children}</p>
      <a href="#">Learn more</a>
    </article>
  );
}

export function NearbyStays() {
  return (
    <section className="nearby-section wide-section">
      <div className="nearby-header">
        <h2>More stays nearby</h2>
        <span>1 / 2</span>
        <button type="button" aria-label="Previous"><ChevronLeft size={18} /></button>
        <button type="button" aria-label="Next"><ChevronRight size={18} /></button>
      </div>
      <div className="nearby-row">
        {similarStays.map((stay) => (
          <article className="nearby-card" key={stay.title}>
            <Image src={stay.image} alt="" width={208} height={208} />
            <h3>{stay.title}</h3>
            <p>{stay.price} <span>★ {stay.rating}</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}
