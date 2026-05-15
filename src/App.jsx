import { useState, useEffect, useRef } from "react";

/* ─── GLOBAL STYLES ─── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap');
    *{margin:0;padding:0;box-sizing:border-box;}
    :root{
      --gold:#C9A84C;--gold-light:#E8C97A;--gold-dark:#8B6914;
      --black:#06060A;--dark:#0F0F14;--card:#14141A;
      --warm:#F5F0E8;--muted:#888;--border:rgba(201,168,76,0.18);
    }
    html{scroll-behavior:smooth;}
    body{background:var(--black);color:var(--warm);overflow-x:hidden;}
    ::selection{background:var(--gold);color:#000;}
    ::-webkit-scrollbar{width:6px;}
    ::-webkit-scrollbar-track{background:var(--black);}
    ::-webkit-scrollbar-thumb{background:var(--gold-dark);border-radius:3px;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes particleRise{0%{transform:translateY(0) translateX(0) scale(0.5);opacity:0}10%{opacity:0.8}90%{opacity:0.2}100%{transform:translateY(-90vh) translateX(var(--dx,30px)) scale(0.2);opacity:0}}
    @keyframes rotateArrow{0%,100%{transform:translateY(0)}50%{transform:translateY(8px)}}
    @keyframes scaleIn{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
    .f-cormorant{font-family:'Cormorant Garamond',serif;}
    .f-mont{font-family:'Montserrat',sans-serif;}
    .reveal{opacity:0;transform:translateY(28px);transition:opacity 0.7s ease,transform 0.7s ease;}
    .reveal.visible{opacity:1;transform:none;}
    .btn-gold{display:inline-block;background:linear-gradient(135deg,var(--gold) 0%,#A8832A 100%);color:#000;border:none;padding:15px 36px;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;cursor:pointer;transition:all 0.35s cubic-bezier(0.25,0.46,0.45,0.94);text-decoration:none;}
    .btn-gold:hover{transform:translateY(-3px);box-shadow:0 10px 40px rgba(201,168,76,0.45);}
    .btn-ghost{display:inline-block;background:transparent;color:var(--warm);border:1px solid rgba(245,240,232,0.35);padding:15px 36px;font-family:'Montserrat',sans-serif;font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;cursor:pointer;transition:all 0.35s ease;text-decoration:none;}
    .btn-ghost:hover{border-color:var(--gold);color:var(--gold);}
    .nav-link{color:rgba(245,240,232,0.65);text-decoration:none;font-family:'Montserrat',sans-serif;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;position:relative;transition:color 0.3s;cursor:pointer;background:none;border:none;padding:0;}
    .nav-link::after{content:'';position:absolute;bottom:-5px;left:0;width:0;height:1px;background:var(--gold);transition:width 0.3s;}
    .nav-link:hover{color:var(--gold);}
    .nav-link:hover::after{width:100%;}
    .gallery-card{overflow:hidden;cursor:pointer;position:relative;background:var(--card);border:1px solid var(--border);}
    .gallery-card img{width:100%;height:100%;object-fit:cover;transition:transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),filter 0.5s;}
    .gallery-card:hover img{transform:scale(1.07);filter:brightness(0.72);}
    .gallery-overlay{position:absolute;inset:0;background:linear-gradient(to top,rgba(6,6,10,0.96) 0%,rgba(6,6,10,0.15) 55%,transparent 100%);opacity:0;transition:opacity 0.4s ease;display:flex;flex-direction:column;justify-content:flex-end;padding:22px;}
    .gallery-card:hover .gallery-overlay{opacity:1;}
    .feature-card{background:rgba(201,168,76,0.025);border:1px solid var(--border);padding:44px 36px;transition:all 0.45s cubic-bezier(0.25,0.46,0.45,0.94);position:relative;overflow:hidden;}
    .feature-card::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:scaleX(0);transition:transform 0.5s ease;}
    .feature-card:hover{background:rgba(201,168,76,0.05);transform:translateY(-6px);box-shadow:0 24px 64px rgba(0,0,0,0.6);}
    .feature-card:hover::after{transform:scaleX(1);}
    .modal-wrap{position:fixed;inset:0;background:rgba(6,6,10,0.97);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.25s ease;}
    .modal-content{max-width:90vw;max-height:90vh;animation:scaleIn 0.3s ease;display:flex;flex-direction:column;}
    .modal-content img{max-width:100%;max-height:78vh;object-fit:contain;border:1px solid var(--border);}
    .modal-close{position:absolute;top:20px;right:24px;background:none;border:1px solid var(--border);color:var(--warm);width:42px;height:42px;cursor:pointer;font-size:20px;display:flex;align-items:center;justify-content:center;transition:all 0.3s;z-index:10000;}
    .modal-close:hover{background:var(--gold);color:#000;border-color:var(--gold);}
    .float-particle{position:absolute;width:3px;height:3px;background:var(--gold);border-radius:50%;animation:particleRise linear infinite;opacity:0;}
    .section-label{font-family:'Montserrat',sans-serif;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:var(--gold);margin-bottom:12px;display:block;}
    .gold-line{width:60px;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin:20px auto;}
    .contact-card{background:var(--card);border:1px solid var(--border);padding:36px;transition:border-color 0.3s;}
    .contact-card:hover{border-color:rgba(201,168,76,0.4);}
    .whatsapp-btn{display:inline-flex;align-items:center;gap:10px;background:#25D366;color:#fff;border:none;padding:14px 28px;font-family:'Montserrat',sans-serif;font-size:12px;font-weight:600;letter-spacing:1.5px;cursor:pointer;transition:all 0.3s;text-transform:uppercase;text-decoration:none;justify-content:center;}
    .whatsapp-btn:hover{background:#1da851;transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,211,102,0.35);}
    .mobile-menu{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(6,6,10,0.99);z-index:998;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:36px;animation:fadeIn 0.2s ease;}
    .mobile-nav-link{font-family:'Montserrat',sans-serif;font-size:13px;letter-spacing:4px;text-transform:uppercase;color:var(--warm);cursor:pointer;background:none;border:none;padding:8px;transition:color 0.3s;}
    .mobile-nav-link:hover{color:var(--gold);}
    .hamburger span{display:block;width:24px;height:1.5px;background:var(--warm);margin:5px 0;transition:all 0.3s;}
    .hamburger.open span:nth-child(1){transform:translateY(6.5px) rotate(45deg);}
    .hamburger.open span:nth-child(2){opacity:0;}
    .hamburger.open span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg);}
    @media(max-width:768px){
      .hero-title{font-size:clamp(2.2rem,9vw,3.5rem) !important;}
      .gallery-masonry{grid-template-columns:1fr !important;}
      .gallery-masonry>div:last-child{margin-top:0 !important;}
      .features-grid{grid-template-columns:1fr !important;}
      .contact-grid{grid-template-columns:1fr !important;}
      .footer-grid{grid-template-columns:1fr !important;gap:36px !important;}
      .cta-btns{flex-direction:column;align-items:center;}
      .cta-btns button,.cta-btns a{width:220px;text-align:center;}
      .desktop-nav{display:none !important;}
      #hamburger{display:block !important;}
    }
    @media(min-width:2000px){
      .container-xl{max-width:1600px !important;}
      .hero-title{font-size:7rem !important;}
    }
  `}</style>
);

/* ─── SCROLL REVEAL ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─── FLOATING GOLD PARTICLES ─── */
function Particles() {
  const pts = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: (Math.sin(i * 137.508) * 50 + 50).toFixed(1) + "%",
    delay: (i * 0.75).toFixed(1) + "s",
    duration: (7 + (i % 5) * 2).toFixed(1) + "s",
    dx: ((i % 7) * 14 - 42) + "px",
    size: (1.5 + (i % 3) * 0.8).toFixed(1) + "px",
  }));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {pts.map(p => (
        <div key={p.id} className="float-particle" style={{
          left: p.left, bottom: "8%", width: p.size, height: p.size,
          animationDelay: p.delay, animationDuration: p.duration, "--dx": p.dx,
        }} />
      ))}
    </div>
  );
}

/* ─── GALLERY DATA (real hotel photos) ─── */
const GALLERY_ITEMS = [
  { id: 0, title: 'Comfort Room', desc: 'Cozy room with double bed and ambient lighting', img: "/gallery/room-03.jpeg", h: 320 },
  { id: 1, title: 'Grand Corridor', desc: 'Chandelier-lit lobby with glass staircase railing', img: "/gallery/room-04.jpeg", h: 300 },
  { id: 2, title: 'AC Deluxe Room', desc: 'Air-conditioned room with Smart TV and blue LED ceiling', img: "/gallery/room-05.jpeg", h: 340 },
  { id: 3, title: 'Luxury Washroom', desc: 'Marble-clad washroom with modern fixtures', img: "/gallery/room-06.jpeg", h: 310 },
  { id: 4, title: 'AC Premium Room', desc: 'Spacious AC room with Smart TV and ceiling fan', img: "/gallery/room-07.jpeg", h: 330 },
  { id: 5, title: 'Standard AC Room', desc: 'Well-furnished room with AC, TV, and seating', img: "/gallery/room-08.jpeg", h: 290 },
  { id: 6, title: 'Premium Bathroom', desc: 'Marble finish with designer ceiling lights', img: "/gallery/room-01.jpeg", h: 360 },
  { id: 7, title: 'Attached Bathroom', desc: 'Clean modern washroom with shower area', img: "/gallery/room-02.jpeg", h: 340 },
];

const HERO_BACKGROUND = "/hero-home.jpeg";

/* ─── NAVBAR ─── */
function Navbar({ scrolled, menuOpen, setMenuOpen, scrollTo, homeRef, galleryRef, locationRef }) {
  return (
    <>
      <nav style={{
        position: "sticky", top: 0, zIndex: 500, height: 72, display: "flex",
        alignItems: "center", justifyContent: "space-between", padding: "0 clamp(16px,4vw,48px)",
        backdropFilter: scrolled ? "blur(24px)" : "none", WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
        background: scrolled ? "rgba(6,6,10,0.9)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}>
        <div onClick={() => scrollTo(homeRef)} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, background: "linear-gradient(135deg,#C9A84C,#8B6914)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span className="f-cormorant" style={{ fontSize: 15, fontWeight: 700, color: "#000", letterSpacing: 1 }}>AGH</span>
          </div>
          <div style={{ lineHeight: 1 }}>
            <div className="f-cormorant" style={{ fontSize: 17, fontWeight: 600, letterSpacing: 2, color: "#F5F0E8" }}>Apna Guest House</div>
            <div style={{ fontSize: 8, letterSpacing: 3, color: "var(--gold)", fontFamily: "Montserrat", textTransform: "uppercase", marginTop: 4 }}>Comfort · Hospitality · Home</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, alignItems: "center" }} className="desktop-nav">
          <button className="nav-link" onClick={() => scrollTo(homeRef)}>Home</button>
          <button className="nav-link" onClick={() => scrollTo(galleryRef)}>Gallery</button>
          <button className="nav-link" onClick={() => scrollTo(locationRef)}>Location</button>
          <button className="btn-gold" onClick={() => window.open("tel:+917505083923")} style={{ padding: "10px 22px", fontSize: 10 }}>Book Now</button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className={"hamburger" + (menuOpen ? " open" : "")}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "none" }} id="hamburger">
          <span /><span /><span />
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "1px solid var(--border)", color: "var(--warm)", width: 40, height: 40, fontSize: 18, cursor: "pointer" }}>✕</button>
          <span className="f-cormorant" style={{ fontSize: 32, color: "var(--gold)", letterSpacing: 3 }}>AGH</span>
          <button className="mobile-nav-link" onClick={() => scrollTo(homeRef)}>Home</button>
          <button className="mobile-nav-link" onClick={() => scrollTo(galleryRef)}>Gallery</button>
          <button className="mobile-nav-link" onClick={() => scrollTo(locationRef)}>Location</button>
          <button className="btn-gold" onClick={() => window.open("tel:+917505083923")}>Book Now</button>
        </div>
      )}
    </>
  );
}

/* ─── HERO ─── */
function HeroSection({ scrollTo, galleryRef }) {
  return (
    <div style={{ position: "relative", height: "calc(100vh - 72px)", minHeight: 560, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${HERO_BACKGROUND})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(6,6,10,0.93) 0%,rgba(6,6,10,0.6) 50%,rgba(6,6,10,0.82) 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "38%", background: "linear-gradient(to top,rgba(6,6,10,1) 0%,transparent 100%)" }} />
      <Particles />
      <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px" }}>
        <div style={{ animation: "fadeUp 0.8s ease 0.1s both" }}>
          <span className="section-label" style={{ letterSpacing: 6 }}>✦ Dhampur, Bijnor, UttarPradesh ✦</span>
        </div>
        <div style={{ width: 80, height: 1, background: "linear-gradient(90deg,transparent,var(--gold),transparent)", marginBottom: 22, animation: "fadeUp 0.8s ease 0.2s both" }} />
        <h1 className="f-cormorant hero-title" style={{ fontSize: "clamp(2.8rem,6.5vw,5.2rem)", fontWeight: 300, lineHeight: 1.12, color: "#F5F0E8", letterSpacing: 2, marginBottom: 18, animation: "fadeUp 0.9s ease 0.3s both" }}>
          Welcome to Hotel<br />
          <em style={{ color: "var(--gold)", fontWeight: 600 }}>Apna Guest House</em>
        </h1>
        <p className="hero-sub f-mont" style={{ fontSize: "clamp(0.78rem,2vw,0.95rem)", letterSpacing: 5, color: "rgba(245,240,232,0.6)", textTransform: "uppercase", marginBottom: 44, animation: "fadeUp 0.9s ease 0.45s both" }}>
          Comfort &nbsp;·&nbsp; Hospitality &nbsp;·&nbsp; Home
        </p>
        <div className="cta-btns" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", animation: "fadeUp 0.9s ease 0.6s both" }}>
          <button className="btn-gold" onClick={() => window.open("tel:+917505083923")}>Book Now</button>
          <button className="btn-ghost" onClick={() => scrollTo(galleryRef)}>Explore Rooms</button>
        </div>
        <div style={{ display: "flex", gap: "clamp(28px,5vw,44px)", marginTop: 52, animation: "fadeUp 0.9s ease 0.75s both", flexWrap: "wrap", justifyContent: "center", columnGap: 36, rowGap: 20 }}>
          {[["20+", "Rooms"], ["24/7", "Support"], ["AC / Fan", "Options"], ["₹ Budget", "Friendly"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div className="f-cormorant" style={{ fontSize: 22, fontWeight: 600, color: "var(--gold)" }}>{v}</div>
              <div style={{ fontSize: 9, letterSpacing: 2, color: "rgba(245,240,232,0.45)", textTransform: "uppercase", fontFamily: "Montserrat", marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10, animation: "rotateArrow 2s ease-in-out infinite", cursor: "pointer", textAlign: "center" }} onClick={() => scrollTo(galleryRef)}>
        <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom,transparent,var(--gold))", margin: "0 auto 6px" }} />
        <div style={{ width: 8, height: 8, border: "1px solid var(--gold)", borderTop: "none", borderLeft: "none", transform: "rotate(45deg)", margin: "0 auto" }} />
      </div>
    </div>
  );
}

/* ─── WHY CHOOSE US ─── */
function FeaturesSection() {
  const features = [
    { icon: "🏠", title: "Comfortable Rooms", desc: "All rooms feature premium mattresses, modern AC/fan, LED ambient lighting, and attached marble-finish bathrooms." },
    { icon: "📍", title: "Prime Location", desc: "Located in Dhampur near Railway Station with easy access to markets, hospitals, railway stations, and major landmarks." },
    { icon: "💎", title: "Affordable Luxury", desc: "Experience warm luxury hospitality without the premium price tag — clean, elegant, and genuinely budget-friendly." },
  ];
  return (
    <div style={{ background: "var(--dark)", padding: "90px clamp(16px,4vw,48px)", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent 0%,var(--gold) 30%,var(--gold) 70%,transparent 100%)", opacity: 0.2 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto" }} className="container-xl">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">Why Choose Us</span>
          <h2 className="f-cormorant" style={{ fontSize: "clamp(1.9rem,4vw,2.9rem)", fontWeight: 400, color: "var(--warm)", letterSpacing: 1 }}>
            A Home Away From <em style={{ color: "var(--gold)" }}>Home</em>
          </h2>
          <div className="gold-line" />
          <p style={{ color: "var(--muted)", fontFamily: "Montserrat", fontSize: 13, lineHeight: 1.85, maxWidth: 500, margin: "0 auto" }}>
            We believe every guest deserves exceptional comfort and genuine hospitality at an honest price.
          </p>
        </div>
        <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div style={{ fontSize: 34, marginBottom: 18 }}>{f.icon}</div>
              <div style={{ width: 28, height: 1, background: "var(--gold)", marginBottom: 18 }} />
              <h3 className="f-cormorant" style={{ fontSize: 21, fontWeight: 500, color: "var(--warm)", marginBottom: 12, letterSpacing: 0.5 }}>{f.title}</h3>
              <p style={{ color: "var(--muted)", fontFamily: "Montserrat", fontSize: 13, lineHeight: 1.85 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── GALLERY ─── */
function GallerySection() {
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const col1 = GALLERY_ITEMS.filter((_, i) => i % 2 === 0);
  const col2 = GALLERY_ITEMS.filter((_, i) => i % 2 !== 0);
  return (
    <div style={{ background: "var(--black)", padding: "90px clamp(16px,4vw,48px)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }} className="container-xl">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">Our Spaces</span>
          <h2 className="f-cormorant" style={{ fontSize: "clamp(1.9rem,4vw,2.9rem)", fontWeight: 400, color: "var(--warm)", letterSpacing: 1 }}>
            Explore the <em style={{ color: "var(--gold)" }}>Gallery</em>
          </h2>
          <div className="gold-line" />
          <p style={{ color: "var(--muted)", fontFamily: "Montserrat", fontSize: 13, maxWidth: 460, margin: "0 auto", lineHeight: 1.85 }}>
            Every corner of Apna Guest House is designed with care — from our elegant lobby to our cosy rooms.
          </p>
        </div>
        <div className="gallery-masonry reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {col1.map(item => (
              <div key={item.id} className="gallery-card" style={{ height: item.h }} onClick={() => setSelected(item)}>
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 32 }}>
            {col2.map(item => (
              <div key={item.id} className="gallery-card" style={{ height: item.h }} onClick={() => setSelected(item)}>
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <div className="reveal" style={{ textAlign: "center", marginTop: 52 }}>
          <p style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", marginBottom: 22 }}>All rooms available for daily & monthly bookings</p>
          <button className="btn-gold" onClick={() => window.open("tel:+917505083923")}>Check Availability</button>
        </div>
      </div>
      {selected && (
        <div className="modal-wrap" onClick={() => setSelected(null)}>
          <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <img src={selected.img} alt={selected.title} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── LOCATION ─── */
function LocationSection() {
  const gmapsUrl = "https://maps.google.com/?q=Dhampur+Railway+Station+Road+Near+Bhagwaan+Hotel";
  const embedUrl = "https://www.google.com/maps?q=Dhampur+Railway+Station+Road+Near+Bhagwaan+Hotel&output=embed";
  const contacts = [
    { icon: "📞", label: "Guest House", val: "+91 7505083923", href: "tel:+917505083923" },
    { icon: "📞", label: "Shyam Agarwal", val: "+91 9760246253", href: "tel:+919760246253" },
    { icon: "📧", label: "Email", val: "apnaguesthousehotel@gmail.com", href: "mailto:apnaguesthousehotel@gmail.com" },
    { icon: "👤", label: "Owner", val: "Lakshay Agarwal", href: null },
    { icon: "🕐", label: "Check-in / Check-out", val: "12:00 Noon — 11:00 AM", href: null },
  ];
  return (
    <div style={{ background: "var(--dark)", padding: "90px clamp(16px,4vw,48px)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }} className="container-xl">
        <div className="reveal" style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-label">Find Us</span>
          <h2 className="f-cormorant" style={{ fontSize: "clamp(1.9rem,4vw,2.9rem)", fontWeight: 400, color: "var(--warm)", letterSpacing: 1 }}>
            Our <em style={{ color: "var(--gold)" }}>Location</em>
          </h2>
          <div className="gold-line" />
        </div>
        <div className="contact-grid reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "start" }}>
          <div>
            <div className="contact-card" style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 22 }}>
                <div style={{ width: 40, height: 40, background: "rgba(201,168,76,0.1)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>📍</div>
                <div>
                  <div className="f-cormorant" style={{ fontSize: 20, color: "var(--warm)", fontWeight: 500, marginBottom: 5 }}>Hotel Apna Guest House</div>
                  <div style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", lineHeight: 1.75 }}>Dhampur Railway Station Road<br />Near Bhagwaan Hotel</div>
                </div>
              </div>
              <div style={{ width: "100%", height: 1, background: "var(--border)", margin: "18px 0" }} />
              {contacts.map(c => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 15, flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontFamily: "Montserrat", fontSize: 9, letterSpacing: 2, color: "var(--gold)", textTransform: "uppercase", marginBottom: 2 }}>{c.label}</div>
                    {c.href
                      ? <a href={c.href} style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--warm)", textDecoration: "none" }}>{c.val}</a>
                      : <span style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--warm)" }}>{c.val}</span>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn-gold" onClick={() => window.open(gmapsUrl, "_blank")} style={{ flex: 1, minWidth: 120 }}>Get Directions</button>
              <a href="https://wa.me/917505083923?text=Hello%2C%20I%20would%20like%20to%20book%20a%20room" target="_blank" rel="noreferrer" className="whatsapp-btn" style={{ flex: 1, minWidth: 120 }}>
                <span style={{ fontSize: 17 }}>💬</span>WhatsApp
              </a>
            </div>
            <div style={{ marginTop: 24, padding: "18px 22px", borderLeft: "2px solid var(--gold)", background: "rgba(201,168,76,0.03)" }}>
              <p style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", lineHeight: 1.85, fontStyle: "italic" }}>
                "Located in the heart of Dhampur, Apna Guest House offers a perfect blend of comfort and convenience — ideal for business travellers, families, and solo guests alike."
              </p>
            </div>
          </div>
          <div>
            <div style={{ border: "1px solid var(--border)", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(201,168,76,0.3)", zIndex: 1, pointerEvents: "none" }} />
              <iframe src={embedUrl} width="100%" height="400" style={{ border: "none", display: "block", filter: "grayscale(0.15) contrast(1.05)" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Apna Guest House Location" />
            </div>
            <p style={{ fontFamily: "Montserrat", fontSize: 11, color: "var(--muted)", letterSpacing: 1, marginTop: 10, textAlign: "center" }}>↗ Click "Get Directions" for navigation</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── FOOTER ─── */
function Footer({ scrollTo, homeRef, galleryRef, locationRef }) {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#030306", borderTop: "1px solid var(--border)", padding: "68px clamp(16px,4vw,48px) 28px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }} className="container-xl">
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 44, marginBottom: 52 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,var(--gold),var(--gold-dark))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span className="f-cormorant" style={{ fontSize: 13, fontWeight: 700, color: "#000" }}>AGH</span>
              </div>
              <span className="f-cormorant" style={{ fontSize: 17, fontWeight: 600, letterSpacing: 1.5, color: "var(--warm)" }}>Apna Guest House</span>
            </div>
            <p style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", lineHeight: 1.85, maxWidth: 290, marginBottom: 22 }}>
              Your home in the heart of Dhampur. Clean rooms, warm service, and genuine hospitality that makes every stay memorable.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[{ e: "📘", h: "#", t: "Facebook" }, { e: "📸", h: "#", t: "Instagram" }, { e: "💬", h: "https://wa.me/917505083923", t: "WhatsApp" }].map(s => (
                <a key={s.t} href={s.h} title={s.t} style={{ width: 34, height: 34, border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, textDecoration: "none", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.background = "rgba(201,168,76,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "transparent"; }}
                >{s.e}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "Montserrat", fontSize: 10, letterSpacing: 3, color: "var(--gold)", textTransform: "uppercase", marginBottom: 18 }}>Quick Links</div>
            {[["Home", homeRef], ["Gallery", galleryRef], ["Location", locationRef]].map(([label, ref]) => (
              <button key={label} onClick={() => scrollTo(ref)} className="nav-link" style={{ display: "block", marginBottom: 12, fontSize: 13 }}>{label}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "Montserrat", fontSize: 10, letterSpacing: 3, color: "var(--gold)", textTransform: "uppercase", marginBottom: 18 }}>Services</div>
            {["AC & Non-AC Rooms", "24/7 Front Desk", "Daily Housekeeping", "Wi-Fi Access", "Safe Parking"].map(s => (
              <div key={s} style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", marginBottom: 10 }}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "Montserrat", fontSize: 10, letterSpacing: 3, color: "var(--gold)", textTransform: "uppercase", marginBottom: 18 }}>Contact</div>
            <div style={{ fontFamily: "Montserrat", fontSize: 13, color: "var(--muted)", lineHeight: 1.85 }}>
              <div style={{ color: "var(--warm)", marginBottom: 4, fontWeight: 500 }}>Shyam Agarwal</div>
              <a href="tel:+917505083923" style={{ color: "var(--muted)", textDecoration: "none", display: "block", marginBottom: 6 }}>Guest House: +91 7505083923</a>
              <a href="tel:+919760246253" style={{ color: "var(--muted)", textDecoration: "none", display: "block", marginBottom: 8 }}>Shyam Agarwal: +91 9760246253</a>
              <a href="mailto:apnaguesthousehotel@gmail.com" style={{ color: "var(--muted)", textDecoration: "none", display: "block", marginBottom: 14, fontSize: 11, wordBreak: "break-all" }}>apnaguesthousehotel@gmail.com</a>
              <div style={{ color: "rgba(245,240,232,0.35)", fontSize: 12 }}>Dhampur Railway Station Road, Near Bhagwaan Hotel</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ fontFamily: "Montserrat", fontSize: 11, color: "var(--muted)", letterSpacing: 1 }}>© {year} Apna Guest House. All rights reserved.</div>
          <div style={{ fontFamily: "Montserrat", fontSize: 11, color: "var(--muted)", letterSpacing: 1 }}>Made by<span style={{ color: "var(--gold)" }}>✦</span>Kashish Rajput (7505229881)</div>
        </div>
      </div>
    </footer>
  );
}

/* ─── ROOT ─── */
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const homeRef = useRef(null);
  const galleryRef = useRef(null);
  const locationRef = useRef(null);
  useEffect(() => {
    const handle = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);
  useReveal();
  const scrollTo = ref => { ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }); setMenuOpen(false); };
  return (
    <div style={{ background: "var(--black)", color: "var(--warm)", overflowX: "hidden" }}>
      <GlobalStyles />
      <Navbar scrolled={navScrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrollTo={scrollTo} homeRef={homeRef} galleryRef={galleryRef} locationRef={locationRef} />
      <section ref={homeRef}><HeroSection scrollTo={scrollTo} galleryRef={galleryRef} /><FeaturesSection /></section>
      <section ref={galleryRef}><GallerySection /></section>
      <section ref={locationRef}><LocationSection /></section>
      <Footer scrollTo={scrollTo} homeRef={homeRef} galleryRef={galleryRef} locationRef={locationRef} />
    </div>
  );
}
