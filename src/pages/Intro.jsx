import React, { useEffect, useRef, useState } from 'react';
import { useHouse } from '../context/HouseContext.jsx';
import { filmCaptions } from '../data/content.js';

const BANDS = [[0, .12], [.12, .24], [.24, .35], [.35, .47], [.47, .58], [.58, .69], [.69, .79], [.79, .9], [.9, 1.001]];
const FADE = .025;
const ease = (x) => 1 - Math.pow(1 - x, 2);

function Scene1({ setRef }) {
  return (
    <div ref={setRef('s1')} className="intro-scene" style={{ background: 'linear-gradient(#0d1224 0%,#141b33 45%,#232741 78%,#3a3550 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(900px 500px at 50% 118%, rgba(224,166,88,.4), transparent 65%)' }} />
      <div style={{ position: 'absolute', top: '-6%', left: 0, right: 0, height: '38%', background: 'radial-gradient(60% 100% at 30% 0%, rgba(190,200,225,.14), transparent 70%),radial-gradient(50% 90% at 72% 6%, rgba(190,200,225,.1), transparent 70%)', animation: 'cloudDrift 16s ease-in-out infinite alternate' }} />
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 'auto 0 0 0', width: '100%', height: '88%' }}>
        <defs>
          <linearGradient id="bld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141826" /><stop offset="1" stopColor="#232032" /></linearGradient>
          <linearGradient id="chm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2033" /><stop offset="1" stopColor="#2e2a40" /></linearGradient>
        </defs>
        <g fill="url(#bld)">
          <rect x="0" y="430" width="150" height="270" /><rect x="130" y="480" width="120" height="220" /><rect x="950" y="450" width="130" height="250" /><rect x="1070" y="500" width="130" height="200" />
          <rect x="240" y="520" width="160" height="180" /><rect x="820" y="530" width="150" height="170" />
        </g>
        <g fill="url(#chm)">
          <rect x="470" y="300" width="260" height="400" />
          <path d="M470 300 h260 v-40 q-130 -60 -260 0 z" />
          <rect x="440" y="180" width="42" height="520" rx="20" /><rect x="718" y="180" width="42" height="520" rx="20" />
          <ellipse cx="461" cy="176" rx="26" ry="30" /><ellipse cx="739" cy="176" rx="26" ry="30" />
          <path d="M540 700 v-160 q60 -70 120 0 v160 z" fill="#0d1120" />
          <rect x="500" y="330" width="34" height="52" rx="16" fill="#0d1120" /><rect x="666" y="330" width="34" height="52" rx="16" fill="#0d1120" />
        </g>
        <g>
          <circle cx="461" cy="150" r="4" fill="#ffd9a0" /><circle cx="739" cy="150" r="4" fill="#ffd9a0" />
          <circle cx="80" cy="470" r="5" fill="#ffca7a" opacity=".9" /><circle cx="200" cy="510" r="4" fill="#ffca7a" opacity=".8" /><circle cx="310" cy="555" r="4" fill="#ffca7a" /><circle cx="900" cy="560" r="4" fill="#ffca7a" /><circle cx="1010" cy="490" r="5" fill="#ffca7a" opacity=".85" /><circle cx="1130" cy="540" r="4" fill="#ffca7a" />
          <circle cx="600" cy="640" r="6" fill="#ffdca6" />
        </g>
        <g fill="#0d1120">
          <ellipse cx="600" cy="688" rx="600" ry="18" />
          <path d="M330 660 q14 -22 30 0 l6 20 h-42 z" /><ellipse cx="345" cy="683" rx="9" ry="9" fill="#0d1120" />
          <path d="M560 668 l10 -26 8 26 M640 668 l8 -22 8 22" stroke="#0d1120" strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(76deg,transparent 0 16px,rgba(190,205,235,.13) 16px 17px)', animation: 'rainA 1.3s linear infinite' }} />
      <div ref={setRef('t1')} style={{ position: 'absolute', top: '16%', left: 0, right: 0, textAlign: 'center', color: '#e8e2d5' }}>
        <div style={{ fontFamily: "'Special Elite',monospace", fontSize: 'clamp(11px,1.3vw,15px)', letterSpacing: '6px', color: '#9aa3c4' }}>SAHITYA RACHANALU PRESENTS</div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 'clamp(30px,5vw,64px)', marginTop: '14px', textShadow: '0 4px 30px rgba(0,0,0,.6)' }}>One Rainy Evening</div>
        <div style={{ fontFamily: "'Ramaraja',serif", fontSize: 'clamp(16px,2vw,24px)', color: '#c9a15a', marginTop: '6px' }}>పాత హైదరాబాద్ · 1939</div>
      </div>
    </div>
  );
}

function Scene2({ setRef }) {
  return (
    <div ref={setRef('s2')} className="intro-scene" style={{ opacity: 0, background: 'linear-gradient(#171422 0%,#241d2b 60%,#141019 100%)' }}>
      <div ref={setRef('cam2')} style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d' }}>
        <div style={{ position: 'absolute', left: '-4%', top: '6%', bottom: 0, width: '40%', background: 'linear-gradient(90deg,#221a26,#160f1a)', transform: 'perspective(900px) rotateY(38deg)', transformOrigin: 'left center', boxShadow: 'inset -60px 0 120px rgba(0,0,0,.6)' }}>
          <div style={{ position: 'absolute', top: '18%', left: '14%', width: '20%', height: '15%', background: 'radial-gradient(circle at 50% 40%, #ffd9a0, #b8742e)', borderRadius: '10px 10px 2px 2px', boxShadow: '0 0 46px rgba(255,190,110,.5)' }} />
          <div style={{ position: 'absolute', top: '20%', left: '48%', width: '17%', height: '13%', background: 'radial-gradient(circle at 50% 40%, #ffd9a0, #b8742e)', borderRadius: '10px 10px 2px 2px', boxShadow: '0 0 40px rgba(255,190,110,.45)' }} />
          <div style={{ position: 'absolute', top: '42%', left: '12%', right: '18%', height: '7%', background: '#3a2c22', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Special Elite',monospace", fontSize: 'clamp(9px,1vw,13px)', letterSpacing: '3px', color: '#e8cf9a' }}>B A K E R Y · నాన్ రొట్టె</div>
          <div style={{ position: 'absolute', top: '56%', left: '16%', width: '44%', height: '26%', background: 'linear-gradient(#2c2130,#1a1220)', border: '2px solid #3a2c3a', borderBottom: 'none' }} />
        </div>
        <div style={{ position: 'absolute', right: '-4%', top: '6%', bottom: 0, width: '40%', background: 'linear-gradient(-90deg,#201a2b,#130e1c)', transform: 'perspective(900px) rotateY(-38deg)', transformOrigin: 'right center', boxShadow: 'inset 60px 0 120px rgba(0,0,0,.6)' }}>
          <div style={{ position: 'absolute', top: '16%', right: '16%', width: '34%', height: '26%', background: 'linear-gradient(#5a4a34,#2e2318)', border: '3px solid #46362a', boxShadow: '0 0 40px rgba(255,190,110,.28)', display: 'flex', flexDirection: 'column', gap: '8%', padding: '6%' }}>
            <div style={{ height: '18%', background: 'repeating-linear-gradient(90deg,#8a6a42 0 12%,#6e4f34 12% 22%,#9c7448 22% 34%,#5e4028 34% 44%)' }} />
            <div style={{ height: '18%', background: 'repeating-linear-gradient(90deg,#6e4f34 0 14%,#9c7448 14% 24%,#8a6a42 24% 38%,#5e4028 38% 50%)' }} />
            <div style={{ height: '18%', background: 'repeating-linear-gradient(90deg,#9c7448 0 10%,#5e4028 10% 26%,#8a6a42 26% 36%,#6e4f34 36% 48%)' }} />
          </div>
          <div style={{ position: 'absolute', top: '46%', right: '14%', width: '38%', height: '7%', background: '#2c2334', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Special Elite',monospace", fontSize: 'clamp(9px,1vw,13px)', letterSpacing: '2px', color: '#c9a15a' }}>కితాబ్ ఘర్ · BOOKS</div>
        </div>
        <div style={{ position: 'absolute', left: '30%', right: '30%', bottom: 0, height: '52%', background: 'linear-gradient(#241d2b 0%,#3a3040 100%)', clipPath: 'polygon(38% 0,62% 0,100% 100%,0 100%)' }} />
        <div style={{ position: 'absolute', left: '50%', bottom: '6%', transform: 'translateX(-50%)' }}>
          <svg viewBox="0 0 200 240" style={{ width: 'clamp(90px,12vw,150px)', animation: 'bob 2.4s ease-in-out infinite' }}>
            <g fill="#0c0912">
              <circle cx="78" cy="52" r="20" /><path d="M60 70 q18 -12 36 0 l10 120 q-28 12 -56 0 z" />
              <circle cx="128" cy="46" r="18" /><path d="M112 62 q16 -10 32 0 l14 130 q-30 14 -60 0 z" />
              <path d="M118 30 q-14 22 -4 44" stroke="#0c0912" strokeWidth="6" fill="none" />
            </g>
          </svg>
          <div style={{ position: 'absolute', left: '50%', bottom: '-12px', transform: 'translateX(-50%)', width: '180%', height: '26px', background: 'radial-gradient(closest-side,rgba(0,0,0,.55),transparent)' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(80deg,transparent 0 18px,rgba(190,205,235,.1) 18px 19px)', animation: 'rainB 1.5s linear infinite' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(70% 60% at 50% 46%, transparent 40%, rgba(8,6,12,.72) 100%)' }} />
    </div>
  );
}

function Scene3({ setRef }) {
  return (
    <div ref={setRef('s3')} className="intro-scene" style={{ opacity: 0, background: 'linear-gradient(#1a1420,#241c28)' }}>
      <div ref={setRef('cam3')} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 'min(74vw,900px)', aspectRatio: '16/9' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg,#f4ead2 0 49.6%,#d9cbaa 49.6% 50.4%,#efe3c6 50.4% 100%)', borderRadius: '8px 14px 14px 8px', boxShadow: '0 60px 140px rgba(0,0,0,.7), inset 0 0 90px rgba(120,90,50,.25)' }} />
          <div style={{ position: 'absolute', top: '12%', left: '9%', width: '34%', color: '#4a3c2a', fontStyle: 'italic', fontSize: 'clamp(12px,1.6vw,21px)', lineHeight: 2, opacity: .9 }}>that monsoon, the city<br />wrote to itself —<br />and we were only<br />the address on<br />the envelope…</div>
          <div style={{ position: 'absolute', top: '12%', right: '9%', width: '34%', color: '#4a3c2a', fontFamily: "'Ramaraja',serif", fontSize: 'clamp(12px,1.6vw,20px)', lineHeight: 2.1, opacity: .9 }}>ఆ వాన సాయంత్రం<br />పుస్తకం తెరిచింది…<br />మేఘాలు పేజీలుగా<br />మారిపోయాయి</div>
          <div ref={setRef('clouds')} style={{ position: 'absolute', inset: '-4%', opacity: 0, background: 'radial-gradient(34% 26% at 26% 42%, rgba(244,238,222,.95), transparent 70%),radial-gradient(40% 30% at 58% 34%, rgba(238,230,210,.92), transparent 70%),radial-gradient(30% 24% at 78% 52%, rgba(244,238,222,.9), transparent 70%),radial-gradient(44% 30% at 42% 62%, rgba(232,222,198,.9), transparent 70%)', filter: 'blur(2px)', animation: 'cloudDrift 12s ease-in-out infinite alternate' }} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(66% 60% at 50% 50%, transparent 40%, rgba(10,8,14,.8) 100%)' }} />
    </div>
  );
}

function Scene4({ setRef }) {
  return (
    <div ref={setRef('s4')} className="intro-scene" style={{ opacity: 0, background: 'linear-gradient(#0e1a1e 0%,#14262b 55%,#0a1214 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(46% 60% at 50% 34%, rgba(180,220,230,.16), transparent 70%)' }} />
      <div ref={setRef('cam4')} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        <svg viewBox="0 0 300 340" style={{ width: 'clamp(170px,24vw,300px)', marginBottom: '8vh' }}>
          <g fill="#060a0c">
            <circle cx="118" cy="64" r="24" />
            <path d="M96 86 q22 -14 44 0 l6 60 q20 10 38 -6 l14 12 q-24 26 -54 16 l8 110 q-34 16 -68 0 l6 -132 z" />
            <circle cx="196" cy="54" r="21" />
            <path d="M178 74 q18 -12 36 0 l-8 62 q-16 -2 -26 6 l20 128 q-34 16 -64 2 l18 -120 q10 -44 24 -78z" opacity=".96" />
            <path d="M186 28 q-16 24 -6 50" stroke="#060a0c" strokeWidth="6" fill="none" />
            <path d="M212 120 q26 18 20 52" stroke="#060a0c" strokeWidth="9" fill="none" strokeLinecap="round" />
          </g>
          <ellipse cx="152" cy="330" rx="120" ry="12" fill="rgba(0,0,0,.5)" />
        </svg>
      </div>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(74deg,transparent 0 12px,rgba(200,225,240,.2) 12px 13.5px)', animation: 'rainA 0.9s linear infinite' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(82deg,transparent 0 22px,rgba(200,225,240,.1) 22px 23px)', animation: 'rainB 1.4s linear infinite' }} />
      <div style={{ position: 'absolute', bottom: '14%', left: 0, right: 0, textAlign: 'center', fontStyle: 'italic', fontSize: 'clamp(16px,2.2vw,28px)', color: '#bcd4da', textShadow: '0 3px 20px rgba(0,0,0,.7)' }}>no dialogue. only the rain, keeping taal.</div>
    </div>
  );
}

function Scene5({ setRef }) {
  return (
    <div ref={setRef('s5')} className="intro-scene" style={{ opacity: 0, background: '#efe6d0' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg,rgba(120,95,60,.06) 0 1px,transparent 1px 6px)' }} />
      <div ref={setRef('ink')} style={{ position: 'absolute', left: '50%', top: '44%', width: '40vmin', height: '40vmin', transform: 'translate(-50%,-50%) scale(.1)', borderRadius: '52% 48% 55% 45%/48% 55% 45% 52%', background: 'radial-gradient(circle at 40% 36%, #2a2431, #17131d 70%)', filter: 'blur(1px)', opacity: .92 }} />
      <div ref={setRef('poem')} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', opacity: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: "'Caveat',cursive", fontSize: 'clamp(26px,4vw,52px)', color: '#221c2a', transform: 'rotate(-1.5deg)' }}>the droplet remembered it was ink,</div>
        <div style={{ fontFamily: "'Caveat',cursive", fontSize: 'clamp(26px,4vw,52px)', color: '#221c2a', transform: 'rotate(1deg)' }}>and the ink remembered it was a poem.</div>
        <div style={{ fontFamily: "'Ramaraja',serif", fontSize: 'clamp(18px,2.4vw,30px)', color: '#8a4b2a', marginTop: '8px' }}>సిరా జ్ఞాపకం... కవిత రూపం</div>
      </div>
      <svg ref={setRef('rails')} viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '34%', opacity: 0 }}>
        <path d="M420 300 L586 0 M780 300 L614 0" stroke="#241d2a" strokeWidth="10" fill="none" />
        <g stroke="#241d2a" strokeWidth="6"><path d="M430 280 h330" /><path d="M455 232 h290" /><path d="M478 188 h250" /><path d="M498 148 h215" /><path d="M515 112 h182" /><path d="M530 80 h152" /><path d="M543 52 h126" /></g>
      </svg>
    </div>
  );
}

function Scene6({ setRef }) {
  return (
    <div ref={setRef('s6')} className="intro-scene" style={{ opacity: 0, background: 'linear-gradient(#2b1e2e 0%,#6e3a34 48%,#c4703c 78%,#e8a35c 100%)' }}>
      <div style={{ position: 'absolute', bottom: '22%', left: '50%', transform: 'translateX(-50%)', width: '34vmin', height: '34vmin', borderRadius: '50%', background: 'radial-gradient(circle,#ffdfae, #f0a45c 60%, transparent 72%)', opacity: .9 }} />
      <svg viewBox="0 0 1400 500" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 'auto 0 0 0', width: '100%', height: '62%' }}>
        <g fill="#170f14">
          <rect x="0" y="430" width="1400" height="70" />
          <rect x="0" y="404" width="1400" height="14" />
          <rect x="60" y="180" width="560" height="224" rx="18" />
          <rect x="590" y="220" width="180" height="184" rx="12" />
          <circle cx="180" cy="416" r="44" /><circle cx="330" cy="416" r="44" /><circle cx="480" cy="416" r="34" />
          <rect x="120" y="120" width="70" height="80" />
          <rect x="880" y="330" width="190" height="20" rx="10" />
          <path d="M905 330 v-50 h20 v50 M1040 330 v-50 h20 v50" />
          <circle cx="945" cy="256" r="16" /><path d="M932 272 q14 -8 28 0 l6 58 h-40 z" />
          <circle cx="990" cy="252" r="14" /><path d="M978 266 q12 -8 24 0 l10 64 h-40 z" />
          <rect x="1180" y="150" width="26" height="254" /><path d="M1150 150 h86 v-16 h-86 z" />
          <circle cx="1193" cy="118" r="20" fill="#ffd9a0" />
        </g>
      </svg>
      <div style={{ position: 'absolute', bottom: '46%', left: '9%', width: '16vmin', height: '16vmin', borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,238,226,.85),transparent 70%)', animation: 'steamUp 4s linear infinite' }} />
      <div style={{ position: 'absolute', bottom: '44%', left: '14%', width: '13vmin', height: '13vmin', borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,238,226,.75),transparent 70%)', animation: 'steamUp 4s linear 1.3s infinite' }} />
      <div style={{ position: 'absolute', bottom: '47%', left: '11%', width: '19vmin', height: '19vmin', borderRadius: '50%', background: 'radial-gradient(circle,rgba(244,238,226,.7),transparent 70%)', animation: 'steamUp 4s linear 2.4s infinite' }} />
      <div style={{ position: 'absolute', top: '12%', left: 0, right: 0, textAlign: 'center', fontStyle: 'italic', fontSize: 'clamp(16px,2.2vw,28px)', color: '#f4e0c2', textShadow: '0 3px 22px rgba(40,15,10,.7)' }}>the 7:40 to somewhere slower.</div>
      <div ref={setRef('steamOut')} style={{ position: 'absolute', inset: '-10%', opacity: 0, background: 'radial-gradient(60% 50% at 30% 70%, rgba(240,235,225,.98), transparent 65%),radial-gradient(70% 60% at 70% 60%, rgba(234,228,216,.97), transparent 65%),radial-gradient(80% 70% at 50% 90%, rgba(240,235,225,.98), transparent 70%)', filter: 'blur(2px)' }} />
    </div>
  );
}

function Scene7({ setRef }) {
  const flies = [
    [22, 38, 9, 7], [34, 56, 8.5, .8], [48, 30, 6.4, .4], [62, 48, 7.8, 1.4],
    [74, 36, 9, .2], [28, 66, 7.2, 2], [68, 64, 8, 1], [55, 70, 6.8, .6]
  ];
  return (
    <div ref={setRef('s7')} className="intro-scene" style={{ opacity: 0, background: 'linear-gradient(#0a1210 0%,#12241c 60%,#081009 100%)' }}>
      <svg viewBox="0 0 1400 600" preserveAspectRatio="xMidYMax slice" style={{ position: 'absolute', inset: 'auto 0 0 0', width: '100%', height: '80%' }}>
        <g fill="#050a07">
          <ellipse cx="700" cy="596" rx="760" ry="26" />
          <path d="M660 580 q-14 -180 20 -290 q30 -96 20 -190 l40 0 q6 100 34 180 q40 116 26 300 z" />
          <path d="M700 120 q-190 -60 -400 60 q-60 34 -90 90 l40 30 q60 -80 170 -110 q150 -44 280 -30 z" opacity=".92" />
          <path d="M700 120 q190 -60 400 60 q60 34 90 90 l-40 30 q-60 -80 -170 -110 q-150 -44 -280 -30 z" opacity=".92" />
          <path d="M420 240 v120 M980 236 v130 M560 200 v90 M840 198 v96" stroke="#050a07" strokeWidth="7" />
        </g>
        <g>
          <rect x="408" y="360" width="24" height="34" rx="8" fill="#3a2c18" /><circle cx="420" cy="377" r="8" fill="#ffd9a0" />
          <rect x="968" y="366" width="24" height="34" rx="8" fill="#3a2c18" /><circle cx="980" cy="383" r="8" fill="#ffd9a0" />
          <rect x="548" y="290" width="22" height="30" rx="8" fill="#3a2c18" /><circle cx="559" cy="305" r="7" fill="#ffd9a0" />
          <rect x="828" y="294" width="22" height="30" rx="8" fill="#3a2c18" /><circle cx="839" cy="309" r="7" fill="#ffd9a0" />
        </g>
        <g fill="#060b08">
          <circle cx="600" cy="520" r="17" /><path d="M586 536 q14 -10 28 0 l6 44 h-40 z" />
          <circle cx="650" cy="516" r="15" /><path d="M637 530 q13 -8 26 0 l8 50 h-42 z" />
        </g>
      </svg>
      {flies.map(([left, top, dur, delay], i) => (
        <div key={i} style={{ position: 'absolute', left: left + '%', top: top + '%', width: (i % 2 ? 7 : 9) + 'px', height: (i % 2 ? 7 : 9) + 'px', borderRadius: '50%', background: i % 3 === 0 ? '#e6f5ae' : '#d8f09a', boxShadow: '0 0 18px 6px rgba(216,240,154,.5)', animation: `fly ${dur}s ease-in-out ${delay}s infinite, glowPulse 2s ease-in-out ${delay / 2}s infinite` }} />
      ))}
      <div style={{ position: 'absolute', top: '12%', left: 0, right: 0, textAlign: 'center', fontStyle: 'italic', fontSize: 'clamp(16px,2.2vw,28px)', color: '#cfe4c2', textShadow: '0 3px 22px rgba(0,0,0,.8)' }}>the letter's words flew up… and stayed as fireflies.</div>
    </div>
  );
}

function Scene8({ setRef }) {
  return (
    <div ref={setRef('s8')} className="intro-scene" style={{ opacity: 0, background: 'radial-gradient(70% 70% at 50% 42%, #3a2a1a 0%, #1c130c 62%, #0d0906 100%)' }}>
      <div ref={setRef('cam8')} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 'min(84vw,980px)' }}>
          <div style={{ position: 'relative', background: 'linear-gradient(#4a3320,#2e1f12)', borderRadius: '10px', padding: 'clamp(20px,4vw,54px)', boxShadow: '0 60px 120px rgba(0,0,0,.8), inset 0 2px 0 rgba(255,210,150,.12)', display: 'flex', gap: 'clamp(16px,3vw,44px)', alignItems: 'flex-end', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: 'clamp(60px,8vw,90px)', textAlign: 'center' }}>
              <div style={{ width: '14px', height: '26px', margin: '0 auto', borderRadius: '50% 50% 40% 40%/60% 60% 40% 40%', background: 'radial-gradient(circle at 50% 80%, #fff3c4, #f0a43c 65%, transparent)', boxShadow: '0 0 40px 12px rgba(255,190,90,.45)', animation: 'flickerC 1.3s ease-in-out infinite' }} />
              <div style={{ width: '22px', height: '74px', margin: '0 auto', background: 'linear-gradient(#f0e6cc,#cbb890)', borderRadius: '4px' }} />
              <div style={{ width: '52px', height: '12px', margin: '0 auto', background: '#7a5a30', borderRadius: '50%' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 'clamp(200px,30vw,340px)', height: 'clamp(110px,16vw,180px)', background: 'linear-gradient(#241d18,#171310)', borderRadius: '14px 14px 8px 8px', boxShadow: 'inset 0 3px 0 rgba(255,210,150,.1)' }} />
              <div style={{ position: 'absolute', top: '12%', left: '10%', right: '10%', height: '34%', background: '#f4ead2', borderRadius: '4px', boxShadow: '0 4px 14px rgba(0,0,0,.5)', padding: '6px 12px', fontFamily: "'Special Elite',monospace", fontSize: 'clamp(9px,1.2vw,14px)', color: '#3a3026', overflow: 'hidden' }}>my dearest — the rain has<br />finally learned our names<span style={{ display: 'inline-block', width: '7px', height: '12px', background: '#3a3026', marginLeft: '3px', animation: 'caretBlink 1s step-end infinite' }} /></div>
              <div style={{ position: 'absolute', bottom: '12%', left: '14%', right: '14%', height: '30%', display: 'grid', gridTemplateColumns: 'repeat(9,1fr)', gap: '6%' }}>
                {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ borderRadius: '50%', background: 'radial-gradient(circle at 36% 30%,#8a7a5c,#4a3f2c)' }} />)}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '34px', height: '44px', background: 'linear-gradient(#2c2438,#171220)', borderRadius: '6px 6px 10px 10px', boxShadow: '0 4px 10px rgba(0,0,0,.5)' }} />
              <div style={{ width: '64px', height: '22px', border: '3px solid #8a7a5c', borderRadius: '50% 50% 0 0/100% 100% 0 0', borderBottom: 'none' }} />
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '10%', left: 0, right: 0, textAlign: 'center', fontStyle: 'italic', fontSize: 'clamp(16px,2.2vw,28px)', color: '#e0c9a0', textShadow: '0 3px 22px rgba(0,0,0,.8)' }}>one firefly stayed behind, as a candle.</div>
    </div>
  );
}

function Scene9({ setRef, onEnter }) {
  return (
    <div ref={setRef('s9')} className="intro-scene" style={{ opacity: 0, background: 'radial-gradient(60% 60% at 50% 44%, #191423 0%, #0b0910 70%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div ref={setRef('seal')} style={{ width: 'clamp(110px,16vw,170px)', height: 'clamp(110px,16vw,170px)', margin: '0 auto', borderRadius: '48% 52% 50% 50%/52% 48% 52% 48%', background: 'radial-gradient(circle at 36% 30%, #c05a48, #7e2a1e 68%)', boxShadow: '0 14px 60px rgba(160,60,40,.4), inset 0 3px 8px rgba(255,200,170,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'scale(.2)', opacity: 0 }}>
          <div style={{ fontFamily: "'Ramaraja',serif", fontSize: 'clamp(30px,4.4vw,48px)', color: '#f3d9c2', textShadow: '0 -1px 2px rgba(0,0,0,.4)' }}>స</div>
        </div>
        <div ref={setRef('logo')} style={{ opacity: 0, transform: 'translateY(24px)' }}>
          <div style={{ fontFamily: "'Ramaraja',serif", fontSize: 'clamp(40px,7vw,92px)', color: '#efe6d3', marginTop: '34px', lineHeight: 1.1 }}>సాహిత్య రచనలు</div>
          <div style={{ fontFamily: "'Special Elite',monospace", fontSize: 'clamp(11px,1.4vw,16px)', letterSpacing: '8px', color: '#c9a15a', marginTop: '10px' }}>SAHITYA RACHANALU</div>
          <div style={{ fontStyle: 'italic', fontSize: 'clamp(16px,2vw,26px)', color: '#9aa3c4', marginTop: '18px' }}>where every unsent letter finally finds a table to rest on</div>
          <button className="intro-enter-btn" onClick={onEnter}>ENTER THE HOUSE →</button>
        </div>
      </div>
    </div>
  );
}

export default function Intro() {
  const { go } = useHouse();
  const [caption, setCaption] = useState(filmCaptions[0]);
  const refs = useRef({});

  const setRef = (key) => (el) => { if (el) refs.current[key] = el; };

  useEffect(() => {
    function cameraF(i, p) {
      const m = refs.current;
      if (i === 0) {
        if (m.s1) m.s1.style.transform = `scale(${1 + ease(p) * .55}) translateY(${ease(p) * 7}%)`;
        if (m.t1) {
          m.t1.style.opacity = p < .55 ? 1 : Math.max(0, 1 - (p - .55) / .18);
          m.t1.style.transform = `translateY(${-p * 40}px)`;
        }
      }
      if (i === 1 && m.cam2) m.cam2.style.transform = `scale(${1 + ease(p) * .35})`;
      if (i === 2 && m.cam3) {
        m.cam3.style.transform = `scale(${1 + ease(p) * .8})`;
        if (m.clouds) m.clouds.style.opacity = Math.max(0, (p - .5) / .4);
      }
      if (i === 3 && m.cam4) m.cam4.style.transform = `rotate(${(p - .5) * 5}deg) scale(${1.06 + Math.sin(p * Math.PI) * .1})`;
      if (i === 4) {
        if (m.ink) m.ink.style.transform = `translate(-50%,-50%) scale(${.1 + ease(Math.min(1, p / .5)) * 3.4})`;
        if (m.poem) m.poem.style.opacity = Math.max(0, Math.min(1, (p - .3) / .25));
        if (m.rails) {
          const ro = Math.max(0, (p - .68) / .3);
          m.rails.style.opacity = ro;
          m.rails.style.transform = `translateY(${(1 - ro) * 40}px)`;
        }
      }
      if (i === 5) {
        if (m.s6) m.s6.style.transform = `scale(${1 + p * .12})`;
        if (m.steamOut) m.steamOut.style.opacity = Math.max(0, (p - .7) / .28);
      }
      if (i === 6 && m.s7) m.s7.style.transform = `scale(${1.18 - ease(p) * .16})`;
      if (i === 7 && m.cam8) m.cam8.style.transform = `scale(${1.25 - ease(p) * .22}) translateY(${(1 - ease(p)) * 30}px)`;
      if (i === 8) {
        if (m.seal) {
          const sp = Math.min(1, p / .45);
          m.seal.style.opacity = Math.min(1, sp * 2);
          m.seal.style.transform = `scale(${.2 + ease(sp) * .8}) rotate(${(1 - sp) * -40}deg)`;
        }
        if (m.logo) {
          const lp = Math.max(0, (p - .4) / .4);
          m.logo.style.opacity = Math.min(1, lp * 1.4);
          m.logo.style.transform = `translateY(${(1 - ease(Math.min(1, lp))) * 24}px)`;
        }
      }
    }

    let curCaptionIdx = 0;
    function updateFilm() {
      const m = refs.current;
      if (!m.s1) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const t = Math.min(1, Math.max(0, window.scrollY / max));
      if (m.prog) m.prog.style.width = (t * 100) + '%';
      if (m.hint) m.hint.style.opacity = t > 0.03 ? 0 : 1;
      let cur = 0;
      BANDS.forEach(([a, b], i) => {
        const el = m['s' + (i + 1)];
        if (!el) return;
        let o = 0, p = 0;
        if (t >= a && t < b) {
          cur = i;
          p = (t - a) / (b - a);
          o = Math.min(1, i === 0 ? 1 : (t - a) / FADE, i === 8 ? 1 : (b - t) / FADE);
        } else if (i === 8 && t >= b) {
          o = 1; p = 1; cur = 8;
        }
        el.style.opacity = o;
        el.style.visibility = o <= 0 ? 'hidden' : 'visible';
        if (o > 0) cameraF(i, p);
      });
      if (cur !== curCaptionIdx) {
        curCaptionIdx = cur;
        setCaption(filmCaptions[cur]);
      }
    }

    let raf = null;
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(() => { raf = null; updateFilm(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const t0 = setTimeout(updateFilm, 80);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(t0);
    };
  }, []);

  function enterHouse() { go('home'); }

  return (
    <div className="intro-wrap" data-screen-label="Cinematic Intro">
      <div className="intro-fixed">
        <Scene1 setRef={setRef} />
        <Scene2 setRef={setRef} />
        <Scene3 setRef={setRef} />
        <Scene4 setRef={setRef} />
        <Scene5 setRef={setRef} />
        <Scene6 setRef={setRef} />
        <Scene7 setRef={setRef} />
        <Scene8 setRef={setRef} />
        <Scene9 setRef={setRef} onEnter={enterHouse} />

        <div className="intro-bar" style={{ top: 0 }} />
        <div className="intro-bar" style={{ bottom: 0 }} />
        <div className="intro-grain" />
        <div className="intro-caption">{caption}</div>
        <div className="intro-hint" ref={setRef('hint')}>scroll, slowly ↓</div>
        <div className="intro-badge">SAHITYA RACHANALU · A SCROLL FILM</div>
        <div className="intro-progress-track"><div className="intro-progress-bar" ref={setRef('prog')} /></div>
        <button className="intro-skip" onClick={enterHouse}>SKIP INTRO →</button>
      </div>
    </div>
  );
}
