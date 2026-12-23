import{bindSettings as ht}from"./folio.js";import{paintBackdrop as ct,createStage as kt}from"./title-stage.js";import{icon as D}from"./game-items.js";const J="#f3e8cf",bt="#2a211b",vt="#b8322a",yt="#b08a3e",wt=`url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="f"><feTurbulence type="fractalNoise" baseFrequency=".9 .06" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .22  0 0 0 .09 0"/></filter><rect width="100%" height="100%" filter="url(#f)"/></svg>')}")`,tt=`${wt}, radial-gradient(ellipse at 30% 20%, #f8f0de, ${J} 60%, #e6d6b4)`,St=`
:root{--rd-paper:${J};--rd-ink:${bt};--rd-red:${vt};--rd-gold:${yt};
  --rd-kai:"Ma Shan Zheng","STKaiti","KaiTi","Kaiti SC","楷体",serif;--rd-song:"Noto Serif SC","Songti SC","SimSun",serif}
/* 引擎原来的现代 HUD 收起来，只留街名牌和小地图 */
body.rd-ui .hud-top-left,body.rd-ui .hud-top-right,body.rd-ui .hud-bottom-center,body.rd-ui .hud-bottom-right{display:none!important}
body.rd-ui .hud-bottom-left{left:22px;bottom:22px;gap:8px}
body.rd-ui .radar{width:196px!important;height:196px!important;border-radius:50%;background:#e9dcc0;overflow:visible;cursor:pointer}
body.rd-ui .radar:hover{transform:none}
body.rd-ui #minimap-canvas{border-radius:50%}
body.rd-ui .radar::after{inset:0;border-radius:50%;box-shadow:inset 0 0 0 2px #3a2b20,inset 0 0 22px rgba(80,55,30,.35)}
body.rd-ui .radar{box-shadow:0 0 0 11px #3a2b20,0 0 0 13px #a9843c,0 0 0 14px #2a1d14,0 10px 24px 12px rgba(0,0,0,.35)!important}
body.rd-ui .radar-north,body.rd-ui .radar-key{display:none}
body.rd-ui:not(.touch-enabled) #touch-controls{display:none!important}
.rd-compass{position:absolute;inset:-11px;pointer-events:none;z-index:2;font:15px var(--rd-kai);color:#f2e3bf}
.rd-compass b{position:absolute;width:20px;height:20px;line-height:20px;text-align:center;font-weight:400}
.rd-compass b.n{left:50%;top:-1px;transform:translateX(-50%);background:var(--rd-red);color:#fff3dc;border-radius:3px;font-size:14px}
.rd-compass b.s{left:50%;bottom:-1px;transform:translateX(-50%)} .rd-compass b.e{right:-1px;top:50%;transform:translateY(-50%)} .rd-compass b.w{left:-1px;top:50%;transform:translateY(-50%)}
/* 街名牌：墨底金字 */
body.rd-ui .street-sign{background:${bt};color:#e9cf8f;outline-color:rgba(176,138,62,.9);font-family:var(--rd-kai)}

/* 通用：宣纸面 */
.rd-paper{background:${tt};color:var(--rd-ink);box-shadow:0 1px 0 rgba(255,255,255,.4) inset,0 12px 30px -10px rgba(0,0,0,.55)}
.rd-seal{display:inline-grid;place-items:center;background:var(--rd-red);color:#fbeedd;font-family:var(--rd-kai);border-radius:4px;
  box-shadow:inset 0 0 0 2px rgba(251,238,221,.55),inset 0 0 6px rgba(0,0,0,.25);line-height:1}
.rd-btn{font:17px var(--rd-kai);color:var(--rd-ink);background:transparent;border:1.5px solid rgba(42,33,27,.55);border-radius:3px;padding:5px 14px;cursor:pointer;letter-spacing:2px}
.rd-btn:hover{background:rgba(184,50,42,.1);border-color:var(--rd-red);color:var(--rd-red)}
.rd-btn.on{background:var(--rd-red);border-color:var(--rd-red);color:#fbeedd}
.rd-hidden{display:none!important}

/* ---------- 标题页 ---------- */
.rd-title{position:fixed;inset:0;z-index:200;overflow:hidden;background:${J}}
.rd-title canvas{position:absolute;inset:0;width:100%;height:100%}
.rd-title .seal{position:absolute;left:calc(9 * var(--vw));top:calc(12 * var(--vh));width:min(calc(23 * var(--vh)),190px);height:min(calc(23 * var(--vh)),190px);font-size:min(calc(9 * var(--vh)),76px);
  line-height:1.05;text-align:center;transform:rotate(-3deg);animation:rd-stamp .7s cubic-bezier(.2,1.6,.4,1) both .2s}
@keyframes rd-stamp{from{transform:scale(1.8) rotate(-8deg);opacity:0}to{transform:scale(1) rotate(-3deg);opacity:1}}
.rd-title .verse{position:absolute;left:calc(calc(9 * var(--vw)) + min(calc(23 * var(--vh)),190px) + 28px);top:calc(12 * var(--vh));writing-mode:vertical-rl;font:22px/1.9 var(--rd-kai);color:#3b2f26;letter-spacing:6px;opacity:.85}
.rd-title .verse small{font-size:15px;opacity:.75}
.rd-title .menu{position:absolute;right:calc(9 * var(--vw));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:16px}
.rd-plaque{position:relative;width:250px;padding:12px 0 10px;text-align:center;font:28px var(--rd-kai);letter-spacing:10px;color:#ead39a;cursor:pointer;border:none;
  background:linear-gradient(180deg,#3b2a1f,#24170f);border-radius:3px;box-shadow:inset 0 0 0 3px #24170f,inset 0 0 0 5px #a9843c,0 10px 22px -8px rgba(0,0,0,.6);transition:transform .2s}
.rd-plaque:hover:not(:disabled){transform:translateX(-8px);color:#fff1c8}
.rd-plaque:hover:not(:disabled)::after{content:"";position:absolute;right:-14px;top:50%;width:22px;height:22px;margin-top:-11px;background:var(--rd-red);border-radius:3px;
  box-shadow:inset 0 0 0 2px rgba(251,238,221,.6)}
.rd-plaque:disabled{opacity:.45;cursor:default}
.rd-plaque small{display:block;font:13px var(--rd-song);letter-spacing:2px;opacity:.7;margin-top:2px}
.rd-title .load{position:absolute;left:50%;bottom:calc(6 * var(--vh));transform:translateX(-50%);width:min(520px,calc(70 * var(--vw)));text-align:center;font:15px var(--rd-song);color:#4a3b2f}
.rd-title .load .bar{height:6px;margin-top:8px;background:rgba(42,33,27,.12);border-radius:3px;overflow:hidden}
.rd-title .load .bar i{display:block;height:100%;width:8%;background:linear-gradient(90deg,#2a211b,#6b5642);transition:width .3s}
.rd-title.out{animation:rd-fadeout .9s ease forwards}
@keyframes rd-fadeout{to{opacity:0;visibility:hidden}}
.rd-guide{position:absolute;inset:0;display:grid;place-items:center;background:rgba(30,22,16,.35)}
.rd-guide>div{padding:26px 34px;max-width:560px;border-radius:4px}

/* ---------- 择路 ---------- */
.rd-pick{position:fixed;inset:0;z-index:150;display:grid;place-items:center;background:rgba(28,20,14,.55)}
.rd-pick .sheet{padding:26px 30px 22px;border-radius:4px;max-width:min(1040px,calc(94 * var(--vw)))}
.rd-pick h2{margin:0;font:400 34px var(--rd-kai);letter-spacing:8px;display:flex;align-items:center;gap:14px}
.rd-pick .cols{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:18px}
.rd-road{display:flex;flex-direction:column;align-items:center;text-align:center}
.rd-road .pic{width:250px;height:290px;border-radius:4px;cursor:pointer;overflow:hidden;background:radial-gradient(ellipse at 50% 70%,#fbf4e4,#e6d5b2);
  box-shadow:inset 0 0 0 1.5px rgba(42,33,27,.3),inset 0 0 0 6px rgba(255,255,255,.35);transition:transform .25s,box-shadow .25s}
.rd-road .pic img{width:100%;height:100%;object-fit:contain;display:block}
.rd-road .pic:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 2px #b8322a,0 10px 20px -10px rgba(0,0,0,.4)}
.rd-road h3{margin:14px 0 2px;font:400 32px var(--rd-kai);letter-spacing:8px}
.rd-road .motto{font:15px var(--rd-kai);opacity:.65;letter-spacing:2px;margin-bottom:12px}
.rd-road .go{padding:6px 26px}
.rd-pick .close{float:right}

/* ---------- 游戏画面 ---------- */
.rd-slips{position:fixed;left:20px;top:20px;z-index:40;display:flex;flex-direction:column;gap:10px;pointer-events:none;max-width:330px}
.rd-slip{position:relative;padding:9px 16px 9px 20px;border-radius:2px;font:14px/1.55 var(--rd-song);transform:rotate(-.6deg);animation:rd-slipin .5s cubic-bezier(.2,1,.3,1) both}
.rd-slip::before{content:"";position:absolute;left:7px;top:10px;bottom:10px;width:3px;background:var(--rd-red);opacity:.85}
.rd-slip b{display:block;font:400 18px var(--rd-kai);letter-spacing:2px}
.rd-slip.done b::after{content:"毕";margin-left:8px;font-size:13px;padding:1px 4px;color:#fbeedd;background:var(--rd-red);border-radius:2px;vertical-align:2px}
.rd-slip.out{animation:rd-slipout .45s ease forwards}
@keyframes rd-slipin{from{transform:translateX(-120%) rotate(-4deg);opacity:0}}
@keyframes rd-slipout{to{transform:translateX(-120%) rotate(-4deg);opacity:0}}
.rd-status{position:fixed;right:22px;bottom:22px;z-index:40;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none}
.rd-purse{display:flex;align-items:center;gap:10px;padding:8px 16px 8px 10px;border-radius:30px 6px 6px 30px}
.rd-purse svg{width:38px;height:38px}
.rd-purse .v{font:400 28px var(--rd-kai);line-height:1}
.rd-purse .u{font:14px var(--rd-song);opacity:.7;margin-left:2px}
.rd-wanted{display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:4px;background:rgba(42,33,27,.72);color:#f0dcae;font:14px var(--rd-kai)}
.rd-wanted i{width:20px;height:20px;border-radius:3px;border:1.5px solid rgba(240,220,174,.5);display:grid;place-items:center;font:12px var(--rd-kai);font-style:normal;color:transparent}
.rd-wanted i.on{background:var(--rd-red);border-color:var(--rd-red);color:#fbeedd;animation:rd-pulse 1.6s infinite}
@keyframes rd-pulse{50%{box-shadow:0 0 0 3px rgba(184,50,42,.35)}}
.rd-hold{font:15px var(--rd-kai);color:#f2e3bf;background:rgba(42,33,27,.72);padding:4px 12px;border-radius:4px;letter-spacing:1px}
.rd-hold:empty{display:none}
.rd-booktab{position:fixed;right:22px;top:20px;z-index:40;display:flex;gap:8px;align-items:center;cursor:pointer;font:14px var(--rd-song);color:#fff3dc;text-shadow:0 1px 3px #000}
.rd-booktab .rd-seal{width:40px;height:40px;font-size:20px}
.rd-say{position:fixed;left:50%;bottom:44px;transform:translateX(-50%);z-index:41;max-width:min(860px,calc(80 * var(--vw)));padding:10px 48px;text-align:center;
  font:19px/1.6 var(--rd-kai);color:#fbf1dc;letter-spacing:1px;pointer-events:none;opacity:0;transition:opacity .35s;
  background:linear-gradient(90deg,transparent,rgba(22,16,12,.78) 14%,rgba(22,16,12,.82) 50%,rgba(22,16,12,.78) 86%,transparent)}
.rd-say.on{opacity:1}
.rd-prompt{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:41;display:flex;align-items:center;gap:8px;pointer-events:none;
  font:19px var(--rd-kai);color:#fff6e2;text-shadow:0 1px 4px rgba(0,0,0,.8);transition:opacity .2s}
.rd-prompt .rd-seal{min-width:34px;height:34px;padding:0 6px;font-size:16px}
.rd-prompt:empty{opacity:0}
.rd-cross{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:31;font:30px var(--rd-kai);color:#fff;text-shadow:0 0 6px #000;pointer-events:none;display:none}
.rd-cross.stop{color:#ff5a48}
.rd-bubble{position:fixed;z-index:30;transform:translate(-50%,-100%);padding:4px 12px;border-radius:3px;color:#3a1a10;font:16px var(--rd-kai);pointer-events:none;white-space:nowrap}
body.rd-playing .rd-ingame{display:flex}
.rd-ingame{display:none}

/* ---------- 随身簿册 ---------- */
.rd-book{position:fixed;inset:0;z-index:120;display:grid;place-items:center;background:rgba(24,17,12,.5)}
.rd-book .spread{position:relative;display:grid;grid-template-columns:300px 600px;height:560px;perspective:1800px;filter:drop-shadow(0 24px 40px rgba(0,0,0,.55))}
.rd-book .cover{position:absolute;inset:-14px -14px -14px -14px;background:linear-gradient(135deg,#3d2a1d,#22150d);border-radius:6px;box-shadow:inset 0 0 0 3px #1a0f08,inset 0 0 0 5px #8e6c32}
.rd-book .lp,.rd-book .rp{position:relative;background:${tt};color:var(--rd-ink)}
.rd-book .lp{border-radius:3px 0 0 3px;box-shadow:inset -18px 0 24px -16px rgba(60,40,20,.5);padding:28px 22px;display:flex;flex-direction:column;align-items:center}
.rd-book .rp{border-radius:0 3px 3px 0;box-shadow:inset 18px 0 24px -16px rgba(60,40,20,.45);padding:26px 30px;overflow:auto}
.rd-book .lp h2{margin:6px 0 0;font:400 54px/1.15 var(--rd-kai);text-align:center}
.rd-book .lp .rd-seal{width:58px;height:58px;font-size:30px;margin-top:auto}
.rd-book .lp .hint{font:13px var(--rd-song);opacity:.6;margin-top:10px}
.rd-book .tabs{position:absolute;right:-56px;top:20px;display:flex;flex-direction:column;gap:6px}
.rd-book .tabs button{width:44px;padding:10px 0;line-height:1.25;font:18px/1.25 var(--rd-kai);border:none;cursor:pointer;color:#f8ecd2;
  background:linear-gradient(90deg,#7a2a22,#a5382e);border-radius:0 4px 4px 0;box-shadow:2px 2px 6px rgba(0,0,0,.35);transition:transform .15s}
.rd-book .tabs button.on{background:linear-gradient(90deg,#c84a3a,#d8604c);transform:translateX(6px)}
.rd-book .flip{position:absolute;left:300px;top:0;width:600px;height:100%;transform-origin:left center;background:${tt};border-radius:0 3px 3px 0;
  backface-visibility:hidden;animation:rd-flip .55s cubic-bezier(.4,.1,.3,1) forwards;box-shadow:-10px 0 30px rgba(0,0,0,.25);pointer-events:none}
@keyframes rd-flip{to{transform:rotateY(-178deg);filter:brightness(.6)}}
.rd-book h3{margin:0 0 12px;font:400 26px var(--rd-kai);letter-spacing:4px;border-bottom:2px solid rgba(42,33,27,.25);padding-bottom:6px}
.rd-book .grid2{display:grid;grid-template-columns:84px 1fr;gap:8px 14px;font:15px var(--rd-song);align-items:baseline}
.rd-book .grid2 .l{font:16px var(--rd-kai);color:#6a4a32;text-align:right}
.rd-book .tag{position:relative;margin:4px 0 18px;padding:18px 22px;border-radius:10px;background:linear-gradient(180deg,#8a6a3e,#6a4c28);color:#f6e7c6;box-shadow:inset 0 0 0 2px #4a3218,inset 0 0 0 4px #c9a25e}
.rd-book .tag .big{font:400 30px var(--rd-kai);letter-spacing:6px}
.rd-book .tag .rd-seal{position:absolute;right:18px;top:14px;width:56px;height:56px;font-size:20px;line-height:1.1;text-align:center;transform:rotate(6deg)}
.rd-book .items{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.rd-book .item{position:relative;padding:12px 10px;border:1.5px solid rgba(42,33,27,.3);border-radius:3px;cursor:pointer;background:rgba(255,255,255,.25);font:13px var(--rd-song);text-align:left}
.rd-book .item b{display:block;font:400 19px var(--rd-kai);margin-bottom:2px}
.rd-book .item:hover{border-color:var(--rd-red)}
.rd-book .item.on::after{content:"持";position:absolute;right:6px;top:6px;width:22px;height:22px;display:grid;place-items:center;background:var(--rd-red);color:#fbeedd;border-radius:3px;font:13px var(--rd-kai)}
.rd-book .quest{padding:10px 0;border-bottom:1px dashed rgba(42,33,27,.3);font:14px/1.6 var(--rd-song)}
.rd-book .quest b{font:400 20px var(--rd-kai);letter-spacing:2px;margin-right:8px}
.rd-book .row{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 16px}
.rd-book .keys{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:9px 12px;font:15px var(--rd-song);align-items:center}
.rd-book .keys kbd{justify-self:end;min-width:26px;padding:2px 7px;text-align:center;font:15px var(--rd-kai);color:#fbeedd;background:var(--rd-red);border-radius:3px}
.rd-book .close{position:absolute;right:10px;top:8px;font:22px var(--rd-kai);border:none;background:none;cursor:pointer;color:#6a4a32}
`;function Et(L){const o=Math.min(devicePixelRatio||1,2),e=L.clientWidth||innerWidth,a=L.clientHeight||innerHeight;L.width=e*o,L.height=a*o;const r=L.getContext("2d");r.scale(o,o);let A=11;const k=()=>(A=A*16807%2147483647)/2147483647,T=r.createLinearGradient(0,0,0,a);T.addColorStop(0,"#efe4cb"),T.addColorStop(.6,"#f4ebd8"),T.addColorStop(1,"#e8dcc1"),r.fillStyle=T,r.fillRect(0,0,e,a),r.fillStyle="rgba(190,52,40,.85)",r.beginPath(),r.arc(e*.66,a*.27,Math.min(e,a)*.07,0,Math.PI*2),r.fill();const $=(c,d,u,l,b)=>{r.save(),r.filter=`blur(${l}px)`,r.fillStyle=u,r.beginPath(),r.moveTo(0,a);let S=c;for(let x=0;x<=e+10;x+=6)S=c-d*(.55*Math.sin(x*b+A%7)+.3*Math.sin(x*b*2.7+1.3)+.15*Math.sin(x*b*7.1))-d*.4,r.lineTo(x,S);r.lineTo(e,a),r.closePath(),r.fill(),r.restore()};$(a*.52,a*.16,"rgba(120,112,100,.28)",3,.004),$(a*.58,a*.12,"rgba(90,84,76,.38)",2,.006);for(let c=0;c<3;c++){const d=r.createLinearGradient(0,a*(.5+c*.06),0,a*(.58+c*.06));d.addColorStop(0,"rgba(244,235,216,0)"),d.addColorStop(1,"rgba(244,235,216,.75)"),r.fillStyle=d,r.fillRect(0,a*(.5+c*.06),e,a*.08)}const E=(c,d,u)=>{r.fillStyle=u;let l=-40;for(;l<e+40;){const b=(35+k()*102)*d,S=1+Math.floor(k()*(d>.9?4:3));let x=c,m=b;r.fillRect(l+b*.08,x-6*d,b*.84,6*d+a);for(let P=0;P<S;P++){const R=(16+k()*10)*d;if(r.fillRect(l+(b-m)/2+m*.12,x-R,m*.76,R),d>1){r.save(),r.fillStyle="#f5ba6b";for(let q=-2;q<=2;q++)k()>.48&&r.fillRect(l+b/2+q*m*.12,x-R+4,m*.047,6);r.restore()}const y=l+b/2,g=m*.62,h=x-R;r.beginPath(),r.moveTo(y-g-6*d,h-7*d),r.quadraticCurveTo(y-g*.7,h+2*d,y-g*.3,h-5*d),r.lineTo(y,h-14*d),r.lineTo(y+g*.3,h-5*d),r.quadraticCurveTo(y+g*.7,h+2*d,y+g+6*d,h-7*d),r.lineTo(y+g*.5,h+1*d),r.lineTo(y-g*.5,h+1*d),r.closePath(),r.fill(),x=h-8*d,m*=.78}if(k()<.25){const P=l+b/2;r.fillRect(P-1.2*d,x-30*d,2.4*d,30*d)}l+=b*(.75+k()*.5)}};E(a*.66,.7,"rgba(78,72,66,.55)"),r.fillStyle="rgba(52,46,42,.8)",r.fillRect(0,a*.72,e,a*.05);for(let c=0;c<e;c+=22)r.fillRect(c,a*.715,12,8);E(a*.8,1.15,"rgba(36,31,28,.92)");const M=r.createLinearGradient(0,a*.76,0,a);M.addColorStop(0,"rgba(242,232,210,0)"),M.addColorStop(.45,"rgba(242,232,210,.85)"),M.addColorStop(1,"#efe4cb"),r.fillStyle=M,r.fillRect(0,a*.76,e,a*.24),r.strokeStyle="rgba(30,26,22,.9)",r.lineCap="round";const _=(c,d,u,l,b,S)=>{if(S<=0||l<6)return;const x=c+Math.cos(u)*l,m=d+Math.sin(u)*l;r.lineWidth=b,r.beginPath(),r.moveTo(c,d),r.quadraticCurveTo((c+x)/2+8,(d+m)/2-6,x,m),r.stroke(),S<=2&&(r.fillStyle="rgba(30,40,32,.75)",r.beginPath(),r.ellipse(x,m,l*.55,l*.22,u*.3,0,Math.PI*2),r.fill()),_(x,m,u+.45+k()*.2,l*.72,b*.62,S-1),_(x,m,u-.35-k()*.2,l*.66,b*.6,S-1)};_(e+10,a*.02,Math.PI*.9,Math.min(e,a)*.16,9,5),r.strokeStyle="rgba(40,34,30,.7)",r.lineWidth=1.6;for(let c=0;c<6;c++){const d=e*(.48+k()*.2),u=a*(.16+k()*.12),l=5+k()*5;r.beginPath(),r.moveTo(d-l,u-l*.4),r.quadraticCurveTo(d-l*.4,u-l*.6,d,u),r.quadraticCurveTo(d+l*.4,u-l*.6,d+l,u-l*.4),r.stroke()}}const Ct=`<svg viewBox="0 0 40 40"><path d="M14 9c1.5-3 10.5-3 12 0l-2 4h-8z" fill="#7a2a22"/><path d="M15 13h10c8 4 11 12 8 18-2 4-6 5-13 5s-11-1-13-5c-3-6 0-14 8-18z" fill="#a5382e"/>
<path d="M14 13.5h12" stroke="#e0b860" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="25" r="5.2" fill="#e0b860"/><rect x="18.4" y="23.4" width="3.2" height="3.2" fill="#a5382e"/></svg>`;export function createUI(){const L=document.createElement("style");L.textContent=St,document.head.appendChild(L),document.body.classList.add("rd-ui");const o=(t,i,n=document.body,s="")=>{const p=document.createElement(t);return i&&(p.className=i),s&&(p.innerHTML=s),n.appendChild(p),p},e={},a=o("div","rd-title rd-stage"),r=o("canvas","bg",a);o("picture","poster",a,'<source media="(max-aspect-ratio: 1/1)" srcset="assets/ui/title-tall.webp"><img src="assets/ui/title-wide.webp" alt="">');const A=o("div","head",a,'<div class="slash"></div><h1>荣都</h1><span class="rd-seal seal">灯<br>引</span><p class="verse">大荣隆泰二十七年<br><small>天子尚在　天下姓钱</small></p>');o("div","bars",a,"<i></i><i></i>");const k=o("div","grain",a);{const t=document.createElement("canvas");t.width=t.height=128;const i=t.getContext("2d"),n=i.createImageData(128,128);for(let s=0;s<n.data.length;s+=4){const p=Math.random()*255;n.data[s]=n.data[s+1]=n.data[s+2]=p,n.data[s+3]=22}i.putImageData(n,0,0),k.style.backgroundImage=`url(${t.toDataURL()})`}const T=o("div","flash",a),$=o("div","menu",a),E=o("div","load",a,'<span>城池营造中……</span><div class="bar"><i></i></div>'),M=E.querySelector("span"),_=E.querySelector("i");setTimeout(()=>{c.disabled&&o("p","first",E,"第一次打开要备好整座城，大约一分钟；下回就快了")},14e3);const c=o("button","rd-plaque",$,"新的开始<small>择路 · 捏脸 · 入城</small>"),d=o("button","rd-plaque",$,"继续前缘<small></small>"),u=o("button","rd-plaque",$,"操作指南<small>键位一览</small>");ht(e,$),window.addEventListener("keydown",t=>{g&&t.code==="Escape"&&(g.remove(),g=null,t.stopImmediatePropagation())},!0);for(const t of[c,d])t.disabled=!0;let l=0;requestAnimationFrame(()=>ct(r)),addEventListener("resize",()=>{clearTimeout(l),l=setTimeout(()=>{a.isConnected&&ct(r)},200)});let b=null;kt(a,{still:()=>document.body.classList.contains("rd-still"),live:()=>document.body.classList.contains("rd-city-ready"),onFlash:()=>{T.classList.remove("on"),T.offsetWidth,T.classList.add("on")},visible:()=>a.isConnected&&!a.hidden&&!document.hidden&&!a.classList.contains("out")}).then(t=>{b=t,t&&a.classList.add("live")}).catch(()=>{});const x=(t,i)=>{t.addEventListener("pointerenter",()=>b?.focus(i())),t.addEventListener("pointerleave",()=>b?.focus(null)),t.addEventListener("focus",()=>b?.focus(i())),t.addEventListener("blur",()=>b?.focus(null))},m=document.getElementById("loading-status"),P=document.getElementById("loading-progress"),R=setInterval(()=>{m&&m.textContent&&(M.textContent="城池营造中 · "+m.textContent.replace(/^[\s.]+|\.+$/g,""));const t=P&&parseFloat(P.style.width);t&&(_.style.width=Math.max(8,t)+"%")},300),y=()=>Lt.replace(/<kbd>([^<]+)<\/kbd>/g,(t,i)=>"<kbd>"+(i==="1-4"?["1","2","3","4"].map(e.keyName).join("/"):i==="Space"?e.keyName("Space"):e.keyText(i))+"</kbd>");let g=null;window.addEventListener("keydown",t=>e.inputGate?.(t),!0),u.addEventListener("click",()=>{if(g){g.remove(),g=null;return}g=o("div","rd-guide",a);const t=o("div","rd-paper",g,`<h3 style="margin:0 0 12px;font:400 26px var(--rd-kai);letter-spacing:4px">操作指南</h3>${y()}
      <p style="margin:14px 0 0;font:13px var(--rd-song);opacity:.7">点任意处关闭</p>`);t.querySelector(".keys").style.cssText="display:grid;grid-template-columns:auto 1fr auto 1fr;gap:9px 12px;font:15px var(--rd-song);align-items:center",t.querySelectorAll("kbd").forEach(i=>i.style.cssText="justify-self:end;min-width:26px;padding:2px 7px;text-align:center;font:15px var(--rd-kai);color:#fbeedd;background:#b8322a;border-radius:3px"),g.addEventListener("click",()=>{g.remove(),g=null})}),x(c,()=>"all"),e.titleReady=({save:t,onNew:i,onContinue:n,origin:s,look:p})=>{clearInterval(R),s&&(x(d,()=>s),p&&b?.setLook(s,p)),M.textContent="城门已开",_.style.width="100%",setTimeout(()=>E.classList.add("rd-hidden"),900),c.disabled=!1,t?(d.disabled=!1,d.querySelector("small").textContent=t):d.querySelector("small").textContent="尚无旧档",(t?d:c).classList.add("primary"),c.onclick=()=>{(!t||confirm("确认重新开始？确认新角色入城后将替换当前进度。"))&&i()},d.onclick=()=>n()},e.closeTitle=()=>{a.inert=!0,a.classList.add("out"),document.body.classList.add("rd-playing"),setTimeout(()=>{b?.dispose(),b=null,a.remove()},1e3)},e.titleOpen=()=>a.isConnected&&!a.classList.contains("out");const h=o("div","rd-pick rd-hidden"),q=o("div","rd-paper sheet",h);e.pickOrigin=(t,i)=>new Promise(n=>{a.hidden=!0,q.innerHTML='<button class="rd-btn close">返回</button><h2>择路</h2><div class="cols"></div>';const s=q.querySelector(".cols");for(const p of t){const C=o("div","rd-road",s,`<div class="pic"><img src="${p.img}" alt=""></div><h3 class="name">${p.name}</h3><div class="kit">${p.kit.map(([I,mt])=>`<span><img src="${D(I)}" alt="">${mt}</span>`).join("")}</div><button class="rd-btn go">择此路</button>`),f=I=>{I?.stopPropagation(),h.classList.add("rd-hidden"),n(p.key)};C.querySelector(".go").onclick=f,C.onclick=f}q.querySelector(".close").onclick=()=>{h.classList.add("rd-hidden"),a.hidden=!1,n(null)},h.classList.remove("rd-hidden"),q.querySelector(".go").focus()}),e.pickOpen=()=>!h.classList.contains("rd-hidden");const et=document.getElementById("minimap-card");et&&o("div","rd-compass",et,'<b class="n">北</b><b class="e">东</b><b class="s">南</b><b class="w">西</b>');const F=o("div","rd-slips rd-ingame"),Y=o("div","rd-status rd-ingame"),rt=o("div","rd-hold",Y),ot=o("div","rd-wanted",Y,"通缉 "+"<i>缉</i>".repeat(5)),xt=o("div","rd-paper rd-purse",Y,`${Ct}<span class="v">0</span><span class="u">两</span>`),at=o("button","rd-booktab rd-ingame",document.body,'<span>随身簿册 〔I〕</span><span class="rd-seal">簿</span>'),H=o("div","rd-say"),N=o("div","rd-prompt");e.cross=o("div","rd-cross");let X=0;e.say=(t,i=3.5)=>{const n=document.querySelector(".rd-phone:not([hidden])");if(n){const p=n.querySelector(".rd-note")||o("p","rd-note",n);p.textContent=t;return}if(!t.trim())return;const s=/^(.{1,6}?)：「(.+)」$/s.exec(t);if(H.textContent="",s){const p=o("span","who",H);p.textContent=s[1],H.append(s[2])}else H.append(e.keyText(t));H.classList.add("on"),X=i},e.prompt=(t,i,n)=>{t&&(i=e.keyText(i));const s=t?t+"|"+i+(e.padLabel?1:""):"";N.dataset.k!==s&&(N.dataset.k=s,N.innerHTML=t?`<span class="rd-seal">${e.padLabel?e.padLabel(t):e.keyName(t)}</span>${n?`<img src="${D(n)}" alt="">`:""}<span>${i}</span>`:"")},e.status=({money:t,heat:i,holdText:n})=>{const s=xt.querySelector(".v");s.textContent!==String(t)&&(s.textContent=t),ot.querySelectorAll("i").forEach((p,C)=>p.classList.toggle("on",C<i)),ot.style.display=i>0?"":"none",rt.textContent!==n&&(rt.textContent=n)};const v=new Map;let z="story";const it=o("div","rd-path",F);e.taskbar=F;const U=o("button","rd-timer rd-ingame"),nt=o("button","rd-call rd-ingame",document.body,"传音匣　P");e.refreshBindings=()=>{nt.textContent="传音匣　"+e.keyName("P"),at.firstElementChild.textContent="随身簿册 〔"+e.keyName("I")+"〕",N.dataset.k="",e.refreshBook?.()},e.refreshBindings();const gt=o("button","rd-pause rd-ingame",document.body,"设置"),dt=t=>window.dispatchEvent(new KeyboardEvent("keydown",{code:t,bubbles:!0}));nt.onclick=()=>dt("KeyP"),gt.onclick=()=>e.settings(),N.onclick=()=>dt("Key"+N.dataset.k[0]),U.onclick=()=>e.track("courier");const K=o("button","rd-lesson rd-ingame");K.onclick=()=>{K.remove()},e.lesson=t=>{t=e.keyText(t),K.textContent!==t&&(K.textContent=t)},e.navigation=(t,i)=>{it.textContent!==t&&(it.textContent=t);const n=i&&z!=="courier"?"食盒　"+i:"";U.textContent!==n&&(U.textContent=n)};let B=null;const Q=e.arrange=()=>{const t=s=>v.has(s)&&!v.get(s)._brief;B=["heat","bounty","raid","event","evt",z==="story"&&t("tip")?"tip":z,"story","job","courier"].find(t)||null;const n=[...v].filter(([,s])=>s._brief).sort((s,p)=>p[1]._at-s[1]._at)[0]?.[0];for(const[s,p]of v)p.hidden=s!==B&&s!==n,p.classList.toggle("note",s===n&&s!==B),p.style.order=s===B?0:2};e.headline=()=>B&&v.get(B)?.textContent||"",e.topTask=()=>B,e.hasSlip=t=>v.has(t),e.standing=t=>!!v.get(t)&&!v.get(t)._brief,e.track=t=>{z=t,t!=="find"&&v.has("find")&&e.unslip("find"),Q()},e.tracking=()=>z;const ft={story:"pai",courier:"bao",heat:"deng",bounty:"yanling",receipt:"yin",rank:"pai",home:"fu",job:"pai"};e.slip=(t,i,n,{done:s=!1,ttl:p=0,icon:C}={})=>{let f=v.get(t);f||(f=o("div","rd-paper rd-slip",F),v.set(t,f)),t==="receipt"&&e.chime?.([392,523,659,784]),f.dataset.task=t,!!p!=!!f._brief||!f._at?(f._brief=!!p,f._at=performance.now()):p&&(f._at=performance.now()),Q();const I=`<img src="${D(C||ft[t]||"pai")}" alt=""><b>${i}</b>${n?`<span class="sub">${n}</span>`:""}`;f._html!==I&&(f.innerHTML=I,f._html=I),f.classList.toggle("done",s),clearTimeout(f._t),p&&(f._t=setTimeout(()=>e.unslip(t),p*1e3))},e.unslip=t=>{const i=v.get(t);i&&(v.delete(t),i.remove(),Q())},e.bubble=t=>o("div","rd-paper rd-bubble",document.body,t),e.tick=t=>{X>0&&(X-=t,X<=0&&H.classList.remove("on"))};const O=o("div","rd-book rd-hidden"),j=o("div","spread",O);o("div","cover",j);const st=o("div","lp",j),V=o("div","rp",j),pt=o("div","tabs",j),G=[["id","身份"],["bag","行囊"],["quest","任务"],["clue","证物"],["map","舆图"],["home","家业"],["wear","衣橱"],["help","指南"]],lt={fate:["街坊录","名"],id:["籍牌","身"],bag:["行囊","囊"],quest:["案牍","务"],clue:["证物","证"],map:["舆图","图"],home:["家业","家"],wear:["衣橱","衣"],help:["指南","南"]};let w="id",Z={};const ut={id:"pai",bag:"chou",quest:"jing",clue:"tongren",map:"hua",home:"fu",wear:"shan",help:"deng"};for(const[t,i]of G){const n=o("button","",pt,`<img src="${D(ut[t])}" alt="${i}">`);n.dataset.p=t,n.title=i,n.onclick=()=>e.openBook(t)}at.onclick=()=>e.toggleBook(),O.addEventListener("mousedown",t=>{t.target===O&&e.closeBook()});function W(t){st.innerHTML=`<h2>${[...lt[w][0]].join("<br>")}</h2><div class="hint">Tab 合上 · ←→ 翻页</div><span class="rd-seal">${lt[w][1]}</span>`,e.portrait&&st.insertAdjacentHTML("beforeend",'<img class="rd-portrait" alt="" src="'+e.portrait+'">'),V.innerHTML='<button class="close" title="合上">×</button>',V.querySelector(".close").onclick=()=>e.closeBook();const i=o("div","",V);if(w==="help"?i.innerHTML="<h3>键位</h3>"+y():Z[w]&&Z[w](i,()=>W(!1)),w==="quest"){const n=o("div","rd-track",i);i.querySelector("h3").after(n);for(const[s,p]of[["story","剧情"],...document.body.dataset.origin==="street"?[["courier","配送"]]:[["job","营生"]]]){const C=o("button","rd-btn",n,(z===s?"正在追踪 · ":"追踪")+p);C.disabled=z===s,C.onclick=()=>{e.track(s),W(!1)}}}if(w==="help"&&(o("button","rd-btn",i,"游戏设置").onclick=e.settings),pt.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.p===w)),t){e.chime?.([523,392]);const n=o("div","flip",j);setTimeout(()=>n.remove(),600)}}return e.setPages=t=>{Z=t},e.bookOpen=()=>!O.classList.contains("rd-hidden"),e.openBook=(t=w)=>{const n=e.bookOpen()&&t!==w;w=t,O.classList.remove("rd-hidden"),W(n)},e.closeBook=()=>O.classList.add("rd-hidden"),e.toggleBook=()=>e.bookOpen()?e.closeBook():e.openBook(),e.turn=t=>{const i=G.findIndex(n=>n[0]===w);e.openBook(G[(i+t+G.length)%G.length][0])},e.refreshBook=()=>{e.bookOpen()&&W(!1)},e}const Lt=`<div class="keys">
<kbd>WASD</kbd><span>走 / 开车</span><kbd>Shift</kbd><span>按住跑 · 打架时轻点闪身</span>
<kbd>Space</kbd><span>跳跃 / 上升</span><kbd>E</kbd><span>万能交互：说话、进门、上下车、拾取、买卖、查名</span>
<kbd>左键</kbd><span>出手 · 开火</span><kbd>右键</kbd><span>点一下重击 · 按住格挡 / 瞄准</span>
<kbd>中键</kbd><span>换兵器</span><kbd>Q</kbd><span>吃药 / 下降</span>
<kbd>R</kbd><span>气满放绝招 · 换弹</span><kbd>Tab</kbd><span>荣簿：行囊、簿册、家业、命簿、传音匣、回家、座驾、衣橱、悬赏</span>
<kbd>M</kbd><span>荣都全图</span><kbd>Esc</kbd><span>返回 / 暂停</span>
<kbd>滚轮</kbd><span>拉近拉远</span><kbd>拖动</kbd><span>转视角</span></div>`;
