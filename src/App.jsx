import { useState, useEffect } from "react";

const TABS = ["Home", "Donate", "Drives", "Track", "Memorials", "Testimonials"];

const DRIVES = [
  { id: 1, title: "Winter Blanket Drive", goal: 15000, raised: 11200, items: "Blankets, Sweaters, Socks", location: "Bangalore North Shelters", deadline: "Apr 15, 2026", emoji: "🧣", color: "#FF6B35", gift: "blanket" },
  { id: 2, title: "Books for Bright Futures", goal: 8000, raised: 6400, items: "Textbooks, Notebooks, Stationery", location: "Government Schools, Whitefield", deadline: "Apr 30, 2026", emoji: "📚", color: "#4ECDC4", gift: "book" },
  { id: 3, title: "Medical Essentials Pack", goal: 25000, raised: 14800, items: "Medicines, Hygiene Kits, First Aid", location: "Cancer Care Hospital, Jayanagar", deadline: "May 10, 2026", emoji: "🏥", color: "#FF1654", gift: "kit" },
  { id: 4, title: "Toy Drive for Joy", goal: 6000, raised: 5700, items: "Toys, Games, Art Supplies", location: "Children's Home, Indiranagar", deadline: "Apr 5, 2026", emoji: "🧸", color: "#FFE66D", gift: "toy" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "Drive Organizer", text: "I used to spend entire weekends just coordinating donors over WhatsApp. This platform turned a 3-day headache into a 30-minute setup. Our last drive nearly doubled in participation.", avatar: "PS", color: "#FF6B35" },
  { name: "Rahul Menon", role: "Repeat Donor", text: "The tracking feature is what keeps me coming back. I can actually see where my donation ends up, not just hope it gets there. That transparency changes everything.", avatar: "RM", color: "#4ECDC4" },
  { name: "Ananya Reddy", role: "Hospital Coordinator", text: "We receive supplies from multiple drives now and the automated allocation means we get exactly what we need. No more 50 blankets and zero medicines.", avatar: "AR", color: "#FF1654" },
  { name: "Vikram Patel", role: "Volunteer", text: "Wrote a memorial card for my grandfather through the platform. Seeing that card arrive with a donation in his name at the hospital he was treated in, that broke me in the best way.", avatar: "VP", color: "#7B2D8E" },
];

const TRACKING_STAGES = [
  { label: "Donation Received", icon: "📦", desc: "Your contribution has been logged and confirmed" },
  { label: "Sorted & Packed", icon: "📋", desc: "Items organized and packed for delivery" },
  { label: "In Transit", icon: "🚚", desc: "On the way to the destination" },
  { label: "Delivered", icon: "✅", desc: "Successfully delivered to the recipient" },
];

function Particles() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          width: `${6 + Math.random() * 12}px`, height: `${6 + Math.random() * 12}px`,
          borderRadius: "50%",
          background: ["#FF6B35", "#4ECDC4", "#FFE66D", "#FF1654", "#7B2D8E"][i % 5],
          opacity: 0.1 + Math.random() * 0.08,
          left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
          animation: `floatUp ${8 + Math.random() * 12}s ease-in-out infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }} />
      ))}
      <style>{`
        @keyframes floatUp { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-40px) scale(1.2)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes gentleBob { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-6px) rotate(1deg)} }
        @keyframes ribbonWave { 0%,100%{transform:rotate(-6deg) scaleY(1)} 50%{transform:rotate(-3deg) scaleY(1.05)} }
        @keyframes slideOutLetter { 0%{transform:translateY(60px);opacity:0} 100%{transform:translateY(0);opacity:1} }
        @keyframes sparkle { 0%,100%{opacity:0;transform:scale(0)} 50%{opacity:1;transform:scale(1)} }
        @keyframes heartbeat { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }
        @keyframes candleFlicker { 0%,100%{opacity:0.8;transform:scaleY(1)} 50%{opacity:1;transform:scaleY(1.1)} }
        @keyframes wrapShimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
      `}</style>
    </div>
  );
}

function Nav({ active, setActive }) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0,0,0,0.06)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 32px", height: 64, fontFamily: "'DM Sans', sans-serif",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setActive("Home")}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #FF6B35, #FF1654)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, color: "#fff", fontWeight: 800,
        }}>W</div>
        <span style={{ fontSize: 20, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.5px" }}>WarmHands</span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setActive(t)} style={{
            padding: "8px 16px", borderRadius: 20, border: "none",
            background: active === t ? "linear-gradient(135deg, #FF6B35, #FF1654)" : "transparent",
            color: active === t ? "#fff" : "#555",
            fontWeight: active === t ? 700 : 500, fontSize: 14,
            cursor: "pointer", transition: "all 0.3s ease", fontFamily: "'DM Sans', sans-serif",
          }}>{t}</button>
        ))}
      </div>
    </nav>
  );
}

function Hero({ setActive }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const target = 347;
    const step = Math.ceil(target / 40);
    const iv = setInterval(() => {
      setCount(c => { if (c + step >= target) { clearInterval(iv); return target; } return c + step; });
    }, 30);
    return () => clearInterval(iv);
  }, []);

  return (
    <section style={{
      minHeight: "92vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center",
      padding: "80px 24px 60px", position: "relative",
      background: "linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%)",
    }}>
      <div style={{
        position: "absolute", top: 80, left: "50%", transform: "translateX(-50%)",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,107,53,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{ animation: "fadeInUp 0.8s ease-out", position: "relative", zIndex: 1 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,107,53,0.1)", borderRadius: 50, padding: "8px 20px",
          marginBottom: 24, fontSize: 14, color: "#FF6B35", fontWeight: 600,
          fontFamily: "'DM Sans', sans-serif",
        }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ECDC4", animation: "pulse 2s infinite" }} />
          {count.toLocaleString()} donations tracked and delivered
        </div>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px, 6vw, 72px)",
          fontWeight: 900, color: "#1a1a2e", lineHeight: 1.1,
          maxWidth: 700, margin: "0 auto 24px", letterSpacing: "-1.5px",
        }}>
          Giving should feel<br />
          <span style={{
            background: "linear-gradient(135deg, #FF6B35, #FF1654)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>effortless</span>, not exhausting
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: 19, color: "#666",
          maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7,
        }}>
          We automate the entire donation pipeline so organizers can focus on impact, not logistics. From collection to delivery, every step is tracked.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setActive("Donate")} style={{
            padding: "16px 36px", borderRadius: 50, border: "none",
            background: "linear-gradient(135deg, #FF6B35, #FF1654)",
            color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer",
            boxShadow: "0 8px 30px rgba(255,107,53,0.3)", fontFamily: "'DM Sans', sans-serif",
          }}>Start Donating →</button>
          <button onClick={() => setActive("Drives")} style={{
            padding: "16px 36px", borderRadius: 50,
            border: "2px solid #1a1a2e", background: "transparent",
            color: "#1a1a2e", fontSize: 16, fontWeight: 700, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}>View Active Drives</button>
        </div>
      </div>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20,
        maxWidth: 750, width: "100%", marginTop: 80, position: "relative", zIndex: 1,
      }}>
        {[
          { num: "12", label: "Drives Completed", color: "#FF6B35" },
          { num: "347", label: "Donations Made", color: "#4ECDC4" },
          { num: "₹2.8L", label: "Value Delivered", color: "#FF1654" },
          { num: "94%", label: "On-Time Delivery", color: "#7B2D8E" },
        ].map((s, i) => (
          <div key={i} style={{
            padding: "24px 16px", borderRadius: 20, background: "#fff",
            border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
            animation: `fadeInUp 0.6s ease-out ${0.2 + i * 0.1}s both`,
          }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: s.color, fontFamily: "'DM Sans', sans-serif" }}>{s.num}</div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function LiveGiftPreview({ form }) {
  const driveData = DRIVES.find(d => d.title === form.drive);
  const accentColor = driveData?.color || "#FF6B35";
  const giftType = driveData?.gift || "present";
  const hasContent = form.name || form.message || form.drive;
  const giftEmoji = { blanket: "🧣", book: "📖", kit: "💊", toy: "🧸", present: "🎁" }[giftType];

  return (
    <div style={{ position: "sticky", top: 84, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "2px", color: "#bbb", fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>
        Your gift, coming to life
      </div>
      <div style={{ width: 300, minHeight: 360, position: "relative", animation: "gentleBob 4s ease-in-out infinite" }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: 28,
          background: `linear-gradient(135deg, ${accentColor}18, ${accentColor}08, ${accentColor}18)`,
          backgroundSize: "200% 200%", animation: "wrapShimmer 4s linear infinite",
          border: `2px solid ${accentColor}25`, transition: "all 0.6s ease",
        }} />
        <div style={{
          position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
          width: 60, height: 24, borderRadius: "50%",
          background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
          animation: "ribbonWave 3s ease-in-out infinite",
          boxShadow: `0 4px 15px ${accentColor}30`, zIndex: 2, transition: "background 0.6s ease",
        }} />
        <div style={{
          position: "absolute", top: -2, left: "50%", transform: "translateX(-50%)",
          width: 4, height: 40, background: `${accentColor}60`, borderRadius: 2, zIndex: 1,
        }} />
        <div style={{ position: "relative", zIndex: 1, padding: "48px 28px 28px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{
            fontSize: 48, marginBottom: 16,
            filter: hasContent ? "none" : "grayscale(0.5)", transition: "filter 0.4s ease",
            animation: form.drive ? "heartbeat 2s ease-in-out infinite" : "none",
          }}>{giftEmoji}</div>
          <div style={{
            width: "100%", background: "#fff", borderRadius: 20, padding: "24px 20px",
            position: "relative", boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            border: "1px solid rgba(0,0,0,0.05)", minHeight: 180, transition: "all 0.3s ease",
          }}>
            <div style={{
              position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
              width: 16, height: 16, borderRadius: "50%",
              background: `${accentColor}15`, border: `2px solid ${accentColor}30`,
            }} />
            <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", width: 1, height: 14, background: `${accentColor}40` }} />
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#bbb", marginBottom: 2 }}>from</div>
            <div style={{
              fontFamily: "'Caveat', cursive", fontSize: 22, color: "#1a1a2e", minHeight: 28, marginBottom: 16,
              borderBottom: `1.5px dashed ${form.name ? accentColor + "40" : "#eee"}`, paddingBottom: 4, transition: "all 0.3s",
            }}>
              {form.name || <span style={{ color: "#ddd" }}>your name here...</span>}
            </div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#bbb", marginBottom: 2 }}>to</div>
            <div style={{
              fontFamily: "'Caveat', cursive", fontSize: 18, color: accentColor, minHeight: 24, marginBottom: 16,
              borderBottom: `1.5px dashed ${form.drive ? accentColor + "40" : "#eee"}`, paddingBottom: 4, transition: "all 0.3s",
            }}>
              {form.drive ? `${driveData?.emoji || "🎁"} ${form.drive}` : <span style={{ color: "#ddd" }}>choose a drive...</span>}
            </div>
            {form.amount && (
              <div style={{
                display: "inline-block", padding: "6px 14px", borderRadius: 20,
                background: `${accentColor}12`, color: accentColor, fontSize: 15, fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif", marginBottom: 14, animation: "fadeInUp 0.3s ease-out",
              }}>₹{Number(form.amount).toLocaleString()}</div>
            )}
            {form.message && (
              <div style={{
                fontFamily: "'Caveat', cursive", fontSize: 16, color: "#555", lineHeight: 1.7, marginTop: 8,
                padding: "12px 14px", borderRadius: 12, background: `${accentColor}05`,
                borderLeft: `3px solid ${accentColor}30`, animation: "fadeInUp 0.3s ease-out",
              }}>"{form.message}"</div>
            )}
            {form.items && (
              <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6, animation: "fadeInUp 0.3s ease-out" }}>
                {form.items.split(",").map((item, i) => (
                  <span key={i} style={{
                    padding: "4px 10px", borderRadius: 8, background: `${accentColor}10`,
                    color: accentColor, fontSize: 12, fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
                  }}>{item.trim()}</span>
                ))}
              </div>
            )}
          </div>
          {hasContent && [0,1,2,3,4].map(i => (
            <div key={i} style={{
              position: "absolute", width: 6, height: 6, borderRadius: "50%", background: accentColor,
              top: `${15 + Math.random() * 70}%`, left: `${5 + Math.random() * 90}%`,
              animation: `sparkle ${1.5 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`, opacity: 0,
            }} />
          ))}
        </div>
      </div>
      {form.drive && driveData && (
        <div style={{
          textAlign: "center", animation: "fadeInUp 0.5s ease-out",
          padding: "12px 20px", borderRadius: 14,
          background: `${accentColor}08`, border: `1px solid ${accentColor}15`, maxWidth: 280,
        }}>
          <div style={{ fontSize: 12, color: "#aaa", fontFamily: "'DM Sans', sans-serif", marginBottom: 4, textTransform: "uppercase", letterSpacing: "1px" }}>Delivering to</div>
          <div style={{ fontSize: 14, color: "#555", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{driveData.location}</div>
        </div>
      )}
    </div>
  );
}

function DonorForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", drive: "", amount: "", items: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = () => ({
    width: "100%", padding: "14px 18px", borderRadius: 12,
    border: "2px solid #eee", fontSize: 15, outline: "none",
    fontFamily: "'DM Sans', sans-serif", transition: "border-color 0.3s", boxSizing: "border-box",
  });

  if (submitted) return (
    <div style={{
      minHeight: "80vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 40,
      textAlign: "center", animation: "fadeInUp 0.6s ease-out",
    }}>
      <div style={{ fontSize: 72, marginBottom: 20, animation: "heartbeat 1.5s ease-in-out infinite" }}>🎉</div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#1a1a2e", marginBottom: 12 }}>
        Your gift is on its way, {form.name.split(" ")[0]}!
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#666", maxWidth: 460, lineHeight: 1.7 }}>
        We've packed everything up and your personal message is attached. Track the journey from the Track tab. You'll also get updates at <strong>{form.email}</strong>.
      </p>
    </div>
  );

  return (
    <section style={{ minHeight: "90vh", padding: "60px 24px", background: "linear-gradient(180deg, #FFF8F0 0%, #fff 100%)" }}>
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48, animation: "fadeInUp 0.5s ease-out" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1a1a2e", marginBottom: 12 }}>Make a Donation</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#888" }}>Fill in the details and watch your gift come together in real time.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 48, alignItems: "start" }}>
          <div style={{
            background: "#fff", borderRadius: 24, padding: "40px 36px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
            animation: "fadeInUp 0.6s ease-out 0.1s both",
          }}>
            {[
              { key: "name", label: "Full Name", placeholder: "Your full name", type: "text" },
              { key: "email", label: "Email", placeholder: "you@example.com", type: "email" },
              { key: "phone", label: "Phone", placeholder: "+91 98765 43210", type: "tel" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  type={f.type} placeholder={f.placeholder} style={inputStyle()}
                  onFocus={e => e.target.style.borderColor = "#FF6B35"}
                  onBlur={e => e.target.style.borderColor = "#eee"} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Select Drive</label>
              <select value={form.drive} onChange={e => setForm({ ...form, drive: e.target.value })}
                style={{ ...inputStyle(), background: "#fff", cursor: "pointer", color: form.drive ? "#1a1a2e" : "#aaa" }}>
                <option value="">Choose an active drive</option>
                {DRIVES.map(d => <option key={d.id} value={d.title}>{d.emoji} {d.title}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Amount (₹)</label>
                <input value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })}
                  type="number" placeholder="500" style={inputStyle()}
                  onFocus={e => e.target.style.borderColor = "#FF6B35"}
                  onBlur={e => e.target.style.borderColor = "#eee"} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Items (optional)</label>
                <input value={form.items} onChange={e => setForm({ ...form, items: e.target.value })}
                  placeholder="e.g. 5 blankets" style={inputStyle()}
                  onFocus={e => e.target.style.borderColor = "#FF6B35"}
                  onBlur={e => e.target.style.borderColor = "#eee"} />
              </div>
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Personal Message (optional)</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                placeholder="Add a note for the recipients..." rows={3}
                style={{ ...inputStyle(), resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = "#FF6B35"}
                onBlur={e => e.target.style.borderColor = "#eee"} />
            </div>
            <button onClick={() => form.name && form.email && form.drive && setSubmitted(true)} style={{
              width: "100%", padding: "16px", borderRadius: 14, border: "none",
              background: "linear-gradient(135deg, #FF6B35, #FF1654)",
              color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 30px rgba(255,107,53,0.25)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(255,107,53,0.35)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 8px 30px rgba(255,107,53,0.25)"; }}
            >Send This Gift →</button>
          </div>
          <LiveGiftPreview form={form} />
        </div>
      </div>
    </section>
  );
}

function LiveMemorialPreview({ card }) {
  const hasContent = card.name || card.message;
  const ac = card.color;

  return (
    <div style={{ position: "sticky", top: 84, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "2px", color: "#bbb", fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>
        Your letter, unfolding
      </div>
      <div style={{ width: 310, position: "relative", perspective: "600px" }}>
        <div style={{
          width: "100%", height: 200, borderRadius: "0 0 20px 20px",
          background: `linear-gradient(160deg, ${ac}25, ${ac}12)`,
          border: `2px solid ${ac}20`, position: "relative", overflow: "hidden", transition: "all 0.6s ease",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 80,
            background: `linear-gradient(180deg, ${ac}18, transparent)`,
            clipPath: "polygon(0 0, 50% 80%, 100% 0)", transition: "all 0.6s ease",
          }} />
          <div style={{
            position: "absolute", top: 48, left: "50%", transform: "translateX(-50%)",
            fontSize: 22, animation: hasContent ? "heartbeat 2s ease-in-out infinite" : "none",
            filter: hasContent ? "none" : "grayscale(0.5)", transition: "filter 0.4s",
          }}>🤍</div>
          <div style={{ position: "absolute", bottom: 30, left: 30, right: 30 }}>
            <div style={{ height: 2, background: `${ac}15`, borderRadius: 1, marginBottom: 8 }} />
            <div style={{ height: 2, background: `${ac}10`, borderRadius: 1, width: "70%" }} />
          </div>
        </div>
        <div style={{
          width: "92%", margin: "0 auto", marginTop: -160,
          background: "#fff", borderRadius: 18, padding: "28px 22px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.05)",
          minHeight: 280, position: "relative",
          transform: hasContent ? "translateY(0)" : "translateY(20px)",
          opacity: hasContent ? 1 : 0.5, transition: "all 0.5s ease", zIndex: 2,
        }}>
          <div style={{ position: "absolute", top: 12, right: 16, fontSize: 16, animation: "candleFlicker 2s ease-in-out infinite" }}>🕯️</div>
          <div style={{
            fontSize: 10, textTransform: "uppercase", letterSpacing: "3px",
            color: ac, fontWeight: 700, marginBottom: 14,
            fontFamily: "'DM Sans', sans-serif", paddingBottom: 10,
            borderBottom: `1px solid ${ac}20`, transition: "color 0.4s",
          }}>In Loving Memory</div>
          <div style={{ fontFamily: "'Caveat', cursive", fontSize: 26, color: "#1a1a2e", minHeight: 34, marginBottom: 6, transition: "all 0.3s" }}>
            {card.name || <span style={{ color: "#ddd", fontSize: 20 }}>their name...</span>}
          </div>
          {card.relationship && (
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa", marginBottom: 18, animation: "fadeInUp 0.3s ease-out" }}>
              Remembered by {card.relationship}
            </div>
          )}
          <div style={{
            fontFamily: "'Caveat', cursive", fontSize: 17, color: "#444", lineHeight: 1.8, minHeight: 80,
            padding: card.message ? "14px 0" : 0,
            borderTop: card.message ? `1px dashed ${ac}20` : "none", transition: "all 0.3s",
          }}>
            {card.message || <span style={{ color: "#ddd", fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>your words will appear here...</span>}
          </div>
          {card.drive && (
            <div style={{
              marginTop: 16, padding: "10px 14px", borderRadius: 12,
              background: `${ac}08`, border: `1px solid ${ac}15`,
              fontSize: 12, color: "#888", fontFamily: "'DM Sans', sans-serif",
              animation: "fadeInUp 0.3s ease-out",
            }}>
              This card travels with a donation to <strong style={{ color: "#555" }}>{card.drive}</strong> 💌
            </div>
          )}
          <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", fontSize: 14, opacity: 0.3, letterSpacing: 8 }}>✿ ✿ ✿</div>
        </div>
        {hasContent && [0,1,2,3].map(i => (
          <div key={i} style={{
            position: "absolute", width: 5, height: 5, borderRadius: "50%", background: ac,
            top: `${10 + Math.random() * 80}%`, left: `${Math.random() * 100}%`,
            animation: `sparkle ${1.5 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`, opacity: 0, zIndex: 3,
          }} />
        ))}
      </div>
    </div>
  );
}

function MemorialCards() {
  const [card, setCard] = useState({ name: "", relationship: "", message: "", drive: "", color: "#7B2D8E" });
  const [sent, setSent] = useState(false);
  const COLORS = ["#7B2D8E", "#FF6B35", "#4ECDC4", "#FF1654", "#1a1a2e"];

  const inputStyle = () => ({
    width: "100%", padding: "14px 18px", borderRadius: 12,
    border: "2px solid #eee", fontSize: 15, outline: "none",
    fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box", transition: "border-color 0.3s",
  });

  if (sent) return (
    <div style={{
      minHeight: "80vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 40,
      textAlign: "center", animation: "fadeInUp 0.6s ease-out",
    }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>🕊️</div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#1a1a2e", marginBottom: 12 }}>
        Your letter for {card.name} is on its way
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, color: "#666", maxWidth: 460, lineHeight: 1.7 }}>
        It will travel alongside your donation and arrive with warmth, carrying their memory to someone who needs it.
      </p>
    </div>
  );

  return (
    <section style={{ minHeight: "90vh", padding: "60px 24px", background: "linear-gradient(180deg, #F8F0FF 0%, #fff 100%)" }}>
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1a1a2e", marginBottom: 12 }}>Memorial Letters</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#888", maxWidth: 500, margin: "0 auto" }}>
            Honor someone you love. Write a letter that travels with your donation, carrying their memory forward.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: 48, alignItems: "start" }}>
          <div style={{
            background: "#fff", borderRadius: 24, padding: 36,
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
            animation: "fadeInUp 0.5s ease-out",
          }}>
            {[
              { key: "name", label: "In Memory Of", placeholder: "Their name" },
              { key: "relationship", label: "Your Relationship", placeholder: "e.g. Grandson, Friend, Student" },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>{f.label}</label>
                <input value={card[f.key]} onChange={e => setCard({ ...card, [f.key]: e.target.value })}
                  placeholder={f.placeholder} style={inputStyle()}
                  onFocus={e => e.target.style.borderColor = card.color}
                  onBlur={e => e.target.style.borderColor = "#eee"} />
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Attach to Drive</label>
              <select value={card.drive} onChange={e => setCard({ ...card, drive: e.target.value })}
                style={{ ...inputStyle(), background: "#fff", cursor: "pointer" }}>
                <option value="">Choose a drive</option>
                {DRIVES.map(d => <option key={d.id} value={d.title}>{d.emoji} {d.title}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Your Letter</label>
              <textarea value={card.message} onChange={e => setCard({ ...card, message: e.target.value })}
                placeholder="Write something from the heart..." rows={6}
                style={{ ...inputStyle(), resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = card.color}
                onBlur={e => e.target.style.borderColor = "#eee"} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#1a1a2e", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Letter Accent</label>
              <div style={{ display: "flex", gap: 10 }}>
                {COLORS.map(c => (
                  <div key={c} onClick={() => setCard({ ...card, color: c })} style={{
                    width: 32, height: 32, borderRadius: "50%", background: c, cursor: "pointer",
                    border: card.color === c ? "3px solid #1a1a2e" : "3px solid transparent",
                    transition: "border-color 0.2s", boxSizing: "border-box",
                  }} />
                ))}
              </div>
            </div>
            <button onClick={() => card.name && card.message && setSent(true)} style={{
              width: "100%", padding: "16px", borderRadius: 14, border: "none",
              background: `linear-gradient(135deg, ${card.color}, ${card.color}cc)`,
              color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", boxShadow: `0 8px 30px ${card.color}30`,
              transition: "transform 0.2s",
            }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
            >Send This Letter 🕊️</button>
          </div>
          <LiveMemorialPreview card={card} />
        </div>
      </div>
    </section>
  );
}

function ActiveDrives({ setActive }) {
  return (
    <section style={{ minHeight: "90vh", padding: "60px 24px", background: "linear-gradient(180deg, #FFF8F0 0%, #fff 100%)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1a1a2e", marginBottom: 12 }}>Active Drives</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#888" }}>Pick a cause. See exactly what's needed, where it's going, and how close we are.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: 24 }}>
          {DRIVES.map((d, i) => {
            const pct = Math.round((d.raised / d.goal) * 100);
            return (
              <div key={d.id} style={{
                background: "#fff", borderRadius: 24, padding: 32,
                border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
                animation: `fadeInUp 0.5s ease-out ${i * 0.1}s both`,
                transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.04)"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ fontSize: 40 }}>{d.emoji}</div>
                  <div style={{ padding: "6px 14px", borderRadius: 20, background: `${d.color}15`, color: d.color, fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>
                    {pct >= 90 ? "Almost There!" : "Active"}
                  </div>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#1a1a2e", marginBottom: 8 }}>{d.title}</h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", marginBottom: 16, lineHeight: 1.6 }}>
                  <strong style={{ color: "#555" }}>Needed:</strong> {d.items}<br />
                  <strong style={{ color: "#555" }}>Delivering to:</strong> {d.location}<br />
                  <strong style={{ color: "#555" }}>Deadline:</strong> {d.deadline}
                </p>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e", fontFamily: "'DM Sans', sans-serif" }}>₹{(d.raised / 1000).toFixed(1)}K raised</span>
                    <span style={{ fontSize: 14, color: "#888", fontFamily: "'DM Sans', sans-serif" }}>₹{(d.goal / 1000).toFixed(0)}K goal</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: "#f0f0f0", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 4, width: `${pct}%`, background: `linear-gradient(90deg, ${d.color}, ${d.color}cc)`, transition: "width 1s ease-out" }} />
                  </div>
                </div>
                <button onClick={() => setActive("Donate")} style={{
                  width: "100%", padding: "12px", borderRadius: 12, border: "none",
                  background: d.color, color: d.color === "#FFE66D" ? "#1a1a2e" : "#fff", fontSize: 14, fontWeight: 700,
                  cursor: "pointer", fontFamily: "'DM Sans', sans-serif", marginTop: 8,
                }}>Contribute to this drive →</button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Tracking() {
  const [query, setQuery] = useState("");
  const [tracked, setTracked] = useState(false);
  const [currentStage, setCurrentStage] = useState(2);

  return (
    <section style={{ minHeight: "90vh", padding: "60px 24px", background: "linear-gradient(180deg, #F0FFF8 0%, #fff 100%)" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1a1a2e", marginBottom: 12 }}>Track Your Donation</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#888" }}>Enter your name or email to see where your gift is right now.</p>
        </div>
        <div style={{ display: "flex", gap: 12, maxWidth: 500, margin: "0 auto 48px", animation: "fadeInUp 0.5s ease-out" }}>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Your name or email"
            style={{
              flex: 1, padding: "16px 20px", borderRadius: 14, border: "2px solid #eee",
              fontSize: 15, outline: "none", fontFamily: "'DM Sans', sans-serif",
            }}
            onFocus={e => e.target.style.borderColor = "#4ECDC4"}
            onBlur={e => e.target.style.borderColor = "#eee"} />
          <button onClick={() => { setTracked(true); setCurrentStage(Math.floor(Math.random() * 4)); }} style={{
            padding: "16px 28px", borderRadius: 14, border: "none",
            background: "linear-gradient(135deg, #4ECDC4, #2CB5AC)",
            color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap",
          }}>Track →</button>
        </div>
        {tracked && (
          <div style={{ animation: "fadeInUp 0.6s ease-out" }}>
            <div style={{
              background: "#fff", borderRadius: 24, padding: 40,
              boxShadow: "0 8px 40px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.05)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <div>
                  <div style={{ fontSize: 13, color: "#888", fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 4 }}>Donor</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#1a1a2e", fontFamily: "'DM Sans', sans-serif" }}>{query || "Demo Donor"}</div>
                </div>
                <div style={{
                  padding: "8px 16px", borderRadius: 20,
                  background: currentStage === 3 ? "rgba(78,205,196,0.15)" : "rgba(255,107,53,0.1)",
                  color: currentStage === 3 ? "#2CB5AC" : "#FF6B35",
                  fontSize: 13, fontWeight: 700, fontFamily: "'DM Sans', sans-serif",
                }}>{currentStage === 3 ? "Delivered ✓" : "In Progress"}</div>
              </div>
              <div style={{ position: "relative", paddingLeft: 32 }}>
                <div style={{ position: "absolute", left: 15, top: 0, bottom: 0, width: 2, background: "#eee" }} />
                {TRACKING_STAGES.map((s, i) => (
                  <div key={i} style={{ position: "relative", paddingBottom: i < 3 ? 36 : 0, animation: `fadeInUp 0.4s ease-out ${i * 0.15}s both` }}>
                    <div style={{
                      position: "absolute", left: -25, top: 2, width: 22, height: 22, borderRadius: "50%",
                      background: i <= currentStage ? "linear-gradient(135deg, #4ECDC4, #2CB5AC)" : "#eee",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, color: "#fff", fontWeight: 700,
                      boxShadow: i === currentStage ? "0 0 0 4px rgba(78,205,196,0.2)" : "none",
                    }}>{i <= currentStage ? "✓" : ""}</div>
                    <div style={{ opacity: i <= currentStage ? 1 : 0.4 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 18 }}>{s.icon}</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}>{s.label}</span>
                      </div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#888", margin: 0 }}>{s.desc}</p>
                      {i <= currentStage && (
                        <div style={{ fontSize: 12, color: "#bbb", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>
                          {["Mar 18, 2026 · 2:34 PM", "Mar 19, 2026 · 9:15 AM", "Mar 20, 2026 · 11:00 AM", "Mar 21, 2026 · 3:45 PM"][i]}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: 32, padding: 20, borderRadius: 16,
                background: "rgba(78,205,196,0.06)", border: "1px solid rgba(78,205,196,0.12)",
              }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#2CB5AC", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Delivery Details</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#555", lineHeight: 1.8 }}>
                  <strong>Drive:</strong> Winter Blanket Drive<br />
                  <strong>Destination:</strong> Bangalore North Shelters<br />
                  <strong>Items:</strong> 3 Blankets, 2 Sweaters<br />
                  <strong>Your Message:</strong> "Stay warm this winter 🧡"
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section style={{ minHeight: "80vh", padding: "60px 24px", background: "linear-gradient(180deg, #FFF8F0 0%, #fff 100%)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1a1a2e", marginBottom: 12 }}>What People Are Saying</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: "#888" }}>Real stories from organizers, donors, and recipients.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{
              background: "#fff", borderRadius: 24, padding: 32,
              border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
              animation: `fadeInUp 0.5s ease-out ${i * 0.12}s both`,
              position: "relative", overflow: "hidden", transition: "transform 0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${t.color}, ${t.color}88)` }} />
              <div style={{ fontSize: 36, color: `${t.color}30`, fontFamily: "'Playfair Display', serif", lineHeight: 1, marginBottom: 12 }}>"</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "#555", lineHeight: 1.7, marginBottom: 24 }}>{t.text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 14, fontWeight: 800, fontFamily: "'DM Sans', sans-serif",
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700, color: "#1a1a2e" }}>{t.name}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#aaa" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "48px 32px", background: "#1a1a2e", color: "#fff", textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "linear-gradient(135deg, #FF6B35, #FF1654)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, color: "#fff", fontWeight: 800,
        }}>W</div>
        <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.5px", fontFamily: "'DM Sans', sans-serif" }}>WarmHands</span>
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.5)", maxWidth: 400, margin: "0 auto" }}>
        Automating generosity so your warmth reaches the people who need it most.
      </p>
      <div style={{ marginTop: 24, fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>© 2026 WarmHands. All rights reserved.</div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  return (
    <div style={{ minHeight: "100vh", background: "#fff", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <Particles />
      <Nav active={active} setActive={setActive} />
      <main style={{ position: "relative", zIndex: 1 }}>
        {active === "Home" && <Hero setActive={setActive} />}
        {active === "Donate" && <DonorForm />}
        {active === "Drives" && <ActiveDrives setActive={setActive} />}
        {active === "Track" && <Tracking />}
        {active === "Memorials" && <MemorialCards />}
        {active === "Testimonials" && <TestimonialsSection />}
      </main>
      <Footer />
    </div>
  );
} 