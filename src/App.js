import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Calendar, Utensils, Volume2, VolumeX, Heart, Star } from 'lucide-react';

// ========== STYLES COMPONENT ==========
const WeddingStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Crimson+Text:wght@400;600&family=Cinzel+Decorative:wght@400;700&family=Tiro+Telugu&display=swap');

    :root {
      --primary-maroon: #7f1d1d;
      --secondary-maroon: #991b1b;
      --accent-gold: #d4af37;
      --light-gold: #f7e7b1;
      --cream: #fefdfb;
      --warm-white: #faf9f7;
      --text-dark: #1a1a1a;
      --shadow-soft: 0 10px 40px rgba(0,0,0,0.1);
      --shadow-medium: 0 20px 60px rgba(0,0,0,0.15);
      --border-elegant: 1px solid rgba(212,175,55,0.3);
    }

    * { 
      box-sizing: border-box; 
    }
    
    body {
      margin: 0;
      background: var(--cream);
      color: var(--text-dark);
      font-family: 'Crimson Text', serif;
      line-height: 1.6;
      overflow-x: hidden;
    }

    .font-playfair { font-family: 'Playfair Display', serif; }
    .font-cinzel { font-family: 'Cinzel Decorative', cursive; }
    .font-telugu { font-family: 'Tiro Telugu', serif; }

    /* Enhanced site frame */
    .enhanced-site {
      min-height: 100vh;
      position: relative;
    }

    .enhanced-site::before {
      content: "";
      position: fixed;
      inset: 12px;
      border: 3px solid transparent;
      background: linear-gradient(45deg, var(--accent-gold), transparent, var(--accent-gold)) border-box;
      -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      z-index: 50;
      pointer-events: none;
      opacity: 0.7;
      filter: drop-shadow(0 0 10px rgba(212,175,55,0.3));
    }

    /* Enhanced background */
    .bg-stage {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
    }

    .gradient-bg {
      position: absolute;
      inset: 0;
      background: 
        radial-gradient(circle at 20% 30%, rgba(212,175,55,0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(127,29,29,0.1) 0%, transparent 50%),
        linear-gradient(135deg, #fefdfb 0%, #f9f7f4 50%, #f5f1eb 100%);
    }

    .particles {
      position: absolute;
      inset: 0;
    }

    .particle {
      position: absolute;
      width: 4px;
      height: 4px;
      background: radial-gradient(circle, rgba(212,175,55,0.8), transparent);
      border-radius: 50%;
      animation: float linear infinite;
    }

    @keyframes float {
      0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
    }

    .layer {
      position: absolute;
      inset: 0;
    }

    .temple {
      animation: gentle-sway 60s ease-in-out infinite;
    }

    @keyframes gentle-sway {
      0%, 100% { transform: translateX(0) scale(1); }
      50% { transform: translateX(-1%) scale(1.01); }
    }

    .mandap-enhanced {
      position: absolute;
      bottom: 8vh;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      width: 60vw;
      max-width: 800px;
    }

    .pillar-enhanced {
      width: 80px;
      height: 35vh;
      background: linear-gradient(
        to bottom,
        #d4af37,
        #b8860b 20%,
        #8b4513 80%,
        #5d2e0a
      );
      border-radius: 8px;
      position: relative;
      margin: 0 20vw;
      box-shadow: 
        inset 0 0 20px rgba(255,255,255,0.2),
        0 15px 40px rgba(0,0,0,0.3);
    }

    .pillar-enhanced::before {
      content: '';
      position: absolute;
      top: -20px;
      left: -10px;
      right: -10px;
      height: 40px;
      background: linear-gradient(to bottom, #d4af37, #b8860b);
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .sacred-fire {
      position: absolute;
      bottom: -5vh;
      left: 50%;
      transform: translateX(-50%);
      width: 140px;
      height: 140px;
    }

    .fire-base {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 100px;
      height: 30px;
      background: radial-gradient(ellipse, #8b4513, #5d2e0a);
      border-radius: 50%;
      box-shadow: 0 0 20px rgba(139,69,19,0.5);
    }

    .fire-glow {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      width: 120px;
      height: 120px;
      background: radial-gradient(circle, rgba(255,165,0,0.3), transparent 70%);
      border-radius: 50%;
      filter: blur(10px);
      animation: glow-pulse 2s ease-in-out infinite alternate;
    }

    @keyframes glow-pulse {
      0% { transform: translateX(-50%) scale(0.9); opacity: 0.6; }
      100% { transform: translateX(-50%) scale(1.1); opacity: 0.9; }
    }

    .flame {
      position: absolute;
      bottom: 25px;
      left: 50%;
      background: radial-gradient(
        ellipse 60% 80% at 50% 90%,
        #fff5cc 0%,
        #ffd700 30%,
        #ff8c00 70%,
        #ff4500 100%
      );
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      transform-origin: 50% 100%;
      filter: blur(0.5px);
      mix-blend-mode: screen;
    }

    .enhanced-f1 {
      width: 60px;
      height: 80px;
      margin-left: -30px;
      animation: divine-flame 2.2s ease-in-out infinite;
    }

    .enhanced-f2 {
      width: 40px;
      height: 60px;
      margin-left: -20px;
      animation: divine-flame 1.8s ease-in-out infinite 0.3s;
    }

    .enhanced-f3 {
      width: 28px;
      height: 45px;
      margin-left: -14px;
      animation: divine-flame 1.5s ease-in-out infinite 0.6s;
    }

    @keyframes divine-flame {
      0%, 100% { 
        transform: translateY(0) rotate(-1deg) scaleX(1); 
      }
      25% { 
        transform: translateY(-8px) rotate(1deg) scaleX(1.05); 
      }
      50% { 
        transform: translateY(-4px) rotate(-0.5deg) scaleX(0.98); 
      }
      75% { 
        transform: translateY(-6px) rotate(0.8deg) scaleX(1.02); 
      }
    }

    .petals-enhanced {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .petal {
      position: absolute;
      top: -8vh;
      background: linear-gradient(
        45deg,
        rgba(255, 182, 193, 0.9),
        rgba(255, 105, 180, 0.8),
        rgba(255, 69, 0, 0.7)
      );
      border-radius: 70% 30% 70% 30% / 60% 40% 60% 40%;
      box-shadow: 
        0 0 10px rgba(255, 105, 180, 0.4),
        inset 0 0 5px rgba(255, 255, 255, 0.3);
      animation: enhanced-petal-fall linear infinite;
    }

    @keyframes enhanced-petal-fall {
      0% { 
        transform: translateY(-10vh) translateX(0) rotate(0deg) scale(0.8); 
        opacity: 0;
      }
      10% {
        opacity: 1;
        transform: translateY(10vh) translateX(-5vw) rotate(45deg) scale(1);
      }
      90% {
        opacity: 0.8;
        transform: translateY(90vh) translateX(-30vw) rotate(450deg) scale(0.6);
      }
      100% { 
        transform: translateY(110vh) translateX(-40vw) rotate(540deg) scale(0.3); 
        opacity: 0;
      }
    }

    .elegant-vignette {
      position: absolute;
      inset: 0;
      background: 
        radial-gradient(circle at 50% 20%, transparent 40%, rgba(0,0,0,0.1) 100%),
        linear-gradient(to bottom, transparent 0%, rgba(127,29,29,0.05) 100%);
      pointer-events: none;
    }

    /* Main content container */
    .main-container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 10;
      padding: 0 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }

    /* Enhanced content styles */
    .countdown {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1.5rem;
      margin: 3rem auto;
      flex-wrap: wrap;
      width: 100%;
      max-width: 600px;
    }

    .countdown-box {
      flex: 1;
      min-width: 100px;
      max-width: 120px;
      padding: 1.5rem 1rem;
      text-align: center;
      background: rgba(255, 255, 255, 0.9);
      border: var(--border-elegant);
      border-radius: 16px;
      backdrop-filter: blur(20px);
      box-shadow: var(--shadow-soft);
      position: relative;
      overflow: hidden;
    }

    .countdown-box::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
    }

    .countdown-num {
      display: block;
      font-size: 3rem;
      font-family: 'Playfair Display', serif;
      font-weight: 700;
      color: var(--primary-maroon);
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .countdown-unit {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: var(--secondary-maroon);
      font-weight: 600;
    }

    .ornate-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      margin: 4rem auto;
      width: 100%;
      max-width: 400px;
      position: relative;
    }

    .line {
      height: 2px;
      flex: 1;
      background: linear-gradient(
        to right, 
        transparent, 
        var(--accent-gold) 20%, 
        var(--accent-gold) 80%, 
        transparent
      );
      position: relative;
    }

    .gem-container {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .gem-icon {
      width: 36px;
      height: 36px;
      color: var(--accent-gold);
      z-index: 2;
      position: relative;
      filter: drop-shadow(0 2px 8px rgba(212,175,55,0.3));
    }

    .gem-glow {
      position: absolute;
      width: 60px;
      height: 60px;
      background: radial-gradient(circle, rgba(212,175,55,0.2), transparent 70%);
      border-radius: 50%;
      animation: gem-pulse 3s ease-in-out infinite;
    }

    @keyframes gem-pulse {
      0%, 100% { transform: scale(1); opacity: 0.5; }
      50% { transform: scale(1.2); opacity: 0.8; }
    }

    .enhanced-card {
      backdrop-filter: blur(25px);
      background: rgba(255, 255, 255, 0.85);
      border: var(--border-elegant);
      border-radius: 20px;
      box-shadow: var(--shadow-medium);
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .enhanced-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
    }

    .icon-wrapper {
      width: 80px;
      height: 80px;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(212,175,55,0.1), rgba(127,29,29,0.1));
      border: 2px solid rgba(212,175,55,0.3);
      position: relative;
    }

    .icon-wrapper::before {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: 50%;
      background: linear-gradient(45deg, var(--accent-gold), transparent, var(--accent-gold));
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .enhanced-card:hover .icon-wrapper::before {
      opacity: 0.3;
    }

    .btn-sound {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 100;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.9);
      color: var(--primary-maroon);
      border: var(--border-elegant);
      backdrop-filter: blur(20px);
      box-shadow: var(--shadow-soft);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-sound:hover {
      transform: scale(1.1);
      box-shadow: var(--shadow-medium);
    }

    .enhanced-header {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 2rem 1rem;
      position: relative;
      width: 100%;
    }

    .couple-names {
      font-size: clamp(2.5rem, 8vw, 5rem);
      font-family: 'Playfair Display', serif;
      font-weight: 700;
      color: var(--primary-maroon);
      letter-spacing: 0.02em;
      line-height: 1.1;
      margin: 1rem 0;
      text-shadow: 0 4px 20px rgba(127,29,29,0.2);
      text-align: center;
    }

    .blessing-text {
      font-family: 'Tiro Telugu', serif;
      font-size: clamp(1.2rem, 3vw, 1.8rem);
      color: var(--accent-gold);
      margin-bottom: 2rem;
      text-shadow: 0 2px 10px rgba(212,175,55,0.3);
      text-align: center;
    }

    .union-text {
      font-size: clamp(1rem, 2.5vw, 1.3rem);
      color: var(--secondary-maroon);
      font-weight: 600;
      margin-top: 2rem;
      text-align: center;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 5vw, 3.5rem);
      color: var(--primary-maroon);
      text-align: center;
      margin-bottom: 3rem;
      font-weight: 700;
      letter-spacing: 0.02em;
      position: relative;
      width: 100%;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      justify-items: center;
    }

    .venue-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem 2rem;
      background: var(--primary-maroon);
      color: white;
      text-decoration: none;
      border-radius: 50px;
      font-family: 'Playfair Display', serif;
      font-weight: 600;
      letter-spacing: 0.05em;
      transition: all 0.3s ease;
      box-shadow: var(--shadow-soft);
      margin-top: 1rem;
    }

    .venue-link:hover {
      background: var(--secondary-maroon);
      transform: translateY(-2px);
      box-shadow: var(--shadow-medium);
    }

    .section-wrapper {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem 1rem;
    }

    .footer-wrapper {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
      text-align: center;
    }

    .rotating-star {
      width: 64px;
      height: 64px;
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    @media (max-width: 768px) {
      .enhanced-site::before {
        inset: 8px;
        border-width: 2px;
      }

      .main-container {
        padding: 0 0.5rem;
      }

      .countdown {
        gap: 1rem;
        margin: 2rem auto;
      }
      
      .countdown-box {
        min-width: 80px;
        max-width: 90px;
        padding: 1rem 0.75rem;
      }
      
      .countdown-num {
        font-size: 2rem;
      }
      
      .enhanced-card {
        padding: 1.5rem;
        margin: 0 0.5rem;
      }
      
      .details-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .section-wrapper {
        padding: 2rem 0.5rem;
      }

      .ornate-divider {
        gap: 1rem;
        margin: 2rem auto;
        max-width: 300px;
      }

      .gem-icon {
        width: 28px;
        height: 28px;
      }

      .gem-glow {
        width: 50px;
        height: 50px;
      }
    }

    @media (max-width: 480px) {
      .enhanced-header {
        padding: 1rem 0.5rem;
      }

      .enhanced-card {
        padding: 1rem;
        margin: 0 0.25rem;
      }

      .countdown-box {
        min-width: 70px;
        max-width: 80px;
        padding: 0.75rem 0.5rem;
      }

      .countdown-num {
        font-size: 1.5rem;
      }

      .countdown-unit {
        font-size: 0.75rem;
      }
    }
  `}</style>
);

// ========== UTIL & MINI-COMPS ==========
const targetDate = new Date('2025-08-19T03:05:00');

const AnimatedSection = ({ children, className = '', delay = 0 }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  useEffect(() => { 
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{ 
        visible: { opacity: 1, y: 0, scale: 1 }, 
        hidden: { opacity: 0, y: 60, scale: 0.95 } 
      }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      className={`section-wrapper ${className}`}
    >
      {children}
    </motion.section>
  );
};

const OrnateDivider = () => (
  <motion.div 
    className="ornate-divider" 
    aria-hidden="true"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
  >
    <span className="line" />
    <div className="gem-container">
      <Star className="gem-icon" />
      <div className="gem-glow" />
    </div>
    <span className="line" />
  </motion.div>
);

const Countdown = () => {
  const calculate = () => {
    const diff = +targetDate - +new Date();
    if (diff <= 0) return { days:0, hours:0, minutes:0, seconds:0 };
    return {
      days: Math.floor(diff/86400000),
      hours: Math.floor((diff/3600000)%24),
      minutes: Math.floor((diff/60000)%60),
      seconds: Math.floor((diff/1000)%60),
    };
  };
  
  const [time, setTime] = useState(calculate());
  
  useEffect(() => { 
    const id = setInterval(() => setTime(calculate()), 1000); 
    return () => clearInterval(id); 
  }, []);
  
  return (
    <div className="countdown">
      {Object.entries(time).map(([key, value], index) => (
        <motion.div 
          key={key} 
          className="countdown-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
        >
          <motion.span 
            className="countdown-num"
            key={value}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {String(value).padStart(2,'0')}
          </motion.span>
          <span className="countdown-unit">{key}</span>
        </motion.div>
      ))}
    </div>
  );
};

// ========== ENHANCED BACKGROUND ==========
const DivineWeddingBackground = ({ playSound }) => {
  const petals = Array.from({length: 40}).map((_, i) => ({
    left: Math.random() * 100,
    delay: -(Math.random() * 25),
    dur: 15 + Math.random() * 20,
    size: 8 + Math.random() * 16,
    rot: 120 + Math.random() * 240,
    opacity: 0.6 + Math.random() * 0.4
  }));

  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="gradient-bg" />
      
      <div className="particles">
        {Array.from({length: 20}).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 12}s`
          }} />
        ))}
      </div>

      <svg className="layer temple" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="templeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(139, 69, 19, 0.3)"/>
            <stop offset="100%" stopColor="rgba(92, 51, 23, 0.5)"/>
          </linearGradient>
        </defs>
        <path 
          d="M0,650 Q200,550 400,650 T800,650 Q1000,550 1200,650 T1440,650 L1440,900 L0,900 Z" 
          fill="url(#templeGrad)" 
        />
      </svg>

      <div className="mandap-enhanced">
        <div className="pillar-enhanced left" />
        <div className="pillar-enhanced right" />
        <div className="sacred-fire">
          <div className="fire-base" />
          <div className="flame enhanced-f1"/>
          <div className="flame enhanced-f2"/>
          <div className="flame enhanced-f3"/>
          <div className="fire-glow" />
        </div>
      </div>

      <div className="petals-enhanced">
        {petals.map((p, i) => (
          <span 
            key={i} 
            className="petal"
            style={{
              left: `${p.left}vw`,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              width: `${p.size}px`, 
              height: `${p.size * 0.7}px`,
              opacity: p.opacity,
              transform: `rotate(${p.rot}deg)`
            }}
          />
        ))}
      </div>

      <div className="elegant-vignette" />
    </div>
  );
};

// ========== MAIN APP ==========
export default function App() {
  const [sound, setSound] = useState(false);

  return (
    <div className="enhanced-site">
      <WeddingStyles />
      <DivineWeddingBackground playSound={sound} />

      <main className="main-container">
        <button 
          className="btn-sound" 
          onClick={() => setSound(s => !s)} 
          title="Toggle ambient sound"
        >
          {sound ? <Volume2 size={24}/> : <VolumeX size={24}/> }
        </button>

        <header className="enhanced-header">
          <motion.div 
            initial={{ opacity: 0, y: -30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <div className="blessing-text">శ్రీరస్తు శుభమస్తు</div>
            
            <motion.h1 
              className="couple-names"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
            >
              Lakshmi Prasanna
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-4xl my-6"
              style={{ color: 'var(--accent-gold)' }}
            >
              <Heart className="inline-block w-8 h-8 mx-4" />
            </motion.div>
            
            <motion.h1 
              className="couple-names"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.6 }}
            >
              Naga Sai Gowri Shankar
            </motion.h1>
            
            <motion.p 
              className="union-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              invite you to celebrate their sacred union
            </motion.p>
          </motion.div>
        </header>

        <AnimatedSection>
          <h2 className="section-title">The Sacred Union Begins In</h2>
          <Countdown />
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection delay={0.2}>
          <div className="enhanced-card">
            <p className="text-xl md:text-2xl leading-relaxed">
              With hearts full of joy and by the divine blessings of our families,
              <br />
              <strong style={{color:'var(--primary-maroon)', fontWeight:700}}>
                Smt. & Sri Jayanthi Kameswara Sharma, Subba Lakshmi
              </strong>
              <br /> & <br />
              <strong style={{color:'var(--primary-maroon)', fontWeight:700}}>
                Smt. & Sri Jayanthi Ram Prasad Sharma, Lakshmi Subhadra
              </strong>
              <br />
              we humbly request the honor of your gracious presence as we begin our journey together.
            </p>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection delay={0.3}>
          <h2 className="section-title">Celebration Details</h2>
          <div className="details-grid">
            <motion.div 
              className="enhanced-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="icon-wrapper">
                <Calendar size={36} color="var(--primary-maroon)"/>
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-2">Sacred Date</h3>
              <p className="text-lg">Monday, 18th August 2025</p>
            </motion.div>
            
            <motion.div 
              className="enhanced-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="icon-wrapper">
                <Clock size={36} color="var(--primary-maroon)"/>
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-2">Auspicious Time</h3>
              <p className="text-lg">3:05 AM (Early Tuesday)</p>
              <p className="text-sm mt-1 text-gray-600">Muhurtham</p>
            </motion.div>
            
            <motion.div 
              className="enhanced-card"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="icon-wrapper">
                <Utensils size={36} color="var(--primary-maroon)"/>
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-2">Grand Feast</h3>
              <p className="text-lg">From 7:30 PM Onwards</p>
              <p className="text-sm mt-1 text-gray-600">Traditional Dinner</p>
            </motion.div>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection delay={0.4}>
          <div className="enhanced-card font-telugu">
            <h2 className="font-playfair text-3xl md:text-4xl mb-6" style={{color:'var(--primary-maroon)'}}>
              వివాహ మహోత్సవ ఆహ్వాన శుభ పత్రిక
            </h2>
            <div className="text-lg md:text-xl leading-relaxed mb-6" style={{color:'var(--secondary-maroon)'}}>
              <em>
                శ్లో|| శ్రీరామపత్నీ జనకస్య పుత్రీ సీతాంగనా సుందర కోమలాంగీ! <br/>
                భూగర్భజాతా భువనైక మాతా వధూవరాభ్యాం వరదాభవంతు ||
              </em>
            </div>
            <div className="text-lg leading-relaxed">
              కావున ఏతత్ శుభ ముహూర్తమునకు తామెల్లరూ బంధుమిత్ర సపరివార సమేతముగా విచ్చేసి 
              మదర్పిత చందన తాంబూలాది సత్కారములు స్వీకరించి నూతన వధూవరులను ఆశీర్వదించి 
              మమ్మానందింపజేయ ప్రార్థన.
            </div>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection delay={0.5}>
          <div className="enhanced-card">
            <h2 className="section-title mb-2">The Sacred Venue</h2>
            <p className="font-telugu text-2xl mb-8" style={{color:'var(--accent-gold)'}}>కళ్యాణవేదిక</p>
            
            <motion.div 
              className="inline-flex items-center justify-center text-xl mb-8 p-6 rounded-2xl"
              style={{
                background:'rgba(255,255,255,0.7)', 
                border:'2px solid rgba(212,175,55,0.2)',
                backdropFilter: 'blur(10px)'
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <MapPin className="w-8 h-8 mr-4" style={{color:'var(--primary-maroon)'}}/> 
              <div className="text-left">
                <p className="font-semibold">Sri Raghavendra Function Hall</p>
                <p className="text-lg">Opposite Temple Toll Gate, Main Road</p>
                <p className="text-lg font-semibold" style={{color:'var(--accent-gold)'}}>Annavaram</p>
              </div>
            </motion.div>
            
            <motion.a 
              href="https://www.google.com/maps/dir/?api=1&destination=Sri+Raghavendra+Function+Hall,Main+Road,Annavaram" 
              target="_blank" 
              rel="noopener noreferrer"
              className="venue-link"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin size={20} />
              Get Directions
            </motion.a>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection delay={0.6}>
          <div className="enhanced-card">
            <h3 className="font-playfair text-2xl font-semibold mb-4">With Heartfelt Gratitude</h3>
            <p className="font-telugu text-xl mb-4" style={{color:'var(--accent-gold)'}}>ఆహ్వానించువారు</p>
            <div className="space-y-2">
              <p className="text-xl font-semibold" style={{color:'var(--primary-maroon)'}}>
                Smt. & Sri Jayanthi Ram Prasad Sharma
              </p>
              <p className="text-xl font-semibold" style={{color:'var(--primary-maroon)'}}>
                Lakshmi Subhadra
              </p>
              <p className="text-lg mt-4" style={{color:'var(--secondary-maroon)'}}>
                & Near Dear Ones
              </p>
            </div>
          </div>
        </AnimatedSection>

        <motion.footer 
          className="footer-wrapper"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="enhanced-card">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="rotating-star"
            >
              <Star className="w-full h-full" style={{color:'var(--accent-gold)'}} />
            </motion.div>
            <p className="text-xl font-semibold mb-2" style={{color:'var(--primary-maroon)'}}>
              Your presence is the greatest blessing
            </p>
            <p className="font-telugu text-lg" style={{color:'var(--accent-gold)'}}>
              మీ సన్నిధి మా అదృష్టం
            </p>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}
