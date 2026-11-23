/**
 * styles.js
 * ─────────────────────────────────────────────────────────────────────────────
 * ALL styled-components + keyframes for ViahaanTech Landing Page.
 * Import whatever you need in your component:
 *
 *   import { Nav, HeroWrap, BtnGrad, ... } from "./styles";
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

import styled, { createGlobalStyle, keyframes, css } from "styled-components";

/* ═══════════════════════════════════════════════════════════════════════════
   1. KEYFRAMES
═══════════════════════════════════════════════════════════════════════════ */

export const fadeUp    = keyframes`from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}`;
export const float     = keyframes`0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}`;
export const glowPulse = keyframes`0%,100%{box-shadow:0 0 18px rgba(99,102,241,.35)}50%{box-shadow:0 0 44px rgba(99,102,241,.7)}`;
export const shimmer   = keyframes`0%{background-position:200% center}100%{background-position:-200% center}`;
export const waveMove  = keyframes`0%{transform:translateX(0)}100%{transform:translateX(-50%)}`;
export const spin      = keyframes`from{transform:rotate(0)}to{transform:rotate(360deg)}`;
export const blink     = keyframes`0%,100%{opacity:1}50%{opacity:0}`;
export const tickerRun = keyframes`0%{transform:translateX(0)}100%{transform:translateX(-50%)}`;
export const borderAnim= keyframes`0%,100%{border-color:rgba(99,102,241,.2)}50%{border-color:rgba(34,211,238,.5)}`;

/* ═══════════════════════════════════════════════════════════════════════════
   2. GLOBAL STYLES
═══════════════════════════════════════════════════════════════════════════ */

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;600;700;800;900&family=DM+Sans:wght@300;400;500;600&family=Fira+Code:wght@300;400;500&display=swap');

  *,*::before,*::after { box-sizing:border-box; margin:0; padding:0 }
  html { scroll-behavior:smooth }
  body {
    background:${p => p.theme.bg};
    color:${p => p.theme.white};
    font-family:'DM Sans',sans-serif;
    overflow-x:hidden;
    line-height:1.6;
  }
  ::-webkit-scrollbar        { width:5px }
  ::-webkit-scrollbar-track  { background:${p => p.theme.bg} }
  ::-webkit-scrollbar-thumb  { background:${p => p.theme.indigo}; border-radius:4px }
  ::selection                { background:rgba(99,102,241,.3); color:#fff }
  a                          { text-decoration:none; color:inherit }
  #about {
    background:
      radial-gradient(circle at 12% 20%, rgba(34,211,238,.08), transparent 24rem),
      radial-gradient(circle at 88% 75%, rgba(139,92,246,.08), transparent 28rem),
      ${p => p.theme.bg2};
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   3. SHARED / LAYOUT
═══════════════════════════════════════════════════════════════════════════ */

export const Wrap = styled.div`
  max-width:1220px;
  margin:0 auto;
  padding:0 5%;
`;

export const Section = styled.section`
  padding:100px 0;
  background:${p => p.alt ? p.theme.bg2 : p.theme.bg};
  position:relative;
  overflow:hidden;
`;

export const SLabel = styled.p`
  font-family:'Fira Code',monospace;
  font-size:.72rem;
  color:${p => p.theme.cyan};
  letter-spacing:3px;
  text-transform:uppercase;
  margin-bottom:12px;
  display:flex;
  align-items:center;
  gap:10px;
  ${p => p.center && css`justify-content:center;`}
  &::before { content:'//'; opacity:.45 }
`;

export const STitle = styled.h2`
  font-family:'Exo 2',sans-serif;
  font-size:clamp(1.9rem,4vw,3.2rem);
  font-weight:900;
  line-height:1.08;
  margin-bottom:14px;
  ${p => p.center && css`text-align:center;`}
  span {
    background:${p => p.theme.grad1};
    -webkit-background-clip:text;
    -webkit-text-fill-color:transparent;
  }
`;

export const SSub = styled.p`
  font-size:1rem;
  color:${p => p.theme.muted};
  line-height:1.8;
  max-width:580px;
  ${p => p.center && css`margin:0 auto; text-align:center;`}
`;

export const Bar = styled.div`
  width:52px;
  height:4px;
  border-radius:2px;
  background:${p => p.theme.grad1};
  margin:${p => p.center ? "16px auto 0" : "16px 0 0"};
`;

/* ═══════════════════════════════════════════════════════════════════════════
   4. NAVBAR
═══════════════════════════════════════════════════════════════════════════ */

export const Nav = styled.nav`
  position:fixed; top:0; left:0; right:0; z-index:1000;
  height:76px;
  display:flex; align-items:center; justify-content:space-between;
  padding:0 clamp(20px,5vw,72px);
  background:${p => p.$s ? "rgba(6,8,15,.94)" : "rgba(6,8,15,.55)"};
  backdrop-filter:blur(20px);
  border-bottom:1px solid ${p => p.$s ? "rgba(99,102,241,.2)" : "rgba(255,255,255,.07)"};
  box-shadow:${p => p.$s ? "0 10px 32px rgba(0,0,0,.2)" : "none"};
  transition:background .3s ease,border-color .3s ease,box-shadow .3s ease;
`;

export const NavLogo = styled.button`
  display:flex; align-items:center; gap:11px; cursor:pointer;
  flex:0 0 auto;
  background:none; border:0; padding:0; text-align:left;
  &:focus-visible { outline:2px solid ${p => p.theme.cyan}; outline-offset:4px; border-radius:4px; }
`;

export const LogoMark = styled.img`
  display:block;
  width:85px;
  border-radius:15px;
  object-fit:cover;
  padding:3px;
  background:rgba(255,255,255,.08);
  border:1px solid rgba(103,232,249,.35);
  box-shadow:0 0 18px rgba(99,102,241,.18);
`;

export const LogoInfo = styled.div`
  line-height:1.15;
  strong {
    display:block;
    font-family:'Exo 2',sans-serif; font-weight:800; font-size:15px;
    letter-spacing:1.2px;
    background:${p => p.theme.grad1};
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  small {
    display:block; margin-top:4px;
    font-family:'Fira Code',monospace; font-size:9px;
    color:${p => p.theme.muted}; letter-spacing:1.8px; text-transform:uppercase;
  }
`;

export const NavMenu = styled.div`
  display:flex; gap:clamp(8px,1.35vw,20px); align-items:center;
  @media(max-width:900px){ display:none }
`;

export const NLink = styled.button`
  display:inline-flex; align-items:center; gap:7px;
  position:relative; padding:10px 2px;
  background:none; border:0;
  color:${p => p.theme.muted};
  font-family:'DM Sans',sans-serif; font-size:13px; font-weight:600;
  white-space:nowrap; cursor:pointer;
  transition:color .25s ease;
  svg { width:15px; height:15px; color:${p => p.theme.cyan}; opacity:.82; }
  &::after {
    content:''; position:absolute; bottom:3px; left:0;
    width:0; height:2px; border-radius:2px;
    background:${p => p.theme.grad1}; transition:width .25s ease;
  }
  &:hover, &:focus-visible { color:${p => p.theme.white}; }
  &:hover::after, &:focus-visible::after { width:100%; }
  &:focus-visible { outline:2px solid ${p => p.theme.cyan}; outline-offset:4px; border-radius:3px; }
`;

export const HireBtn = styled.button`
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  padding:11px 18px; border-radius:9px; cursor:pointer;
  background:${p => p.theme.grad1};
  color:#fff; font-family:'Exo 2',sans-serif; font-weight:700; font-size:12px;
  letter-spacing:1px; text-transform:uppercase; white-space:nowrap; border:none;
  box-shadow:0 8px 22px rgba(99,102,241,.22);
  transition:transform .25s ease,filter .25s ease,box-shadow .25s ease;
  svg { width:16px; height:16px; }
  &:hover { transform:translateY(-2px); filter:brightness(1.1); box-shadow:0 11px 26px rgba(99,102,241,.32); }
  &:focus-visible { outline:2px solid ${p => p.theme.cyan}; outline-offset:3px; }
`;

export const Burger = styled.button`
  display:none; align-items:center; justify-content:center;
  width:44px; height:44px; padding:0;
  color:${p => p.theme.white}; background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.12); border-radius:12px; cursor:pointer;
  transition:background .2s ease,border-color .2s ease;
  svg { width:21px; height:21px; }
  &:hover { background:rgba(99,102,241,.18); border-color:rgba(103,232,249,.35); }
  &:focus-visible { outline:2px solid ${p => p.theme.cyan}; outline-offset:3px; }
  @media(max-width:900px){ display:flex }
`;

export const Drawer = styled.nav`
  display:${p => p.$o ? "flex" : "none"}; flex-direction:column; gap:4px;
  position:fixed; top:76px; left:0; right:0; z-index:999;
  background:rgba(6,8,15,.97); backdrop-filter:blur(24px);
  padding:14px clamp(20px,5vw,72px) 24px;
  border-bottom:1px solid rgba(99,102,241,.2);
  box-shadow:0 18px 34px rgba(0,0,0,.3);
`;

export const DLink = styled.button`
  display:flex; align-items:center; gap:12px;
  width:100%; padding:13px 4px;
  background:none; border:0; border-bottom:1px solid rgba(255,255,255,.07);
  font-family:'DM Sans',sans-serif; font-size:14px; font-weight:600; color:${p => p.theme.muted};
  cursor:pointer; transition:color .2s;
  svg { width:17px; height:17px; color:${p => p.theme.cyan}; }
  svg:last-child { width:15px; height:15px; margin-left:auto; opacity:.55; }
  &:hover, &:focus-visible { color:${p => p.theme.white}; }
  &:focus-visible { outline:2px solid ${p => p.theme.cyan}; outline-offset:2px; }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   5. HERO
═══════════════════════════════════════════════════════════════════════════ */

export const HeroWrap = styled.section`
  min-height:100vh; display:flex; flex-direction:column;
  align-items:center; justify-content:center;
  padding:110px 5% 60px; text-align:center;
  position:relative; overflow:hidden;
`;

export const HeroBg = styled.div`
  position:absolute; inset:0; pointer-events:none;
  background:
    radial-gradient(ellipse 75% 58% at 50% -8%, rgba(56,189,248,.16) 0%, transparent 68%),
    radial-gradient(ellipse 48% 42% at 92% 78%, rgba(139,92,246,.16) 0%, transparent 62%),
    radial-gradient(ellipse 42% 38% at 5% 72%, rgba(16,185,129,.08) 0%, transparent 60%),
    linear-gradient(145deg,#060912 0%,#09111d 58%,#080b16 100%);
`;

export const GridBg = styled.div`
  position:absolute; inset:0; pointer-events:none;
  background-image:
    linear-gradient(rgba(99,102,241,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99,102,241,.04) 1px, transparent 1px);
  background-size:64px 64px;
`;

export const HBadge = styled.div`
  display:inline-flex; align-items:center; gap:8px;
  padding:6px 18px; border-radius:100px; margin-bottom:24px;
  background:rgba(34,211,238,.07); border:1px solid rgba(34,211,238,.28);
  font-family:'Fira Code',monospace; font-size:11px;
  color:${p => p.theme.cyan}; letter-spacing:2px;
  animation:${fadeUp} .7s ease both;
`;

export const Pip = styled.span`
  width:7px; height:7px; border-radius:50%;
  background:${p => p.theme.emerald};
  animation:${blink} 2s ease infinite;
`;

export const HName = styled.h1`
  font-family:'Exo 2',sans-serif;
  font-size:clamp(3rem,9vw,7.5rem);
  font-weight:900; line-height:.95; letter-spacing:-2px; margin-bottom:18px;
  background:linear-gradient(135deg,#fff 18%,#67e8f9 52%,#a78bfa 78%,#fff 100%);
  background-size:200% auto;
  -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  animation:${fadeUp} .7s .1s ease both, ${shimmer} 5s 1s linear infinite;
`;

export const HRole = styled.div`
  font-family:'Exo 2',sans-serif; font-size:clamp(1rem,2.5vw,1.5rem);
  font-weight:700; color:${p => p.theme.muted}; letter-spacing:3px; text-transform:uppercase;
  margin-bottom:18px;
  animation:${fadeUp} .7s .2s ease both;
  span { color:${p => p.theme.cyan}; text-transform:none }
  & > span { text-transform:uppercase }
`;

export const TypeWrap = styled.div`
  font-family:'Fira Code',monospace; font-size:clamp(.85rem,1.5vw,1.05rem);
  color:${p => p.theme.muted}; margin-bottom:14px;
  animation:${fadeUp} .7s .3s ease both;
  em { color:${p => p.theme.amber}; font-style:normal; font-weight:600 }
  span.cur { animation:${blink} .9s step-end infinite; color:${p => p.theme.cyan} }
`;

export const HDesc = styled.p`
  max-width:620px; margin:0 auto 38px;
  font-size:1.05rem; color:${p => p.theme.muted}; line-height:1.8;
  animation:${fadeUp} .7s .35s ease both;
  strong { color:#dbeafe }
`;

export const HBtns = styled.div`
  display:flex; gap:14px; justify-content:center; flex-wrap:wrap;
  animation:${fadeUp} .7s .45s ease both;
`;

export const BtnGrad = styled.a`
  padding:14px 34px; border-radius:10px; cursor:pointer;
  background:linear-gradient(135deg,#0891b2 0%,#6366f1 55%,#8b5cf6 100%); color:#fff;
  box-shadow:0 12px 32px rgba(79,70,229,.24);
  font-family:'Exo 2',sans-serif; font-weight:700; font-size:13px; letter-spacing:1.5px;
  transition:all .3s; animation:${glowPulse} 4s ease infinite;
  &:hover { transform:translateY(-3px); filter:brightness(1.12) }
`;

export const BtnGhost = styled.a`
  padding:13px 34px; border-radius:10px; cursor:pointer;
  border:1.5px solid rgba(34,211,238,.32); background:rgba(34,211,238,.055);
  color:${p => p.theme.cyan};
  font-family:'Exo 2',sans-serif; font-weight:700; font-size:13px; letter-spacing:1.5px;
  transition:all .3s;
  &:hover {
    border-color:${p => p.theme.cyan};
    background:rgba(34,211,238,.12);
    transform:translateY(-3px);
  }
`;

export const StatsRow = styled.div`
  display:flex; gap:18px; flex-wrap:wrap; justify-content:center; margin-top:60px;
  animation:${fadeUp} .7s .55s ease both;
`;

export const StatPill = styled.div`
  padding:18px 28px; border-radius:14px; text-align:center;
  background:rgba(11,20,35,.82); border:1px solid rgba(34,211,238,.16);
  box-shadow:0 10px 30px rgba(2,6,23,.18);
  backdrop-filter:blur(12px);
  animation:${float} ${p => p.$d || "3.5s"} ease-in-out infinite;
  transition:border-color .3s;
  &:hover { border-color:rgba(99,102,241,.4) }
`;

export const StatN = styled.div`
  font-family:'Exo 2',sans-serif; font-size:2.1rem; font-weight:900;
  background:${p => p.theme.grad1}; -webkit-background-clip:text; -webkit-text-fill-color:transparent;
`;

export const StatL = styled.div`
  font-size:.75rem; color:${p => p.theme.muted}; letter-spacing:1px; margin-top:3px;
`;

export const WaveDivider = styled.div`
  position:absolute; bottom:-1px; left:0; right:0; line-height:0;
  svg { width:100%; height:70px; display:block }
`;

export const WaveTrack = styled.div`
  display:flex; width:200%;
  animation:${waveMove} 12s linear infinite;
  svg { flex-shrink:0; width:50% }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   6. TICKER
═══════════════════════════════════════════════════════════════════════════ */

export const TickerWrap = styled.div`
  overflow:hidden; padding:18px 0;
  background:${p => p.theme.bg2};
  border-top:1px solid rgba(99,102,241,.1);
  border-bottom:1px solid rgba(99,102,241,.1);
`;

export const TickerTrack = styled.div`
  display:flex; width:max-content;
  animation:${tickerRun} 28s linear infinite;
  &:hover { animation-play-state:paused }
`;

export const TickerItem = styled.span`
  padding:0 24px;
  font-family:'Fira Code',monospace; font-size:.78rem;
  color:${p => p.theme.white}; letter-spacing:2px; text-transform:uppercase; white-space:nowrap;
  display:flex; align-items:center; gap:10px;
  &::after { content:'◆'; color:${p => p.theme.indigo}; opacity:.5; font-size:.55rem }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   7. ABOUT
═══════════════════════════════════════════════════════════════════════════ */

export const AboutGrid = styled.div`
  display:grid; gap:64px; align-items:center;
  grid-template-columns:1fr 1.15fr;
  @media(max-width:840px){ grid-template-columns:1fr }
`;

export const AvatarBox = styled.div`
  display:flex; flex-direction:column; align-items:center; gap:28px;
`;

export const AvatarRing = styled.div`
  width:260px; height:260px; border-radius:50%;
  padding:3px;
  background:linear-gradient(135deg,#22d3ee 0%,#6366f1 55%,#a78bfa 100%);
  box-shadow:0 24px 70px rgba(34,211,238,.12),0 0 0 14px rgba(34,211,238,.025);
  animation:${glowPulse} 4s ease-in-out infinite;
  @media(max-width:500px){ width:200px; height:200px }
`;

export const AvatarCore = styled.img`
  display:block;
  width:100%; height:100%; border-radius:50%;
  object-position:center 42%;
  transition:transform .5s ease,filter .5s ease;
  &:hover { transform:scale(1.04); filter:saturate(1.12) }
`;

export const InfoGrid = styled.div`
  display:grid; gap:10px; grid-template-columns:1fr 1fr;
  @media(max-width:400px){ grid-template-columns:1fr }
`;

export const ICard = styled.div`
  padding:14px 16px; border-radius:10px;
  background:rgba(12,20,35,.72); border:1px solid rgba(34,211,238,.10);
  display:flex; gap:10px; align-items:flex-start;
  transition:border-color .3s; animation:${borderAnim} 4s ease infinite;
  &:hover { border-color:rgba(34,211,238,.4) }
`;

export const IEmoji = styled.span`font-size:18px; margin-top:1px; flex-shrink:0`;

export const IText = styled.div`
  small {
    font-family:'Fira Code',monospace; font-size:.65rem;
    color:${p => p.theme.muted}; letter-spacing:1px; display:block;
  }
  strong {
    font-size:.88rem; color:${p => p.theme.white}; font-weight:600;
    line-height:1.3; display:block; margin-top:2px;
  }
`;

export const SkillBlock = styled.div`width:100%; max-width:340px`;

export const SBar = styled.div`margin-bottom:12px`;

export const SBarLabel = styled.div`
  display:flex; justify-content:space-between; font-size:.78rem; margin-bottom:6px;
  span:first-child { color:${p => p.theme.muted} }
  span:last-child  { color:${p => p.theme.cyan}; font-family:'Fira Code',monospace; font-size:.72rem }
`;

export const SBarTrack = styled.div`
  height:5px; background:rgba(255,255,255,.06); border-radius:3px; overflow:hidden;
`;

export const SBarFill = styled.div`
  height:100%; width:${p => p.$p}%; border-radius:3px;
  background:${p => p.theme.grad1};
`;

/* ═══════════════════════════════════════════════════════════════════════════
   8. TECH STACK
═══════════════════════════════════════════════════════════════════════════ */

export const TechSection    = styled(Section)``;

export const TechGroupWrap  = styled.div`
  display:flex; flex-direction:column; gap:48px; margin-top:60px;
`;

export const TechGroup      = styled.div``;

export const TGroupHead     = styled.div`
  display:flex; align-items:center; gap:14px; margin-bottom:20px;
  h3 {
    font-family:'Exo 2',sans-serif; font-weight:800; font-size:1rem;
    color:${p => p.theme.white}; letter-spacing:1px;
  }
`;

export const TGroupLine     = styled.div`
  flex:1; height:1px;
  background:linear-gradient(90deg,rgba(99,102,241,.3),transparent);
`;

export const TGroupIcon     = styled.div`
  width:34px; height:34px; border-radius:8px; flex-shrink:0;
  background:${p => `rgba(${p.$rgb},.15)`}; border:1px solid ${p => `rgba(${p.$rgb},.3)`};
  display:flex; align-items:center; justify-content:center; font-size:16px;
`;

export const TechPills      = styled.div`display:flex; flex-wrap:wrap; gap:10px`;

export const TechPill       = styled.div`
  display:flex; align-items:center; gap:9px;
  padding:10px 18px; border-radius:10px;
  background:${p => p.theme.surface};
  border:1px solid rgba(99,102,241,.15);
  transition:all .3s; cursor:default;
  &:hover {
    border-color:${p => p.$hov || "rgba(99,102,241,.5)"};
    background:${p => `rgba(${p.$rgb || "99,102,241"},.1)`};
    transform:translateY(-3px);
  }
`;

export const PillIcon       = styled.span`font-size:18px; line-height:1`;

export const PillText       = styled.div`
  line-height:1.2;
  strong { display:block; font-size:.85rem; font-weight:700; color:${p => p.theme.white}; font-family:'Exo 2',sans-serif }
  small  { font-family:'Fira Code',monospace; font-size:.65rem; color:${p => p.theme.muted}; letter-spacing:.5px }
`;

export const PillBadge      = styled.span`
  padding:2px 8px; border-radius:20px; font-size:.6rem; font-family:'Fira Code',monospace;
  background:${p => `rgba(${p.$rgb},.2)`}; color:${p => `rgba(${p.$rgb},1)`};
  border:1px solid ${p => `rgba(${p.$rgb},.3)`}; letter-spacing:.5px; white-space:nowrap;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   9. SERVICES
═══════════════════════════════════════════════════════════════════════════ */

export const SvcGrid  = styled.div`
  display:grid; gap:20px;
  grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
  margin-top:56px;
`;

export const SvcCard  = styled.div`
  padding:32px 28px; border-radius:16px;
  background:${p => p.theme.surface}; border:1px solid rgba(99,102,241,.15);
  position:relative; overflow:hidden; transition:all .4s; cursor:default;
  &::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background:${p => p.theme.gradFull}; transform:scaleX(0); transform-origin:left; transition:transform .4s;
  }
  &:hover { transform:translateY(-7px); border-color:rgba(99,102,241,.4); &::before { transform:scaleX(1) } }
`;

export const SvcIco   = styled.div`
  width:54px; height:54px; border-radius:13px; margin-bottom:18px;
  background:${p => `rgba(${p.$rgb},.12)`}; border:1px solid ${p => `rgba(${p.$rgb},.25)`};
  display:flex; align-items:center; justify-content:center; font-size:24px;
`;

export const SvcTitle = styled.h3`
  font-family:'Exo 2',sans-serif; font-size:.97rem; font-weight:800;
  margin-bottom:10px; color:${p => p.theme.white};
`;

export const SvcDesc  = styled.p`font-size:.87rem; color:${p => p.theme.muted}; line-height:1.7`;

export const SvcTags  = styled.div`display:flex; flex-wrap:wrap; gap:7px; margin-top:16px`;

export const STg      = styled.span`
  padding:3px 11px; border-radius:20px; font-size:.68rem;
  font-family:'Fira Code',monospace; letter-spacing:.5px;
  background:rgba(34,211,238,.07); border:1px solid rgba(34,211,238,.2);
  color:${p => p.theme.cyan};
`;

export const PriceLbl = styled.div`
  margin-top:16px; font-family:'Fira Code',monospace; font-size:.72rem;
  color:${p => p.theme.amber}; letter-spacing:.5px;
  span {
    background:rgba(245,158,11,.12); border:1px solid rgba(245,158,11,.25);
    padding:3px 10px; border-radius:6px;
  }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   10. PROCESS
═══════════════════════════════════════════════════════════════════════════ */

export const ProcWrap = styled.div`
  display:grid; gap:2px;
  grid-template-columns:repeat(auto-fit,minmax(210px,1fr));
  margin-top:56px;
`;

export const ProcCard = styled.div`
  padding:32px 24px; text-align:center; position:relative;
  border-right:1px solid rgba(99,102,241,.1);
  &:last-child { border-right:none }
  @media(max-width:700px){ border-right:none; border-bottom:1px solid rgba(99,102,241,.1) }
  transition:background .3s;
  &:hover { background:rgba(99,102,241,.04) }
`;

export const PNum     = styled.div`
  font-family:'Exo 2',sans-serif; font-size:2.6rem; font-weight:900;
  background:${p => p.theme.grad1}; -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  line-height:1; margin-bottom:12px;
`;

export const PEmoji   = styled.div`font-size:28px; margin-bottom:10px`;

export const PTitle   = styled.h3`
  font-family:'Exo 2',sans-serif; font-size:.92rem; font-weight:800;
  color:${p => p.theme.white}; margin-bottom:8px;
`;

export const PDesc    = styled.p`font-size:.83rem; color:${p => p.theme.muted}; line-height:1.65`;

/* ═══════════════════════════════════════════════════════════════════════════
   11. PORTFOLIO
═══════════════════════════════════════════════════════════════════════════ */

export const PortGrid  = styled.div`
  display:grid; gap:22px;
  grid-template-columns:repeat(auto-fit,minmax(340px,1fr));
  margin-top:56px;
  @media(max-width:400px){ grid-template-columns:1fr }
`;

export const PortCard  = styled.div`
  border-radius:16px; overflow:hidden;
  background:${p => p.theme.surface}; border:1px solid rgba(99,102,241,.15);
  transition:all .4s;
  &:hover { transform:translateY(-7px); border-color:rgba(34,211,238,.35) }
`;

export const PortThumb = styled.div`
  height:190px; background:${p => p.$bg};
  display:flex; align-items:center; justify-content:center;
  font-size:3.8rem; position:relative;
  &::after {
    content:''; position:absolute; inset:0;
    background:linear-gradient(to bottom,transparent 40%,rgba(6,8,15,.9));
  }
`;

export const PortBadge = styled.span`
  position:absolute; bottom:12px; left:14px; z-index:2;
  font-family:'Fira Code',monospace; font-size:.65rem; letter-spacing:1.5px;
  padding:4px 11px; border-radius:20px;
  background:rgba(99,102,241,.18); border:1px solid rgba(99,102,241,.35);
  color:${p => p.theme.indigo};
`;

export const PortBody  = styled.div`padding:22px 22px 0`;

export const PortTitle = styled.h3`
  font-family:'Exo 2',sans-serif; font-size:.95rem; font-weight:800; margin-bottom:7px;
`;

export const PortDesc  = styled.p`font-size:.84rem; color:${p => p.theme.muted}; line-height:1.65`;

export const PortFoot  = styled.div`
  display:flex; gap:10px; padding:16px 22px 22px; flex-wrap:wrap;
`;

export const PortBtn   = styled.a`
  padding:7px 16px; border-radius:7px; font-size:.75rem;
  font-family:'Fira Code',monospace; cursor:pointer; transition:all .3s;
  background:rgba(99,102,241,.1); border:1px solid rgba(99,102,241,.25);
  color:${p => p.theme.indigo};
  &:hover { background:rgba(99,102,241,.22) }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   12. PLATFORMS
═══════════════════════════════════════════════════════════════════════════ */

export const PlatformGrid = styled.div`
  display:grid; gap:24px;
  grid-template-columns:repeat(auto-fit,minmax(380px,1fr));
  margin-top:56px;
  @media(max-width:500px){ grid-template-columns:1fr }
`;

export const PlatCard     = styled.div`
  padding:36px 32px; border-radius:18px;
  background:${p => p.theme.surface};
  border:1px solid ${p => p.$border || "rgba(99,102,241,.2)"};
  position:relative; overflow:hidden; transition:all .4s;
  &:hover { transform:translateY(-6px); border-color:${p => p.$hov || "rgba(99,102,241,.5)"} }
  &::before {
    content:''; position:absolute; top:-40px; right:-40px;
    width:160px; height:160px; border-radius:50%;
    background:${p => p.$glow || "rgba(99,102,241,.06)"};
    pointer-events:none;
  }
`;

export const PlatLogo     = styled.div`
  width:60px; height:60px; border-radius:14px;
  background:${p => p.$bg};
  display:flex; align-items:center; justify-content:center;
  font-size:26px; margin-bottom:20px;
  box-shadow:0 8px 24px ${p => p.$shadow || "rgba(0,0,0,.3)"};
`;

export const PlatName     = styled.h3`
  font-family:'Exo 2',sans-serif; font-size:1.4rem; font-weight:900;
  margin-bottom:6px; color:${p => p.theme.white};
`;

export const PlatSub      = styled.p`
  font-size:.85rem; color:${p => p.theme.muted}; line-height:1.7; margin-bottom:20px;
`;

export const PlatStats    = styled.div`display:flex; gap:20px; flex-wrap:wrap; margin-bottom:22px`;

export const PStat        = styled.div`
  strong {
    display:block; font-family:'Exo 2',sans-serif; font-weight:800; font-size:1.3rem;
    color:${p => p.$c};
  }
  small {
    font-family:'Fira Code',monospace; font-size:.65rem;
    color:${p => p.theme.muted}; letter-spacing:1px;
  }
`;

export const PlatLink     = styled.a`
  display:inline-flex; align-items:center; gap:8px;
  padding:11px 24px; border-radius:9px; font-size:.8rem;
  font-family:'Exo 2',sans-serif; font-weight:700; letter-spacing:1px; cursor:pointer;
  background:${p => p.$bg}; color:#fff; border:none; transition:all .3s;
  &:hover { transform:translateY(-2px); filter:brightness(1.1) }
`;

export const PlatBadges   = styled.div`display:flex; gap:8px; flex-wrap:wrap; margin-top:14px`;

export const PBadge       = styled.span`
  padding:4px 12px; border-radius:20px; font-size:.67rem; font-family:'Fira Code',monospace;
  background:${p => `rgba(${p.$rgb},.12)`}; border:1px solid ${p => `rgba(${p.$rgb},.28)`};
  color:${p => p.$col}; letter-spacing:.5px;
`;

/* ═══════════════════════════════════════════════════════════════════════════
   13. WHY HIRE ME
═══════════════════════════════════════════════════════════════════════════ */

export const WhyGrid = styled.div`
  display:grid; gap:18px;
  grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
  margin-top:52px;
`;

export const WhyCard = styled.div`
  padding:26px 22px; border-radius:14px;
  background:${p => p.theme.surface}; border:1px solid rgba(99,102,241,.15);
  display:flex; gap:14px; align-items:flex-start; transition:all .3s;
  &:hover { border-color:rgba(34,211,238,.35); transform:translateY(-4px) }
`;

export const WhyIco  = styled.div`
  width:46px; height:46px; border-radius:11px; flex-shrink:0;
  background:${p => p.theme.grad1};
  display:flex; align-items:center; justify-content:center; font-size:20px;
`;

export const WhyText = styled.div`
  h4 { font-family:'Exo 2',sans-serif; font-size:.88rem; font-weight:800; margin-bottom:5px }
  p  { font-size:.81rem; color:${p => p.theme.muted}; line-height:1.6 }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   14. CONTACT
═══════════════════════════════════════════════════════════════════════════ */

export const CGrid     = styled.div`
  display:grid; gap:54px; grid-template-columns:1fr 1.3fr; margin-top:56px;
  @media(max-width:860px){ grid-template-columns:1fr }
`;

export const CInfoCard = styled.div`
  padding:20px; border-radius:12px;
  background:${p => p.theme.surface}; border:1px solid rgba(99,102,241,.15);
  display:flex; gap:14px; align-items:center; margin-bottom:14px;
  transition:border-color .3s;
  &:hover { border-color:rgba(34,211,238,.35) }
`;

export const CIco      = styled.div`
  width:46px; height:46px; border-radius:11px; flex-shrink:0;
  background:${p => p.theme.grad1};
  display:flex; align-items:center; justify-content:center; font-size:20px;
`;

export const CText     = styled.div`
  small {
    font-family:'Fira Code',monospace; font-size:.65rem;
    color:${p => p.theme.muted}; letter-spacing:1.5px;
    text-transform:uppercase; display:block; margin-bottom:3px;
  }
  a,span { font-weight:600; color:${p => p.theme.white}; font-size:.92rem }
  a:hover { color:${p => p.theme.cyan} }
`;

export const FormCard  = styled.div`
  padding:38px 36px; border-radius:18px;
  background:${p => p.theme.surface}; border:1px solid rgba(99,102,241,.15);
  backdrop-filter:blur(12px);
  @media(max-width:500px){ padding:26px 20px }
`;

export const FormRow2  = styled.div`
  display:grid; gap:14px;
  grid-template-columns:${p => p.$c || "1fr"};
  @media(max-width:560px){ grid-template-columns:1fr }
`;

export const FGroup    = styled.div`margin-bottom:14px`;

export const FLabel    = styled.label`
  display:block; font-family:'Fira Code',monospace; font-size:.68rem;
  color:${p => p.theme.muted}; letter-spacing:1.5px; margin-bottom:7px; text-transform:uppercase;
`;

export const FInput    = styled.input`
  width:100%; padding:12px 15px; border-radius:9px; outline:none;
  background:rgba(255,255,255,.04); border:1px solid rgba(99,102,241,.18);
  color:${p => p.theme.white}; font-family:'DM Sans',sans-serif; font-size:.93rem;
  transition:border-color .3s;
  &:focus      { border-color:rgba(99,102,241,.55); background:rgba(99,102,241,.06) }
  &::placeholder { color:rgba(100,116,139,.45) }
`;

export const FTextarea = styled.textarea`
  width:100%; padding:12px 15px; border-radius:9px; outline:none; resize:vertical;
  min-height:120px; background:rgba(255,255,255,.04); border:1px solid rgba(99,102,241,.18);
  color:${p => p.theme.white}; font-family:'DM Sans',sans-serif; font-size:.93rem;
  transition:border-color .3s;
  &:focus      { border-color:rgba(99,102,241,.55); background:rgba(99,102,241,.06) }
  &::placeholder { color:rgba(100,116,139,.45) }
`;

export const SendBtn   = styled.button`
  width:100%; padding:15px; border-radius:11px; border:none; cursor:pointer;
  background:${p => p.theme.grad1}; color:#fff;
  font-family:'Exo 2',sans-serif; font-weight:800; font-size:.9rem; letter-spacing:2px;
  transition:all .3s; margin-top:6px;
  &:hover { transform:translateY(-2px); filter:brightness(1.1); animation:${glowPulse} 1s ease infinite }
`;

export const OkMsg     = styled.div`
  margin-top:14px; padding:13px 18px; border-radius:9px; text-align:center;
  background:rgba(16,185,129,.1); border:1px solid rgba(16,185,129,.28);
  color:${p => p.theme.emerald}; font-family:'Fira Code',monospace; font-size:.85rem;
`;

export const TipsBox   = styled.div`
  margin-top:20px; padding:18px 20px; border-radius:11px;
  background:rgba(99,102,241,.06); border:1px solid rgba(99,102,241,.15);
  font-family:'Fira Code',monospace; font-size:.72rem; color:${p => p.theme.muted}; line-height:1.9;
  span { color:${p => p.theme.cyan} }
`;

/* ═══════════════════════════════════════════════════════════════════════════
   15. FOOTER
═══════════════════════════════════════════════════════════════════════════ */

export const Foot      = styled.footer`
  padding:32px 5%; background:${p => p.theme.bg};
  border-top:1px solid rgba(99,102,241,.1);
  display:flex; justify-content:space-between; align-items:center;
  flex-wrap:wrap; gap:16px;
`;

export const FootL     = styled.p`
  font-size:.82rem; color:${p => p.theme.muted};
  span   { color:${p => p.theme.indigo} }
  strong { color:${p => p.theme.white} }
`;

export const FootLinks = styled.div`
  display:flex; gap:22px; flex-wrap:wrap;
  a {
    font-family:'Fira Code',monospace; font-size:.7rem;
    color:${p => p.theme.muted}; letter-spacing:1px; cursor:pointer;
    &:hover { color:${p => p.theme.cyan} }
  }
`;