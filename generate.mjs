import fs from 'fs';
import path from 'path';

const filePath = path.resolve('single-file.html');

let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>MindMirror</title>\n';
html += '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap" rel="stylesheet">\n';
html += '<style>\n';
html += ':root{\n  --primary:#7c5cfc;--primary-light:#a78bfa;--primary-dark:#5b3dc7;\n  --surface:#fafafa;--surface-alt:#f1f5f9;\n  --text:#1e293b;--text-secondary:#64748b;\n  --accent:#f59e0b;--accent-light:#fbbf24;\n  --success:#10b981;--error:#ef4444;\n  --card:#fff;--card-hover:#f8f7ff;--border:#e2e8f0;\n}\n';
html += '*{box-sizing:border-box;margin:0;padding:0}\n';
html += 'html{scroll-behavior:smooth}\n';
html += 'body{background:var(--surface);color:var(--text);font-family:Inter,"Noto Sans Bengali",system-ui,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh;overflow-x:hidden}\n';
html += '::--webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}\n';

// Keyframes
html += '@keyframes float{0%,100%{transform:translateY(0) rotate(0)}33%{transform:translateY(-10px) rotate(1deg)}66%{transform:translateY(5px) rotate(-1deg)}}\n';
html += '@keyframes pulse-soft{0%,100%{opacity:.4}50%{opacity:.7}}\n';
html += '@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}\n';
html += '@keyframes breathe{0%,100%{transform:scale(1);opacity:.5}50%{transform:scale(1.05);opacity:.8}}\n';
html += '@keyframes fadeSlideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}\n';
html += '@keyframes fadeSlideOut{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(-30px)}}\n';
html += '@keyframes scaleIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}\n';
html += '@keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}\n';
html += '@keyframes revealUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}\n';

// Utilities
html += '.page{display:none}.page.active{display:block}\n';
html += '.bg-grid{background-image:linear-gradient(rgba(124,92,252,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(124,92,252,.03) 1px,transparent 1px);background-size:40px 40px}\n';
html += '.float-el{animation:float 6s ease-in-out infinite}.float-delayed{animation:float 8s ease-in-out 2s infinite}.float-slow{animation:float 10s ease-in-out 4s infinite}\n';
html += '.pulse-soft{animation:pulse-soft 4s ease-in-out infinite}.breathe{animation:breathe 4s ease-in-out infinite}\n';

// Header
html += '.header{position:relative;z-index:20;padding:1.25rem 1.5rem;display:flex;justify-content:space-between;align-items:center;max-width:72rem;margin:0 auto;width:100%}\n';
html += '.header-logo{display:flex;align-items:center;gap:.5rem;text-decoration:none;font-size:1.125rem;font-weight:700;background:linear-gradient(to right,var(--primary),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;cursor:pointer}\n';
html += '.header-nav{display:flex;align-items:center;gap:.75rem}\n';
html += '.btn{display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1.5rem;border-radius:9999px;font-weight:500;font-size:1rem;border:none;cursor:pointer;transition:all .2s;text-decoration:none;font-family:inherit}\n';
html += '.btn-primary{background:var(--primary);color:#fff;box-shadow:0 10px 15px -3px rgba(124,92,252,.2)}.btn-primary:hover{background:var(--primary-dark);transform:translateY(-2px)}.btn-primary:active{transform:scale(.97)}\n';
html += '.btn-sm{padding:.5rem 1rem;font-size:.875rem}\n';
html += '.lang-toggle{padding:.25rem .75rem;font-size:.75rem;font-weight:500;border:1px solid var(--border);border-radius:9999px;background:transparent;cursor:pointer;transition:all .2s;color:var(--text-secondary);font-family:inherit}\n';
html += '.lang-toggle:hover{background:var(--surface-alt);color:var(--text)}\n';

// Hero
html += '.hero{position:relative;min-height:100vh;display:flex;flex-direction:column;overflow-x:hidden}\n';
html += '.hero-bg{position:absolute;inset:0;background:linear-gradient(135deg,rgba(124,92,252,.06),rgba(245,158,11,.04),rgba(124,92,252,.1))}\n';
html += '.hero-glow{position:absolute;inset:0;background:radial-gradient(ellipse 80% 50% at 50% -20%,rgba(124,92,252,.18),transparent);pointer-events:none}\n';
html += '.hero-circle{position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none}\n';
html += '.hero-main{position:relative;z-index:10;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 1.5rem;text-align:center}\n';
html += '.hero-content{max-width:48rem}\n';
html += '.hero-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.375rem 1rem;border-radius:9999px;background:rgba(124,92,252,.1);color:var(--primary);font-size:.875rem;font-weight:500;margin-bottom:2rem}\n';
html += '.hero-title{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:800;line-height:1.1;letter-spacing:-.02em;margin-bottom:1.5rem}\n';
html += '.hero-title .hl{background:linear-gradient(to right,var(--accent),var(--primary));-webkit-background-clip:text;-webkit-text-fill-color:transparent}\n';
html += '.hero-subtitle{font-size:clamp(1rem,2vw,1.25rem);color:var(--text-secondary);line-height:1.7;max-width:36rem;margin:0 auto 2rem}\n';
html += '.hero-actions{display:flex;flex-direction:column;gap:1rem;align-items:center;justify-content:center;padding-top:1rem}\n';
html += '@media(min-width:640px){.hero-actions{flex-direction:row}}\n';
html += '.hero-cta{padding:.875rem 2rem;border-radius:9999px;background:var(--primary);color:#fff;font-weight:500;font-size:1.125rem;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;transition:all .2s}\n';
html += '.hero-cta:hover{background:var(--primary-dark);transform:translateY(-2px)}\n';
html += '.hero-cta-alt{padding:.875rem 2rem;border-radius:9999px;border:2px solid var(--border);color:var(--text);font-weight:500;font-size:1.125rem;text-decoration:none;display:inline-flex;align-items:center;gap:.5rem;transition:all .2s}\n';
html += '.hero-cta-alt:hover{border-color:rgba(124,92,252,.3);background:rgba(124,92,252,.05);transform:translateY(-2px)}\n';

// Features
html += '.features{margin-top:5rem;display:grid;grid-template-columns:1fr;gap:1.25rem;max-width:56rem;width:100%;padding:0 1rem}\n';
html += '@media(min-width:768px){.features{grid-template-columns:repeat(3,1fr)}}\n';
html += '.feature-card{border-radius:1rem;background:rgba(255,255,255,.8);backdrop-filter:blur(4px);border:1px solid var(--border);padding:1.5rem;transition:all .3s;cursor:default}\n';
html += '.feature-card:hover{border-color:rgba(124,92,252,.2);transform:translateY(-4px)}\n';
html += '.feature-icon{margin-bottom:1rem;padding:.75rem;width:fit-content;border-radius:.75rem;background:rgba(124,92,252,.05);transition:all .3s}\n';
html += '.feature-card:hover .feature-icon{background:rgba(124,92,252,.1);transform:scale(1.1)}\n';
html += '.feature-title{font-weight:600;margin-bottom:.5rem}\n';
html += '.feature-desc{font-size:.875rem;color:var(--text-secondary);line-height:1.6}\n';
html += '.footer-text{padding:1.5rem;text-align:center;font-size:.875rem;color:var(--text-secondary);border-top:1px solid rgba(226,232,240,.5)}\n';

// Assessment
html += '.assessment{min-height:100vh;display:flex;flex-direction:column}\n';
html += '.assessment-bg{position:fixed;inset:0}.assessment-glow{position:fixed;inset:0;background:radial-gradient(ellipse 80% 50% at 50% -20%,rgba(124,92,252,.1),transparent);pointer-events:none}\n';
html += '.assessment-main{position:relative;z-index:10;flex:1;max-width:42rem;margin:0 auto;width:100%;padding:0 1.5rem 3rem;display:flex;flex-direction:column;justify-content:center}\n';
html += '.question-area{margin-top:2rem}\n';

// Progress
html += '.progress-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:.75rem}\n';
html += '.progress-label{font-size:.875rem;font-weight:500;color:var(--text-secondary)}\n';
html += '.progress-pct{font-size:.875rem;font-weight:500;color:var(--primary)}\n';
html += '.progress-track{height:.75rem;border-radius:9999px;background:rgba(226,232,240,.5);overflow:hidden}\n';
html += '.progress-fill{height:100%;border-radius:9999px;background:linear-gradient(to right,var(--primary),var(--accent));transition:width .5s ease-out;position:relative}\n';
html += '.progress-fill::after{content:"";position:absolute;inset:0;background:rgba(255,255,255,.2);border-radius:9999px}\n';
html += '.progress-time{font-size:.75rem;color:var(--text-secondary);margin-top:.25rem}\n';

// Question
html += '.question-card{animation:fadeSlideIn .35s ease-in-out both}\n';
html += '.question-box{padding:1.5rem;border-radius:1rem;background:linear-gradient(135deg,rgba(124,92,252,.2),rgba(124,92,252,.05));border:1px solid var(--border)}\n';
html += '.question-box.sn{background:linear-gradient(135deg,rgba(245,158,11,.2),rgba(245,158,11,.05))}\n';
html += '.question-box.tf{background:linear-gradient(135deg,rgba(16,185,129,.2),rgba(16,185,129,.05))}\n';
html += '.question-box.jp{background:linear-gradient(135deg,rgba(167,139,250,.2),rgba(167,139,250,.05))}\n';
html += '.qcat{display:flex;align-items:center;gap:.5rem;margin-bottom:1rem}\n';
html += '.qcat-dot{width:.5rem;height:.5rem;border-radius:50%}.qcat-dot.ei{background:var(--primary)}.qcat-dot.sn{background:var(--accent)}.qcat-dot.tf{background:var(--success)}.qcat-dot.jp{background:var(--primary-light)}\n';
html += '.qcat-label{font-size:.75rem;font-family:"Courier New",monospace;font-weight:500;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.05em}\n';
html += '.qtext{font-size:clamp(1.125rem,2.5vw,1.5rem);font-weight:600;line-height:1.6}\n';
html += '.qreflection{margin-top:.75rem;font-size:.875rem;color:var(--text-secondary);font-style:italic;display:flex;align-items:flex-start;gap:.5rem}\n';
html += '.qscenario{margin-top:1rem;padding:1rem;border-radius:.75rem;background:rgba(255,255,255,.6);border:1px solid rgba(226,232,240,.5);font-style:italic;font-size:.875rem;color:var(--text-secondary);line-height:1.6}\n';
html += '.qscenario-label{display:block;margin-bottom:.25rem;font-size:.75rem;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:.05em;font-style:normal}\n';
html += '.stress-badge{margin-left:auto;font-size:.625rem;padding:.125rem .5rem;border-radius:9999px;background:rgba(239,68,68,.1);color:var(--error);font-weight:500}\n';

// Options
html += '.options{display:flex;flex-direction:column;gap:.625rem;margin-top:1.5rem}\n';
html += '.opt{width:100%;text-align:left;padding:1rem;border-radius:.75rem;border:2px solid var(--border);background:rgba(255,255,255,.8);cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:.75rem;font-family:inherit;font-size:1rem;color:var(--text)}\n';
html += '.opt:hover{border-color:var(--primary-light);transform:translateY(-2px)}\n';
html += '.opt.selected{border-color:var(--primary);background:rgba(124,92,252,.05);transform:scale(1.02)}\n';
html += '.opt-radio{width:1.5rem;height:1.5rem;border-radius:50%;border:2px solid var(--border);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .2s}\n';
html += '.opt.selected .opt-radio{border-color:var(--primary);background:var(--primary)}\n';
html += '.opt-check{display:none}.opt.selected .opt-check{display:block}\n';
html += '.stress-tag{margin-left:auto;font-size:.625rem;padding:.125rem .5rem;border-radius:9999px;background:var(--surface-alt);color:var(--text-secondary)}\n';

// Forced
html += '.forced-grid{display:grid;grid-template-columns:1fr;gap:.75rem;margin-top:1.5rem}\n';
html += '@media(min-width:768px){.forced-grid{grid-template-columns:1fr 1fr}}\n';
html += '.fbtn{padding:1.25rem;border-radius:.75rem;border:2px solid var(--border);background:rgba(255,255,255,.8);cursor:pointer;transition:all .2s;text-align:left;display:flex;align-items:flex-start;gap:.75rem;font-family:inherit;font-size:1rem;color:var(--text)}\n';
html += '.fbtn:hover{border-color:var(--primary-light);transform:translateY(-2px)}\n';
html += '.fbtn.selected{border-color:var(--primary);background:rgba(124,92,252,.05);transform:scale(1.02)}\n';
html += '.fletter{width:2rem;height:2rem;border-radius:50%;border:2px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:.875rem;font-weight:700;color:var(--text-secondary);flex-shrink:0;transition:all .2s}\n';
html += '.fbtn.selected .fletter{border-color:var(--primary);background:var(--primary);color:#fff}\n';

// Rank
html += '.rank-items{display:flex;flex-direction:column;gap:.5rem;margin-top:1.5rem}\n';
html += '.ritem{display:flex;align-items:center;gap:.75rem;padding:1rem;border-radius:.75rem;border:2px solid var(--border);background:rgba(255,255,255,.8);transition:all .2s}\n';
html += '.ritem:hover{border-color:var(--primary)}\n';
html += '.rarrows{display:flex;flex-direction:column;gap:.125rem}\n';
html += '.rarrow{width:1.25rem;height:.875rem;display:flex;align-items:center;justify-content:center;border:none;background:transparent;color:var(--text-secondary);cursor:pointer;padding:0;transition:all .2s}\n';
html += '.rarrow:hover:not(:disabled){color:var(--primary);background:rgba(124,92,252,.05)}\n';
html += '.rarrow:disabled{opacity:.2;cursor:default}\n';
html += '.rnum{width:1.5rem;height:1.5rem;border-radius:50%;background:rgba(124,92,252,.1);display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;color:var(--primary);flex-shrink:0}\n';
html += '.rlabel{flex:1;line-height:1.5}.rtag{font-size:.625rem;color:var(--text-secondary);flex-shrink:0}\n';

// Results cards
html += '.section-card{border-radius:1rem;background:rgba(255,255,255,.8);backdrop-filter:blur(4px);border:1px solid var(--border);padding:1.5rem;transition:all .3s}\n';
html += '.section-card:hover{box-shadow:0 10px 25px -5px rgba(124,92,252,.05);border-color:rgba(124,92,252,.2)}\n';
html += '.section-card+.section-card{margin-top:1.5rem}\n';
html += '.section-icon{padding:.5rem;border-radius:.5rem;background:rgba(124,92,252,.05);width:fit-content}\n';
html += '.section-header{display:flex;align-items:center;gap:.75rem;margin-bottom:1rem}\n';
html += '.section-title{font-size:1.125rem;font-weight:600}\n';
html += '.section-text{color:var(--text-secondary);line-height:1.7}\n';
html += '.section-list{list-style:none;display:flex;flex-direction:column;gap:.5rem}\n';
html += '.section-list li{display:flex;align-items:flex-start;gap:.5rem;color:var(--text-secondary)}\n';
html += '.sdot{width:.375rem;height:.375rem;border-radius:50%;background:var(--primary);margin-top:.5rem;flex-shrink:0}\n';
html += '.sdot.accent{background:var(--accent)}\n';
html += '.stress-item{padding:.75rem;border-radius:.75rem;background:var(--surface-alt)}\n';
html += '.stress-item+.stress-item{margin-top:.75rem}\n';
html += '.stress-label{font-size:.875rem;font-weight:600;margin-bottom:.25rem}\n';
html += '.stress-value{font-size:.875rem;color:var(--text-secondary)}\n';

// Reflection
html += '.ref-card{border-radius:1rem;padding:1.5rem;background:linear-gradient(135deg,rgba(124,92,252,.06),rgba(245,158,11,.04),rgba(124,92,252,.02));border:1px solid rgba(124,92,252,.1);transition:all .3s}\n';
html += '.ref-card:hover{border-color:rgba(124,92,252,.2)}\n';
html += '.ref-item{display:flex;align-items:flex-start;gap:.75rem;padding:.75rem;border-radius:.75rem;background:rgba(255,255,255,.4);color:var(--text-secondary)}\n';
html += '.ref-item+.ref-item{margin-top:.75rem}\n';
html += '.ref-star{color:var(--primary);flex-shrink:0;margin-top:.125rem}\n';

// Growth card
html += '.gcard{border-radius:1rem;padding:1.5rem;border:1px solid;backdrop-filter:blur(4px);transition:all .3s}\n';
html += '.gcard.s{border-color:rgba(16,185,129,.2);background:rgba(16,185,129,.03)}\n';
html += '.gcard.w{border-color:rgba(245,158,11,.2);background:rgba(245,158,11,.03)}\n';
html += '.gcard.d{border-color:rgba(124,92,252,.1);background:rgba(124,92,252,.02)}\n';

// Roadmap
html += '.rmap{border-radius:1rem;padding:1.5rem;background:linear-gradient(135deg,rgba(16,185,129,.1),rgba(124,92,252,.05),rgba(245,158,11,.05));border:1px solid rgba(16,185,129,.2);transition:all .3s}\n';
html += '.rstep{display:flex;align-items:flex-start;gap:.75rem;color:var(--text-secondary)}\n';
html += '.rstep+.rstep{margin-top:.75rem}\n';
html += '.rnum{width:1.75rem;height:1.75rem;border-radius:50%;background:rgba(16,185,129,.2);color:var(--success);display:flex;align-items:center;justify-content:center;font-size:.875rem;font-weight:700;flex-shrink:0;margin-top:.125rem}\n';

// Radar
html += '.radar-box{max-width:28rem;margin:0 auto;text-align:center}\n';
html += '.radar-title{font-size:1.125rem;font-weight:600}.radar-sub{font-size:.875rem;color:var(--text-secondary);margin-bottom:1rem}\n';
html += '.rbars{margin-top:1rem}\n';
html += '.rrow{display:flex;align-items:center;justify-content:space-between;padding:.25rem 0}\n';
html += '.rlb{font-size:.875rem;color:var(--text-secondary)}\n';
html += '.rg{display:flex;align-items:center;gap:.5rem}\n';
html += '.rp{font-size:.75rem;color:var(--text-secondary);width:2rem;text-align:right}\n';
html += '.rt{width:6rem;height:.375rem;border-radius:9999px;background:var(--border);overflow:hidden}\n';
html += '.rf{height:100%;border-radius:9999px;background:linear-gradient(to right,var(--primary),var(--accent));transition:width .5s}\n';
html += '.rv{font-size:.75rem;font-weight:500;color:var(--primary);width:2rem}\n';

// Fingerprint
html += '.fp{display:flex;flex-direction:column;align-items:center;gap:.75rem}\n';
html += '.fp-title{font-size:1.125rem;font-weight:600}\n';
html += '.fp-desc{font-size:.75rem;color:var(--text-secondary);text-align:center;max-width:16rem}\n';

// Auth
html += '.aprompt{border-radius:1rem;padding:1.5rem;background:linear-gradient(135deg,rgba(124,92,252,.1),rgba(245,158,11,.05),rgba(124,92,252,.1));border:1px solid rgba(124,92,252,.2);text-align:center}\n';
html += '.aprompt-icon{display:inline-flex;align-items:center;justify-content:center;width:3rem;height:3rem;border-radius:50%;background:rgba(124,92,252,.1);margin-bottom:.5rem}\n';
html += '.aprompt-title{font-size:1.25rem;font-weight:600;margin-bottom:.5rem}\n';
html += '.aprompt-desc{font-size:.875rem;color:var(--text-secondary);max-width:28rem;margin:0 auto 1rem}\n';

html += '.confidence{text-align:center}.clabel{font-size:.875rem;color:var(--text-secondary);margin-bottom:.75rem}\n';
html += '.cstars{display:flex;align-items:center;justify-content:center;gap:.25rem;font-size:1.5rem}\n';
html += '.cdesc{font-size:.75rem;color:var(--text-secondary);margin-top:.75rem}\n';

// Shadow
html += '.shadow-section{display:flex;flex-direction:column;gap:.75rem}\n';
html += '.scard{border-radius:1rem;padding:1.5rem;background:linear-gradient(135deg,rgba(124,92,252,.06),rgba(245,158,11,.04));border:1px solid rgba(124,92,252,.15)}\n';
html += '.sitem{padding:.75rem;border-radius:.75rem;background:rgba(255,255,255,.5)}\n';
html += '.sitem+.sitem{margin-top:.75rem}\n';
html += '.slabel{font-size:.75rem;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:.05em;margin-bottom:.25rem}\n';
html += '.svalue{font-size:.875rem;color:var(--text-secondary);line-height:1.5}\n';

// Misc
html += '.not-found{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 1.5rem}\n';
html += '.not-found-icon{width:4rem;height:4rem;border-radius:50%;background:rgba(124,92,252,.1);display:flex;align-items:center;justify-content:center;margin-bottom:1.5rem}\n';
html += '.not-found-title{font-size:1.5rem;font-weight:500;margin-bottom:.5rem}\n';
html += '.not-found-desc{color:var(--text-secondary);margin-bottom:1.5rem}\n';
html += '.results-hero{text-align:center;margin-bottom:3rem}\n';
html += '.results-type{display:inline-flex;padding:.5rem 1.25rem;border-radius:9999px;background:linear-gradient(to right,var(--primary),var(--accent));color:#fff;font-size:.875rem;font-family:"Courier New",monospace;font-weight:700;letter-spacing:.05em;margin-bottom:1.5rem}\n';

// Stagger
for (let i = 0; i <= 15; i++) {
  html += `[data-d="${i}"]{animation-delay:${i * 0.1}s}\n`;
}

html += '@media(max-width:640px){.header{padding:1rem}.assessment-main,.results-main{padding:1.5rem 1rem}.section-card,.question-box{padding:1rem}}\n';
html += '.scroll-reveal{opacity:0;transform:translateY(30px);transition:opacity .6s ease-out,transform .6s ease-out}.scroll-reveal.visible{opacity:1;transform:translateY(0)}\n';

html += '</style>\n</head>\n<body>\n';

// ==== HTML STRUCTURE ====

// Landing page
html += `<div id="p-landing" class="page active">
<div class="hero">
<div class="hero-bg"></div><div class="hero-glow"></div>
<div class="hero-circle float-el" style="top:5rem;left:2.5rem;width:18rem;height:18rem;background:rgba(124,92,252,.05)"></div>
<div class="hero-circle float-delayed" style="top:10rem;right:2.5rem;width:24rem;height:24rem;background:rgba(245,158,11,.05)"></div>
<div class="hero-circle float-slow" style="bottom:5rem;left:33%;width:16rem;height:16rem;background:rgba(167,139,250,.05)"></div>
<div class="hero-circle breathe" style="top:33%;left:50%;width:12rem;height:12rem;background:rgba(124,92,252,.05)"></div>
<header class="header" style="max-width:72rem">
<a onclick="showPage('landing')" class="header-logo">
<svg width="24" height="24" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#7c5cfc" stroke-width="2" fill="none"/><path d="M16 8C16 8 18 12 18 16C18 20 16 24 16 24C16 24 14 20 14 16C14 12 16 8 16 8Z" fill="rgba(124,92,252,.2)"/><circle cx="12" cy="14" r="2" fill="#a78bfa"/><circle cx="20" cy="14" r="2" fill="#a78bfa"/><path d="M12 20C12 20 14 22 16 22C18 22 20 20 20 20" stroke="#7c5cfc" stroke-width="2" stroke-linecap="round"/></svg>
<span>MindMirror</span>
</a>
<nav class="header-nav">
<a href="#" onclick="startAssessment()" class="btn btn-primary btn-sm" id="lStartBtn">Begin the Journey</a>
<button class="lang-toggle" onclick="toggleLang()" id="lLang">বাংলা</button>
</nav>
</header>
<div class="hero-main">
<div class="hero-content">
<div class="hero-badge" style="animation:scaleIn .5s both;animation-delay:.1s">
<span class="hero-badge-dot pulse-soft"></span>
<span id="lMeta">20 questions · ~10 minutes · In your language</span>
</div>
<h1 class="hero-title" style="animation:slideUp .5s both;animation-delay:.2s">
<span id="lHL1">Discover</span> <span class="hl" id="lHL1h">how your mind works</span><br>
<span id="lHL2">Uncover</span> <span class="hl" id="lHL2h">who you really are</span>
</h1>
<p class="hero-subtitle" style="animation:slideUp .5s both;animation-delay:.3s" id="lSubtitle">
MindMirror is your personal mirror to the mind — a Bengali-first journey into what makes you, you. No jargon, no labels. Just real, human insights about how you think, decide, connect, learn, cope, and grow.
</p>
<div class="hero-actions" style="animation:slideUp .5s both;animation-delay:.4s">
<a href="#" onclick="startAssessment()" class="hero-cta"><span id="lCTA">Discover Yourself</span> <span style="display:inline-block;transition:transform .2s">→</span></a>
<a href="#" onclick="showResults()" class="hero-cta-alt" id="lCTA2">My Report</a>
</div>
</div>
<div class="features" style="animation:revealUp .5s both;animation-delay:.5s">
<div class="feature-card">
<div class="feature-icon"><svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#7c5cfc" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v3m0 0a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3m0-12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3m0 0v3m-6-9h12"/></svg></div>
<h3 class="feature-title" id="f1t">Thoughtful Questions</h3>
<p class="feature-desc" id="f1d">Questions designed to spark reflection, not stress. Warm, natural, and surprisingly revealing.</p>
</div>
<div class="feature-card">
<div class="feature-icon"><svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#f59e0b" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg></div>
<h3 class="feature-title" id="f2t">Deep Reflections</h3>
<p class="feature-desc" id="f2d">Moments that stop you mid-scroll and whisper — 'Wait... that's so me.'</p>
</div>
<div class="feature-card">
<div class="feature-icon"><svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z"/></svg></div>
<h3 class="feature-title" id="f3t">Your Inner Coach</h3>
<p class="feature-desc" id="f3d">Personal nudges that help you see yourself more clearly — like a wise friend who just gets you.</p>
</div>
</div>
</div>
<footer class="footer-text" id="lFooter">MindMirror — A mirror for your mind, crafted in Bangla, for you.</footer>
</div>
</div>\n`;

// Assessment page
html += `<div id="p-assessment" class="page">
<div class="assessment">
<div class="assessment-bg bg-grid"></div>
<div class="assessment-glow"></div>
<div class="hero-circle float-el" style="position:fixed;top:5rem;right:5rem;width:16rem;height:16rem;background:rgba(124,92,252,.05)"></div>
<div class="hero-circle float-delayed" style="position:fixed;bottom:5rem;left:5rem;width:12rem;height:12rem;background:rgba(245,158,11,.05)"></div>
<header class="header">
<a onclick="showPage('landing')" class="header-logo">
<svg width="24" height="24" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#7c5cfc" stroke-width="2" fill="none"/><path d="M16 8C16 8 18 12 18 16C18 20 16 24 16 24C16 24 14 20 14 16C14 12 16 8 16 8Z" fill="rgba(124,92,252,.2)"/><circle cx="12" cy="14" r="2" fill="#a78bfa"/><circle cx="20" cy="14" r="2" fill="#a78bfa"/><path d="M12 20C12 20 14 22 16 22C18 22 20 20 20 20" stroke="#7c5cfc" stroke-width="2" stroke-linecap="round"/></svg>
<span>MindMirror</span>
</a>
<nav class="header-nav"><button class="lang-toggle" onclick="toggleLang()" id="aLang">বাংলা</button></nav>
</header>
<div class="assessment-main"><div id="aProgress"></div><div class="question-area"><div id="aQuestion"></div></div></div>
</div>
</div>\n`;

// Results page
html += `<div id="p-results" class="page">
<div class="results">
<div class="results-bg bg-grid"></div>
<div class="results-glow"></div>
<div class="hero-circle float-el" style="position:fixed;top:5rem;left:2.5rem;width:18rem;height:18rem;background:rgba(124,92,252,.05)"></div>
<div class="hero-circle float-delayed" style="position:fixed;bottom:5rem;right:2.5rem;width:12rem;height:12rem;background:rgba(245,158,11,.05)"></div>
<header class="header" style="max-width:72rem">
<a onclick="showPage('landing')" class="header-logo">
<svg width="24" height="24" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#7c5cfc" stroke-width="2" fill="none"/><path d="M16 8C16 8 18 12 18 16C18 20 16 24 16 24C16 24 14 20 14 16C14 12 16 8 16 8Z" fill="rgba(124,92,252,.2)"/><circle cx="12" cy="14" r="2" fill="#a78bfa"/><circle cx="20" cy="14" r="2" fill="#a78bfa"/><path d="M12 20C12 20 14 22 16 22C18 22 20 20 20 20" stroke="#7c5cfc" stroke-width="2" stroke-linecap="round"/></svg>
<span>MindMirror</span>
</a>
<nav class="header-nav">
<a href="#" onclick="startAssessment()" class="btn btn-primary btn-sm" id="rRetake">Take Again</a>
<button class="lang-toggle" onclick="toggleLang()" id="rLang">বাংলা</button>
</nav>
</header>
<div class="results-main" id="rContent"></div>
</div>
</div>\n`;

// Not found page
html += `<div id="p-notfound" class="page">
<div class="not-found" style="background:linear-gradient(135deg,rgba(124,92,252,.05),var(--surface),rgba(245,158,11,.05))">
<div class="not-found-icon" style="animation:scaleIn .5s both"><svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#7c5cfc" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg></div>
<h1 class="not-found-title" id="nfTitle">Nothing yet</h1>
<p class="not-found-desc" id="nfDesc">Complete the assessment first — your portrait is waiting.</p>
<a href="#" onclick="startAssessment()" class="btn btn-primary" id="nfCTA">Discover Yourself</a>
</div>
</div>\n`;

// Close body/html
html += '\n<script>\n';

// All JavaScript will be appended
fs.writeFileSync(filePath, html);
console.log('HTML structure written: ' + html.length + ' bytes');
