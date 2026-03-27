import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Utensils, Bike, Store, ChevronRight, CheckCircle2, Sparkles, MapPin, Zap, Menu, X, ShoppingBag, ArrowRight, Coffee, Flame, Star, Clock } from 'lucide-react';

// ==========================================
// OOP BUSINESS LOGIC LAYER (Services)
// ==========================================
class AudioEngine {
  constructor() {
    this.successSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
    this.successSound.volume = 0.5;
  }
  playSuccess() {
    this.successSound.currentTime = 0;
    this.successSound.play().catch(e => console.log("Audio play blocked by browser:", e));
  }
}

class WaitlistSystem {
  constructor() {
    this.entries = [];
  }
  
  async submitEntry(data) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!data.email || !data.role) {
          reject(new Error("Missing required fields"));
        } else {
          this.entries.push({ ...data, timestamp: new Date() });
          resolve({ status: 'success', message: 'Welcome to the inner circle.' });
        }
      }, 1200);
    });
  }
}

class SimulatedAIEngine {
  processPrompt(prompt) {
    const text = prompt.toLowerCase();
    const responses = [];
    
    if (text.includes("spicy") || text.includes("pepper")) {
      responses.push("Scanning for high-heat options...");
      responses.push("Found 2 top-rated spots serving spicy wings and pepper soup nearby.");
    } else if (text.includes("budget") || text.includes("cheap") || text.match(/\d+/)) {
      responses.push("Analyzing your budget...");
      responses.push("Located 4 combo meals under your price limit with free delivery.");
    } else if (text.includes("healthy") || text.includes("salad")) {
      responses.push("Checking fresh, healthy options...");
      responses.push("A nearby vendor just listed fresh grilled chicken salads. ETA 18 mins.");
    } else {
      responses.push("Analyzing current campus trends...");
      responses.push("Shawarma and Jollof Rice are trending right now in your block. Queuing up the fastest vendor.");
    }
    
    return responses.join(" ");
  }
}

const audioController = new AudioEngine();
const platformSystem = new WaitlistSystem();
const aiSystem = new SimulatedAIEngine();

// ==========================================
// PREMIUM UPGRADE: DYNAMIC ISLAND TRACKER
// ==========================================
const DynamicIslandTracker = () => {
  const [expanded, setExpanded] = useState(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (expanded) {
      const timer1 = setTimeout(() => setStage(1), 1500);
      const timer2 = setTimeout(() => setStage(2), 3500);
      return () => { clearTimeout(timer1); clearTimeout(timer2); };
    } else {
      setStage(0);
    }
  }, [expanded]);

  return (
    <div 
      onClick={() => setExpanded(!expanded)}
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#ffffff',
        color: '#111',
        borderRadius: '50px',
        padding: expanded ? '20px' : '10px 20px',
        width: expanded ? '340px' : '180px',
        height: expanded ? '140px' : '45px',
        zIndex: 1000,
        boxShadow: '0 10px 30px rgba(230,0,0,0.15)',
        cursor: 'pointer',
        transition: 'all 0.5s cubic-bezier(0.32, 0.72, 0, 1)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: expanded ? 'flex-start' : 'center',
        alignItems: 'center',
        overflow: 'hidden',
        border: '1px solid rgba(230,0,0,0.1)'
      }}
    >
      {!expanded ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 700, color: '#e60000' }}>
          <span className="pulse-dot" style={{ width: '8px', height: '8px', background: '#e60000', borderRadius: '50%', display: 'inline-block' }}></span>
          1 Active Order
        </div>
      ) : (
        <div style={{ width: '100%', animation: 'fade-in 0.5s ease forwards' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <span style={{ fontSize: '13px', color: '#666', fontWeight: 600 }}>Order #ODG-LCU-99</span>
            <span style={{ fontSize: '13px', color: '#e60000', fontWeight: 800 }}>12 Mins Away</span>
          </div>
          <h4 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: 800 }}>
            {stage === 0 && "Grabbing your meal..."}
            {stage === 1 && "Rider is at Bodija..."}
            {stage === 2 && "Approaching Lead City Gate!"}
          </h4>
          <div style={{ height: '6px', background: '#f0f0f0', borderRadius: '6px', overflow: 'hidden', width: '100%' }}>
            <div style={{ 
              height: '100%', background: '#e60000', 
              width: stage === 0 ? '30%' : stage === 1 ? '60%' : '95%',
              transition: 'width 1.5s ease-in-out'
            }}></div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// ELEGANT FLOATING BACKGROUND COMPONENT
// ==========================================
const FloatingBackground = () => (
  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', opacity: 0.1, pointerEvents: 'none', zIndex: 1 }}>
    <Utensils style={{ position: 'absolute', top: '15%', left: '10%', animation: 'float-slow 8s infinite ease-in-out' }} size={64} color="white" />
    <Coffee style={{ position: 'absolute', top: '65%', left: '8%', animation: 'float-slow 10s infinite ease-in-out' }} size={48} color="white" />
    <Bike style={{ position: 'absolute', top: '25%', right: '15%', animation: 'float-slow 7s infinite ease-in-out reverse' }} size={72} color="white" />
    <ShoppingBag style={{ position: 'absolute', top: '75%', right: '12%', animation: 'float-slow 9s infinite ease-in-out' }} size={56} color="white" />
    <Flame style={{ position: 'absolute', top: '45%', left: '50%', animation: 'float-slow 11s infinite ease-in-out reverse' }} size={80} color="white" />
  </div>
);

// ==========================================
// MAIN REACT APPLICATION
// ==========================================
export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState('user');
  const [formData, setFormData] = useState({ name: '', email: '', campus: 'Lead City University' });
  const [status, setStatus] = useState('idle');

  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  const campuses = [
    { name: "Ajayi Crowther Univ.", location: "Oyo • Main Campus", status: "LIVE", time: "15 min" },
    { name: "Lead City Univ.", location: "Ibadan • City Campus", status: "LIVE", time: "12 min" },
    { name: "University of Ibadan", location: "Ibadan • Central", status: "ONBOARDING", time: "20 min" },
    { name: "The Polytechnic Ibadan", location: "Ibadan • North", status: "ONBOARDING", time: "--" }
  ];

  const handleAiSubmit = (e) => {
    e.preventDefault();
    if(!aiPrompt) return;
    setAiLoading(true);
    setAiResponse("");
    setTimeout(() => {
      const dynamicReply = aiSystem.processPrompt(aiPrompt);
      setAiResponse(dynamicReply);
      setAiLoading(false);
    }, 1500);
  };

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await platformSystem.submitEntry({ ...formData, role: activeRole });
      setStatus('success');
      audioController.playSuccess();
      
      const duration = 3 * 1000;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#e60000', '#ffffff', '#ff4d4d'] });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#e60000', '#ffffff', '#ff4d4d'] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    } catch (error) {
      console.error(error);
      setStatus('idle');
    }
  };

  return (
    <div className="main-wrapper">
      <DynamicIslandTracker />
      
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
          
          :root {
            --bg-white: #ffffff;
            --bg-red: #e60000;
            --bg-red-gradient: linear-gradient(135deg, #e60000 0%, #b30000 100%);
            --text-dark: #0f172a;
            --text-light: #ffffff;
            --text-muted: #64748b;
          }

          * { box-sizing: border-box; }
          body { margin: 0; background: var(--bg-white); color: var(--text-dark); font-family: 'Plus Jakarta Sans', sans-serif; overflow-x: hidden; scroll-behavior: smooth; }
          
          .main-wrapper { position: relative; width: 100%; }
          
          /* Full Bleed Sections for 60/40 Split */
          .section-white { background: var(--bg-white); color: var(--text-dark); padding: 120px 5%; }
          .section-red { background: var(--bg-red-gradient); color: var(--text-light); padding: 120px 5%; position: relative; overflow: hidden; }
          .container { max-width: 1400px; margin: 0 auto; width: 100%; }
          @media (max-width: 768px) { .section-white, .section-red { padding: 80px 5%; } }
          
          /* Typography */
          .heading { font-size: clamp(48px, 8vw, 84px); font-weight: 900; line-height: 1.1; letter-spacing: -2px; margin: 0 0 24px 0; }
          .subheading { font-size: clamp(18px, 2.5vw, 22px); line-height: 1.6; max-width: 700px; font-weight: 500; opacity: 0.95; }
          .text-red { color: var(--bg-red); }
          
          /* Animations */
          .pulse-dot { animation: pulse 2s infinite; }
          @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(255, 255, 255, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
          }
          @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes float-slow {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }

          /* Clean Nav */
          .glass-nav { position: fixed; top: 0; width: 100%; padding: 15px 5%; display: flex; justify-content: space-between; align-items: center; background: rgba(255, 255, 255, 0.98); backdrop-filter: blur(20px); z-index: 90; box-shadow: 0 4px 20px rgba(0,0,0,0.03); }
          .nav-links { display: flex; gap: 40px; align-items: center; }
          .mobile-menu-btn { display: none; background: none; border: none; cursor: pointer; color: var(--text-dark); }
          
          @media (max-width: 768px) { 
            .nav-links { display: none; flex-direction: column; position: absolute; top: 75px; left: 0; width: 100%; background: white; padding: 30px 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
            .nav-links.open { display: flex; }
            .mobile-menu-btn { display: block; }
          }

          .nav-link { color: var(--text-dark); text-decoration: none; font-weight: 700; font-size: 16px; transition: 0.3s; }
          .nav-link:hover { color: var(--bg-red); }
          
          /* Borderless UI Elements */
          .badge { background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 10px 20px; border-radius: 50px; font-size: 14px; font-weight: 800; display: inline-flex; align-items: center; gap: 10px; margin-bottom: 30px; letter-spacing: 1px; text-transform: uppercase; border: 1px solid rgba(255,255,255,0.3); }
          
          /* Ticker */
          .ticker-wrap { padding: 20px 0; background: #0f172a; color: white; overflow: hidden; white-space: nowrap; }
          .ticker { display: inline-block; animation: scroll-left 25s linear infinite; font-size: 16px; font-weight: 700; }
          @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

          /* Forms - Borderless */
          .input-clean { width: 100%; background: #f8f9fa; border: none; color: var(--text-dark); padding: 20px; border-radius: 12px; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 16px; transition: 0.3s; outline: none; margin-bottom: 20px; font-weight: 600; }
          .input-clean:focus { background: #f1f5f9; box-shadow: inset 0 0 0 2px var(--bg-red); }
          
          /* Role Selector - Borderless */
          .role-selector { display: flex; gap: 10px; margin-bottom: 30px; flex-wrap: wrap; }
          .role-btn { flex: 1; min-width: 100px; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 16px; border: none; background: rgba(255,255,255,0.1); color: white; border-radius: 12px; cursor: pointer; font-weight: 800; transition: 0.3s; font-size: 16px; }
          .role-btn.active { background: white; color: var(--bg-red); }
          
          /* Buttons */
          .btn-solid-white { background: white; color: var(--bg-red); border: none; padding: 18px 40px; border-radius: 50px; font-weight: 800; cursor: pointer; transition: 0.3s; font-size: 18px; display: inline-flex; align-items: center; gap: 10px; }
          .btn-solid-white:hover { transform: translateY(-3px); box-shadow: 0 15px 30px rgba(0,0,0,0.2); }
          
          .btn-solid-red { background: var(--bg-red); color: white; border: none; padding: 18px 40px; border-radius: 50px; font-weight: 800; cursor: pointer; transition: 0.3s; font-size: 18px; display: inline-flex; align-items: center; gap: 10px; }
          .btn-solid-red:hover { transform: translateY(-3px); box-shadow: 0 15px 30px rgba(230,0,0,0.3); }

          .btn-text-white { background: transparent; color: white; border: none; padding: 18px 20px; font-weight: 800; cursor: pointer; transition: 0.3s; font-size: 18px; display: inline-flex; align-items: center; gap: 8px; }
          .btn-text-white:hover { opacity: 0.8; }

          /* Grids - Align Properly */
          .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; position: relative; z-index: 2; }
          .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 60px; }
          @media (max-width: 1024px) { .grid-2 { grid-template-columns: 1fr; gap: 60px; } }
          
          /* Glassmorphism Hero Card */
          .glass-card-hero { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 32px; padding: 40px; box-shadow: 0 30px 60px rgba(0,0,0,0.2); animation: float-slow 6s infinite ease-in-out; }
          @media (max-width: 1024px) { .glass-card-hero { display: none; } } /* Hide graphic on mobile to keep it clean */
        `}
      </style>

      {/* --- NAVBAR --- */}
      <nav className="glass-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          {/* Logo is now fully visible and properly sized */}
          <img src="/logo.png" alt="ODG Logo" style={{ height: '45px', objectFit: 'contain' }} />
          <h1 style={{ margin: 0, fontWeight: 900, fontSize: '32px', letterSpacing: '-1px' }}>
            ODG<span className="text-red">.</span>
          </h1>
        </div>
        
        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <div className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#ai" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>ODG AI</a>
          <a href="#campuses" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Campuses</a>
          <a href="#waitlist" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Partner</a>
          <button className="btn-solid-red" style={{ padding: '12px 30px', fontSize: '16px' }}>Sign In</button>
        </div>
      </nav>

      {/* --- ELEGANT HERO SECTION (40% RED GRADIENT WITH FLOATING ICONS) --- */}
      <header className="section-red" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
        <FloatingBackground /> {/* Adds the elegant subtle food icons */}
        
        <div className="container grid-2">
          {/* Left Side: Copy */}
          <div>
            <div className="badge">
              <span className="pulse-dot" style={{ width: 10, height: 10, background: 'white', borderRadius: '50%' }}></span> 
              NOW LIVE IN IBADAN & OYO
            </div>
            <h2 className="heading">
              Skip the Walk.<br />
              Campus Meals, Delivered.
            </h2>
            <p className="subheading" style={{ marginBottom: '50px' }}>
              The premium food delivery network for top Nigerian universities. Hot meals delivered from your favorite spots to your exact hostel in 15-25 minutes.
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <button className="btn-solid-white" onClick={() => document.getElementById('waitlist').scrollIntoView()}>
                <ShoppingBag size={24} /> Order Now
              </button>
              <button className="btn-text-white" onClick={() => document.getElementById('campuses').scrollIntoView()}>
                Explore Campuses <ArrowRight size={24} />
              </button>
            </div>
          </div>

          {/* Right Side: Elegant Glassmorphism Graphic */}
          <div className="glass-card-hero">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ background: 'white', padding: '12px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <Flame color="var(--bg-red)" size={28} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, opacity: 0.8 }}>Trending Now</div>
                    <div style={{ fontSize: '20px', fontWeight: 900 }}>Spicy Chicken Burger</div>
                  </div>
               </div>
               <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: 800 }}>
                  ₦4,500
               </div>
            </div>
            
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <MapPin size={18} opacity={0.8} /> <span style={{ fontWeight: 600 }}>Delivery to Block C</span>
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={18} opacity={0.8} /> <span style={{ fontWeight: 600 }}>ETA: 12 Minutes</span>
               </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', color: 'var(--text-dark)', padding: '15px 20px', borderRadius: '16px', fontWeight: 800 }}>
               <Star color="#f59e0b" fill="#f59e0b" size={20} /> 4.9 Rated Vendor
            </div>
          </div>

        </div>
      </header>

      {/* --- TICKER --- */}
      <div className="ticker-wrap">
        <div className="ticker">
          {[1,2,3,4].map(i => (
            <span key={i}>
              🔥 <span style={{ color: '#e60000' }}>Order #ACU102:</span> Chicken Burger - 12m away &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              🟢 <span style={{ color: '#00FF00' }}>Order #LCU44:</span> Jollof Rice - Delivered &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              🚀 <span style={{ color: '#00ccff' }}>Order #UI90:</span> Parfait - Preparing &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* --- DYNAMIC MVP AI SECTION (WHITE) --- */}
      <section id="ai" className="section-white">
        <div className="container grid-2">
          <div>
            <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--bg-red)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} /> Smart Ordering
            </div>
            <h3 className="heading" style={{ fontSize: 'clamp(48px, 6vw, 72px)', color: 'var(--text-dark)' }}>
              Meet <span className="text-red">ODG AI.</span>
            </h3>
            <p className="subheading" style={{ color: 'var(--text-muted)' }}>
              Tell us what you're craving, your budget, or your dietary needs. Our dynamic engine scans the campus instantly to find the perfect match without you scrolling menus.
            </p>
          </div>
          
          <div style={{ background: '#f8f9fa', padding: '40px', borderRadius: '24px' }}>
            <form onSubmit={handleAiSubmit}>
              <textarea 
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., 'I have ₦3000, I need something healthy delivered to Block C right now...'"
                style={{ width: '100%', height: '180px', background: 'white', border: 'none', outline: 'none', color: 'var(--text-dark)', fontSize: '18px', resize: 'none', fontFamily: '"Plus Jakarta Sans", sans-serif', padding: '24px', borderRadius: '16px', fontWeight: 600, boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}
              />
              
              {aiResponse && (
                <div style={{ background: 'rgba(230,0,0,0.05)', padding: '24px', borderRadius: '16px', color: 'var(--bg-red)', fontSize: '18px', marginTop: '24px', lineHeight: 1.6, fontWeight: 700 }}>
                  {aiResponse}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '30px' }}>
                <span style={{ fontSize: '16px', color: 'var(--text-muted)', fontWeight: 800 }}>{aiLoading ? 'Scanning Ibadan...' : 'Dynamic Context Engine'}</span>
                <button type="submit" className="btn-solid-red">
                  Generate Order
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* --- OOP WAITLIST / PARTNER SECTION (RED) --- */}
      <section id="waitlist" className="section-red">
        <FloatingBackground />
        <div className="container grid-2">
          <div>
            <h2 className="heading">
              Join the Ecosystem.
            </h2>
            <p className="subheading" style={{ marginBottom: '50px' }}>
              We are aggressively expanding ODG deliveries. Whether you want to order food, list your restaurant, or earn as a rider, secure your spot today.
            </p>
            <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '56px', fontWeight: 900 }}>15-25m</div>
                <div style={{ fontSize: '18px', fontWeight: 800, opacity: 0.8 }}>Avg. Delivery ETA</div>
              </div>
              <div>
                <div style={{ fontSize: '56px', fontWeight: 900 }}>20+</div>
                <div style={{ fontSize: '18px', fontWeight: 800, opacity: 0.8 }}>Campuses Slated</div>
              </div>
            </div>
          </div>

          <div>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0', animation: 'fade-in 0.5s ease' }}>
                <CheckCircle2 size={80} color="#ffffff" style={{ margin: '0 auto 24px' }} />
                <h2 style={{ fontSize: '40px', marginBottom: '16px', fontWeight: 900 }}>Welcome to ODG.</h2>
                <p style={{ fontSize: '20px', opacity: 0.9 }}>We've received your details. Keep an eye on your email for the next steps.</p>
                <button onClick={() => setStatus('idle')} className="btn-solid-white" style={{ marginTop: '30px' }}>
                  Register Another Role
                </button>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '32px' }}>
                  <h3 style={{ fontSize: '36px', margin: '0 0 10px 0', fontWeight: 900 }}>Register Interest</h3>
                  <p style={{ fontSize: '18px', fontWeight: 600, margin: 0, opacity: 0.9 }}>Select your role to join the network.</p>
                </div>

                <div className="role-selector">
                  <button className={`role-btn ${activeRole === 'user' ? 'active' : ''}`} onClick={() => setActiveRole('user')} type="button"><Utensils size={24} /> Order</button>
                  <button className={`role-btn ${activeRole === 'vendor' ? 'active' : ''}`} onClick={() => setActiveRole('vendor')} type="button"><Store size={24} /> Vendor</button>
                  <button className={`role-btn ${activeRole === 'rider' ? 'active' : ''}`} onClick={() => setActiveRole('rider')} type="button"><Bike size={24} /> Rider</button>
                </div>

                <form onSubmit={handleWaitlistSubmit}>
                  <input required type="text" className="input-clean" placeholder={activeRole === 'vendor' ? "Full Name / Business Name (e.g., Iya Basira)" : "Full Name"} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  
                  <input required type="email" className="input-clean" placeholder="Email Address (e.g., you@university.edu.ng)" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  
                  <select className="input-clean" style={{ appearance: 'none' }} value={formData.campus} onChange={(e) => setFormData({...formData, campus: e.target.value})}>
                    {campuses.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                  </select>
                  
                  <button type="submit" className="btn-solid-white" style={{ width: '100%', justifyContent: 'center' }} disabled={status === 'loading'}>
                    {status === 'loading' ? 'Processing...' : <><Zap size={24} /> Secure Access</>}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* --- CAMPUSES GRID (WHITE) --- */}
      <section id="campuses" className="section-white">
        <div className="container">
          <h3 className="heading" style={{ color: 'var(--text-dark)', marginBottom: '16px' }}>Coverage Areas</h3>
          <p className="subheading" style={{ color: 'var(--text-muted)', marginBottom: '60px' }}>Serving top university campuses across Nigeria.</p>
          
          <div className="grid-3">
            {campuses.map((campus, index) => (
              <div key={index} className="campus-item" style={{ paddingBottom: '30px', borderBottom: '2px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ color: campus.status === 'LIVE' ? 'var(--bg-red)' : 'var(--text-muted)', fontSize: '14px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {campus.status === 'LIVE' ? '● Live Now' : '○ Onboarding'}
                  </span>
                  <span style={{ color: 'var(--text-dark)', fontSize: '18px', fontWeight: 800 }}>{campus.time}</span>
                </div>
                <h4 style={{ fontSize: '32px', margin: '0 0 12px 0', fontWeight: 900, color: 'var(--text-dark)' }}>{campus.name}</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}><MapPin size={20}/> {campus.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PREMIUM FOOTER (WHITE) --- */}
      <footer className="section-white" style={{ paddingTop: '80px', paddingBottom: '40px', borderTop: '2px solid #f8f9fa' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '60px', marginBottom: '80px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '24px' }}>
                <img src="/logo.png" alt="ODG Logo" style={{ height: '45px', objectFit: 'contain' }} />
                <h1 style={{ margin: 0, fontWeight: 900, fontSize: '36px' }}>ODG<span className="text-red">.</span></h1>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '18px', lineHeight: 1.6, fontWeight: 600 }}>Enjoy your favorite campus meals without the walk. Delivered hot and fresh to your doorstep.</p>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--text-dark)', fontWeight: 900, marginBottom: '30px', fontSize: '20px' }}>Platform</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <a href="#campuses" className="nav-link">Campuses</a>
                <a href="#ai" className="nav-link">ODG Context AI</a>
              </div>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--text-dark)', fontWeight: 900, marginBottom: '30px', fontSize: '20px' }}>Partner</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <a href="#waitlist" className="nav-link">Become a Vendor</a>
                <a href="#waitlist" className="nav-link">Become a Rider</a>
              </div>
            </div>
          </div>
          
          <div style={{ borderTop: '2px solid #f1f5f9', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '16px', flexWrap: 'wrap', gap: '20px', fontWeight: 700 }}>
            <span>© 2026 ODG Deliveries. All rights reserved.</span>
            <div style={{ display: 'flex', gap: '40px' }}>
               <a href="#" className="nav-link">Privacy Policy</a>
               <a href="#" className="nav-link">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}