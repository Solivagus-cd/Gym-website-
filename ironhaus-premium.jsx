import { useState, useEffect, useRef } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const FadeUp = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const TIERS = [
  {
    name: "IRON",
    price: 79,
    desc: "The foundation. Everything you need to start your journey.",
    features: ["Full gym access", "Locker room & showers", "Group classes (8/mo)", "App & progress tracking"],
    accent: "#c8a96e",
  },
  {
    name: "FORGE",
    price: 149,
    desc: "Unlock your potential with premium coaching access.",
    features: ["Everything in Iron", "Unlimited group classes", "2 PT sessions/month", "Nutrition blueprint", "Guest passes (2/mo)"],
    featured: true,
    accent: "#e8c97e",
  },
  {
    name: "APEX",
    price: 299,
    desc: "Elite membership. No limits, no excuses.",
    features: ["Everything in Forge", "Unlimited PT sessions", "Private locker", "Recovery suite access", "Priority booking", "VIP events"],
    accent: "#f0d9a0",
  },
];

const TRAINERS = [
  { name: "Marcus Vael", role: "Head of Strength", bio: "Former Olympic lifting coach. 14 years building elite athletes.", img: "MV" },
  { name: "Sade Okonkwo", role: "Combat & Conditioning", bio: "MMA background meets science-based programming.", img: "SO" },
  { name: "Lena Brandt", role: "Mobility & Recovery", bio: "Physio-trained specialist in peak performance longevity.", img: "LB" },
  { name: "Ren Nakamura", role: "Powerlifting Coach", bio: "National record holder. Built to push you past every limit.", img: "RN" },
];

const TESTIMONIALS = [
  { quote: "Three months in and I've hit PRs I thought were years away. The atmosphere here is unlike anything else.", name: "James K.", role: "Member since 2023" },
  { quote: "The coaches don't just count reps — they engineer your progress. Best investment I've ever made.", name: "Priya S.", role: "Forge Member" },
  { quote: "I've trained at a dozen gyms across two continents. Ironhaus is in a different league entirely.", name: "Tom A.", role: "Apex Member" },
];

const FAQS = [
  { q: "Is there a joining fee?", a: "No joining fee. Ever. What you see is what you pay — monthly, cancel anytime." },
  { q: "What are the opening hours?", a: "Iron and Forge members enjoy 24/7 access via keycard. Staffed hours are 6am–10pm daily." },
  { q: "Can I try before committing?", a: "Absolutely. Book a complimentary day pass or a guided tour and we'll show you around." },
  { q: "Do you offer corporate packages?", a: "Yes. Team memberships with custom billing, dedicated coaching, and private booking windows are available." },
];

export default function Ironhaus() {
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const gold = "#c8a96e";
  const goldLight = "#e8c97e";

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0a0a09", color: "#f0ece4", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Barlow+Condensed:wght@300;400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .font-display { font-family: 'Barlow Condensed', sans-serif; }
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }

        ::selection { background: rgba(200,169,110,0.3); }

        .grain::after {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.35;
        }

        .nav-link {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 500;
          letter-spacing: 0.15em;
          font-size: 12px;
          text-transform: uppercase;
          color: #a89880;
          text-decoration: none;
          transition: color 0.2s;
          cursor: pointer;
        }
        .nav-link:hover { color: #e8c97e; }

        .btn-primary {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-size: 13px;
          background: linear-gradient(135deg, #c8a96e, #e8c97e);
          color: #0a0a09;
          border: none;
          padding: 16px 40px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
        }
        .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

        .btn-outline {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-size: 13px;
          background: transparent;
          color: #f0ece4;
          border: 1px solid rgba(200,169,110,0.4);
          padding: 15px 40px;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
          clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
        }
        .btn-outline:hover { border-color: #c8a96e; color: #c8a96e; }

        .section-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 500;
          letter-spacing: 0.35em;
          font-size: 11px;
          text-transform: uppercase;
          color: #c8a96e;
        }

        .tier-card {
          border: 1px solid rgba(200,169,110,0.15);
          background: rgba(255,255,255,0.02);
          padding: 48px 40px;
          position: relative;
          transition: border-color 0.3s, transform 0.3s;
          backdrop-filter: blur(4px);
        }
        .tier-card:hover { border-color: rgba(200,169,110,0.4); transform: translateY(-4px); }
        .tier-card.featured {
          border-color: rgba(232,201,126,0.5);
          background: rgba(200,169,110,0.05);
        }

        .trainer-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }
        .trainer-card:hover .trainer-overlay { opacity: 1; }
        .trainer-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(200,169,110,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .faq-item {
          border-bottom: 1px solid rgba(200,169,110,0.1);
          overflow: hidden;
        }

        .input-field {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(200,169,110,0.15);
          color: #f0ece4;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 15px;
          letter-spacing: 0.05em;
          padding: 16px 20px;
          outline: none;
          transition: border-color 0.2s;
        }
        .input-field:focus { border-color: rgba(200,169,110,0.5); }
        .input-field::placeholder { color: rgba(168,152,128,0.5); }

        .hero-line {
          display: inline-block;
          overflow: hidden;
        }
        .hero-word {
          display: inline-block;
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .stat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(48px, 8vw, 88px);
          font-weight: 300;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 1px rgba(200,169,110,0.6);
        }

        .divider-line {
          width: 60px;
          height: 1px;
          background: linear-gradient(to right, #c8a96e, transparent);
        }

        .scroll-line {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          animation: float 2s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }

        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .hero-heading { font-size: clamp(56px, 15vw, 120px) !important; }
          .tier-grid { grid-template-columns: 1fr !important; }
          .trainer-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-row { flex-direction: column !important; gap: 32px !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "0 48px",
        height: 72,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(10,10,9,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200,169,110,0.1)" : "none",
        transition: "all 0.4s ease",
      }}>
        <div className="font-display" style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.25em", color: "#f0ece4" }}>
          <span style={{ color: gold }}>⬡</span> IRONHAUS
        </div>
        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {["Membership", "Coaches", "About", "Contact"].map(l => (
            <span key={l} className="nav-link">{l}</span>
          ))}
        </div>
        <button className="btn-primary" style={{ padding: "11px 28px", fontSize: 11 }}>
          Join Now
        </button>
      </nav>

      {/* HERO */}
      <section style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 48px",
        overflow: "hidden",
      }}>
        {/* Background */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(120,80,20,0.12) 0%, transparent 70%)",
        }} />
        <div className="glow-orb" style={{ width: 600, height: 600, background: "rgba(200,169,110,0.04)", top: "20%", left: "60%" }} />
        <div className="glow-orb" style={{ width: 400, height: 400, background: "rgba(180,120,40,0.06)", top: "60%", left: "10%" }} />

        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", width: "100%", paddingTop: 100 }}>
          <div style={{ animationDelay: "0.1s" }}>
            <div className="section-label" style={{ marginBottom: 32 }}>
              Premium Strength Club — Est. 2019
            </div>
          </div>

          <h1 className="font-serif hero-heading" style={{
            fontSize: "clamp(72px, 12vw, 160px)",
            fontWeight: 300,
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            marginBottom: 8,
          }}>
            <div className="hero-line">
              <span className="hero-word" style={{ animationDelay: "0.1s" }}>Forge</span>
            </div>
            <br />
            <div className="hero-line">
              <span className="hero-word" style={{ animationDelay: "0.2s", color: gold }}>Your</span>
            </div>
            <br />
            <div className="hero-line">
              <span className="hero-word" style={{ animationDelay: "0.3s" }}>Legend.</span>
            </div>
          </h1>

          <div style={{ display: "flex", gap: 80, marginTop: 64, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ maxWidth: 420 }}>
              <p className="font-display" style={{
                fontSize: 17,
                fontWeight: 300,
                lineHeight: 1.7,
                color: "rgba(240,236,228,0.65)",
                letterSpacing: "0.02em",
                marginBottom: 40,
              }}>
                World-class equipment. Elite coaching. An environment engineered for those who refuse to settle for ordinary results.
              </p>
              <div style={{ display: "flex", gap: 16 }}>
                <button className="btn-primary">Start Training</button>
                <button className="btn-outline">Tour the Club</button>
              </div>
            </div>

            <div className="stats-row" style={{ display: "flex", gap: 56 }}>
              {[
                { v: "12k+", l: "Active Members" },
                { v: "40+", l: "Elite Coaches" },
                { v: "24/7", l: "Open Access" },
              ].map((s, i) => (
                <div key={i} style={{ animationDelay: `${0.5 + i * 0.1}s` }}>
                  <div className="stat-number" style={{ animationDelay: `${0.4 + i * 0.15}s` }}>{s.v}</div>
                  <div className="section-label" style={{ marginTop: 8, color: "rgba(200,169,110,0.6)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-line" style={{ color: "rgba(200,169,110,0.4)" }}>
          <div className="section-label" style={{ color: "rgba(200,169,110,0.4)", fontSize: 10 }}>Scroll</div>
          <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, rgba(200,169,110,0.4), transparent)" }} />
        </div>
      </section>

      {/* MARQUEE BAND */}
      <div style={{
        overflow: "hidden",
        background: "rgba(200,169,110,0.06)",
        borderTop: "1px solid rgba(200,169,110,0.1)",
        borderBottom: "1px solid rgba(200,169,110,0.1)",
        padding: "14px 0",
      }}>
        <div style={{
          display: "flex",
          gap: 64,
          whiteSpace: "nowrap",
          animation: "marquee 20s linear infinite",
        }}>
          {[...Array(3)].flatMap(() =>
            ["STRENGTH", "DISCIPLINE", "EXCELLENCE", "ELITE COACHING", "24/7 ACCESS", "WORLD-CLASS EQUIPMENT", "FORGE YOUR LEGEND"].map((t, i) => (
              <span key={`${t}-${i}`} className="font-display" style={{ color: "rgba(200,169,110,0.5)", fontWeight: 500, fontSize: 12, letterSpacing: "0.3em" }}>
                {t} <span style={{ color: "rgba(200,169,110,0.3)", marginLeft: 32 }}>✦</span>
              </span>
            ))
          )}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-33.33%); } }`}</style>
      </div>

      {/* PRICING */}
      <section style={{ padding: "140px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ marginBottom: 72, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
              <div>
                <div className="section-label" style={{ marginBottom: 16 }}>Membership</div>
                <h2 className="font-serif" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, lineHeight: 1 }}>
                  Choose Your Arena
                </h2>
              </div>
              <p className="font-display" style={{ maxWidth: 360, color: "rgba(240,236,228,0.5)", lineHeight: 1.7, fontSize: 15, letterSpacing: "0.02em" }}>
                Transparent pricing. No hidden fees. Cancel anytime — though no one ever wants to.
              </p>
            </div>
          </FadeUp>

          <div className="tier-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
            {TIERS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div className={`tier-card ${t.featured ? "featured" : ""}`} style={{ height: "100%" }}>
                  {t.featured && (
                    <div style={{
                      position: "absolute", top: -1, left: "50%", transform: "translateX(-50%)",
                      background: gold, color: "#0a0a09",
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase",
                      padding: "6px 20px",
                    }}>
                      Most Popular
                    </div>
                  )}
                  <div className="section-label" style={{ color: t.accent, marginBottom: 20 }}>{t.name}</div>
                  <div style={{ marginBottom: 24 }}>
                    <span className="font-serif" style={{ fontSize: 64, fontWeight: 300, lineHeight: 1, color: t.accent }}>
                      ${t.price}
                    </span>
                    <span className="font-display" style={{ color: "rgba(240,236,228,0.4)", fontSize: 14, letterSpacing: "0.05em" }}>/month</span>
                  </div>
                  <p className="font-display" style={{ color: "rgba(240,236,228,0.55)", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
                    {t.desc}
                  </p>
                  <div className="divider-line" style={{ background: `linear-gradient(to right, ${t.accent}, transparent)`, marginBottom: 32 }} />
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
                    {t.features.map(f => (
                      <li key={f} className="font-display" style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14, letterSpacing: "0.03em", color: "rgba(240,236,228,0.75)" }}>
                        <span style={{ color: t.accent, fontSize: 10 }}>✦</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={t.featured ? "btn-primary" : "btn-outline"}
                    style={{ width: "100%" }}
                  >
                    Choose {t.name}
                  </button>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section style={{ padding: "80px 48px 140px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ marginBottom: 72 }}>
              <div className="section-label" style={{ marginBottom: 16 }}>Coaches</div>
              <h2 className="font-serif" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, lineHeight: 1 }}>
                Train with the Best
              </h2>
            </div>
          </FadeUp>

          <div className="trainer-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 24 }}>
            {TRAINERS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div className="trainer-card">
                  {/* Avatar */}
                  <div style={{
                    height: 280,
                    background: `linear-gradient(135deg, rgba(200,169,110,0.08) 0%, rgba(200,169,110,0.02) 100%)`,
                    border: "1px solid rgba(200,169,110,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <span className="font-serif" style={{ fontSize: 48, fontWeight: 300, color: "rgba(200,169,110,0.25)" }}>{t.img}</span>
                    <div className="trainer-overlay" />
                    <div style={{
                      position: "absolute", bottom: 0, left: 0, right: 0, height: 80,
                      background: "linear-gradient(to top, rgba(10,10,9,0.8), transparent)",
                    }} />
                  </div>
                  <div className="section-label" style={{ color: "rgba(200,169,110,0.6)", marginBottom: 6 }}>{t.role}</div>
                  <h3 className="font-serif" style={{ fontSize: 22, fontWeight: 400, marginBottom: 10 }}>{t.name}</h3>
                  <p className="font-display" style={{ color: "rgba(240,236,228,0.5)", fontSize: 13, lineHeight: 1.7, letterSpacing: "0.02em" }}>{t.bio}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE CALLOUT */}
      <section style={{
        padding: "100px 48px",
        background: "rgba(200,169,110,0.04)",
        borderTop: "1px solid rgba(200,169,110,0.08)",
        borderBottom: "1px solid rgba(200,169,110,0.08)",
        textAlign: "center",
      }}>
        <FadeUp>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <div style={{ fontSize: 80, color: "rgba(200,169,110,0.15)", lineHeight: 1, marginBottom: 24, fontFamily: "serif" }}>"</div>
            <blockquote className="font-serif" style={{ fontSize: "clamp(22px, 4vw, 38px)", fontWeight: 300, lineHeight: 1.45, color: "rgba(240,236,228,0.9)", marginBottom: 32 }}>
              Strength is not about the weight on the bar. It is about the weight you refuse to carry in your mind.
            </blockquote>
            <div className="section-label" style={{ color: "rgba(200,169,110,0.6)" }}>The Ironhaus Philosophy</div>
          </div>
        </FadeUp>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "140px 48px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ marginBottom: 72 }}>
              <div className="section-label" style={{ marginBottom: 16 }}>Stories</div>
              <h2 className="font-serif" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, lineHeight: 1 }}>
                Built by the Community
              </h2>
            </div>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
            {TESTIMONIALS.map((t, i) => (
              <FadeUp key={i} delay={i * 0.12}>
                <div style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(200,169,110,0.1)",
                  padding: "48px 40px",
                  height: "100%",
                }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 28 }}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <span key={j} style={{ color: gold, fontSize: 12 }}>★</span>
                    ))}
                  </div>
                  <p className="font-serif" style={{ fontSize: 18, lineHeight: 1.65, color: "rgba(240,236,228,0.8)", marginBottom: 32, fontStyle: "italic" }}>
                    "{t.quote}"
                  </p>
                  <div className="divider-line" style={{ marginBottom: 24 }} />
                  <div className="font-display" style={{ fontWeight: 600, letterSpacing: "0.08em", fontSize: 14 }}>{t.name}</div>
                  <div className="section-label" style={{ color: "rgba(200,169,110,0.5)", marginTop: 4 }}>{t.role}</div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 48px 140px" }}>
        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <FadeUp>
            <div style={{ marginBottom: 64 }}>
              <div className="section-label" style={{ marginBottom: 16 }}>Questions</div>
              <h2 className="font-serif" style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, lineHeight: 1 }}>
                Need to Know
              </h2>
            </div>
          </FadeUp>

          <div>
            {FAQS.map((f, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="faq-item" style={{ borderTop: i === 0 ? "1px solid rgba(200,169,110,0.1)" : "none" }}>
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === i ? null : i)}
                    style={{
                      width: "100%", background: "none", border: "none", color: "inherit",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "28px 0", cursor: "pointer", gap: 24,
                      textAlign: "left",
                    }}
                  >
                    <span className="font-display" style={{ fontSize: 17, fontWeight: 500, letterSpacing: "0.04em", color: activeFAQ === i ? gold : "#f0ece4" }}>
                      {f.q}
                    </span>
                    <span style={{
                      color: gold, fontSize: 20, lineHeight: 1, flexShrink: 0,
                      transform: activeFAQ === i ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}>+</span>
                  </button>
                  <div style={{
                    maxHeight: activeFAQ === i ? 200 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.4s ease",
                  }}>
                    <p className="font-display" style={{
                      color: "rgba(240,236,228,0.55)", fontSize: 15, lineHeight: 1.75,
                      paddingBottom: 28, letterSpacing: "0.02em",
                    }}>{f.a}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section style={{
        padding: "140px 48px",
        background: "rgba(200,169,110,0.03)",
        borderTop: "1px solid rgba(200,169,110,0.08)",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
            <FadeUp>
              <div>
                <div className="section-label" style={{ marginBottom: 16 }}>Contact</div>
                <h2 className="font-serif" style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.1, marginBottom: 28 }}>
                  Ready to Begin?
                </h2>
                <p className="font-display" style={{ color: "rgba(240,236,228,0.55)", lineHeight: 1.75, fontSize: 15, marginBottom: 56, maxWidth: 420 }}>
                  Book a private tour, ask about memberships, or just say hi. We respond within one business day.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                  {[
                    { icon: "📍", label: "1842 Iron Street, Downtown" },
                    { icon: "📞", label: "+1 (415) 555-0142" },
                    { icon: "✉️", label: "hello@ironhaus.club" },
                  ].map(({ icon, label }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                      <div style={{
                        width: 44, height: 44,
                        border: "1px solid rgba(200,169,110,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16,
                        flexShrink: 0,
                      }}>{icon}</div>
                      <span className="font-display" style={{ color: "rgba(240,236,228,0.65)", fontSize: 15, letterSpacing: "0.04em" }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              {submitted ? (
                <div style={{
                  border: "1px solid rgba(200,169,110,0.2)",
                  padding: "80px 40px",
                  textAlign: "center",
                  background: "rgba(200,169,110,0.03)",
                }}>
                  <div style={{ fontSize: 40, marginBottom: 20 }}>✦</div>
                  <h3 className="font-serif" style={{ fontSize: 28, fontWeight: 300, marginBottom: 12 }}>Message Sent</h3>
                  <p className="font-display" style={{ color: "rgba(240,236,228,0.5)", fontSize: 14 }}>We'll be in touch within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <label className="section-label" style={{ display: "block", marginBottom: 10, fontSize: 10 }}>Full Name</label>
                      <input className="input-field" type="text" required placeholder="Alex Johnson" value={formState.name} onChange={e => setFormState(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="section-label" style={{ display: "block", marginBottom: 10, fontSize: 10 }}>Email</label>
                      <input className="input-field" type="email" required placeholder="alex@email.com" value={formState.email} onChange={e => setFormState(p => ({ ...p, email: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label className="section-label" style={{ display: "block", marginBottom: 10, fontSize: 10 }}>Message</label>
                    <textarea className="input-field" rows={5} required placeholder="Tell us what you're looking for..." value={formState.message} onChange={e => setFormState(p => ({ ...p, message: e.target.value }))} style={{ resize: "none" }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", display: "flex", alignItems: "center", gap: 10 }}>
                    Send Message
                    <span style={{ fontSize: 16 }}>→</span>
                  </button>
                </form>
              )}
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: "1px solid rgba(200,169,110,0.1)",
        padding: "40px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 16,
      }}>
        <div className="font-display" style={{ fontSize: 16, fontWeight: 800, letterSpacing: "0.25em", color: "#f0ece4" }}>
          <span style={{ color: gold }}>⬡</span> IRONHAUS
        </div>
        <p className="font-display" style={{ color: "rgba(240,236,228,0.3)", fontSize: 12, letterSpacing: "0.08em" }}>
          © {new Date().getFullYear()} Ironhaus Strength Club. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Instagram"].map(l => (
            <span key={l} className="nav-link" style={{ fontSize: 11 }}>{l}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}
