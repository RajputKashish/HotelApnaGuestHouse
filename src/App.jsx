import { useEffect, useState } from "react";

const SITE_URL = "https://hotelapnaguesthouse.online";

const BUSINESS_INFO = {
  name: "Apna Guest House",
  addressLine: "Dhampur Railway Station Road, Near Bhagwaan Hotel",
  locality: "Dhampur",
  region: "Uttar Pradesh",
  country: "India",
  phone: "+91 7505083923",
  phoneHref: "tel:+917505083923",
  contactPersonName: "Shyam Agarwal",
  secondaryPhone: "+91 9760246253",
  secondaryPhoneHref: "tel:+919760246253",
  ownerName: "Lakshay Agarwal",
  email: "apnaguesthousehotel@gmail.com",
  emailHref: "mailto:apnaguesthousehotel@gmail.com",
  mapsUrl:
    "https://maps.google.com/?q=Dhampur+Railway+Station+Road+Near+Bhagwaan+Hotel",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Dhampur+Railway+Station+Road+Near+Bhagwaan+Hotel&output=embed",
  whatsappUrl:
    "https://wa.me/917505083923?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room",
};

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
  { href: "#location", label: "Location" },
];

const HERO_FACTS = [
  { label: "Rooms", value: "20+" },
  { label: "Support", value: "24/7" },
  { label: "Stay Type", value: "AC / Non-AC" },
  { label: "Booking", value: "Phone / WhatsApp" },
];

const FEATURE_ITEMS = [
  {
    marker: "01",
    title: "Comfortable budget rooms",
    description:
      "Guests can choose from AC and non-AC rooms that are clean, simple, and comfortable for both short stays and longer visits.",
  },
  {
    marker: "02",
    title: "Convenient station-side location",
    description:
      "The property is close to Dhampur Railway Station, local markets, and everyday essentials, which makes arrival and onward travel easier.",
  },
  {
    marker: "03",
    title: "Direct, local booking support",
    description:
      "Travellers can call or message on WhatsApp for availability, directions, and quick booking help without going through a third-party platform.",
  },
];

const HIGHLIGHT_ITEMS = [
  {
    title: "Hotel in Dhampur for family and business stays",
    description:
      "Apna Guest House is designed for guests who want a practical, well-located stay in Dhampur with straightforward service and accessible pricing.",
  },
  {
    title: "AC and non-AC rooms near Dhampur Railway Station",
    description:
      "Room options are suitable for travellers with different budgets, whether they need a quick overnight stop or a reliable place to stay in town.",
  },
  {
    title: "Easy booking by phone, WhatsApp, or direct visit",
    description:
      "Local guests and out-of-town visitors can book directly, ask questions, and get location help without waiting for email confirmations.",
  },
];

const FAQ_ITEMS = [
  {
    question: "How can I book a room at Apna Guest House?",
    answer:
      "You can book directly by calling +91 7505083923 or by sending a WhatsApp message for room availability and pricing.",
  },
  {
    question: "Is the guest house near Dhampur Railway Station?",
    answer:
      "Yes. The property is located on Dhampur Railway Station Road near Bhagwaan Hotel, which makes it convenient for rail travellers.",
  },
  {
    question: "Are AC and non-AC rooms both available?",
    answer:
      "Yes. Guests can choose from AC and non-AC room options depending on comfort needs and budget.",
  },
  {
    question: "Who is this stay best suited for?",
    answer:
      "The guest house works well for families, solo travellers, railway passengers, and business visitors who need a clean place to stay in Dhampur.",
  },
];

const GALLERY_ITEMS = [
  {
    id: "room-03",
    title: "Comfort Room",
    description: "Cozy double room with warm lighting and a restful setup.",
    src: "/gallery/room-03.jpeg",
    width: 576,
    height: 1280,
  },
  {
    id: "room-04",
    title: "Lobby and corridor",
    description: "Welcoming entry area with polished finishes and open movement.",
    src: "/gallery/room-04.jpeg",
    width: 1600,
    height: 1200,
  },
  {
    id: "room-05",
    title: "AC Deluxe Room",
    description: "Air-conditioned room with television and comfortable bedding.",
    src: "/gallery/room-05.jpeg",
    width: 1200,
    height: 1600,
  },
  {
    id: "room-06",
    title: "Modern washroom",
    description: "Clean bathroom space with contemporary fixtures and marble finish.",
    src: "/gallery/room-06.jpeg",
    width: 1200,
    height: 1600,
  },
  {
    id: "room-07",
    title: "Premium AC Room",
    description: "Spacious room layout with AC, seating, and television.",
    src: "/gallery/room-07.jpeg",
    width: 1200,
    height: 1600,
  },
  {
    id: "room-08",
    title: "Standard stay room",
    description: "Well-furnished room suitable for short and extended stays.",
    src: "/gallery/room-08.jpeg",
    width: 1600,
    height: 1200,
  },
  {
    id: "room-01",
    title: "Premium bathroom",
    description: "Detailed interior finish with bright, well-kept amenities.",
    src: "/gallery/room-01.jpeg",
    width: 576,
    height: 1280,
  },
  {
    id: "room-02",
    title: "Attached washroom",
    description: "Private bathroom area maintained for convenience and cleanliness.",
    src: "/gallery/room-02.jpeg",
    width: 576,
    height: 1280,
  },
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Particles() {
  const particles = Array.from({ length: 14 }, (_, index) => ({
    id: index,
    left: `${((index * 7.3) % 12) * 8.2}%`,
    size: `${2 + (index % 3)}px`,
    delay: `${index * 0.55}s`,
    duration: `${8 + (index % 4) * 2}s`,
    drift: `${(index % 5) * 18 - 30}px`,
  }));

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="float-particle"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            "--delay": particle.delay,
            "--duration": particle.duration,
            "--drift": particle.drift,
          }}
        />
      ))}
    </div>
  );
}

function Navbar({ menuOpen, scrolled, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-nav${scrolled ? " site-nav-scrolled" : ""}`}>
        <div className="container site-nav-inner">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              AGH
            </span>
            <span className="brand-copy">
              <strong>Apna Guest House</strong>
              <span>Dhampur, Uttar Pradesh</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <a className="button button-primary nav-cta" href={BUSINESS_INFO.phoneHref}>
              Book Now
            </a>
          </nav>

          <button
            type="button"
            className={`nav-toggle${menuOpen ? " open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div className="mobile-panel" id="mobile-menu">
          <nav aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a key={link.href} className="mobile-link" href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="button button-primary" href={BUSINESS_INFO.phoneHref} onClick={closeMenu}>
              Book Now
            </a>
          </nav>
        </div>
      ) : null}
    </>
  );
}

function HeroSection() {
  return (
    <header id="home" className="hero">
      <img
        className="hero-media"
        src="/hero-home.jpeg"
        alt="Front view of Apna Guest House in Dhampur"
        width="1055"
        height="564"
        fetchPriority="high"
      />
      <div className="hero-overlay" />
      <Particles />

      <div className="container hero-content">
        <p className="eyebrow">Dhampur, Bijnor, Uttar Pradesh</p>
        <h1>Apna Guest House</h1>
        <p className="hero-lede">
          Book a clean and convenient stay with direct phone or WhatsApp support.
          Apna Guest House offers AC and non-AC rooms for families, solo travellers,
          and business guests visiting Dhampur.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href={BUSINESS_INFO.phoneHref}>
            Call to Book
          </a>
          <a
            className="button button-secondary"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a className="button button-secondary" href="#gallery">
            View Rooms
          </a>
        </div>

        <dl className="hero-facts">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section section-dark">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">About the Stay</p>
          <h2>Hotel in Dhampur with direct booking and station-side convenience</h2>
          <p className="section-lede">
            This one-page site now gives Google a clearer view of what Apna Guest House
            offers: a budget-friendly stay in Dhampur with strong local relevance,
            visible service details, and direct ways to contact the property.
          </p>
        </div>

        <div className="content-grid">
          <article className="copy-card reveal">
            <h3>Why travellers search for Apna Guest House</h3>
            <p>
              Apna Guest House serves visitors looking for a practical hotel in Dhampur
              near the railway station. The location works well for overnight rail
              passengers, families visiting the city, and business travellers who need a
              dependable place to stay.
            </p>
            <p>
              The guest house focuses on straightforward hospitality: clean rooms, room
              options across budgets, and quick help over phone or WhatsApp. That makes
              it easier for guests to book directly and for search engines to understand
              the property as a local accommodation business.
            </p>
          </article>

          <aside className="copy-card reveal">
            <h3>What guests can expect</h3>
            <ul className="check-list">
              <li>AC and non-AC room options for different budgets</li>
              <li>Quick access from Dhampur Railway Station Road</li>
              <li>Direct contact by phone, email, and WhatsApp</li>
              <li>Family, solo, and business stay suitability</li>
              <li>Simple local directions through Google Maps</li>
            </ul>
          </aside>
        </div>

        <div className="feature-grid">
          {FEATURE_ITEMS.map((item) => (
            <article key={item.marker} className="feature-card reveal">
              <span className="feature-marker">{item.marker}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Why It Matters for SEO</p>
          <h2>Clearer service content across the page</h2>
          <p className="section-lede">
            The page now uses natural language around the stay type, location, and booking
            journey instead of relying only on metadata. That helps both search engines and
            visitors understand the offer faster.
          </p>
        </div>

        <div className="highlight-grid">
          {HIGHLIGHT_ITEMS.map((item) => (
            <article key={item.title} className="highlight-card reveal">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection({ onSelect }) {
  return (
    <section id="gallery" className="section section-dark">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Rooms and Interiors</p>
          <h2>Gallery of rooms and guest house spaces</h2>
          <p className="section-lede">
            Real property images support trust and local SEO quality better than generic
            stock photos. Each image now has descriptive alt text and dimensions.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card reveal"
              onClick={() => onSelect(item)}
            >
              <img
                src={item.src}
                alt={`${item.title} at Apna Guest House in Dhampur`}
                loading="lazy"
                decoding="async"
                width={item.width}
                height={item.height}
              />
              <span className="gallery-copy">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="gallery-note reveal">
          Need room details or availability? Call{" "}
          <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phone}</a> or message on{" "}
          <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Common Questions</p>
          <h2>Helpful answers for guests and search visibility</h2>
          <p className="section-lede">
            A small FAQ section gives users quick clarity and adds more locally relevant,
            answer-oriented content for Google to understand.
          </p>
        </div>

        <div className="faq-grid">
          {FAQ_ITEMS.map((item) => (
            <article key={item.question} className="faq-card reveal">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="section section-dark">
      <div className="container">
        <div className="section-header reveal">
          <p className="eyebrow">Contact and Directions</p>
          <h2>Reach the guest house quickly</h2>
          <p className="section-lede">
            Consistent contact and address details help both guests and Google connect this
            website with the real-world business location.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-stack">
            <article className="contact-card reveal">
              <h3>Apna Guest House</h3>
              <address>
                {BUSINESS_INFO.addressLine}
                <br />
                {BUSINESS_INFO.locality}, {BUSINESS_INFO.region}, {BUSINESS_INFO.country}
              </address>

              <ul className="contact-list">
                <li>
                  <strong>Guest House phone</strong>
                  <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phone}</a>
                </li>
                <li>
                  <strong>Contact person</strong>
                  <span>
                    {BUSINESS_INFO.contactPersonName}:{" "}
                    <a href={BUSINESS_INFO.secondaryPhoneHref}>{BUSINESS_INFO.secondaryPhone}</a>
                  </span>
                </li>
                <li>
                  <strong>Owner</strong>
                  <span>{BUSINESS_INFO.ownerName}</span>
                </li>
                <li>
                  <strong>Email</strong>
                  <a href={BUSINESS_INFO.emailHref}>{BUSINESS_INFO.email}</a>
                </li>
                <li>
                  <strong>Check-in / Check-out</strong>
                  <span>12:00 noon / 11:00 AM</span>
                </li>
              </ul>

              <div className="contact-actions">
                <a className="button button-primary" href={BUSINESS_INFO.phoneHref}>
                  Call Now
                </a>
                <a
                  className="button button-whatsapp"
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message on WhatsApp
                </a>
                <a
                  className="button button-secondary"
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </div>
            </article>

            <article className="contact-card reveal">
              <h3>Best for these visits</h3>
              <ul className="check-list">
                <li>Railway travellers looking for a nearby stay in Dhampur</li>
                <li>Families visiting relatives or local events in town</li>
                <li>Business guests who need direct booking and simple logistics</li>
                <li>Visitors comparing budget hotels and guest houses in the area</li>
              </ul>
            </article>
          </div>

          <div className="map-frame reveal">
            <iframe
              src={BUSINESS_INFO.mapsEmbedUrl}
              title="Map showing Apna Guest House location in Dhampur"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h2>Apna Guest House</h2>
          <p>
            A locally focused stay website for travellers searching for a hotel in Dhampur
            near the railway station, with direct booking and location details.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer-links">
            <li>
              <a href={BUSINESS_INFO.phoneHref}>Guest House: {BUSINESS_INFO.phone}</a>
            </li>
            <li>
              <a href={BUSINESS_INFO.secondaryPhoneHref}>
                {BUSINESS_INFO.contactPersonName}: {BUSINESS_INFO.secondaryPhone}
              </a>
            </li>
            <li>
              <a href={BUSINESS_INFO.emailHref}>{BUSINESS_INFO.email}</a>
            </li>
            <li>{BUSINESS_INFO.ownerName}</li>
            <li>
              <a href={BUSINESS_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
                Open on Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-note">
        <span>{SITE_URL}</span>
        <span>{year} Apna Guest House. All rights reserved.</span>
      </div>
    </footer>
  );
}

function ImageModal({ item, onClose }) {
  if (!item) {
    return null;
  }

  return (
    <div className="modal-wrap" onClick={onClose}>
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} image preview`}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="Close image preview" onClick={onClose}>
          x
        </button>
        <img src={item.src} alt={`${item.title} at Apna Guest House in Dhampur`} />
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lockBody = menuOpen || Boolean(selectedImage);
    document.body.classList.toggle("menu-open", lockBody);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen, selectedImage]);

  useEffect(() => {
    if (!selectedImage) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <div className="site-shell">
      <Navbar menuOpen={menuOpen} scrolled={navScrolled} setMenuOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <GallerySection onSelect={setSelectedImage} />
        <FAQSection />
        <LocationSection />
      </main>
      <Footer />
      <ImageModal item={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
}
