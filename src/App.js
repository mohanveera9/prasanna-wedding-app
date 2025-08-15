import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Calendar, Utensils, Volume2, VolumeX } from 'lucide-react';

// ========== UTIL & MINI-COMPS ==========
const targetDate = new Date('2025-08-18T03:05:00');

const AnimatedSection = ({ children, className = '' }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  useEffect(() => { if (inView) controls.start('visible'); }, [controls, inView]);

  return (
    <motion.section
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 40 } }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`py-20 md:py-24 px-6 relative z-10 ${className}`}
    >
      {children}
    </motion.section>
  );
};

const OrnateDivider = () => (
  <div className="ornate-divider" aria-hidden="true">
    <span className="line" />
    <svg className="gem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 2 L15.09 8.26 L22 9.27 L17 14.14 L18.18 21.02 L12 17.77 L5.82 21.02 L7 14.14 L2 9.27 L8.91 8.26 L12 2 Z" /></svg>
    <span className="line" />
  </div>
);

const Countdown = () => {
  const calculate = () => {
    const diff = +targetDate - +new Date();
    if (diff <= 0) return { days:0,hours:0,minutes:0,seconds:0 };
    return {
      days: Math.floor(diff/86400000),
      hours: Math.floor((diff/3600000)%24),
      minutes: Math.floor((diff/60000)%60),
      seconds: Math.floor((diff/1000)%60),
    };
  };
  const [t, setT] = useState(calculate());
  useEffect(() => { const id = setInterval(()=>setT(calculate()), 1000); return ()=>clearInterval(id); }, []);
  return (
    <div className="countdown">
      {Object.entries(t).map(([k,v])=>(
        <div key={k} className="box">
          <span className="num">{String(v).padStart(2,'0')}</span>
          <span className="unit">{k}</span>
        </div>
      ))}
    </div>
  );
};

// ========== LIVING BACKGROUND (PURE CSS/SVG) ==========
const DivineWeddingBackground = ({ playSound }) => {
  // generate petals once
  const petals = Array.from({length: 36}).map((_,i)=>({
    left: Math.random()*100,
    delay: -(Math.random()*20),
    dur: 12 + Math.random()*18,
    size: 10 + Math.random()*18,
    rot: 120 + Math.random()*240
  }));
  return (
    <div className="bg-stage" aria-hidden="true">
      {/* temple sky gradient + silhouette */}
      <svg className="layer temple" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffedd5"/>
            <stop offset="70%" stopColor="#fdebd1"/>
            <stop offset="100%" stopColor="#f9d7a7"/>
          </linearGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b98912"/><stop offset="100%" stopColor="#f1d384"/>
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#sky)" />
        {/* distant temple silhouette */}
        <g fill="#b45309" opacity="0.25">
          <path d="M0,700 L200,700 C260,600 340,600 420,700 L520,700 C600,580 760,580 840,700 L1000,700 C1100,580 1260,600 1340,700 L1440,700 L1440,900 L0,900 Z"/>
          <path d="M260,620 c40,-120 140,-160 180,-40 l10,40 h-190z"/>
          <path d="M980,610 c30,-120 120,-160 160,-40 l8,40 h-168z"/>
        </g>
        {/* subtle sun glow */}
        <circle cx="1080" cy="180" r="180" fill="url(#gold)" opacity="0.20"/>
      </svg>

      {/* toran/garland across top */}
      <svg className="layer toran" viewBox="0 0 1440 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="toranThread" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7a1818"/><stop offset="100%" stopColor="#b91c1c"/>
          </linearGradient>
        </defs>
        <path d="M0,50 C300,120 1140,-10 1440,70" fill="none" stroke="url(#toranThread)" strokeWidth="8"/>
        {Array.from({length: 20}).map((_,i)=>(
          <g key={i} className="toran-flower" transform={`translate(${60+i*70}, ${i%2?48:62})`}>
            <circle r="12" fill="#ffd1dc" stroke="#ff6f91" strokeWidth="4"/>
            <circle r="4" fill="#b91c1c"/>
          </g>
        ))}
      </svg>

      {/* mandap pillars + sacred fire + diyas */}
      <div className="layer mandap">
        <div className="pillar left" />
        <div className="pillar right" />
        <div className="fire">
          <div className="flame f1"/><div className="flame f2"/><div className="flame f3"/>
          <div className="smoke s1"/><div className="smoke s2"/>
        </div>
        <div className="diyas">
          <div className="diya"><span/></div>
          <div className="diya"><span/></div>
        </div>
      </div>

      {/* petal shower */}
      <div className="petals">
        {petals.map((p,i)=>(
          <span key={i} style={{
            left: `${p.left}vw`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            width:`${p.size}px`, height:`${p.size*0.6}px`,
            transform:`rotate(${p.rot}deg)`
          }}/>
        ))}
      </div>

      {/* gentle vignette for readability */}
      <div className="vignette" />
      {/* Optional audio (muted by default) */}
      <audio id="bg-raag" src="" loop autoPlay muted={!playSound}/>
    </div>
  );
};

// ========== MAIN APP ==========
export default function App() {
  const [sound, setSound] = useState(false);

  return (
    <div className="site">
      <DivineWeddingBackground playSound={sound} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=EB+Garamond:wght@400;600&family=Tiro+Telugu&display=swap');

        :root{
          --maroon-900:#4a0404; --maroon-800:#6a040f; --gold:#d4af37; --parchment:#fdf6e3;
        }
        *{box-sizing:border-box}
        body{margin:0;background:var(--parchment);color:var(--maroon-900);font-family:'EB Garamond',serif}
        .font-cinzel{font-family:'Cinzel Decorative',cursive}
        .font-telugu{font-family:'Tiro Telugu',serif}

        /* gold frame */
        .site:before, .site:after{
          content:""; position:fixed; inset:14px; pointer-events:none; z-index:5;
          border:2px solid rgba(212,175,55,.55); filter:drop-shadow(0 0 6px rgba(212,175,55,.25));
        }
        .site:after{ inset:24px; border-color:rgba(212,175,55,.30)}

        /* background stage */
        .bg-stage{position:fixed; inset:0; z-index:0; overflow:hidden}
        .layer{position:absolute; inset:0}
        .temple{animation:slow-pan 50s linear infinite}
        @keyframes slow-pan { 0%{transform:translateX(0)} 100%{transform:translateX(-2%)} }

        .toran{height:160px; top:0; left:0; right:0; animation:sway 6s ease-in-out infinite}
        .toran-flower{transform-origin:center}
        @keyframes sway {0%,100%{transform:translateY(0)} 50%{transform:translateY(4px)}}

        .mandap{display:flex; align-items:flex-end; justify-content:center; bottom:4vh}
        .pillar{
          width:70px; height:42vh; margin:0 18vw; border-radius:10px;
          background:
            linear-gradient(#b45309,#92400e),
            repeating-linear-gradient(90deg,transparent 0 8px, rgba(255,255,255,.08) 8px 9px);
          box-shadow: inset 0 0 0 2px rgba(255,255,255,.15), 0 8px 30px rgba(0,0,0,.2);
        }
        .pillar.left{margin-left:6vw}
        .pillar.right{margin-right:6vw}

        .fire{position:absolute; bottom:5vh; width:120px; height:120px; border-radius:12px;
          background: radial-gradient(closest-side, rgba(255,235,165,.55), transparent 70%);
          display:flex; align-items:flex-end; justify-content:center; filter: drop-shadow(0 0 16px rgba(255,153,0,.25));
        }
        .flame{position:absolute; bottom:18px; width:50px; height:70px; border-radius:50% 50% 50% 50%;
          background: radial-gradient(circle at 50% 30%, #ffe9a8, #ffb347 50%, #ff7a18 80%);
          transform-origin:50% 100%; opacity:.95; mix-blend:screen;
        }
        .f1{animation:flame 1.8s ease-in-out infinite}
        .f2{width:34px;height:50px;left:22px;animation:flame 1.6s ease-in-out infinite .2s}
        .f3{width:22px;height:34px;left:40px;animation:flame 1.4s ease-in-out infinite .4s}
        @keyframes flame {0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-6px) rotate(2deg)}}

        .smoke{position:absolute; bottom:70px; width:60px; height:60px; border-radius:50%;
          background: radial-gradient(#ffffff55,#ffffff00 70%); filter:blur(2px); opacity:.5;
        }
        .s1{animation:smoke 5s linear infinite}
        .s2{left:24px; animation:smoke 6s linear infinite 1s}
        @keyframes smoke {0%{transform:translateY(0) scale(.6)} 100%{transform:translateY(-90px) scale(1.3); opacity:0}}

        .diyas{position:absolute; bottom:4vh; width:100%; display:flex; justify-content:space-between; padding:0 8vw}
        .diya{position:relative; width:74px; height:34px; border-radius:20px 20px 0 0; background:#8b4513; box-shadow:inset 0 -6px 0 0 #5d2e0f}
        .diya span{position:absolute; left:50%; top:-18px; width:16px; height:28px; transform:translateX(-50%);
          background: radial-gradient(circle at 50% 30%, #fff5cc, #ffd281 55%, #ff9933 80%); border-radius:50%;
          animation:flicker 2.4s ease-in-out infinite; filter:drop-shadow(0 0 12px #ffc36b);
        }
        @keyframes flicker {0%,100%{transform:translateX(-50%) scale(1)} 40%{transform:translateX(-52%) scale(1.08)} 70%{transform:translateX(-48%) scale(.94)}}

        .petals{position:absolute; inset:0; pointer-events:none}
        .petals span{
          position:absolute; top:-8vh; background:linear-gradient(45deg,#ffd6e7,#ff8fb3); border-radius:70% 30% 70% 30% / 60% 40% 60% 40%;
          box-shadow:0 0 6px rgba(255,120,140,.35); opacity:.9; animation:petalFall linear infinite;
        }
        @keyframes petalFall {
          0%{ transform: translateY(-10vh) translateX(0) rotate(0deg); }
          50%{ transform: translateY(50vh) translateX(-20vw) rotate(200deg); }
          100%{ transform: translateY(110vh) translateX(-40vw) rotate(520deg); opacity:.6;}
        }

        .vignette{position:absolute; inset:0; background:radial-gradient(120% 80% at 50% 20%, transparent, rgba(0,0,0,.28)),
                                            radial-gradient(140% 100% at 50% 100%, rgba(120,30,10,.2), transparent 60%);}

        /* content cosmetics */
        header h1, header p { text-shadow: 0 2px 8px rgba(0,0,0,.25); }
        .countdown{display:flex; justify-content:center; gap:1rem; margin:2rem 0}
        .countdown .box{width:5rem; padding:.75rem; text-align:center; background:rgba(106,4,15,.08); border:1px solid rgba(106,4,15,.25); border-radius:.75rem; backdrop-filter:blur(2px); display: flex; flex-direction: column; align-items: center;}
        .countdown .num{font-size:2.2rem; font-family:'Cinzel Decorative',cursive; color:var(--maroon-900)}
        .countdown .unit{font-size:.7rem; text-transform:uppercase; letter-spacing:.2em; color:var(--maroon-800); margin-top: 0.25rem;}
        .ornate-divider{display:flex; align-items:center; justify-content:center; gap:12px; margin:3rem auto}
        .ornate-divider .line{height:1px; width:90px; background:linear-gradient(to right, transparent, rgba(106,4,15,.6))}
        .ornate-divider .gem{width:28px; height:28px; color:var(--maroon-800)}
        .btn-sound{position:fixed; right:16px; bottom:16px; z-index:20; border-radius:999px; padding:.65rem .8rem; background:rgba(0,0,0,.35); color:#fff; border:1px solid rgba(255,255,255,.35); backdrop-filter: blur(6px);}
        .card{backdrop-filter: blur(6px); background:rgba(255,255,255,.65); border:1px solid rgba(212,175,55,.35); border-radius:14px; box-shadow:0 8px 30px rgba(0,0,0,.15); padding:1.25rem}
      `}</style>

      <main className="max-w-5xl mx-auto relative z-10">
        <button className="btn-sound" onClick={()=>setSound(s=>!s)} title="Toggle ambience">
          {sound ? <Volume2 size={20}/> : <VolumeX size={20}/> }
        </button>

        <header className="min-h-screen flex flex-col justify-center items-center text-center p-6">
          <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:1.4, ease:'easeOut' }}>
            <p className="font-telugu text-2xl" style={{color:'var(--gold)'}}>శ్రీరస్తు శుభమస్తు</p>
            <h1 className="font-cinzel text-4xl md:text-6xl my-4" style={{color:'var(--maroon-900)', letterSpacing:'.12em'}}>Lakshmi Prasanna</h1>
            <p className="text-3xl" style={{color:'var(--gold)'}}>&</p>
            <h1 className="font-cinzel text-4xl md:text-6xl my-4" style={{color:'var(--maroon-900)', letterSpacing:'.12em'}}>Naga Sai Gowri Shankar</h1>
            <p className="text-lg md:text-xl mt-6" style={{color:'var(--maroon-800)'}}>invite you to celebrate their union</p>
          </motion.div>
        </header>

        <AnimatedSection>
          <h2 className="font-cinzel text-3xl md:text-4xl text-center" style={{letterSpacing:'.2em'}}>The Celebration Begins In</h2>
          <Countdown />
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto card">
            <p className="text-xl md:text-2xl leading-relaxed">
              With hearts full of joy and by the grace of our families,
              <br />
              <span style={{color:'var(--maroon-800)', fontWeight:600}}>Smt. & Sri Jayanthi Kameswara Sharma, Subba Lakshmi</span>
              <br /> & <br />
              <span style={{color:'var(--maroon-800)', fontWeight:600}}>Smt. & Sri Jayanthi Ram Prasad Sharma, Lakshmi Subhadra</span>
              <br />
              we request the honor of your presence as we tie the knot.
            </p>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-cinzel text-3xl md:text-4xl mb-10" style={{letterSpacing:'.2em'}}>The Celebration Details</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center rounded-full" style={{border:'1px solid rgba(106,4,15,.25)'}}><Calendar className="text-maroon-800"/></div>
                <h3 className="font-cinzel text-2xl">Date</h3>
                <p className="text-lg mt-2">Monday, 18th August 2025</p>
              </div>
              <div className="card">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center rounded-full" style={{border:'1px solid rgba(106,4,15,.25)'}}><Clock className="text-maroon-800"/></div>
                <h3 className="font-cinzel text-2xl">Muhurtham</h3>
                <p className="text-lg mt-2">3:05 AM (Early Tuesday)</p>
              </div>
              <div className="card">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center rounded-full" style={{border:'1px solid rgba(106,4,15,.25)'}}><Utensils className="text-maroon-800"/></div>
                <h3 className="font-cinzel text-2xl">Dinner</h3>
                <p className="text-lg mt-2">From 7:30 PM Onwards</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto card font-telugu text-xl leading-loose">
            <h2 className="font-cinzel text-3xl md:text-4xl mb-4" style={{letterSpacing:'.2em'}}>వివాహ మహోత్సవ ఆహ్వాన శుభ పత్రిక</h2>
            <p className="italic text-lg mb-6" style={{color:'var(--maroon-800)'}}>
              శ్లో|| శ్రీరామపత్నీ జనకస్య పుత్రీ సీతాంగనా సుందర కోమలాంగీ! <br/>
              భూగర్భజాతా భువనైక మాతా వధూవరాభ్యాం వరదాభవంతు !!
            </p>
            <p>
              కావున ఏతత్ శుభ ముహూర్తమునకు తామెల్లరూ బంధుమిత్ర సపరివార సమేతముగా విచ్చేసి మదర్పిత చందన తాంబూలాది సత్కారములు స్వీకరించి
              నూతన వధూవరులను ఆశీర్వదించి మమ్మానందింపజేయ ప్రార్థన.
            </p>
          </div>
        </AnimatedSection>

        <OrnateDivider />

        <AnimatedSection>
          <div className="text-center card">
            <h2 className="font-cinzel text-3xl md:text-4xl mb-2" style={{letterSpacing:'.2em'}}>The Venue</h2>
            <p className="font-telugu text-2xl mb-6" style={{color:'var(--gold)'}}>కళ్యాణవేదిక</p>
            <div className="inline-flex items-center text-xl mb-6" style={{background:'rgba(0,0,0,.05)', padding:'1rem', borderRadius:'12px', border:'1px solid rgba(106,4,15,.2)'}}>
              <MapPin className="w-6 h-6 mr-3 text-maroon-800"/><p>Sri Raghavendra Function Hall, Opp. Temple Toll Gate, Main Road, Annavaram.</p>
            </div>
            <a href="https://www.google.com/maps/dir/?api=1&destination=Sri+Raghavendra+Function+Hall,Main+Road,Annavaram" target="_blank" rel="noopener noreferrer"
              className="font-cinzel" style={{display:'inline-block', padding:'0.9rem 1.6rem', borderRadius:'999px', background:'var(--maroon-800)', color:'#fff', letterSpacing:'.18em'}}>
              Get Directions
            </a>
          </div>
        </AnimatedSection>

        <footer className="text-center py-20">
          <h3 className="font-cinzel text-xl">With Best Compliments</h3>
          <p className="font-telugu text-lg" style={{color:'var(--gold)'}}>ఆహ్వానించువారు</p>
          <p className="text-lg">Smt. & Sri Jayanthi Ram Prasad Sharma, Lakshmi Subhadra</p>
          <p className="text-md mt-1">Near & Dear</p>
        </footer>
      </main>
    </div>
  );
}

