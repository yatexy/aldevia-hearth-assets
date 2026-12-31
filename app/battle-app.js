/* Aldevia Hearth Cloud App Bundle (lr-battle-css) v=mybazubh */
(function(){
  if (typeof document !== 'undefined' && !document.getElementById("lr-battle-css")) {
    const st = document.createElement('style');
    st.id = "lr-battle-css";
    st.textContent = ":root{color-scheme:dark}\n.lrh-shell{\n  --brass:#d4a359;--gold:#f7d586;--gold-deep:#7a531d;\n  --crimson:#cf3448;--mana:#2d8ef0;--ready:#45e87c;--ink:#fbf2e6;--muted:#d4c2ad;\n  box-sizing:border-box;width:100%;max-width:980px;margin:.45rem auto;\n  font-family:\"Noto Serif SC\",\"Source Han Serif SC\",Georgia,serif;color:var(--ink);user-select:none;\n}\n.lrh-shell *{box-sizing:border-box}\n.lrh-boot-box{padding:1.2rem;text-align:center;color:var(--gold);background:linear-gradient(180deg,#1d1520,#120d14);border:2px solid var(--gold-deep);border-radius:12px}\n\n/* === HEARTHSTONE COLLECTOR TABLETOP STAGE === */\n.hs-table{\n  position:relative;overflow:hidden;border-radius:16px;\n  border:3.5px solid #634625;\n  box-shadow:inset 0 0 0 2px rgba(247,213,134,.32),inset 0 0 55px rgba(20,10,16,.72),0 18px 44px rgba(0,0,0,.68);\n  background:\n    radial-gradient(ellipse at 50% 48%,rgba(234,193,140,.96) 0%,rgba(190,138,88,.96) 48%,rgba(130,84,48,.98) 80%,rgba(44,24,22,1) 100%);\n  min-height:530px;display:flex;flex-direction:column;justify-content:space-between;\n}\n.hs-table::before{\n  content:\"\";position:absolute;inset:0;pointer-events:none;z-index:1;opacity:.22;\n  background-image:\n    radial-gradient(circle at 50% 50%,transparent 0 112px,rgba(82,46,20,.5) 113px 115px,transparent 116px),\n    radial-gradient(circle at 50% 50%,transparent 0 148px,rgba(255,224,166,.35) 149px 150px,transparent 151px),\n    repeating-linear-gradient(28deg,rgba(60,34,16,.07) 0 2px,transparent 2px 14px);\n}\n.hs-table.is-shaking{animation:hsBoardShake .28s cubic-bezier(.36,.07,.19,.97)}\n.hs-table.is-heavy-shaking{animation:hsHeavyShake .46s cubic-bezier(.36,.07,.19,.97)}\n@keyframes hsBoardShake{\n  0%,100%{transform:translate(0,0)}\n  18%{transform:translate(-6px,4px)}\n  38%{transform:translate(6px,-4px)}\n  58%{transform:translate(-4px,-2px)}\n  78%{transform:translate(4px,2px)}\n}\n@keyframes hsHeavyShake{\n  0%,100%{transform:translate(0,0) scale(1)}\n  12%{transform:translate(-13px,8px) scale(1.015)}\n  26%{transform:translate(12px,-9px) scale(1.012)}\n  42%{transform:translate(-10px,-6px) scale(1.008)}\n  58%{transform:translate(9px,7px) scale(1.005)}\n  76%{transform:translate(-5px,3px)}\n}\n.hs-heavy-shockwave{\n  position:absolute;width:44px;height:44px;border-radius:50%;transform:translate(-50%,-50%);\n  pointer-events:none;z-index:53;\n  border:6px solid #ffe47a;\n  box-shadow:0 0 34px rgba(255,66,86,.95),inset 0 0 24px rgba(255,212,92,.9);\n  animation:hsHeavyRing .52s cubic-bezier(.16,1,.3,1) forwards;\n}\n@keyframes hsHeavyRing{\n  0%{opacity:1;width:36px;height:36px;border-width:9px}\n  60%{opacity:.9;width:196px;height:196px;border-width:5px}\n  100%{opacity:0;width:260px;height:260px;border-width:1px}\n}\n\n/* Red face-hit danger vignette */\n.hs-vignette{\n  position:absolute;inset:0;pointer-events:none;z-index:43;opacity:0;\n  box-shadow:inset 0 0 95px rgba(235,34,58,.88),inset 0 0 32px rgba(255,90,90,.7);\n  transition:opacity .26s ease;\n}\n.hs-vignette.is-flash{opacity:1}\n\n/* Sculpted Corner Reliefs + Clickable Board Toys */\n.hs-corner{position:absolute;z-index:2;pointer-events:none}\n.hs-corner.tl{top:0;left:0;width:146px;height:118px;background:radial-gradient(circle at 0 0,#342047 0%,#1b1326 60%,transparent 74%);border-bottom-right-radius:100%;box-shadow:inset -3px -3px 0 rgba(176,134,230,.36)}\n.hs-corner.tr{top:0;right:0;width:150px;height:118px;background:radial-gradient(circle at 100% 0,#401a28 0%,#1d1018 60%,transparent 74%);border-bottom-left-radius:100%;box-shadow:inset 3px -3px 0 rgba(232,116,132,.36)}\n.hs-corner.bl{bottom:0;left:0;width:148px;height:128px;background:radial-gradient(circle at 0 100%,#3a251c 0%,#1a1114 58%,transparent 74%);border-top-right-radius:100%;box-shadow:inset -3px 3px 0 rgba(247,213,134,.32)}\n.hs-corner.br{bottom:0;right:0;width:185px;height:132px;background:radial-gradient(circle at 100% 100%,#241d42 0%,#130f24 60%,transparent 75%);border-top-left-radius:100%;box-shadow:inset 3px 3px 0 rgba(118,176,255,.36)}\n\n.hs-prop-btn{\n  position:absolute;z-index:11;appearance:none;width:44px;height:44px;border-radius:50%;padding:0;\n  display:grid;place-items:center;cursor:pointer;\n  background:radial-gradient(circle at 38% 32%,rgba(255,255,255,.18),rgba(20,12,26,.85));\n  border:2px solid rgba(247,213,134,.45);box-shadow:0 4px 12px rgba(0,0,0,.55);\n  transition:transform .14s ease,box-shadow .16s ease;\n}\n.hs-prop-btn:hover{transform:scale(1.1);box-shadow:0 0 16px rgba(120,200,255,.7)}\n.hs-prop-btn:active{transform:scale(.92)}\n.hs-prop-btn.is-tl{top:34px;left:16px;border-color:rgba(155,126,245,.65)}\n.hs-prop-btn.is-bl{bottom:148px;left:16px;border-color:rgba(247,213,134,.62)}\n\n.hs-crack{\n  position:absolute;left:58px;right:98px;top:49%;height:3px;z-index:2;pointer-events:none;\n  background:linear-gradient(90deg,transparent,rgba(62,36,20,.5) 14%,rgba(38,20,10,.68) 50%,rgba(62,36,20,.5) 86%,transparent);\n  box-shadow:0 1px 0 rgba(255,228,186,.26);\n}\n\n/* === 60FPS CANVAS & DOM VFX OVERLAYS === */\n.hs-vfx-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}\n.hs-aim-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:44}\n.hs-fx-layer{position:absolute;inset:0;pointer-events:none;z-index:46;overflow:hidden}\n\n.hs-float-num{\n  position:absolute;transform:translate(-50%,-50%);font-weight:900;font-size:1.42rem;\n  font-variant-numeric:tabular-nums;text-shadow:0 2px 5px #000,0 0 4px #000;\n  animation:hsFloatPop 1.15s cubic-bezier(.16,1,.3,1) forwards;white-space:nowrap;\n  z-index:54;pointer-events:none;\n}\n.hs-float-num.is-dmg{\n  color:#fff8f0;min-width:48px;height:48px;padding:0 10px;display:grid;place-items:center;\n  background:radial-gradient(circle at 38% 32%,#ff6b7a 0%,#d9162d 62%,#6e0612 100%);\n  border:2.5px solid #ffd88a;\n  clip-path:polygon(50% 0%,64% 16%,86% 10%,82% 33%,100% 48%,82% 65%,88% 88%,65% 84%,50% 100%,35% 84%,12% 88%,18% 65%,0% 48%,18% 33%,14% 10%,36% 16%);\n  filter:drop-shadow(0 5px 14px rgba(220,16,38,.92));\n}\n.hs-float-num.is-heal{\n  color:#ecfff2;padding:3px 12px;border-radius:999px;\n  background:radial-gradient(circle at 35% 30%,#4ade80,#15803d 78%);\n  border:2px solid #bbf7d0;box-shadow:0 4px 16px rgba(34,197,94,.75);\n}\n.hs-float-num.is-armor{\n  color:#f0f8ff;padding:3px 12px;border-radius:999px;\n  background:radial-gradient(circle at 35% 30%,#94a3b8,#334155 80%);\n  border:2px solid #e2e8f0;box-shadow:0 4px 14px rgba(148,163,184,.65);\n}\n@keyframes hsFloatPop{\n  0%{opacity:0;transform:translate(-50%,-18%) scale(.35)}\n  16%{opacity:1;transform:translate(-50%,-56%) scale(1.38)}\n  30%{opacity:1;transform:translate(-50%,-62%) scale(1.08)}\n  76%{opacity:1;transform:translate(-50%,-96%) scale(1.02)}\n  100%{opacity:0;transform:translate(-50%,-135%) scale(.84)}\n}\n\n/* Minion Death Shatter Ghost */\n.hs-death-ghost{\n  position:absolute;transform:translate(-50%,-50%);z-index:50;pointer-events:none;\n  border-radius:50% / 46%;overflow:hidden;border:3px solid #ff4a5e;\n  box-shadow:0 0 26px rgba(255,46,72,.92),inset 0 0 22px rgba(255,40,64,.85);\n  animation:hsDeathShatter .62s cubic-bezier(.22,.82,.36,1) forwards;\n}\n.hs-death-ghost::after{\n  content:\"☠\";position:absolute;inset:0;display:grid;place-items:center;\n  font-size:2rem;color:#fff2f4;text-shadow:0 0 14px #ff1e38,0 2px 6px #000;\n  background:radial-gradient(circle,rgba(180,14,34,.62),rgba(18,6,12,.88));\n}\n@keyframes hsDeathShatter{\n  0%{opacity:1;transform:translate(-50%,-50%) scale(1.06) rotate(0deg);filter:brightness(2)}\n  28%{opacity:1;transform:translate(-50%,-50%) scale(1.16) rotate(-6deg);filter:brightness(1.5) saturate(1.4)}\n  65%{opacity:.78;transform:translate(-50%,-46%) scale(.88) rotate(8deg);filter:grayscale(.6) brightness(.7)}\n  100%{opacity:0;transform:translate(-50%,-34%) scale(.32) rotate(18deg);filter:grayscale(1) blur(3px)}\n}\n\n/* Flying Card Draw Animation */\n.hs-draw-fly{\n  position:absolute;width:54px;height:74px;border-radius:7px;z-index:52;pointer-events:none;\n  background:repeating-linear-gradient(135deg,#6b2436 0 4px,#2c111b 4px 8px);\n  border:2px solid #f2c977;\n  box-shadow:0 10px 26px rgba(0,0,0,.78),0 0 18px rgba(247,213,134,.75);\n  transform:translate(-50%,-50%);\n  transition:left .42s cubic-bezier(.22,.88,.32,1),top .42s cubic-bezier(.22,.88,.32,1),transform .42s cubic-bezier(.22,.88,.32,1),opacity .14s ease;\n}\n\n.hs-slash-fx{\n  position:absolute;width:112px;height:112px;transform:translate(-50%,-50%) rotate(-24deg);\n  animation:hsSlashAnim .34s ease-out forwards;\n}\n@keyframes hsSlashAnim{\n  0%{opacity:0;transform:translate(-50%,-50%) rotate(-34deg) scale(.42)}\n  28%{opacity:1;transform:translate(-50%,-50%) rotate(-18deg) scale(1.16)}\n  100%{opacity:0;transform:translate(-50%,-50%) rotate(-6deg) scale(1.36)}\n}\n\n.hs-bolt-fx{\n  position:absolute;width:24px;height:24px;border-radius:50%;transform:translate(-50%,-50%);\n  background:radial-gradient(circle,#fff9de 0%,#ff7846 46%,#cf1d3a 82%,transparent 100%);\n  box-shadow:0 0 22px #ff6e42,0 0 40px rgba(255,152,70,.9);\n}\n.hs-bolt-fx.is-cyan{\n  background:radial-gradient(circle,#ffffff 0%,#73dcff 48%,#1d7be6 84%,transparent 100%);\n  box-shadow:0 0 22px #73dcff,0 0 38px rgba(78,196,255,.9);\n}\n\n.hs-turn-banner{\n  position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);z-index:48;pointer-events:none;\n  padding:.58rem 2.2rem;border-radius:999px;font-size:1.1rem;font-weight:800;letter-spacing:.18em;\n  color:#fff5d9;background:linear-gradient(90deg,rgba(24,14,22,0),rgba(24,14,22,.95) 18%,rgba(128,32,48,.96) 50%,rgba(24,14,22,.95) 82%,rgba(24,14,22,0));\n  border-top:2px solid var(--gold);border-bottom:2px solid var(--gold);\n  box-shadow:0 12px 32px rgba(0,0,0,.75);\n  animation:hsBannerPop .86s cubic-bezier(.22,1,.36,1) forwards;\n}\n.hs-turn-banner.is-legendary{\n  background:linear-gradient(90deg,rgba(40,24,8,0),rgba(94,54,14,.96) 20%,rgba(202,134,34,.96) 50%,rgba(94,54,14,.96) 80%,rgba(40,24,8,0));\n  border-color:#fff0b3;color:#fffbe6;font-size:1.18rem;\n}\n@keyframes hsBannerPop{\n  0%{opacity:0;transform:translate(-50%,-50%) scale(.7)}\n  20%{opacity:1;transform:translate(-50%,-50%) scale(1.06)}\n  76%{opacity:1;transform:translate(-50%,-50%) scale(1)}\n  100%{opacity:0;transform:translate(-50%,-50%) scale(1.1)}\n}\n\n/* Entrance & Hit Animations */\n.hs-minion.is-just-summoned{animation:hsSummonSlam .38s cubic-bezier(.22,1.28,.36,1)}\n@keyframes hsSummonSlam{\n  0%{opacity:0;transform:translateY(-30px) scale(1.48)}\n  60%{opacity:1;transform:translateY(4px) scale(.92)}\n  100%{opacity:1;transform:translateY(0) scale(1)}\n}\n.hs-minion.is-hit,.hs-portrait-btn.is-hit{animation:hsHitFlash .44s cubic-bezier(.36,.07,.19,.97)}\n@keyframes hsHitFlash{\n  0%{filter:brightness(1);transform:translate(0,0) scale(1)}\n  18%{filter:brightness(2.1) drop-shadow(0 0 24px rgba(255,40,68,1));transform:translate(-6px,3px) scale(.88)}\n  38%{filter:brightness(1.6) drop-shadow(0 0 18px rgba(255,66,86,.9));transform:translate(6px,-3px) scale(.94)}\n  62%{filter:brightness(1.3);transform:translate(-3px,1px) scale(.97)}\n  100%{filter:brightness(1);transform:translate(0,0) scale(1)}\n}\n.hs-minion.is-enemy-windup{\n  border-color:#ff3d54!important;z-index:35!important;\n  transform:translateY(8px) scale(1.14)!important;\n  box-shadow:0 0 0 4px rgba(255,58,82,.85),0 0 30px rgba(255,34,62,.95)!important;\n}\n.hs-card.is-just-drawn{animation:hsDrawIn .42s cubic-bezier(.22,1.16,.36,1)}\n@keyframes hsDrawIn{\n  0%{opacity:0;transform:translate(150px,-42px) scale(.5) rotate(18deg)}\n  100%{opacity:1}\n}\n\n/* Top utility bar */\n.hs-top-util{position:absolute;top:6px;left:8px;right:8px;display:flex;justify-content:space-between;align-items:center;gap:6px;z-index:14;pointer-events:none}\n.hs-top-util > *{pointer-events:auto}\n.hs-top-actions{display:flex;gap:5px;align-items:center}\n.hs-pill{\n  display:inline-flex;align-items:center;gap:.35rem;padding:.2rem .6rem;border-radius:999px;\n  background:rgba(18,12,22,.84);border:1px solid rgba(247,213,134,.42);color:var(--gold);\n  font-size:.66rem;letter-spacing:.06em;backdrop-filter:blur(4px);\n}\n.hs-mini-btn{\n  appearance:none;background:rgba(18,12,22,.88);border:1px solid rgba(247,213,134,.46);color:var(--gold);\n  border-radius:999px;padding:.2rem .6rem;font:inherit;font-size:.66rem;cursor:pointer;\n}\n.hs-mini-btn:hover{border-color:#fff2cc;color:#fff8e4;background:rgba(52,34,44,.96)}\n\n.hs-toast{\n  position:absolute;left:50%;top:49%;transform:translate(-50%,-50%);z-index:35;\n  padding:.36rem .95rem;border-radius:999px;font-size:.76rem;letter-spacing:.04em;\n  background:rgba(16,10,20,.94);border:1.5px solid var(--gold);color:#fff2d4;\n  box-shadow:0 8px 22px rgba(0,0,0,.65);pointer-events:none;opacity:0;transition:opacity .16s ease;\n  max-width:82%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\n}\n.hs-toast.is-show{opacity:1}\n.hs-toast.is-err{border-color:#ff7280;color:#ffd2d8}\n\n/* === LEFT VERTICAL DETAILED HISTORY RAIL === */\n.hs-history{\n  position:absolute;left:6px;top:49%;transform:translateY(-50%);z-index:16;\n  display:flex;flex-direction:column;gap:4px;padding:5px 4px;\n  background:rgba(18,12,24,.86);border:1.5px solid rgba(247,213,134,.4);border-radius:10px;\n  box-shadow:0 6px 18px rgba(0,0,0,.55);\n}\n.hs-hist-tile{\n  appearance:none;width:30px;height:30px;border-radius:7px;display:grid;place-items:center;padding:0;\n  background:linear-gradient(145deg,#3b293f,#1b131e);border:1.5px solid rgba(247,213,134,.45);\n  color:var(--gold);font:inherit;font-size:.7rem;font-weight:800;cursor:pointer;position:relative;\n  transition:transform .12s ease,border-color .14s ease,box-shadow .14s ease;\n}\n.hs-hist-tile:hover{transform:scale(1.12);border-color:#fff2cc;box-shadow:0 0 10px rgba(247,213,134,.6)}\n.hs-hist-tile.is-enemy{border-color:rgba(232,90,108,.68);color:#ff9aa6;background:linear-gradient(145deg,#4d1d29,#1d0e14)}\n\n/* === RICH FLOATING HOVER INSPECTOR (FRAMELESS HEARTHSTONE CARD + SIDE PILLS) === */\n.hs-hover-card{\n  position:absolute;z-index:60;pointer-events:none;width:236px;max-width:calc(100% - 24px);\n  border-radius:12px;padding:10px 11px;opacity:0;transform:scale(.95);\n  background:linear-gradient(175deg,rgba(36,24,34,.96),rgba(17,11,20,.96));\n  border:1.5px solid rgba(247,213,134,.68);\n  box-shadow:0 16px 38px rgba(0,0,0,.82);\n  color:var(--ink);transition:opacity .12s ease,transform .12s ease;\n}\n.hs-hover-card.is-card-mode{\n  padding:0;background:transparent;border:0;box-shadow:none;width:228px;scrollbar-width:none;\n}\n.hs-hover-card.is-card-mode::-webkit-scrollbar{display:none}\n.hs-hover-card.is-card-mode .hs-hc-kws,\n.hs-hover-card.is-card-mode .hs-hc-buffs{\n  margin-top:6px;padding:6px 8px;border-radius:9px;\n  background:rgba(18,12,22,.94);border:1px solid rgba(235,198,128,.45);\n  box-shadow:0 8px 20px rgba(0,0,0,.75);\n}\n.hs-hover-card.is-open{opacity:1;transform:scale(1)}\n.hs-hc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:6px}\n.hs-hc-title{font-size:.86rem;font-weight:800;color:#ffebc0;line-height:1.25}\n.hs-hc-meta{font-size:.64rem;color:#9cd4ff;white-space:nowrap;padding:1px 6px;border-radius:999px;background:rgba(32,123,224,.24);border:1px solid rgba(110,198,255,.45)}\n.hs-hc-side{display:inline-block;font-size:.6rem;font-weight:800;padding:1px 6px;border-radius:999px;margin-right:4px;vertical-align:middle}\n.hs-hc-side.is-player{background:rgba(247,213,134,.2);color:#ffe299;border:1px solid rgba(247,213,134,.55)}\n.hs-hc-side.is-enemy{background:rgba(232,74,95,.24);color:#ff9aa8;border:1px solid rgba(232,74,95,.62)}\n.hs-hc-art{position:relative;width:100%;height:84px;border-radius:7px;overflow:hidden;border:1px solid rgba(247,213,134,.38);margin-bottom:7px;background:#140d18}\n.hs-hc-desc{font-size:.73rem;line-height:1.48;color:#f4e6d8;margin-bottom:6px;word-break:break-word}\n.hs-hc-cardbox{padding:6px 8px;border-radius:7px;background:rgba(255,255,255,.045);border:1px solid rgba(247,213,134,.24);margin-bottom:6px}\n.hs-hc-cardbox-head{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:.68rem;font-weight:700;color:#ffd98a;margin-bottom:3px}\n.hs-hc-cardbox-txt{font-size:.68rem;line-height:1.4;color:#e6d6c6}\n.hs-hc-flavor{font-size:.64rem;font-style:italic;color:#bda792;border-top:1px dashed rgba(247,213,134,.25);padding-top:5px;margin-top:5px}\n.hs-hc-kws{display:flex;flex-direction:column;gap:4px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(247,213,134,.22)}\n.hs-hc-kw{font-size:.64rem;line-height:1.35;color:#e7d5c2}\n.hs-hc-kw b{color:#ffe08a;margin-right:4px}\n\n/* === LIVE ENEMY CARD REVEAL SHOWCASE (HEARTHSTONE STYLE) === */\n.hs-enemy-reveal{\n  position:absolute;left:46px;top:48%;transform:translateY(-50%) scale(.92);z-index:55;\n  width:196px;border-radius:12px;overflow:hidden;pointer-events:none;\n  border:2px solid #f06578;background:#160c14;\n  box-shadow:0 18px 42px rgba(0,0,0,.85),0 0 24px rgba(232,74,95,.5);\n  animation:hsRevealPop 2.65s cubic-bezier(.2,.9,.28,1) forwards;\n}\n.hs-enemy-reveal.is-legendary{border-color:#ffd36b;box-shadow:0 18px 42px rgba(0,0,0,.88),0 0 28px rgba(255,204,77,.65)}\n.hs-er-tag{\n  position:relative;z-index:3;padding:4px 8px;text-align:center;font-size:.64rem;font-weight:800;letter-spacing:.05em;\n  background:linear-gradient(90deg,rgba(148,22,40,.94),rgba(78,16,28,.96));color:#ffe8ec;\n  border-bottom:1px solid rgba(255,176,188,.35);\n}\n.hs-er-card{position:relative;width:100%;min-height:224px;display:flex;flex-direction:column;justify-content:flex-end;padding:8px 8px 10px}\n.hs-er-bg{position:absolute;inset:0;z-index:0}\n.hs-er-bg::after{\n  content:\"\";position:absolute;inset:0;\n  background:radial-gradient(ellipse 92% 78% at 50% 34%,transparent 48%,rgba(12,7,16,.38) 100%);\n}\n.hs-er-body{position:relative;z-index:2;width:100%;display:flex;flex-direction:column;align-items:center}\n.hs-er-name{\n  width:96%;padding:3px 10px;border-radius:999px;text-align:center;\n  font-size:.82rem;font-weight:800;color:#fff9ec;text-shadow:0 1px 3px #000;\n  background:linear-gradient(180deg,rgba(54,34,24,.95),rgba(24,14,14,.97));\n  border:1.5px solid #e6be70;box-shadow:0 3px 10px rgba(0,0,0,.78);\n}\n.hs-er-txt{\n  width:94%;margin-top:-2px;padding:7px 9px 8px;border-radius:8px;text-align:center;\n  font-size:.74rem;font-weight:600;line-height:1.42;color:#fffaf0;text-shadow:0 1px 2px #000;\n  background:rgba(16,11,18,.82);backdrop-filter:blur(4px);\n  border:1px solid rgba(235,198,128,.48);box-shadow:0 4px 12px rgba(0,0,0,.58);\n}\n@keyframes hsRevealPop{\n  0%{opacity:0;transform:translateY(-44%) scale(.78)}\n  14%{opacity:1;transform:translateY(-50%) scale(1.03)}\n  24%{opacity:1;transform:translateY(-50%) scale(1)}\n  82%{opacity:1;transform:translateY(-50%) scale(1)}\n  100%{opacity:0;transform:translateY(-54%) scale(.94)}\n}\n\n/* === RIGHT CLASSIC HEARTHSTONE DOCK === */\n.hs-right-dock{\n  position:absolute;right:8px;top:49%;transform:translateY(-50%);z-index:13;\n  display:flex;flex-direction:column;align-items:center;gap:14px;width:84px;\n}\n.hs-deck-stack{\n  position:relative;width:46px;height:58px;border-radius:8px;\n  background:repeating-linear-gradient(135deg,#572230 0 4px,#2c131d 4px 8px);\n  border:2px solid #b5843d;\n  box-shadow:2px 2px 0 #472a18,4px 4px 0 #23130b,0 8px 16px rgba(0,0,0,.58);\n  display:flex;flex-direction:column;align-items:center;justify-content:center;\n  color:#ffedca;font-variant-numeric:tabular-nums;\n}\n.hs-deck-stack b{font-size:.94rem;line-height:1;text-shadow:0 1px 3px #000}\n.hs-deck-stack small{font-size:.54rem;color:#e8cca0}\n.hs-deck-stack.is-empty{background:#231b20;border-color:#74464e;color:#ff9ba8}\n\n.hs-end-btn{\n  appearance:none;width:82px;height:42px;border-radius:999px;cursor:pointer;\n  font:inherit;font-size:.78rem;font-weight:800;letter-spacing:.06em;\n  color:#2b1606;\n  background:radial-gradient(ellipse at 50% 24%,#ffeaad 0%,#db9d3b 62%,#8c5612 100%);\n  border:2.5px solid #59360e;\n  box-shadow:inset 0 2px 5px rgba(255,255,255,.65),0 5px 14px rgba(0,0,0,.6),0 0 0 2.5px rgba(247,213,134,.38);\n  transition:transform .12s ease,filter .15s ease,box-shadow .16s ease;\n}\n.hs-end-btn:hover:not([disabled]){transform:scale(1.05);filter:brightness(1.09)}\n.hs-end-btn:active:not([disabled]){transform:scale(.94)}\n.hs-end-btn.is-done-green{\n  color:#082912;\n  background:radial-gradient(ellipse at 50% 24%,#b0ffc8 0%,#35d06a 60%,#147837 100%);\n  box-shadow:inset 0 2px 5px rgba(255,255,255,.72),0 0 22px rgba(69,232,124,.78),0 5px 14px rgba(0,0,0,.6);\n}\n.hs-end-btn[disabled]{\n  color:#c8bdb6;cursor:not-allowed;\n  background:radial-gradient(ellipse at 50% 24%,#6e635f 0%,#453d3b 70%,#2a2423 100%);\n  border-color:#2c2524;box-shadow:0 3px 10px rgba(0,0,0,.5);\n}\n\n/* === INTERACTIVE DRAGGABLE CHIBI FEINE BOARD PET (PURE CHARACTER ONLY) === */\n.hs-chibi-pet{\n  position:absolute;right:12px;bottom:178px;z-index:26;\n  width:136px;height:136px;display:grid;place-items:center;\n  user-select:none;pointer-events:auto;touch-action:none;cursor:grab;\n}\n.hs-chibi-pet.is-dragging{cursor:grabbing;z-index:58}\n.hs-pet-stage{\n  position:relative;appearance:none;border:0;padding:0;background:none;cursor:inherit;\n  width:136px;height:136px;display:grid;place-items:center;\n  transition:transform .14s cubic-bezier(.22,1,.36,1);\n}\n.hs-pet-stage:hover{transform:scale(1.06)}\n.hs-pet-img{\n  position:relative;z-index:2;width:132px;height:132px;border-radius:50%;object-fit:cover;\n  -webkit-mask-image:radial-gradient(circle, #000 54%, rgba(0,0,0,.85) 72%, transparent 98%);\n  mask-image:radial-gradient(circle, #000 54%, rgba(0,0,0,.85) 72%, transparent 98%);\n  filter:drop-shadow(0 8px 16px rgba(0,0,0,.68));\n  pointer-events:none;\n  animation:hsPetFloat 2.9s ease-in-out infinite;\n}\n.hs-chibi-pet.is-hop .hs-pet-img{animation:hsPetHop .42s cubic-bezier(.22,1,.36,1)}\n@keyframes hsPetFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@keyframes hsPetHop{0%{transform:translateY(0) scale(1)}35%{transform:translateY(-14px) scale(1.1)}68%{transform:translateY(2px) scale(.95)}100%{transform:translateY(0) scale(1)}}\n.hs-enemy-hand-cnt{\n  margin-left:8px;padding:1px 7px;border-radius:999px;font-size:.62rem;font-weight:800;\n  color:#ffe9c2;background:rgba(28,14,22,.9);border:1px solid rgba(247,213,134,.55);\n  box-shadow:0 2px 6px rgba(0,0,0,.65);align-self:center;white-space:nowrap;\n}\n.hs-coin-disc{\n  width:96px;height:96px;margin:14px auto 12px;border-radius:50%;display:grid;place-items:center;\n  font-size:1.8rem;font-weight:900;color:#3d2204;\n  background:radial-gradient(circle at 35% 30%,#fff6c4 0%,#f5c242 52%,#a86d10 100%);\n  border:4px solid #ffebb3;\n  box-shadow:0 0 32px rgba(255,204,77,.82),inset 0 2px 8px rgba(255,255,255,.85);\n  animation:hsCoinSpin 1.15s cubic-bezier(.22,.85,.32,1) forwards;\n}\n@keyframes hsCoinSpin{\n  0%{transform:rotateY(0deg) scale(.6)}\n  50%{transform:rotateY(720deg) scale(1.22)}\n  100%{transform:rotateY(1080deg) scale(1)}\n}\n@media (max-width:760px){\n  .hs-chibi-pet{width:104px;height:104px;right:4px;bottom:168px}\n  .hs-pet-stage,.hs-pet-img{width:104px;height:104px}\n  .hs-manual-btn{right:6px;bottom:134px;font-size:.64rem;padding:4px 9px}\n}\n.hs-manual-btn{\n  position:absolute;right:26px;bottom:140px;z-index:32;\n  appearance:none;cursor:pointer;font:inherit;font-size:.7rem;font-weight:800;letter-spacing:.04em;\n  padding:5px 12px;border-radius:999px;color:#ffedc2;\n  background:linear-gradient(180deg,rgba(78,34,48,.96),rgba(34,16,26,.96));\n  border:1.5px solid rgba(235,194,116,.7);\n  box-shadow:0 5px 14px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,242,200,.28);\n  transition:transform .14s ease,border-color .14s ease,filter .14s ease;\n}\n.hs-manual-btn:hover{transform:translateY(-1px);border-color:#ffe8a3;filter:brightness(1.1)}\n.hs-manual-overlay{\n  position:absolute;inset:0;z-index:95;background:rgba(10,6,14,.82);\n  backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:14px;\n}\n.hs-manual-modal{\n  width:min(760px,96%);max-height:86%;display:flex;flex-direction:column;overflow:hidden;\n  border-radius:14px;background:linear-gradient(180deg,#231726 0%,#140d18 100%);\n  border:1.8px solid rgba(235,194,116,.65);box-shadow:0 22px 54px rgba(0,0,0,.84);\n  color:#f5ece2;\n}\n.hs-manual-head{\n  display:flex;align-items:center;justify-content:space-between;gap:10px;\n  padding:11px 15px;border-bottom:1px solid rgba(235,194,116,.3);\n  background:linear-gradient(90deg,rgba(145,42,62,.32),rgba(24,16,28,.9));\n}\n.hs-manual-head h3{margin:0;font-size:.98rem;color:#ffebb8;letter-spacing:.06em}\n.hs-manual-close{\n  appearance:none;cursor:pointer;width:28px;height:28px;border-radius:50%;\n  border:1px solid rgba(235,194,116,.5);background:rgba(28,16,26,.9);color:#ffebb8;\n  font-size:.9rem;font-weight:800;display:grid;place-items:center;\n}\n.hs-manual-close:hover{background:#5a2434}\n.hs-manual-tabs{\n  display:flex;gap:6px;flex-wrap:wrap;padding:8px 14px;\n  border-bottom:1px solid rgba(235,194,116,.2);background:rgba(15,10,20,.65);\n}\n.hs-manual-tab{\n  appearance:none;cursor:pointer;font:inherit;font-size:.74rem;font-weight:700;\n  padding:5px 11px;border-radius:8px;border:1px solid rgba(235,194,116,.34);\n  background:rgba(34,22,38,.78);color:#d7c7bc;\n}\n.hs-manual-tab.is-active{\n  background:linear-gradient(180deg,#5b283a,#321522);color:#fff2c6;border-color:#ffe084;\n}\n.hs-manual-body{\n  overflow-y:auto;padding:12px 16px 16px;font-size:.79rem;line-height:1.68;color:#ede2d7;\n}\n.hs-manual-body h4{\n  margin:10px 0 5px;font-size:.86rem;color:#ffe49a;border-left:3px solid #d99b44;padding-left:8px;\n}\n.hs-manual-body h4:first-child{margin-top:0}\n.hs-manual-body ul{margin:0 0 8px;padding-left:18px}\n.hs-manual-body li{margin-bottom:5px}\n.hs-manual-body b{color:#ffe6a3}\n.hs-manual-kw-grid{\n  display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:8px;margin-top:6px;\n}\n.hs-manual-kw{\n  padding:8px 10px;border-radius:9px;background:rgba(18,12,22,.82);\n  border:1px solid rgba(235,194,116,.24);font-size:.75rem;line-height:1.55;\n}\n.hs-manual-kw strong{display:block;color:#ffe292;font-size:.8rem;margin-bottom:2px}\n.hs-manual-tip{\n  margin-top:8px;padding:8px 10px;border-radius:8px;font-size:.75rem;\n  background:rgba(186,62,82,.16);border:1px solid rgba(240,130,145,.38);color:#ffdce0;\n}\n\n/* === TOP & BOTTOM HERO ZONES === */\n.hs-hero-zone{\n  position:relative;z-index:8;display:flex;align-items:center;justify-content:center;gap:16px;\n  padding:20px 96px 8px 96px;\n}\n.hs-hero-zone.is-bottom{padding:6px 96px 6px 96px}\n.hs-enemy-hand-fan{position:absolute;top:-14px;left:50%;transform:translateX(-50%);display:flex;justify-content:center;z-index:2;pointer-events:none}\n.hs-card-back{\n  width:24px;height:32px;border-radius:4px;margin:0 -4px;\n  background:linear-gradient(145deg,#70283d,#2b121c);border:1.5px solid #c49348;\n  box-shadow:0 2px 6px rgba(0,0,0,.6);\n}\n.hs-side-medal{\n  width:54px;height:54px;border-radius:50%;flex:none;\n  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;\n  background:radial-gradient(circle at 35% 30%,#432d48,#19111d 78%);\n  border:2.5px solid #ad8448;box-shadow:inset 0 0 10px rgba(0,0,0,.75),0 5px 14px rgba(0,0,0,.55);\n  color:#f5dba8;font-size:.58rem;line-height:1.15;padding:3px;\n}\n.hs-side-medal b{font-size:.74rem;color:#ffe094}\n.hs-side-medal.is-boss{border-color:#df5768;background:radial-gradient(circle at 35% 30%,#59202e,#1c0e14 78%)}\n\n/* Illustrated Gothic-Arch Hero Portrait with True AAA Sculpted Alpha Frame */\n.hs-portrait-btn{\n  position:relative;appearance:none;width:108px;height:132px;padding:0;cursor:default;overflow:visible;\n  border-radius:0;border:0;\n  background:transparent;box-shadow:none;\n  display:flex;flex-direction:column;align-items:center;justify-content:flex-end;\n  color:var(--ink);font:inherit;transition:transform .14s ease,filter .15s ease;\n}\n.hs-hero-frame-img{\n  position:absolute;inset:0;width:100%;height:100%;\n  object-fit:fill;pointer-events:none;z-index:3;filter:drop-shadow(0 6px 12px rgba(0,0,0,.78));\n}\n.hs-portrait-art{\n  position:absolute;inset:18px 14px 10px 14px;border-radius:46px 46px 4px 4px;overflow:hidden;\n  background:#140c16;box-shadow:inset 0 0 18px rgba(0,0,0,.68);\n}\n.hs-hero-svg{width:100%;height:100%;display:block}\n.hs-portrait-btn.is-player{border-color:#f0c670}\n.hs-portrait-btn.is-targetable{\n  cursor:pointer;border-color:#ff5468;\n  box-shadow:0 0 0 3.5px rgba(255,84,104,.62),0 0 26px rgba(255,64,88,.92);\n  animation:hsPulse 1s ease-in-out infinite;\n}\n@keyframes hsPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}\n.hs-portrait-name{\n  position:relative;z-index:4;margin-bottom:13px;font-size:.64rem;font-weight:700;color:#fff4df;\n  text-shadow:0 1px 3px #000;max-width:78px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n  background:rgba(16,10,18,.84);padding:1px 7px;border-radius:999px;border:1px solid rgba(247,213,134,.5);\n}\n\n.hs-hp-drop{\n  position:absolute;right:-9px;bottom:-6px;z-index:4;width:36px;height:38px;\n  display:grid;place-items:center;font-weight:900;font-size:.98rem;color:#fff;\n  font-variant-numeric:tabular-nums;text-shadow:0 1px 3px #000,0 0 3px #000;\n  background:radial-gradient(circle at 38% 35%,#ff6472,#c7182c 68%,#6b0a14 100%);\n  border:2px solid #f4ca7c;border-radius:50% 50% 50% 50% / 58% 58% 42% 42%;\n  box-shadow:0 4px 10px rgba(0,0,0,.7);\n}\n.hs-armor-shield{\n  position:absolute;right:-10px;bottom:30px;z-index:4;min-width:28px;height:28px;padding:0 4px;\n  display:grid;place-items:center;font-weight:800;font-size:.78rem;color:#fff;\n  font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000;\n  background:linear-gradient(180deg,#c8d4e0,#738291 65%,#434d58 100%);\n  border:2px solid #eef4fa;border-radius:6px 6px 13px 13px;\n  box-shadow:0 3px 8px rgba(0,0,0,.65);\n}\n\n.hs-power-coin{\n  position:relative;appearance:none;width:66px;height:66px;border-radius:50%;padding:4px;\n  display:flex;flex-direction:column;align-items:center;justify-content:center;\n  border:3px solid #d4a359;cursor:pointer;font:inherit;color:#fff5de;\n  background:radial-gradient(circle at 38% 32%,#d93a54 0%,#73172b 64%,#2b0a12 100%);\n  box-shadow:inset 0 2px 7px rgba(255,214,166,.4),0 6px 16px rgba(0,0,0,.64);\n  transition:transform .13s ease,box-shadow .16s ease;\n}\n.hs-power-coin.is-ready{border-color:var(--ready);box-shadow:0 0 18px rgba(69,232,124,.75),0 5px 14px rgba(0,0,0,.6)}\n.hs-power-coin.is-armed{border-color:#ffe484;box-shadow:0 0 24px rgba(255,214,96,.98);transform:scale(1.07)}\n.hs-power-coin.is-casting{animation:hsPowerCast .44s cubic-bezier(.22,1,.36,1)}\n@keyframes hsPowerCast{\n  0%{transform:scale(1) rotateY(0deg);filter:brightness(1)}\n  40%{transform:scale(1.22) rotateY(180deg);filter:brightness(1.8);box-shadow:0 0 34px rgba(255,214,96,1)}\n  100%{transform:scale(1) rotateY(360deg);filter:brightness(1)}\n}\n.hs-power-coin:hover:not([disabled]){transform:scale(1.06)}\n.hs-power-coin[disabled]{cursor:not-allowed;filter:grayscale(.68) brightness(.72);background:radial-gradient(circle at 40% 35%,#4a3e42,#211b1e 75%);border-color:#69584a}\n.hs-power-cost{\n  position:absolute;top:-8px;left:50%;transform:translateX(-50%);\n  width:24px;height:24px;border-radius:50%;display:grid;place-items:center;\n  background:radial-gradient(circle at 35% 30%,#78caff,#1f76d8 70%,#0f3d7a 100%);\n  border:1.8px solid #d8efff;color:#fff;font-size:.74rem;font-weight:800;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000;\n}\n.hs-power-label{\n  position:absolute;bottom:-15px;left:50%;transform:translateX(-50%);z-index:4;\n  white-space:nowrap;padding:1.5px 8px;border-radius:999px;\n  font-size:.58rem;line-height:1.2;text-align:center;font-weight:800;color:#fff4dc;\n  text-shadow:0 1px 2px #000;\n  background:rgba(16,10,18,.9);border:1px solid rgba(235,198,128,.58);\n  box-shadow:0 2px 6px rgba(0,0,0,.72);pointer-events:none;\n}\n\n/* === CENTER DUAL BATTLEFIELD LANES (ILLUSTRATED OVAL MINIONS) === */\n.hs-arena{\n  position:relative;z-index:7;flex:1;display:flex;flex-direction:column;justify-content:center;gap:12px;\n  padding:8px 96px 8px 96px;min-height:200px;\n}\n.hs-lane{display:flex;align-items:center;justify-content:center;gap:12px;min-height:98px;flex-wrap:wrap}\n.hs-lane-empty{\n  font-size:.72rem;color:rgba(48,26,14,.58);letter-spacing:.12em;font-style:italic;\n  padding:.3rem .85rem;border:1px dashed rgba(68,38,18,.32);border-radius:999px;\n}\n\n.hs-minion{\n  position:relative;appearance:none;width:86px;height:106px;padding:0;overflow:visible;\n  border-radius:50% / 46%;cursor:pointer;font:inherit;color:var(--ink);\n  border:3.5px solid #d4a454;background:#1a111c;\n  box-shadow:inset 0 0 0 2px rgba(255,236,184,.5),0 10px 22px rgba(0,0,0,.76);\n  display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;\n  transition:transform .16s cubic-bezier(.22,1,.36,1),box-shadow .16s ease,filter .15s ease;\n}\n.hs-minion.r-rare{border-color:#52b6f5;box-shadow:inset 0 0 0 2px rgba(180,232,255,.55),0 0 12px rgba(56,189,248,.42),0 10px 22px rgba(0,0,0,.76)}\n.hs-minion.r-epic{border-color:#c084fc;box-shadow:inset 0 0 0 2px rgba(235,200,255,.55),0 0 12px rgba(192,132,252,.45),0 10px 22px rgba(0,0,0,.76)}\n.hs-minion.r-legendary{border-color:#ffd25a;box-shadow:inset 0 0 0 2px rgba(255,248,200,.75),0 0 16px rgba(251,191,36,.58),0 10px 22px rgba(0,0,0,.78)}\n.hs-minion.is-taunt{\n  width:100px;height:122px;margin:-8px -2px;\n  border:0;background:transparent;border-radius:0;box-shadow:none;\n  filter:drop-shadow(0 10px 16px rgba(0,0,0,.82));\n}\n.hs-minion-taunt-svg{\n  position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;\n}\n.hs-minion-dragon-img{\n  position:absolute;top:-22px;left:50%;transform:translateX(-50%);\n  width:98px;height:52px;object-fit:contain;pointer-events:none;z-index:7;\n  filter:drop-shadow(0 3px 6px rgba(0,0,0,.85));\n}\n.hs-minion-art{\n  position:absolute;inset:0;border-radius:inherit;overflow:hidden;\n  box-shadow:inset 0 0 14px rgba(0,0,0,.62);\n}\n.hs-minion.is-taunt .hs-minion-art{\n  inset:3px 4px 3px 4px;border-radius:0;\n  clip-path:polygon(50% 2%,95% 15%,91% 66%,50% 98%,9% 66%,5% 15%);\n}\n.hs-art-svg{width:100%;height:100%;display:block}\n.hs-art-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:2}\n.hs-minion-body{\n  position:relative;z-index:6;width:100%;padding:0 4px 12px;\n  display:flex;flex-direction:column;align-items:center;\n}\n.hs-minion:hover{transform:translateY(-6px) scale(1.07);z-index:22}\n.hs-shield-dome{\n  position:absolute;inset:-6px;border-radius:inherit;z-index:5;pointer-events:none;\n  border:2.5px solid rgba(255,230,118,.95);\n  background:radial-gradient(circle at 32% 24%,rgba(255,250,210,.45),rgba(255,208,66,.16) 55%,rgba(255,190,40,.08) 100%);\n  box-shadow:0 0 18px rgba(255,214,76,.8),inset 0 0 14px rgba(255,244,180,.55);\n}\n.hs-minion.is-stealth{opacity:.76;filter:saturate(.65) drop-shadow(0 0 12px rgba(140,92,235,.85))}\n.hs-minion.is-stealth::after{\n  content:\"\";position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;z-index:4;\n  background:radial-gradient(circle at 50% 50%,rgba(68,36,112,.15),rgba(28,14,52,.65) 100%);\n}\n.hs-minion.is-windfury::before{\n  content:\"\";position:absolute;inset:-8px;border-radius:inherit;pointer-events:none;z-index:1;\n  border:2px dashed rgba(110,224,255,.78);\n  animation:hsWindSpin 4s linear infinite;\n}\n@keyframes hsWindSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}\n.hs-minion.is-reborn{box-shadow:0 0 0 2.5px rgba(96,216,255,.85),0 0 18px rgba(80,196,255,.68),0 6px 16px rgba(0,0,0,.6)}\n.hs-minion.is-elusive{box-shadow:0 0 0 2.5px rgba(196,120,255,.85),0 0 16px rgba(176,94,255,.65),0 6px 16px rgba(0,0,0,.6)}\n.hs-minion.is-frozen{filter:saturate(.8) brightness(1.08);border-color:#7de4ff!important;box-shadow:0 0 0 3px rgba(125,228,255,.85),inset 0 0 18px rgba(140,235,255,.65)!important}\n.hs-minion.is-ready{border-color:var(--ready);box-shadow:0 0 0 2.5px rgba(69,232,124,.65),0 0 20px rgba(69,232,124,.82),0 6px 16px rgba(0,0,0,.58)}\n.hs-minion.is-selected{border-color:#ffe484;transform:translateY(-8px) scale(1.09);box-shadow:0 0 0 3.5px rgba(255,228,132,.9),0 0 26px rgba(255,204,72,.95)}\n.hs-minion.is-targetable{border-color:#ff5468;box-shadow:0 0 0 3.5px rgba(255,84,104,.72),0 0 22px rgba(255,70,92,.9);animation:hsPulse 1s ease-in-out infinite}\n.hs-badge-row{\n  position:absolute;bottom:-7px;left:50%;transform:translateX(-50%);z-index:6;\n  display:flex;gap:2px;pointer-events:none;\n}\n.hs-kw-dot{\n  width:15px;height:15px;border-radius:50%;display:grid;place-items:center;font-size:.5rem;font-weight:900;\n  color:#fff;border:1px solid rgba(255,255,255,.8);box-shadow:0 1px 4px #000;\n}\n.hs-kw-dot.k-poison{background:#16a34a}\n.hs-kw-dot.k-life{background:#db2777}\n.hs-kw-dot.k-dr{background:#475569}\n.hs-kw-dot.k-sp{background:#2563eb}\n.hs-kw-dot.k-reborn{background:#0284c7}\n.hs-kw-dot.k-special{background:#d97706}\n.hs-minion-name{\n  font-size:.63rem;font-weight:800;line-height:1.18;color:#fff9ec;text-shadow:0 1px 3px #000;\n  background:linear-gradient(180deg,rgba(46,28,22,.92),rgba(20,12,14,.95));\n  border:1px solid rgba(232,190,112,.68);\n  padding:1px 6px;border-radius:999px;max-width:78px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n  box-shadow:0 2px 6px rgba(0,0,0,.75);\n}\n.hs-minion-kw{\n  font-size:.54rem;font-weight:700;color:#ffe699;margin-top:2px;\n  text-shadow:0 1px 3px #000,0 0 4px #000;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n}\n\n.hs-gem-atk,.hs-gem-hp{\n  position:absolute;bottom:-5px;z-index:8;width:27px;height:27px;border-radius:50%;\n  display:grid;place-items:center;font-size:.82rem;font-weight:900;color:#fff;\n  font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000,0 0 3px #000;\n  border:2px solid #f5d892;box-shadow:0 3px 7px rgba(0,0,0,.78);\n}\n.hs-gem-atk{left:-5px;background:radial-gradient(circle at 35% 30%,#ffe46b,#cc8612 72%,#754705 100%)}\n.hs-gem-hp{right:-5px;border-radius:50% 50% 50% 50% / 62% 62% 38% 38%;background:radial-gradient(circle at 35% 30%,#ff6876,#c2192b 72%,#6b0b15 100%)}\n.hs-gem-hp.is-damaged{color:#ffccd2;background:radial-gradient(circle at 35% 30%,#ff3b4a,#8f0c18 80%)}\n.hs-gem-atk.is-buffed,.hs-gem-hp.is-buffed,.hs-hc-corner-atk.is-buffed,.hs-hc-corner-hp.is-buffed{\n  color:#5eff7a!important;\n  text-shadow:0 0 8px rgba(64,255,108,.95),0 1px 2px #000!important;\n}\n.hs-hc-buffs{display:flex;flex-direction:column;gap:3px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(94,255,122,.32)}\n.hs-hc-buff{font-size:.64rem;line-height:1.35;color:#b8ffc6;background:rgba(22,120,56,.22);border:1px solid rgba(94,255,122,.36);border-radius:6px;padding:3px 6px}\n.hs-hc-buff b{color:#6eff8c;margin-right:4px}\n\n/* === BOTTOM FANNED HAND (ILLUSTRATED CARDS + RARITY GEMS) === */\n.hs-bottom-rim{\n  position:relative;z-index:22;display:flex;align-items:flex-end;justify-content:space-between;\n  padding:8px 14px 12px;gap:10px;overflow:visible;\n  background:linear-gradient(180deg,transparent 0%,rgba(16,10,20,.72) 44%,rgba(12,8,16,.96) 100%);\n}\n.hs-hand-fan{\n  flex:1;display:flex;align-items:flex-end;justify-content:center;\n  min-height:152px;padding:14px 10px 4px;overflow:visible;\n}\n.is-lethal-cursor,.is-lethal-cursor *{\n  cursor:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'%3E%3Ccircle cx='18' cy='18' r='16' fill='%2320060b' fill-opacity='.85' stroke='%23ff4d5e' stroke-width='2.2'/%3E%3Cpath d='M18 7c-5.2 0-9 3.7-9 8.6 0 3.1 1.6 5.6 3.8 6.8V26a2 2 0 0 0 2 2h6.4a2 2 0 0 0 2-2v-3.6c2.2-1.2 3.8-3.7 3.8-6.8C27 10.7 23.2 7 18 7z' fill='%23fff2f2'/%3E%3Ccircle cx='14.3' cy='16.3' r='2.3' fill='%23c41226'/%3E%3Ccircle cx='21.7' cy='16.3' r='2.3' fill='%23c41226'/%3E%3Cpath d='M16 23v3M20 23v3' stroke='%231a0508' stroke-width='1.8'/%3E%3C/svg%3E\") 18 18, crosshair !important;\n}\n.hs-card{\n  position:relative;appearance:none;flex:none;width:132px;height:186px;margin:0 -10px;\n  padding:0;border-radius:12px;text-align:center;font:inherit;color:var(--ink);\n  background:#18101c;border:3px solid #c99c52;overflow:visible;\n  box-shadow:inset 0 0 0 1.5px rgba(255,234,178,.42),0 10px 22px rgba(0,0,0,.8);\n  display:flex;flex-direction:column;justify-content:flex-end;align-items:center;\n  cursor:pointer;transform-origin:50% 100%;\n  transition:transform .16s cubic-bezier(.22,1,.36,1),box-shadow .16s ease,filter .15s ease,z-index 0s;\n}\n.hs-card.r-rare{border-color:#5bb5f0;box-shadow:inset 0 0 0 1.5px rgba(190,235,255,.45),0 0 10px rgba(56,189,248,.32),0 10px 22px rgba(0,0,0,.8)}\n.hs-card.r-epic{border-color:#bd7ef6;box-shadow:inset 0 0 0 1.5px rgba(235,205,255,.45),0 0 10px rgba(192,132,252,.35),0 10px 22px rgba(0,0,0,.8)}\n.hs-card.r-legendary{border-color:#f6c858;box-shadow:inset 0 0 0 1.5px rgba(255,248,200,.65),0 0 14px rgba(250,204,72,.5),0 10px 22px rgba(0,0,0,.82)}\n.hs-dragon-crest-img{\n  position:absolute;top:-22px;left:50%;transform:translateX(-50%);width:112px;height:56px;object-fit:contain;\n  pointer-events:none;z-index:8;filter:drop-shadow(0 3px 6px rgba(0,0,0,.85));\n}\n.hs-card-art-bg{\n  position:absolute;inset:0;border-radius:9px;overflow:hidden;z-index:1;pointer-events:none;\n}\n.hs-card-art-bg::after{\n  content:\"\";position:absolute;inset:0;pointer-events:none;\n  background:linear-gradient(180deg,transparent 0%,transparent 48%,rgba(12,7,16,.48) 78%,rgba(10,6,14,.86) 100%);\n}\n.hs-card-art-bg .hs-art-img{object-position:center 15%}\n.hs-card-overlay{\n  position:relative;z-index:5;width:100%;border-radius:0 0 9px 9px;\n  padding:4px 5px 8px;display:flex;flex-direction:column;align-items:center;gap:0;\n  pointer-events:none;\n}\n.hs-card-ribbon{\n  position:relative;z-index:6;width:96%;padding:2.5px 7px;border-radius:999px;\n  background:linear-gradient(180deg,#523624 0%,#281712 100%);\n  border:1.5px solid #e4bc6e;\n  box-shadow:inset 0 1px 0 rgba(255,240,196,.45),0 3px 8px rgba(0,0,0,.78);\n}\n.hs-card-plaque{\n  position:relative;z-index:5;width:94%;margin-top:-2px;padding:7px 5px 5px;border-radius:7px;\n  background:rgba(16,11,18,.86);backdrop-filter:blur(3.5px);\n  border:1px solid rgba(235,198,128,.5);\n  box-shadow:0 4px 10px rgba(0,0,0,.62);\n}\n.hs-card-art-win{\n  width:100%;height:78px;border-radius:7px;overflow:hidden;position:relative;\n  border:1px solid rgba(247,213,134,.38);flex:none;\n}\n.hs-card-dragon{\n  position:absolute;top:-10px;right:-6px;font-size:.62rem;padding:1.5px 7px;border-radius:999px;\n  background:linear-gradient(135deg,#fff0a8,#d9941c);color:#2b1606;font-weight:900;\n  border:1.5px solid #fff8d6;box-shadow:0 3px 8px rgba(0,0,0,.68);z-index:6;\n}\n.hs-rarity-gem{\n  width:9px;height:9px;transform:rotate(45deg);margin:-5px auto 2px;position:relative;z-index:4;\n  border:1.2px solid rgba(255,255,255,.92);box-shadow:0 1px 6px rgba(0,0,0,.9);\n}\n.hs-rarity-gem.r-common{background:#e2e8f0}\n.hs-rarity-gem.r-rare{background:#38bdf8;box-shadow:0 0 7px rgba(56,189,248,.9)}\n.hs-rarity-gem.r-epic{background:#c084fc;box-shadow:0 0 7px rgba(192,132,252,.9)}\n.hs-rarity-gem.r-legendary{background:#fbbf24;box-shadow:0 0 9px rgba(251,191,36,1)}\n\n.hs-card.is-playable{border-color:var(--ready);box-shadow:0 0 14px rgba(69,232,124,.58),0 8px 18px rgba(0,0,0,.66)}\n.hs-card.is-selected{border-color:#ffe484;transform:translateY(-30px) scale(1.18) rotate(0deg) !important;z-index:42 !important;box-shadow:0 0 24px rgba(255,214,96,.92),0 18px 34px rgba(0,0,0,.8)}\n.hs-card:hover:not([disabled]){transform:translateY(-28px) scale(1.2) rotate(0deg) !important;z-index:38 !important;box-shadow:0 18px 34px rgba(0,0,0,.82),0 0 16px rgba(247,213,134,.58)}\n.hs-card[disabled]{opacity:.62;cursor:not-allowed;filter:saturate(.65)}\n.hs-card-cost{\n  position:absolute;top:-9px;left:-8px;z-index:9;width:30px;height:32px;\n  clip-path:polygon(50% 0%,95% 24%,95% 76%,50% 100%,5% 76%,5% 24%);\n  display:grid;place-items:center;font-weight:900;font-size:.9rem;color:#fff;\n  font-variant-numeric:tabular-nums;text-shadow:0 1px 3px #000,0 0 4px #062147;\n  background:linear-gradient(160deg,#9ee3ff 0%,#2486eb 48%,#0e3f82 100%);\n  filter:drop-shadow(0 3px 6px rgba(0,0,0,.85));\n}\n.hs-card-name{display:block;font-size:.73rem;font-weight:800;color:#fffaf0;line-height:1.18;text-shadow:0 1px 3px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.hs-card-text{display:-webkit-box;font-size:.63rem;font-weight:600;color:#fff7ea;line-height:1.3;text-shadow:0 1px 2px #000;overflow:hidden;-webkit-line-clamp:3;-webkit-box-orient:vertical}\n.hs-card-text b,.hs-hc-plaque-txt b,.hs-er-txt b{color:#ffe285;font-weight:800}\n.hs-card-foot{\n  display:inline-block;margin-top:3px;padding:1px 7px;border-radius:999px;\n  font-size:.54rem;font-weight:800;color:#ffebc2;letter-spacing:.04em;\n  background:linear-gradient(180deg,#3d291e,#1f1311);border:1px solid #d4a658;\n  box-shadow:0 2px 5px rgba(0,0,0,.68);\n}\n.hs-hc-full{\n  position:relative;width:100%;min-height:282px;border-radius:14px;overflow:visible;\n  display:flex;flex-direction:column;justify-content:flex-end;\n  border:3.5px solid #d4a454;background:#150d18;\n  box-shadow:inset 0 0 0 1.5px rgba(255,236,184,.48),0 18px 42px rgba(0,0,0,.88);\n}\n.hs-hc-full.r-rare{border-color:#5bb5f0}\n.hs-hc-full.r-epic{border-color:#bd7ef6}\n.hs-hc-full.r-legendary{border-color:#f6c858;box-shadow:inset 0 0 0 1.5px rgba(255,248,200,.7),0 0 22px rgba(250,204,72,.45),0 18px 42px rgba(0,0,0,.9)}\n.hs-hc-full-bg{position:absolute;inset:0;border-radius:10px;overflow:hidden;z-index:1}\n.hs-hc-full-bg::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,transparent 0%,transparent 48%,rgba(12,7,16,.5) 78%,rgba(10,6,14,.88) 100%)}\n.hs-hc-full-bg .hs-art-img{object-position:center 15%}\n.hs-hc-full-body{position:relative;z-index:5;padding:8px 10px 12px;display:flex;flex-direction:column;align-items:center}\n.hs-hc-ribbon{\n  position:relative;z-index:6;width:96%;padding:4px 10px;border-radius:999px;text-align:center;\n  background:linear-gradient(180deg,#523624 0%,#281712 100%);\n  border:1.5px solid #e6be70;\n  box-shadow:inset 0 1px 0 rgba(255,240,196,.45),0 3px 10px rgba(0,0,0,.8);\n}\n.hs-hc-plaque{\n  position:relative;z-index:5;width:94%;margin-top:-2px;padding:9px 10px 8px;border-radius:8px;text-align:center;\n  background:rgba(16,11,18,.88);backdrop-filter:blur(4px);\n  border:1px solid rgba(235,198,128,.54);box-shadow:0 4px 12px rgba(0,0,0,.64);\n}\n.hs-hc-plaque-txt{font-size:.77rem;font-weight:600;color:#fffaf0;line-height:1.45;text-shadow:0 1px 2px #000}\n.hs-hc-corner-cost{\n  position:absolute;top:-10px;left:-10px;z-index:9;width:36px;height:38px;\n  clip-path:polygon(50% 0%,95% 24%,95% 76%,50% 100%,5% 76%,5% 24%);\n  display:grid;place-items:center;font-weight:900;font-size:1.05rem;color:#fff;\n  text-shadow:0 1px 3px #000;\n  background:linear-gradient(160deg,#9ee3ff 0%,#2486eb 48%,#0e3f82 100%);\n  filter:drop-shadow(0 4px 8px rgba(0,0,0,.85));\n}\n.hs-hc-corner-atk,.hs-hc-corner-hp{\n  position:absolute;bottom:-8px;z-index:9;width:32px;height:32px;border-radius:50%;\n  display:grid;place-items:center;font-weight:900;font-size:.92rem;color:#fff;\n  text-shadow:0 1px 2px #000;border:2px solid #f5d892;box-shadow:0 4px 10px rgba(0,0,0,.85);\n}\n.hs-hc-corner-atk{left:-8px;background:radial-gradient(circle at 35% 30%,#ffe46b,#cc8612 74%,#754705 100%)}\n.hs-hc-corner-hp{right:-8px;border-radius:50% 50% 50% 50% / 62% 62% 38% 38%;background:radial-gradient(circle at 35% 30%,#ff6876,#c2192b 74%,#6b0b15 100%)}\n\n.hs-mana-dock{\n  flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px;min-width:146px;\n  padding:7px 10px;border-radius:10px;\n  background:rgba(14,10,26,.88);border:1.5px solid rgba(110,198,255,.48);\n  box-shadow:inset 0 0 12px rgba(32,123,224,.28),0 4px 12px rgba(0,0,0,.5);\n}\n.hs-mana-num{font-size:.84rem;font-weight:800;color:#b0e0ff;font-variant-numeric:tabular-nums;letter-spacing:.05em}\n.hs-crystals{display:flex;gap:3px;align-items:center}\n.hs-crystal{\n  width:11px;height:16px;clip-path:polygon(50% 0,100% 30%,100% 70%,50% 100%,0 70%,0 30%);\n  background:#1c2b3d;border:1px solid rgba(110,198,255,.38);transition:all .16s ease;\n}\n.hs-crystal.is-full{background:linear-gradient(180deg,#94e4ff,#2488eb);box-shadow:0 0 8px rgba(86,192,255,.92)}\n.hs-crystal.is-locked{opacity:.22}\n\n/* === MULLIGAN & RESULT OVERLAYS === */\n.hs-overlay{\n  position:relative;z-index:20;margin:auto;padding:1.25rem 1rem;text-align:center;\n  width:min(94%,640px);border-radius:14px;\n  background:radial-gradient(circle at 50% 0%,rgba(223,181,107,.2),transparent 62%),rgba(18,12,22,.94);\n  border:2px solid var(--brass);box-shadow:0 18px 44px rgba(0,0,0,.8);\n}\n.hs-overlay h2{margin:.2rem 0 .35rem;font-size:1.22rem;color:#ffebc0;letter-spacing:.08em}\n.hs-overlay p{margin:0 0 .85rem;color:var(--muted);font-size:.78rem;line-height:1.55}\n.hs-mull-grid{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:1rem 0}\n.hs-mull-card{\n  position:relative;appearance:none;width:150px;min-height:178px;padding:8px 8px 10px;\n  border-radius:10px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;\n  background:linear-gradient(175deg,#382834,#1c141e);border:2px solid var(--brass);\n  display:flex;flex-direction:column;justify-content:space-between;transition:transform .14s ease,border-color .14s ease;\n}\n.hs-mull-card:hover{transform:translateY(-5px);border-color:#ffe6aa}\n.hs-mull-card.is-swap{border-color:#ff6e7c;background:linear-gradient(175deg,#50202c,#241118)}\n.hs-swap-tag{display:inline-block;margin-top:6px;font-size:.66rem;padding:2px 6px;border-radius:4px;background:rgba(255,110,124,.22);color:#ffbac2;border:1px solid rgba(255,110,124,.55)}\n.hs-cta{\n  appearance:none;padding:.6rem 1.5rem;border-radius:999px;font:inherit;font-size:.88rem;font-weight:800;cursor:pointer;\n  color:#2b1606;background:linear-gradient(180deg,#ffe6a0,#d09234);border:2px solid #6b4312;\n  box-shadow:0 5px 16px rgba(0,0,0,.55);\n}\n.hs-cta:hover:not([disabled]){filter:brightness(1.08);transform:translateY(-1px)}\n.hs-cta[disabled]{opacity:.55;cursor:not-allowed}\n.hs-log-box{max-height:120px;overflow:auto;text-align:left;background:rgba(12,8,14,.74);border:1px solid rgba(247,213,134,.28);border-radius:8px;padding:.5rem .7rem;font-size:.72rem;color:var(--muted);line-height:1.55;margin:.7rem 0 1rem}\n.hs-result-actions{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;align-items:center}\n.hs-cta-ghost{\n  appearance:none;padding:.56rem 1.15rem;border-radius:999px;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer;\n  color:#ffe9bf;background:rgba(28,18,32,.9);border:1.5px solid rgba(247,213,134,.58);\n  box-shadow:0 4px 12px rgba(0,0,0,.5);transition:filter .14s ease,transform .14s ease;\n}\n.hs-cta-ghost:hover{filter:brightness(1.12);transform:translateY(-1px)}\n.hs-enemy-deck-box{\n  margin:.75rem 0 1rem;padding:.65rem;border-radius:10px;text-align:left;\n  background:rgba(14,9,18,.86);border:1.5px solid rgba(247,213,134,.36);\n  max-height:240px;overflow:auto;\n}\n.hs-enemy-deck-head{display:flex;justify-content:space-between;align-items:center;font-size:.72rem;color:#ffe6b5;margin-bottom:.45rem;padding-bottom:.35rem;border-bottom:1px solid rgba(247,213,134,.22)}\n.hs-enemy-deck-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:5px}\n.hs-ed-row{\n  display:flex;align-items:center;gap:6px;padding:4px 7px;border-radius:7px;\n  background:rgba(34,22,38,.86);border:1px solid rgba(247,213,134,.22);font-size:.7rem;color:#f6ebdf;\n  cursor:default;position:relative;\n}\n.hs-ed-row.r-rare{border-color:rgba(82,182,245,.55)}\n.hs-ed-row.r-epic{border-color:rgba(192,132,252,.6)}\n.hs-ed-row.r-legendary{border-color:rgba(255,210,90,.78);background:linear-gradient(90deg,rgba(78,52,18,.78),rgba(34,22,38,.88))}\n.hs-ed-cost{\n  flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;\n  font-size:.68rem;font-weight:900;color:#fff;background:linear-gradient(160deg,#78ccff,#1c6ed0);\n  text-shadow:0 1px 2px #000;\n}\n.hs-ed-name{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}\n.hs-ed-cnt{flex:none;font-size:.66rem;font-weight:800;color:#ffd982;padding:0 4px;border-radius:4px;background:rgba(0,0,0,.45)}\n\n/* === EQUIPPED WEAPON SLOT & DISCOVER MODAL === */\n.hs-weapon-slot{\n  position:relative;appearance:none;width:62px;height:62px;border-radius:50%;\n  border:2.5px solid #c99848;background:radial-gradient(circle at 38% 32%,#4d2838,#1c1018 78%);\n  color:#fff3da;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  padding:4px;font:inherit;text-align:center;box-shadow:0 6px 14px rgba(0,0,0,.68);\n  transition:transform .14s ease,box-shadow .14s ease,border-color .14s ease;\n}\n.hs-weapon-slot.is-ready{border-color:var(--ready);cursor:pointer;box-shadow:0 0 16px rgba(69,232,124,.82),0 6px 14px rgba(0,0,0,.68)}\n.hs-weapon-slot.is-armed{border-color:#ffe484;transform:scale(1.1);box-shadow:0 0 22px rgba(255,220,96,.95)}\n.hs-weapon-slot.is-just-equipped{animation:hsWeaponEquip .55s cubic-bezier(.22,1.25,.36,1)}\n@keyframes hsWeaponEquip{\n  0%{opacity:0;transform:scale(1.75) rotate(-32deg);filter:brightness(2.2) drop-shadow(0 0 26px rgba(255,208,92,1))}\n  55%{opacity:1;transform:scale(.92) rotate(8deg);filter:brightness(1.35)}\n  100%{opacity:1;transform:scale(1) rotate(0deg);filter:brightness(1)}\n}\n.hs-weapon-name{font-size:.52rem;font-weight:700;line-height:1.15;max-width:50px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.hs-wep-atk,.hs-wep-dur{\n  position:absolute;bottom:-4px;width:22px;height:22px;border-radius:50%;\n  display:grid;place-items:center;font-size:.72rem;font-weight:900;color:#fff;\n  border:1.5px solid #f2d28a;text-shadow:0 1px 2px #000;\n}\n.hs-wep-atk{left:-5px;background:radial-gradient(circle at 35% 30%,#ffe066,#cc8812 76%)}\n.hs-wep-dur{right:-5px;background:radial-gradient(circle at 35% 30%,#cbd5e1,#475569 78%)}\n.hs-discover-backdrop{\n  position:absolute;inset:0;z-index:45;background:rgba(10,6,14,.84);\n  display:grid;place-items:center;padding:12px;backdrop-filter:blur(4px);\n}\n.hs-discover-card{\n  position:relative;appearance:none;width:154px;min-height:192px;padding:8px 8px 12px;\n  border-radius:10px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;\n  background:linear-gradient(175deg,#3e2838,#1c121e);border:2px solid #f6c858;\n  display:flex;flex-direction:column;justify-content:space-between;\n  box-shadow:0 12px 28px rgba(0,0,0,.78);transition:transform .14s ease,box-shadow .14s ease;\n}\n.hs-discover-card:hover{transform:translateY(-8px) scale(1.04);box-shadow:0 0 24px rgba(255,214,96,.85),0 16px 32px rgba(0,0,0,.85)}\n.hs-card.t-weapon{border-color:#e2a84b;background:linear-gradient(175deg,#462e1e 0%,#221510 74%,#140b09 100%)}\n.hs-card.t-hero{border-color:#ff84c8;background:linear-gradient(175deg,#5a2048 0%,#261028 74%,#140818 100%)}\n\n.lrh-shell:fullscreen{background:#0b080d;padding:1.2vh;display:grid;place-items:center}\n.lrh-shell:fullscreen .hs-table{width:min(96vw,1240px);min-height:92vh}\n.lrh-full-fallback{position:fixed!important;inset:0!important;z-index:2147483646!important;width:100vw!important;height:100vh!important;overflow:auto!important;background:#0b080d!important;padding:12px!important;max-width:none!important;margin:0!important}\n\n@media(max-width:620px){\n  .hs-history,.hs-prop-btn{display:none}\n  .hs-hero-zone,.hs-hero-zone.is-bottom,.hs-arena{padding-left:10px;padding-right:76px}\n  .hs-right-dock{width:68px;right:4px}\n  .hs-end-btn{width:66px;height:36px;font-size:.66rem}\n  .hs-deck-stack{width:38px;height:48px}\n  .hs-portrait-btn{width:82px;height:82px}\n  .hs-power-coin{width:54px;height:54px}\n  .hs-side-medal{width:44px;height:44px;font-size:.52rem}\n  .hs-minion{width:68px;height:82px}\n  .hs-card{width:100px;height:130px;margin:0 -6px}\n  .hs-bottom-rim{flex-direction:column;align-items:stretch}\n  .hs-mana-dock{align-items:center;width:100%}\n}\n@media(prefers-reduced-motion:reduce){\n  .hs-table.is-shaking,.hs-minion.is-just-summoned,.hs-card.is-just-drawn,.hs-float-num,.hs-slash-fx,.hs-turn-banner{animation:none!important}\n}";
    (document.head || document.documentElement || document.body).appendChild(st);
  }
  const hostRoot = typeof document !== 'undefined' ? document.getElementById("lrh-root") : null; if (hostRoot && !hostRoot.dataset.lrHydrated) { hostRoot.dataset.lrHydrated = '1'; hostRoot.innerHTML = "<section class=\"lrh-boot-box\"><p id=\"lrh-boot-msg\">等待牌局脚本启动……</p></section>"; }
})();
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LRHearthEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // === MODULAR KEYWORD REGISTRY (PLUG-AND-PLAY FOR AI-GENERATED CARDS & BOSSES) ===
  // Any keyword listed here works immediately by simply adding its English or Chinese name into card.keywords!
  const KEYWORD_REGISTRY = Object.freeze({
    taunt: {
      id: 'taunt', label: '嘲讽', aliases: ['taunt', '嘲讽', '护卫'],
      desc: '敌方必须优先攻击具有嘲讽的随从。',
      visual: 'shield-frame'
    },
    charge: {
      id: 'charge', label: '冲锋', aliases: ['charge', '冲锋'],
      desc: '登场当回合即可攻击任意敌方随从或英雄。',
      visual: 'ember-trail'
    },
    rush: {
      id: 'rush', label: '突袭', aliases: ['rush', '突袭'],
      desc: '登场当回合即可攻击敌方随从（次回合起可攻击英雄）。',
      visual: 'wind-dash'
    },
    windfury: {
      id: 'windfury', label: '风怒', aliases: ['windfury', '风怒', '连击'],
      desc: '每回合可以攻击两次。',
      visual: 'twin-swirl'
    },
    divine_shield: {
      id: 'divine_shield', label: '圣盾', aliases: ['divine_shield', 'shield', '圣盾'],
      desc: '抵挡并免疫所受到的第一次伤害。',
      visual: 'gold-bubble'
    },
    lifesteal: {
      id: 'lifesteal', label: '吸血', aliases: ['lifesteal', '吸血'],
      desc: '此牌造成的伤害会为己方英雄恢复等量生命。',
      visual: 'ruby-heart'
    },
    poisonous: {
      id: 'poisonous', label: '剧毒', aliases: ['poisonous', 'poison', '剧毒'],
      desc: '消灭任何受到此随从伤害的敌方随从。',
      visual: 'venom-vial'
    },
    stealth: {
      id: 'stealth', label: '潜行', aliases: ['stealth', '潜行', '隐匿'],
      desc: '在发起攻击前，无法成为敌方攻击或指向目标。',
      visual: 'shadow-mist'
    },
    spell_damage: {
      id: 'spell_damage', label: '法强+1', aliases: ['spell_damage', 'spellpower', '法强', '法术伤害'],
      desc: '在场时，我方法术造成的伤害提高1点。',
      visual: 'arcane-stars'
    },
    reborn: {
      id: 'reborn', label: '复生', aliases: ['reborn', '复生'],
      desc: '首次死亡后立即复活并保留1点生命（不再具有复生）。',
      visual: 'ankh-glow'
    },
    elusive: {
      id: 'elusive', label: '魔免', aliases: ['elusive', 'hexproof', '魔免', '扰魔'],
      desc: '无法成为法术或英雄技能的指向目标。',
      visual: 'rune-ward'
    },
    freeze: {
      id: 'freeze', label: '冻结', aliases: ['freeze', 'frost', '冻结', '冰冻'],
      desc: '受到此牌伤害的随从将被冻结，下回合无法攻击。',
      visual: 'frost-rim'
    },
    cleave: {
      id: 'cleave', label: '横扫', aliases: ['cleave', '横扫', '顺劈'],
      desc: '攻击敌方随从时，同时对其左右相邻随从造成等量伤害。',
      visual: 'cleave-arc'
    },
    frenzy: {
      id: 'frenzy', label: '暴怒', aliases: ['frenzy', 'enrage', '暴怒'],
      desc: '首次受到伤害且存活时，永久获得+2/+1。',
      visual: 'rage-glow'
    },
    thorns: {
      id: 'thorns', label: '反伤', aliases: ['thorns', '反伤', '荆棘'],
      desc: '受到攻击时，自动反击攻击者一次（造成等同于自身攻击力、至少1点的额外伤害）。',
      visual: 'thorn-ring'
    },
    overkill: {
      id: 'overkill', label: '超杀', aliases: ['overkill', '超杀'],
      desc: '攻击击杀随从并造成过量伤害时，己方抽一张牌。',
      visual: 'overkill-crest'
    }
  });

  const KEYWORD_ALIAS_MAP = {};
  Object.values(KEYWORD_REGISTRY).forEach(def => {
    KEYWORD_ALIAS_MAP[def.id] = def.id;
    def.aliases.forEach(a => { KEYWORD_ALIAS_MAP[String(a).toLowerCase().trim()] = def.id; });
  });

  function resolveKeyword(raw) {
    if (!raw) return null;
    const key = String(raw).toLowerCase().trim();
    return KEYWORD_ALIAS_MAP[key] || null;
  }

  const KEYWORDS = new Set(Object.keys(KEYWORD_REGISTRY));
  const KEYWORD_LABELS = Object.freeze(
    Object.fromEntries(Object.values(KEYWORD_REGISTRY).map(d => [d.id, d.label]))
  );
  const KEYWORD_DESCS = Object.freeze(
    Object.fromEntries(Object.values(KEYWORD_REGISTRY).map(d => [d.id, d.desc]))
  );

  // === WORLD-NATIVE TRIBE REGISTRY (12 ALDEVIA RACES — PLUG-AND-PLAY EN/ZH) ===
  const TRIBE_REGISTRY = Object.freeze({
    human: { id: 'human', label: '人族', aliases: ['human', '人族', '人类', '王室', '骑士'] },
    demon: { id: 'demon', label: '炎魔', aliases: ['demon', '炎魔', '恶魔', '魔族', '阿斯摩德'] },
    windhorn: { id: 'windhorn', label: '风角族', aliases: ['windhorn', '风角族', '风角', '风刃族', 'pirate', '海盗'] },
    tidefolk: { id: 'tidefolk', label: '潮灵', aliases: ['tidefolk', '潮灵', '海族', '鱼人', 'murloc', 'naga', '娜迦'] },
    slime: { id: 'slime', label: '史莱姆', aliases: ['slime', '史莱姆', '软泥'] },
    spore: { id: 'spore', label: '月菌灵', aliases: ['spore', '月菌灵', '月菌', '孢子', '梦灵'] },
    dragon: { id: 'dragon', label: '巨龙', aliases: ['dragon', '龙', '巨龙', '雏龙', '烬龙'] },
    beast: { id: 'beast', label: '异兽', aliases: ['beast', '异兽', '野兽', '猎伴', '云鲸'] },
    construct: { id: 'construct', label: '构装', aliases: ['construct', '构装', '机械', 'mech', '发条', '石像', '魔像'] },
    undead: { id: 'undead', label: '骸灵', aliases: ['undead', '骸灵', '亡灵', '骸骨', '幽灵'] },
    elemental: { id: 'elemental', label: '元素', aliases: ['elemental', '元素', '水元素', '火元素', '晶灵'] },
    all: { id: 'all', label: '双生全族', aliases: ['all', '双生全族', '融合怪', '全种族', '全部'] }
  });

  // === COMPOSABLE UNIVERSAL TRIGGER MATRIX (SUBJECT × EVENT) ===
  const TRIGGER_SUBJECT_ALIASES = Object.freeze({
    self: 'self', '该随从': 'self', '自身': 'self', '自己': 'self', '本随从': 'self',
    any_unit: 'any_unit', '任意单位': 'any_unit', '任意随从': 'any_unit', '场上任意单位': 'any_unit', '所有随从': 'any_unit',
    any_character: 'any_character', '任意角色': 'any_character', '所有角色': 'any_character',
    friendly_minion: 'friendly_minion', '我方随从': 'friendly_minion', '友方随从': 'friendly_minion',
    enemy_minion: 'enemy_minion', '敌方随从': 'enemy_minion',
    friendly_hero: 'friendly_hero', '我方英雄': 'friendly_hero', '己方英雄': 'friendly_hero', '我方': 'friendly_hero',
    enemy_hero: 'enemy_hero', '敌方英雄': 'enemy_hero', '敌方': 'enemy_hero',
    any_hero: 'any_hero', '任意英雄': 'any_hero'
  });
  const TRIGGER_EVENT_ALIASES = Object.freeze({
    damaged: 'damaged', '受伤': 'damaged', '受击': 'damaged', '受到伤害': 'damaged', '被攻击受伤': 'damaged',
    healed: 'healed', '治疗': 'healed', '被治疗': 'healed', '受到治疗': 'healed', '回复': 'healed',
    overhealed: 'overhealed', '过量治疗': 'overhealed', '治疗过量': 'overhealed',
    attack: 'attack', '攻击': 'attack', '主动攻击': 'attack', '攻击时': 'attack',
    attacked: 'attacked', '被攻击': 'attacked', '受攻击': 'attacked',
    summon: 'summon', '召唤': 'summon', '登场': 'summon', '召唤时': 'summon',
    death: 'death', '死亡': 'death', '阵亡': 'death', '死亡时': 'death',
    kill: 'kill', '消灭': 'kill', '击杀': 'kill', '消灭随从': 'kill',
    play_card: 'play_card', '使用卡牌': 'play_card', '打出卡牌': 'play_card', '出牌': 'play_card',
    cast_spell: 'cast_spell', '释放法术': 'cast_spell', '施放法术': 'cast_spell',
    battlecry: 'battlecry', '触发战吼': 'battlecry', '战吼': 'battlecry',
    deathrattle: 'deathrattle', '触发亡语': 'deathrattle', '亡语': 'deathrattle',
    turn_start: 'turn_start', '回合开始': 'turn_start', '回合开始时': 'turn_start',
    turn_end: 'turn_end', '回合结束': 'turn_end', '回合结束时': 'turn_end',
    discard: 'discard', '弃牌': 'discard', '被弃': 'discard'
  });
  function normalizeTriggers(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    for (const item of rawList.slice(0, 6)) {
      if (!item || typeof item !== 'object') continue;
      const subject = TRIGGER_SUBJECT_ALIASES[String(item.subject || item.who || 'self').trim()] || '';
      const event = TRIGGER_EVENT_ALIASES[String(item.event || item.when || '').trim()] || '';
      const rawEff = item.effect || item.action;
      if (!subject || !event || !rawEff) continue;
      try {
        out.push({ subject, event, effect: normalizeEffect(rawEff) });
      } catch (_e) { /* skip malformed trigger safely */ }
    }
    return out;
  }
  const TRIBE_ALIAS_MAP = {};
  Object.values(TRIBE_REGISTRY).forEach(t => {
    TRIBE_ALIAS_MAP[t.id] = t.id;
    t.aliases.forEach(a => { TRIBE_ALIAS_MAP[String(a).toLowerCase().trim()] = t.id; });
  });
  function resolveTribe(raw) {
    if (!raw) return '';
    return TRIBE_ALIAS_MAP[String(raw).toLowerCase().trim()] || '';
  }
  const TRIBE_LABELS = Object.freeze(Object.fromEntries(Object.values(TRIBE_REGISTRY).map(t => [t.id, t.label])));

  // === MODULAR SPELL SCHOOL REGISTRY (8 PLUG-AND-PLAY EN/ZH SPELL SCHOOLS) ===
  const SPELL_SCHOOL_REGISTRY = Object.freeze({
    fire: { id: 'fire', label: '火焰', aliases: ['fire', '火焰', '爆炎', '熔岩'] },
    frost: { id: 'frost', label: '冰霜', aliases: ['frost', '冰霜', '寒冰', '冻结'] },
    holy: { id: 'holy', label: '圣光', aliases: ['holy', '圣光', '神圣', '治愈'] },
    shadow: { id: 'shadow', label: '暗影', aliases: ['shadow', '暗影', '虚空', '诅咒'] },
    arcane: { id: 'arcane', label: '奥术', aliases: ['arcane', '奥术', '时空', '秘法'] },
    nature: { id: 'nature', label: '自然', aliases: ['nature', '自然', '潮汐', '孢子'] },
    fel: { id: 'fel', label: '邪能', aliases: ['fel', '邪能', '赤渊', '血月'] },
    oath: { id: 'oath', label: '誓约', aliases: ['oath', '誓约', '双冠', '战旗'] }
  });
  const SPELL_SCHOOL_ALIAS_MAP = {};
  Object.values(SPELL_SCHOOL_REGISTRY).forEach(s => {
    SPELL_SCHOOL_ALIAS_MAP[s.id] = s.id;
    s.aliases.forEach(a => { SPELL_SCHOOL_ALIAS_MAP[String(a).toLowerCase().trim()] = s.id; });
  });
  function resolveSpellSchool(raw) {
    if (!raw) return '';
    return SPELL_SCHOOL_ALIAS_MAP[String(raw).toLowerCase().trim()] || '';
  }
  const SPELL_SCHOOL_LABELS = Object.freeze(Object.fromEntries(Object.values(SPELL_SCHOOL_REGISTRY).map(s => [s.id, s.label])));

  // === 20 HEARTHSTONE ADVENTURE MODE BOSS RULES REGISTRY ===
  const BOSS_RULE_REGISTRY = Object.freeze({
    turn_damage: { id: 'turn_damage', name: '压制打击', desc: '敌方每回合开始对我方英雄造成固定伤害。' },
    turn_armor: { id: 'turn_armor', name: '铁壁整备', desc: '敌方每回合开始获得护甲。' },
    turn_summon: { id: 'turn_summon', name: '援军号角', desc: '敌方每回合开始召唤一名随从助战。' },
    low_health_buff: { id: 'low_health_buff', name: '绝境狂怒', desc: '敌方半血以下时，全场敌方随从永久获得攻血强化。' },
    patchwerk_hateful: { id: 'patchwerk_hateful', name: '帕奇维克·仇恨打击', desc: '敌方每回合开始消灭一名随机我方随从（无随从时对我方英雄打3）。' },
    loatheb_spores: { id: 'loatheb_spores', name: '洛欧塞布·孢子封锁', desc: '敌方每回合开始使我方下回合所有法术法力消耗+1。' },
    baron_double_dr: { id: 'baron_double_dr', name: '瑞文戴尔·双重亡语', desc: '敌方所有随从的亡语效果均触发两次！' },
    kelthuzad_resurrect: { id: 'kelthuzad_resurrect', name: '克尔苏加德·冰封复生', desc: '敌方每回合结束时，复活一名本局阵亡的敌方随从。' },
    nefarian_spell_steal: { id: 'nefarian_spell_steal', name: '奈法利安·真龙窃法', desc: '敌方每回合开始从我方牌库窃取一张法术的复制。' },
    ragnaros_fireball: { id: 'ragnaros_fireball', name: '拉格纳罗斯·死吧虫子', desc: '敌方每回合结束时，随机对一个我方角色造成4点火焰伤害！' },
    emperor_cost_cut: { id: 'emperor_cost_cut', name: '索瑞森·炉心压费', desc: '敌方每回合结束时，敌方手牌法力值消耗永久减少(1)点。' },
    lichking_frostmourne: { id: 'lichking_frostmourne', name: '巫妖王·霜之哀伤', desc: '敌方生命降至半血以下时，装备3/3吸血霜剑并召唤两名2/3嘲讽护卫！' },
    azari_burn_deck: { id: 'azari_burn_deck', name: '阿扎里·吞噬牌库', desc: '敌方每回合开始直接焚毁我方牌库顶1张牌！' },
    togwaggle_treasure: { id: 'togwaggle_treasure', name: '托瓦格尔·狗头人劫宝', desc: '每2个敌方回合，随机强化一名敌方随从+2/+2并赋予圣盾！' },
    darkness_candles: { id: 'darkness_candles', name: '黑暗之主·熄灭烛火', desc: '敌方每回合开始使随机一名敌方随从获得潜行与+1/+1。' },
    hagatha_spell_echo: { id: 'hagatha_spell_echo', name: '哈加莎·女巫回响', desc: '敌方每打出一张随从，随机从牌库补获一张法术复制。' },
    shudder_double_bc: { id: 'shudder_double_bc', name: '沙德沃克·双重战吼', desc: '敌方所有随从的战吼效果均触发两次！' },
    plague_lord_curse: { id: 'plague_lord_curse', name: '灾祸领主·沙海疫病', desc: '每2个敌方回合，向我方牌库洗入1张【永夜疫病】！' },
    chess_auto_fire: { id: 'chess_auto_fire', name: '卡拉赞象棋·阵线齐射', desc: '敌方每回合结束时，敌方每有一名存活随从便对随机我方目标造成1点伤害！' },
    khadgar_double_summon: { id: 'khadgar_double_summon', name: '达拉然劫案·双倍镜像', desc: '敌方每回合首次打出随从时，额外召唤一个1/1镜像复制！' },
    no_draw_mode: { id: 'no_draw_mode', name: '静水垂钓·无牌自钓', desc: '敌方开局0手牌且回合开始不抽牌，完全依靠英雄技能从随机牌库直接拉怪上场！' },
    vustrasz_chests: { id: 'vustrasz_chests', name: '圣泉宝库·贪婪吐息', desc: '敌方开局自带3座0/8黄金宝箱；每缺少1座宝箱，敌方每回合初对所有我方角色额外造成1点伤害！' },
    lichking_phase7: { id: 'lichking_phase7', name: '永冬冰封·霜剑免疫', desc: '半血或第7回合拔出霜之哀伤并召唤3名2/6冰魂，冰魂全灭前敌方英雄绝对免疫！' },
    xatma_first_reborn: { id: 'xatma_first_reborn', name: '百骸安魂·首死复生', desc: '双方每回合第一个阵亡的随从自动获得【复生】！' },
    magic_mirror: { id: 'magic_mirror', name: '梦境魔镜·1/1倒影', desc: '我方每打出一张随从，敌方立刻在场上免费召唤一个1/1同名镜像！' },
    geddon_mana_burn: { id: 'geddon_mana_burn', name: '熔火戒律·余法灼烧', desc: '我方回合结束时若留有未消耗的法力水晶，我方英雄受到3点烈焰灼烧伤害！' },
    xol_beams: { id: 'xol_beams', name: '无界凝视·星穹射线', desc: '敌方每回合结束随机获得一张针对随从的强力【星穹射线】法术！' },
    odin_boss_aura: { id: 'odin_boss_aura', name: '无旗铁壁·护甲化刃', desc: '敌方每回合初+2护甲，且本局敌方获得护甲时转化为英雄攻击力！' }
  });

  // === CHINESE ALIASES FOR AI-GENERATED EFFECTS & TARGETS ===
  const OP_ALIASES = Object.freeze({
    '伤害': 'damage', '造成伤害': 'damage', '打': 'damage',
    '治疗': 'heal', '回复': 'heal', '回血': 'heal', '恢复': 'heal',
    '护甲': 'armor', '叠甲': 'armor', '获得护甲': 'armor',
    '抽牌': 'draw', '抽卡': 'draw',
    '强化': 'buff', '增益': 'buff', 'buff': 'buff',
    '消灭': 'destroy', '摧毁': 'destroy', '斩杀': 'destroy',
    '沉默': 'silence', '精控': 'mind_control', '控制': 'mind_control',
    '回手': 'bounce', '闷棍': 'bounce',
    '召唤': 'summon', '冻结': 'freeze_all_enemies', '弃牌': 'discard',
    '发现': 'discover_from', '跳费': 'gain_max_mana', '法力': 'gain_mana',
    '法强': 'buff_spell_damage', '额外效果': 'gain_random_bonus_keyword',
    '赋予亡语': 'grant_deathrattle', '随机分伤': 'random_split_damage'
  });
  const TARGET_ALIASES = Object.freeze({
    '自选': 'choose', '自选目标': 'choose', '指定': 'choose', '单体': 'choose',
    '敌方随从': 'enemy_minion', '一个敌方随从': 'enemy_minion',
    '友方随从': 'friendly_minion', '一个友方随从': 'friendly_minion',
    '任意随从': 'any_minion', '一个随从': 'any_minion',
    '任意角色': 'any_character', '一个角色': 'any_character',
    '敌方角色': 'enemy_character', '一个敌人': 'enemy_character',
    '敌方英雄': 'enemy_hero', '己方英雄': 'self_hero', '自身': 'self', '自己': 'self',
    '全体敌方随从': 'all_enemy_minions',
    '所有敌人': 'all_enemies', '全体敌人': 'all_enemies',
    '所有随从': 'all_minions', '全场随从': 'all_minions',
    '所有角色': 'all_characters', '全场角色': 'all_characters',
    '全体友方随从': 'all_friendly_minions',
    '随机敌人': 'random_enemy', '随机敌方随从': 'random_enemy_minion',
    '随机友方随从': 'random_friendly_minion'
  });

  const OPS = new Set([
    'damage', 'heal', 'armor', 'draw', 'gain_mana', 'gain_max_mana', 'summon', 'buff',
    'destroy', 'silence', 'mind_control', 'bounce', 'grant_deathrattle',
    'discard', 'swap_hands', 'swap_decks', 'discover_from', 'add_card',
    'buff_spell_damage', 'chaos_cast',
    'reno_full_heal', 'zephrys_wish', 'edwin_combo', 'shudderwock_replay',
    'nzoth_resurrect', 'guldan_resurrect', 'denathrius_burst', 'set_hero_hp',
    'destroy_taunt', 'deathwing_wipe', 'eat_enemy_minion', 'theotar_swap',
    'spell_cost_mod', 'thaurissan_discount', 'extra_turn', 'myra_draw_all',
    'cthun_buff', 'cthun_burst', 'ysera_dream', 'vargoth_recast',
    'summon_from_hand', 'equip_weapon_id', 'chance_draw', 'summon_for_enemy',
    'discount_hand_spells', 'volcano_mark_all', 'fatigue_self', 'roland_three_coins',
    'myra_refill_discount', 'gain_random_bonus_keyword', 'prince_rally_cecilia', 'feine_prince_nova', 'strip_keyword',
    'random_split_damage', 'shuffle_into_deck', 'open_endless_portal', 'odin_aura',
    'sif_spell_power', 'wheel_of_death', 'symphony_of_sins', 'barrel_execute',
    'eliza_aura', 'buff_unattacked', 'pozzik_give', 'pozzik_pull',
    'hand_buff_minion', 'swap_minion_stats', 'marin_treasure', 'cheese_summon',
    'freeze_all_enemies', 'summon_random_legendaries', 'draw_and_discount', 'draw_and_copy',
    'destroy_void_spawns', 'silence_and_freeze'
  ]);
  const CLASS_ALIASES = Object.freeze({
    royal: 'royal', warrior: 'royal', paladin: 'royal', priest: 'royal',
    asmodeus: 'asmodeus', mage: 'asmodeus', warlock: 'asmodeus', rogue: 'asmodeus',
    tide: 'tide', druid: 'tide', shaman: 'tide',
    frontier: 'frontier', hunter: 'frontier', neutral: 'frontier',
    bond: 'bond'
  });
  const BOND_HERO_POWERS = Object.freeze({
    '敌对未婚夫妻': { level: 1, name: '誓火·戒备微芒', cost: 2, damage: 1, armor: 0, heal: 0, draw: 0, desc: '对一个敌方目标造成1点伤害。' },
    '被迫合作的同伴': { level: 2, name: '誓火·同频试探', cost: 2, damage: 1, armor: 2, heal: 0, draw: 0, desc: '对一个敌方目标造成1点伤害，获得2点护甲。' },
    '可信赖的朋友': { level: 3, name: '誓火·背靠背誓约', cost: 2, damage: 1, armor: 2, heal: 0, draw: 1, desc: '对一个敌方目标造成1点伤害，获得2点护甲并抽一张牌。' },
    '无法承认的心动': { level: 4, name: '誓火·炽焰共鸣', cost: 2, damage: 2, armor: 2, heal: 0, draw: 1, desc: '对一个敌方目标造成2点伤害，获得2点护甲并抽一张牌。' },
    '主动选择的爱情': { level: 5, name: '誓火·双冠同命', cost: 2, damage: 3, armor: 3, heal: 0, draw: 1, desc: '对一个敌方目标造成3点伤害，获得3点护甲并抽一张牌。' }
  });
  const MAX_TRIGGER_DEPTH = 48;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function clamp(value, min, max) { return Math.max(min, Math.min(max, Number(value) || 0)); }
  function assert(condition, message) { if (!condition) throw new Error(message); }

  function seeded(seed) {
    let state = 2166136261;
    for (const ch of String(seed || 'lr-hearth')) {
      state = Math.imul(state ^ ch.charCodeAt(0), 16777619);
    }
    return function () {
      state = (state + 0x6D2B79F5) | 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(items, random) {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function mapFaction(rawClass) {
    const key = String(rawClass || 'frontier').toLowerCase().trim();
    return CLASS_ALIASES[key] || 'frontier';
  }

  function normalizeEffect(effect) {
    const rawOp = effect && effect.op ? String(effect.op).trim() : '';
    const op = OP_ALIASES[rawOp] || rawOp;
    assert(effect && OPS.has(op), `不支持的效果类型: ${rawOp}`);
    const rawTgt = effect.target ? String(effect.target).trim() : '';
    const target = TARGET_ALIASES[rawTgt] || rawTgt || (op === 'damage' ? 'enemy_hero' : 'self_hero');
    const grantKws = Array.isArray(effect.grant_keywords)
      ? Array.from(new Set(effect.grant_keywords.map(resolveKeyword).filter(Boolean)))
      : [];
    return {
      op,
      target,
      source: effect.source ? String(effect.source) : '',
      value: clamp(effect.value, 0, 99),
      attack: clamp(effect.attack, -20, 20),
      health: clamp(effect.health, -20, 20),
      armor: clamp(effect.armor, 0, 40),
      draw: clamp(effect.draw, 0, 5),
      self_damage: clamp(effect.self_damage, 0, 20),
      heal_self: clamp(effect.heal_self, 0, 20),
      gain_mana: clamp(effect.gain_mana, 0, 5),
      random_enemy_dmg: clamp(effect.random_enemy_dmg, 0, 12),
      buff_random_friendly: clamp(effect.buff_random_friendly, 0, 6),
      enemy_heal: clamp(effect.enemy_heal, 0, 20),
      discard: clamp(effect.discard, 0, 5),
      card_id: effect.card_id ? String(effect.card_id) : '',
      faction: effect.faction ? String(effect.faction) : '',
      empty: Boolean(effect.empty),
      grant_keywords: grantKws,
      grant_effect: effect.grant_effect ? normalizeEffect(effect.grant_effect) : null
    };
  }

  function normalizeHeroPower(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const baseCost = clamp(raw.cost != null ? raw.cost : 2, 0, 10);
    return {
      level: clamp(raw.level || 5, 1, 10),
      name: String(raw.name || '誓火终式').slice(0, 24),
      cost: baseCost,
      baseCost,
      passive: Boolean(raw.passive),
      on_spell_cast_damage: clamp(raw.on_spell_cast_damage || 0, 0, 10),
      refresh_cost_to: raw.refresh_cost_to != null ? clamp(raw.refresh_cost_to, 0, 10) : null,
      gain_mana: clamp(raw.gain_mana || 0, 0, 5),
      apply_burn: clamp(raw.apply_burn || 0, 0, 10),
      damage: clamp(raw.damage || 0, 0, 15),
      armor: clamp(raw.armor || 0, 0, 15),
      heal: clamp(raw.heal || 0, 0, 15),
      draw: clamp(raw.draw || 0, 0, 4),
      gain_max_mana: clamp(raw.gain_max_mana || 0, 0, 3),
      kill_draw: clamp(raw.kill_draw || 0, 0, 3),
      kill_summon_id: raw.kill_summon_id ? String(raw.kill_summon_id) : '',
      lifesteal: Boolean(raw.lifesteal),
      freeze: Boolean(raw.freeze),
      summon_card_id: raw.summon_card_id ? String(raw.summon_card_id) : '',
      summon_count: clamp(raw.summon_count || 1, 1, 3),
      special: raw.special ? String(raw.special) : '',
      desc: String(raw.desc || '强化的英雄技能。').slice(0, 120)
    };
  }

  function normalizeCard(raw) {
    assert(raw && /^[a-z0-9_-]{1,64}$/i.test(raw.id), `卡牌ID非法: ${raw && raw.id}`);
    const type = ['spell', 'weapon', 'hero'].includes(raw.type) ? raw.type : 'minion';
    const faction = mapFaction(raw.faction || raw.class);
    const resolvedKws = Array.from(new Set(
      (raw.keywords || []).map(resolveKeyword).filter(Boolean)
    ));
    const spellDmg = clamp(raw.spell_damage != null ? raw.spell_damage : (resolvedKws.includes('spell_damage') ? 1 : 0), 0, 15);
    if (spellDmg > 0 && !resolvedKws.includes('spell_damage')) resolvedKws.push('spell_damage');
    const card = {
      id: String(raw.id),
      name: String(raw.name || raw.id).slice(0, 40),
      text: String(raw.text || '').slice(0, 200),
      flavor: String(raw.flavor || '').slice(0, 160),
      art: raw.art ? String(raw.art).slice(0, 260) : '',
      archetype: raw.archetype ? String(raw.archetype).slice(0, 64) : '',
      pool: raw.pool === 'universal' ? 'universal' : 'regional',
      token: Boolean(raw.token),
      start_of_game: raw.start_of_game ? String(raw.start_of_game) : '',
      aura: raw.aura ? String(raw.aura) : '',
      refresh_hero_power: Boolean(raw.refresh_hero_power),
      on_kill_bounce_free: Boolean(raw.on_kill_bounce_free),
      cast_when_drawn: Boolean(raw.cast_when_drawn),
      dynamic_cost: raw.dynamic_cost ? String(raw.dynamic_cost) : '',
      equip_weapon: raw.equip_weapon ? String(raw.equip_weapon) : '',
      faction,
      class: faction,
      tribe: resolveTribe(raw.tribe || raw.race),
      spell_school: type === 'spell' ? resolveSpellSchool(raw.spell_school || raw.school) : '',
      rarity: ['common', 'rare', 'epic', 'legendary'].includes(raw.rarity) ? raw.rarity : 'common',
      chapter: clamp(raw.chapter || 1, 1, 8),
      type,
      cost: clamp(raw.cost, 0, 20),
      attack: (type === 'minion' || type === 'weapon') ? clamp(raw.attack, 0, 30) : 0,
      health: type === 'minion' ? clamp(raw.health, 1, 30) : 0,
      durability: type === 'weapon' ? clamp(raw.durability || raw.health || 2, 1, 20) : 0,
      armor: type === 'hero' ? clamp(raw.armor != null ? raw.armor : 5, 0, 30) : 0,
      max_mana_cap: type === 'hero' && raw.max_mana_cap ? clamp(raw.max_mana_cap, 10, 20) : 0,
      hero_power: type === 'hero' ? normalizeHeroPower(raw.hero_power) : null,
      spell_damage: spellDmg,
      keywords: resolvedKws,
      battlecry: raw.battlecry ? normalizeEffect(raw.battlecry) : null,
      deathrattle: raw.deathrattle ? normalizeEffect(raw.deathrattle) : null,
      on_attack: raw.on_attack ? normalizeEffect(raw.on_attack) : null,
      on_turn_start: raw.on_turn_start ? normalizeEffect(raw.on_turn_start) : null,
      on_turn_end: raw.on_turn_end ? normalizeEffect(raw.on_turn_end) : null,
      on_spell_cast: raw.on_spell_cast ? normalizeEffect(raw.on_spell_cast) : null,
      on_minion_summon: raw.on_minion_summon ? normalizeEffect(raw.on_minion_summon) : null,
      on_damage_taken: raw.on_damage_taken ? normalizeEffect(raw.on_damage_taken) : null,
      on_hero_damage: raw.on_hero_damage ? normalizeEffect(raw.on_hero_damage) : null,
      on_discard: raw.on_discard ? normalizeEffect(raw.on_discard) : null,
      triggers: normalizeTriggers(raw.triggers),
      tokens: Array.isArray(raw.tokens) ? raw.tokens : [],
      extra_spell_effects: [],
      spell: raw.spell ? normalizeEffect(raw.spell) : (type === 'spell' && raw.effect ? normalizeEffect(raw.effect) : null)
    };
    // Support spells whose effects are authored in triggers:[{event:'cast_spell', effect:{...}}, ...]
    if (type === 'spell' && Array.isArray(card.triggers) && card.triggers.length) {
      const castEffects = card.triggers.filter(tr => tr && tr.event === 'cast_spell' && tr.effect).map(tr => tr.effect);
      if (castEffects.length) {
        if (!card.spell) {
          card.spell = castEffects[0];
          card.extra_spell_effects = castEffects.slice(1);
        } else {
          card.extra_spell_effects = castEffects;
        }
      }
    }
    // Bridge weapon triggers (ONLY subject==='self', and remove promoted ones so they never double-fire or mis-fire)
    if (type === 'weapon' && Array.isArray(card.triggers) && card.triggers.length) {
      const keptTriggers = [];
      card.triggers.forEach(tr => {
        if (!tr || !tr.effect) return;
        const isSelf = !tr.subject || tr.subject === 'self';
        if (isSelf && !card.on_attack && tr.event === 'attack') card.on_attack = tr.effect;
        else if (isSelf && !card.on_turn_start && tr.event === 'turn_start') card.on_turn_start = tr.effect;
        else if (isSelf && !card.on_turn_end && tr.event === 'turn_end') card.on_turn_end = tr.effect;
        else if (isSelf && !card.deathrattle && (tr.event === 'death' || tr.event === 'deathrattle')) card.deathrattle = tr.effect;
        else keptTriggers.push(tr);
      });
      card.triggers = keptTriggers;
    }
    assert(type !== 'spell' || card.spell, `法术必须有spell效果: ${card.id}`);
    return card;
  }

  // === 8-REGION ARCHETYPE PROFILES (CHAPTER 1-8 SIGNATURE PLAYSTYLES) ===
  const CHAPTER_ARCHETYPES = Object.freeze({
    1: { name: '均衡基础·铺场守阵', spell_ratio: 0.24, curve: { '1': 5, '2': 7, '3': 6, '4': 5, '5': 4, '6': 2, '7': 1 }, match: c => c.cost <= 3 || (c.keywords && c.keywords.includes('taunt')) || (c.battlecry && c.battlecry.op === 'summon') },
    2: { name: '战吼连携·奇运赌局', spell_ratio: 0.25, curve: { '1': 3, '2': 6, '3': 6, '4': 6, '5': 4, '6': 3, '7': 2 }, match: c => Boolean(c.battlecry) || c.type === 'weapon' || (c.keywords && c.keywords.includes('freeze')) },
    3: { name: '亡语复生·战阵Buff', spell_ratio: 0.24, curve: { '1': 3, '2': 6, '3': 6, '4': 6, '5': 4, '6': 3, '7': 2 }, match: c => Boolean(c.deathrattle) || (c.keywords && (c.keywords.includes('reborn') || c.keywords.includes('taunt'))) || (c.battlecry && c.battlecry.op === 'buff') || (c.spell && c.spell.op === 'buff') },
    4: { name: '烈焰快攻·自伤超杀', spell_ratio: 0.28, curve: { '1': 6, '2': 8, '3': 6, '4': 5, '5': 3, '6': 1, '7': 1 }, match: c => c.cost <= 4 && (c.attack >= c.health || (c.keywords && (c.keywords.includes('rush') || c.keywords.includes('charge') || c.keywords.includes('overkill'))) || (c.battlecry && c.battlecry.self_damage > 0)) },
    5: { name: '暗影法术·吸血武器', spell_ratio: 0.36, curve: { '1': 3, '2': 6, '3': 6, '4': 5, '5': 4, '6': 3, '7': 3 }, match: c => c.type === 'spell' || c.type === 'weapon' || (c.keywords && (c.keywords.includes('lifesteal') || c.keywords.includes('poisonous'))) },
    6: { name: '自然跳费·铺场续航', spell_ratio: 0.28, curve: { '1': 2, '2': 5, '3': 5, '4': 5, '5': 5, '6': 4, '7': 4 }, match: c => (c.battlecry && (c.battlecry.op === 'gain_max_mana' || c.battlecry.op === 'summon' || c.battlecry.op === 'heal')) || (c.spell && (c.spell.op === 'gain_max_mana' || c.spell.op === 'summon' || c.spell.op === 'heal' || c.spell.op === 'armor')) || c.cost >= 6 },
    7: { name: '奥术法强·时空奇迹', spell_ratio: 0.42, curve: { '1': 3, '2': 6, '3': 6, '4': 5, '5': 4, '6': 3, '7': 3 }, match: c => c.type === 'spell' || c.spell_damage > 0 || (c.keywords && c.keywords.includes('spell_damage')) || Boolean(c.deathrattle) },
    8: { name: '后期大核·誓约终结', spell_ratio: 0.28, curve: { '1': 2, '2': 4, '3': 4, '4': 5, '5': 5, '6': 4, '7': 6 }, match: c => c.cost >= 6 || c.rarity === 'legendary' || c.faction === 'bond' || (c.keywords && c.keywords.includes('taunt')) }
  });

  function sampleDeckFromCatalog(catalogList, recipe, battleId, specialIds, tier) {
    const rng = seeded(`${battleId || 'deck'}:sample`);
    let chapterHint = Number(recipe && recipe.chapter) || 0;
    if (!chapterHint && Array.isArray(recipe && recipe.chapters) && recipe.chapters.length) chapterHint = Number(recipe.chapters[0]) || 0;
    if (!chapterHint && battleId) {
      const mCh = String(battleId).match(/ch([1-8])/i);
      const mLoc = String(battleId).match(/L0?(\d{2})/i);
      if (mCh) chapterHint = Number(mCh[1]);
      else if (mLoc) chapterHint = Math.max(1, Math.min(8, Math.ceil(Number(mLoc[1]) / 9)));
    }
    const archProfile = CHAPTER_ARCHETYPES[chapterHint] || null;
    const spellRatio = Math.max(0, Math.min(0.7, Number(recipe && recipe.spell_ratio != null ? recipe.spell_ratio : (archProfile ? archProfile.spell_ratio : 0.28))));
    const collectible = catalogList.filter(c => !c.token);
    const byId = Object.fromEntries(catalogList.map(c => [c.id, c]));

    // Origin / Faction filter (pureborn = 100% single faction, half-blood = 2 factions, wanderer = all!)
    const factionZh = { '王冠': 'royal', '人族': 'royal', '炎盟': 'asmodeus', '魔族': 'asmodeus', '炎魔': 'asmodeus', '潮汐': 'tide', '潮灵': 'tide', '行旅': 'frontier', '游侠': 'frontier', '誓约': 'bond', '全部': 'all', '全大陆': 'all' };
    const normFac = raw => {
      const s = String(raw || '').trim();
      if (s === 'all' || factionZh[s] === 'all') return 'all';
      return mapFaction(factionZh[s] || s);
    };
    let factionWeights = null;
    const rawFacs = recipe && (recipe.factions || recipe.origin_factions);
    if (Array.isArray(rawFacs) && rawFacs.length) {
      const mapped = rawFacs.map(normFac);
      if (!mapped.includes('all')) {
        factionWeights = Object.fromEntries(mapped.map(f => [f, 1]));
      }
    } else if (rawFacs && typeof rawFacs === 'object') {
      const entries = Object.entries(rawFacs).map(([k, v]) => [normFac(k), Math.max(0, Number(v) || 0)]).filter(([k, v]) => k !== 'all' && v > 0);
      if (entries.length) factionWeights = Object.fromEntries(entries);
    } else if (recipe && (recipe.faction || recipe.class)) {
      const single = normFac(recipe.faction || recipe.class);
      if (single !== 'all') {
        factionWeights = single === 'frontier'
          ? { frontier: 6, royal: 1, asmodeus: 1, tide: 1 }
          : { [single]: 1 };
      }
    }

    // Exclude player-only starter & bond cards from random enemy decks unless explicitly requested!
    const allowBond = Boolean(factionWeights && factionWeights.bond);
    const enemyPoolBase = collectible.filter(c => {
      if (!allowBond && (c.faction === 'bond' || String(c.id || '').startsWith('starter_') || String(c.id || '').startsWith('init_'))) return false;
      return true;
    });

    // Optional regional chapter filter + progressive chapter cap so early-chapter enemies never pull Ch7-8 endgame monsters!
    const allowedChapters = (recipe && Array.isArray(recipe.chapters) && recipe.chapters.length)
      ? new Set(recipe.chapters.map(Number).filter(n => n >= 1 && n <= 8))
      : null;
    const maxAllowedChapter = allowedChapters
      ? Math.max(...allowedChapters)
      : (chapterHint > 0 && tier !== 'boss' ? Math.min(8, chapterHint + 1) : 8);

    const inOriginPool = c => {
      if (factionWeights && !factionWeights[c.faction]) return false;
      const cardCh = Number(c.chapter || 1);
      if (allowedChapters) return allowedChapters.has(cardCh);
      if (cardCh > maxAllowedChapter) return false;
      return true;
    };
    const originPool = enemyPoolBase.filter(inOriginPool);
    const factionOnlyPool = factionWeights
      ? enemyPoolBase.filter(c => Boolean(factionWeights[c.faction]) && Number(c.chapter || 1) <= maxAllowedChapter)
      : enemyPoolBase.filter(c => Number(c.chapter || 1) <= maxAllowedChapter);
    const fallbackPool = originPool.length >= 10 ? originPool : (factionOnlyPool.length >= 10 ? factionOnlyPool : enemyPoolBase);

    // Weighted faction picker (when half-blood/multi-faction weights are provided)
    const facKeys = factionWeights ? Object.keys(factionWeights) : null;
    const facSum = facKeys ? facKeys.reduce((s, k) => s + factionWeights[k], 0) : 0;
    const pickTargetFaction = () => {
      if (!facKeys || facKeys.length <= 1 || facSum <= 0) return null;
      let r = rng() * facSum;
      for (const k of facKeys) {
        r -= factionWeights[k];
        if (r <= 0) return k;
      }
      return facKeys[0];
    };

    // Strict Legendary bounds by enemy tier & chapter progression (prevents Ch1/Ch2 raid-boss floods!):
    const defaultMaxLeg = chapterHint === 1
      ? (tier === 'normal' ? 0 : (tier === 'elite' ? 1 : 2))
      : chapterHint === 2
        ? (tier === 'normal' ? 1 : (tier === 'elite' ? 2 : 3))
        : (tier === 'normal' ? 2 : (tier === 'elite' ? 5 : 15));
    let maxLegendaries = (recipe && recipe.max_legendaries != null && Number.isFinite(Number(recipe.max_legendaries)))
      ? clamp(Number(recipe.max_legendaries), 0, defaultMaxLeg)
      : defaultMaxLeg;
    const explicitZeroLeg = Boolean(
      recipe && recipe.rarity_weights && recipe.rarity_weights.legendary != null && Number(recipe.rarity_weights.legendary) === 0
    );
    const explicitLowLeg = Boolean(
      explicitZeroLeg || maxLegendaries < 5 || (recipe && recipe.max_legendaries != null && Number(recipe.max_legendaries) < 5)
    );
    const minLegendaries = (tier === 'boss' && !explicitLowLeg && (!chapterHint || chapterHint >= 3))
      ? Math.min(maxLegendaries, clamp((recipe && recipe.min_legendaries) || 5, 5, 15))
      : 0;

    const out = [];
    const counts = {};
    let legCount = 0;
    const addCard = c => {
      if (!c || out.length >= 30) return false;
      if (c.rarity === 'legendary' && legCount >= maxLegendaries) return false;
      const limit = c.rarity === 'legendary' ? 1 : 2;
      if ((counts[c.id] || 0) >= limit) return false;
      out.push(c.id);
      counts[c.id] = (counts[c.id] || 0) + 1;
      if (c.rarity === 'legendary') legCount += 1;
      return true;
    };

    // Add featured / special cards first (respecting legendary cap for normal/elite)
    (specialIds || []).slice(0, 12).forEach(id => {
      if (byId[id]) addCard(byId[id]);
    });
    if (explicitZeroLeg) maxLegendaries = Math.min(maxLegendaries, legCount);

    // Guarantee Boss minimum Legendaries (>= 5) from origin pool first!
    if (minLegendaries > 0 && legCount < minLegendaries) {
      const legPool = shuffle(fallbackPool.filter(c => c.rarity === 'legendary' && !counts[c.id]), rng);
      for (const lc of legPool) {
        if (legCount >= minLegendaries || out.length >= 30) break;
        addCard(lc);
      }
      if (legCount < minLegendaries) {
        const extraLegs = shuffle(collectible.filter(c => c.rarity === 'legendary' && !counts[c.id] && (!factionWeights || factionWeights[c.faction])), rng);
        for (const lc of extraLegs) {
          if (legCount >= minLegendaries || out.length >= 30) break;
          addCard(lc);
        }
      }
    }

    // Normalize rarity_weights (supports EN/ZH keys & either 0..1 ratios or 0..100 weights)
    const defaultRw = tier === 'boss'
      ? { common: 25, rare: 30, epic: 27, legendary: 18 }
      : tier === 'elite'
        ? { common: 45, rare: 30, epic: 18, legendary: 7 }
        : { common: 65, rare: 25, epic: 8, legendary: 2 };
    const rawRw = (recipe && (recipe.rarity_weights || recipe.rarity_ratio)) || null;
    const rw = {
      common: Math.max(0, Number((rawRw && (rawRw.common ?? rawRw['普通'])) ?? defaultRw.common) || 0),
      rare: Math.max(0, Number((rawRw && (rawRw.rare ?? rawRw['稀有'])) ?? defaultRw.rare) || 0),
      epic: Math.max(0, Number((rawRw && (rawRw.epic ?? rawRw['史诗'])) ?? defaultRw.epic) || 0),
      legendary: Math.max(0, Number((rawRw && (rawRw.legendary ?? rawRw['传说'])) ?? defaultRw.legendary) || 0)
    };
    const rollRarity = () => {
      const effLeg = legCount >= maxLegendaries ? 0 : rw.legendary;
      const sum = rw.common + rw.rare + rw.epic + effLeg || 100;
      const r = rng() * sum;
      if (r < rw.common) return 'common';
      if (r < rw.common + rw.rare) return 'rare';
      if (r < rw.common + rw.rare + rw.epic) return 'epic';
      return effLeg > 0 ? 'legendary' : 'epic';
    };

    // Normalize curve (supports exact counts OR 0..1 ratios OR range keys like "1-2", "5+")
    const rawCurve = (recipe && (recipe.curve || recipe.cost_ratio) && typeof (recipe.curve || recipe.cost_ratio) === 'object')
      ? (recipe.curve || recipe.cost_ratio)
      : (archProfile ? archProfile.curve : { '1': 4, '2': 6, '3': 6, '4': 5, '5': 4, '6': 3, '7': 2 });
    const vals = Object.values(rawCurve).map(v => Math.max(0, Number(v) || 0));
    const sumVals = vals.reduce((a, b) => a + b, 0);
    const isRatio = sumVals > 0 && sumVals <= 1.05;
    const remainingSlots = Math.max(0, 30 - out.length);
    const canCopy = c => (counts[c.id] || 0) < (c.rarity === 'legendary' ? 1 : 2) && (c.rarity !== 'legendary' || legCount < maxLegendaries);
    const matchCostKey = (c, key) => {
      const s = String(key).trim();
      const mRange = s.match(/^(\d+)\s*-\s*(\d+)$/);
      if (mRange) return c.cost >= Number(mRange[1]) && c.cost <= Number(mRange[2]);
      const mPlus = s.match(/^(\d+)\+$/);
      if (mPlus) return c.cost >= Number(mPlus[1]);
      const n = Number(s);
      return Number.isFinite(n) ? (n >= 7 ? c.cost >= 7 : c.cost === n) : true;
    };

    for (const [costKey, rawVal] of Object.entries(rawCurve)) {
      const count = isRatio
        ? Math.max(0, Math.round((Number(rawVal) / sumVals) * remainingSlots))
        : clamp(rawVal, 0, 15);
      for (let i = 0; i < count && out.length < 30; i += 1) {
        const currentSpells = out.filter(id => byId[id] && byId[id].type === 'spell').length;
        const wantSpell = (currentSpells / Math.max(1, out.length)) < spellRatio;
        const wantRarity = rollRarity();
        const wantFac = pickTargetFaction();
        const typeMatch = c => wantSpell ? c.type === 'spell' : (c.type === 'minion' || c.type === 'weapon');
        const facPool = wantFac ? fallbackPool.filter(c => c.faction === wantFac) : fallbackPool;
        const base = facPool.length ? facPool : fallbackPool;
        const wantArch = Boolean(archProfile && rng() < 0.62);
        let choices = wantArch ? base.filter(c => canCopy(c) && matchCostKey(c, costKey) && typeMatch(c) && c.rarity === wantRarity && archProfile.match(c)) : [];
        if (!choices.length && wantArch) choices = base.filter(c => canCopy(c) && matchCostKey(c, costKey) && archProfile.match(c));
        if (!choices.length) choices = base.filter(c => canCopy(c) && matchCostKey(c, costKey) && typeMatch(c) && c.rarity === wantRarity);
        if (!choices.length) choices = base.filter(c => canCopy(c) && matchCostKey(c, costKey) && typeMatch(c));
        if (!choices.length) choices = base.filter(c => canCopy(c) && matchCostKey(c, costKey));
        if (!choices.length) choices = base.filter(canCopy);
        if (!choices.length) choices = fallbackPool.filter(canCopy);
        if (!choices.length) choices = collectible.filter(canCopy);
        const picked = choices[Math.floor(rng() * choices.length)];
        if (picked) addCard(picked);
      }
    }
    while (out.length < 30) {
      const wantRarity = rollRarity();
      let choices = fallbackPool.filter(c => canCopy(c) && c.rarity === wantRarity);
      if (!choices.length) choices = fallbackPool.filter(canCopy);
      if (!choices.length) choices = collectible.filter(canCopy);
      const picked = choices[Math.floor(rng() * choices.length)] || collectible[0];
      if (!addCard(picked)) { out.push(picked.id); }
    }
    return out.slice(0, 30);
  }

  function defaultStarterDeck(catalogList) {
    const preferred = [
      'royal_scout', 'royal_scout',
      'royal_shieldbearer', 'royal_shieldbearer',
      'starter_mirsha_scout', 'starter_mirsha_scout',
      'starter_swift_riposte', 'starter_swift_riposte',
      'asmo_ember_blade', 'asmo_ember_blade',
      'royal_field_medic', 'royal_field_medic',
      'starter_feine_spark',
      'starter_star_chart', 'starter_star_chart',
      'royal_pike_line', 'royal_pike_line',
      'asmo_flame_bolt', 'asmo_flame_bolt',
      'starter_prince_oath',
      'starter_cecilia_vanguard', 'starter_cecilia_vanguard',
      'asmo_sky_raider', 'asmo_sky_raider',
      'bond_twin_flame',
      'royal_snow_warden', 'royal_snow_warden',
      'bond_mirsha_brew',
      'royal_broken_banner_gunner',
      'asmo_contract_arbiter'
    ];
    const byId = new Set(catalogList.map(c => c.id));
    const valid = preferred.filter(id => byId.has(id));
    let idx = 0;
    while (valid.length < 30 && catalogList.length) {
      valid.push(catalogList[idx % catalogList.length].id);
      idx += 1;
    }
    return valid.slice(0, 30);
  }

  function sanitizeBattleConfig(raw, catalogList, bossPresets, randomSeed) {
    const base = raw && typeof raw === 'object' ? clone(raw) : {};
    const presetMap = bossPresets || (typeof globalThis !== 'undefined' && globalThis.LRBossPresets) || {};
    const presetKey = base.boss_preset || base.preset_id || '';
    const preset = presetKey && presetMap[presetKey] ? clone(presetMap[presetKey]) : null;
    if (preset) {
      base.boss_preset = presetKey;
      // Preset tier, HP, rules, featured cards & deck_recipe are authoritative so AI cannot inflate early bosses!
      base.tier = preset.tier || base.tier || 'elite';
      base.boss_rules = (Array.isArray(preset.boss_rules) && preset.boss_rules.length) ? preset.boss_rules : (base.boss_rules || []);
      const aiEnemy = base.enemy && typeof base.enemy === 'object' ? base.enemy : {};
      base.enemy = Object.assign({}, aiEnemy, preset.enemy || {});
      if (preset.enemy && preset.enemy.deck_recipe) {
        base.enemy.deck_recipe = clone(preset.enemy.deck_recipe);
        base.deck_recipe = clone(preset.enemy.deck_recipe);
      }
      if (!base.enemy.name && aiEnemy.name) base.enemy.name = aiEnemy.name;
    }
    const battleId = /^[a-z0-9_-]{1,64}$/i.test(base.battle_id || '')
      ? base.battle_id
      : 'lr-battle-' + Math.abs(String(base.battle_id || 'default').split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0));
    const rawTier = base.tier || (base.enemy && base.enemy.tier) || 'normal';
    const tier = ['normal', 'elite', 'boss'].includes(rawTier) ? rawTier : 'normal';
    const maxSpecial = tier === 'boss' ? 12 : tier === 'elite' ? 6 : 3;
    const maxRules = tier === 'boss' ? 2 : tier === 'elite' ? 1 : 0;
    const catalogMap = Object.fromEntries(catalogList.map(c => [c.id, c]));

    const specialCards = [];
    if (Array.isArray(base.special_cards)) {
      for (const rawSpecial of base.special_cards) {
        if (specialCards.length >= maxSpecial) break;
        try {
          const card = normalizeCard(rawSpecial);
          if (!catalogMap[card.id]) {
            catalogMap[card.id] = card;
            specialCards.push(card);
          }
        } catch (_err) {
          /* skip malformed AI card safely */
        }
      }
    }

    const allowedRules = new Set(Object.keys(BOSS_RULE_REGISTRY));
    const bossRules = Array.isArray(base.boss_rules)
      ? base.boss_rules.filter(r => r && allowedRules.has(r.type)).slice(0, maxRules)
      : [];

    const allCards = Object.values(catalogMap);
    const enemyRaw = base.enemy && typeof base.enemy === 'object' ? clone(base.enemy) : {};
    if (!enemyRaw.name && base.enemy_name) enemyRaw.name = base.enemy_name;
    if (!enemyRaw.title && base.enemy_title) enemyRaw.title = base.enemy_title;
    if (!enemyRaw.description && base.enemy_desc) enemyRaw.description = base.enemy_desc;
    if (!enemyRaw.max_health && (enemyRaw.hp || base.enemy_hp)) enemyRaw.max_health = enemyRaw.hp || base.enemy_hp;
    const mergedRecipe = Object.assign(
      {},
      base.deck_recipe && typeof base.deck_recipe === 'object' ? base.deck_recipe : {},
      enemyRaw.deck_recipe && typeof enemyRaw.deck_recipe === 'object' ? enemyRaw.deck_recipe : {}
    );
    if (!mergedRecipe.chapter && base.chapter) mergedRecipe.chapter = base.chapter;
    if (!mergedRecipe.factions && !mergedRecipe.faction && (enemyRaw.factions || enemyRaw.regions || enemyRaw.faction || base.enemy_faction)) {
      const f = enemyRaw.factions || enemyRaw.regions || enemyRaw.faction || base.enemy_faction;
      if (Array.isArray(f)) mergedRecipe.factions = f;
      else if (f) mergedRecipe.faction = f;
    }
    const featuredIds = Array.isArray(enemyRaw.featured_cards) ? enemyRaw.featured_cards.filter(id => Boolean(catalogMap[id])) : [];
    let deckIds = Array.isArray(enemyRaw.deck_ids)
      ? enemyRaw.deck_ids.filter(id => Boolean(catalogMap[id]))
      : [];
    if (deckIds.length !== 30) {
      const recipeInput = Object.keys(mergedRecipe).length ? mergedRecipe : null;
      deckIds = sampleDeckFromCatalog(allCards, recipeInput, 'enemy_deck::' + battleId, [...featuredIds, ...specialCards.map(c => c.id)], tier);
    }

    return {
      protocol: 'lr-hearth-v1',
      battle_id: battleId,
      tier,
      boss_preset: base.boss_preset ? String(base.boss_preset) : '',
      enemy: {
        name: String(enemyRaw.name || '拦路强敌').slice(0, 32),
        title: String(enemyRaw.title || (tier === 'boss' ? '灾厄首领' : tier === 'elite' ? '精锐强敌' : '寻常敌手')).slice(0, 24),
        description: String(enemyRaw.description || '正试图阻断百日巡礼的前路。').slice(0, 140),
        portrait: enemyRaw.portrait ? String(enemyRaw.portrait) : (base.boss_preset ? String(base.boss_preset) : ''),
        max_health: clamp(enemyRaw.max_health || (tier === 'boss' ? 40 : tier === 'elite' ? 32 : 24), 10, 80),
        hero_power: enemyRaw.hero_power ? normalizeHeroPower(enemyRaw.hero_power) : null,
        start_board: Array.isArray(enemyRaw.start_board) ? enemyRaw.start_board.filter(id => Boolean(catalogMap[id])).slice(0, 5) : [],
        give_player_cards: Array.isArray(enemyRaw.give_player_cards) ? enemyRaw.give_player_cards.filter(id => Boolean(catalogMap[id])).slice(0, 4) : [],
        deck_ids: deckIds,
        deck_recipe: enemyRaw.deck_recipe || null
      },
      special_cards: specialCards,
      boss_rules: bossRules
    };
  }

  function validateBattleConfig(raw, catalog) {
    assert(raw && raw.protocol === 'lr-hearth-v1', '协议版本不支持');
    assert(/^[a-z0-9_-]{1,64}$/i.test(raw.battle_id || ''), 'battle_id非法');
    assert(['normal', 'elite', 'boss'].includes(raw.tier), '敌人等级非法');
    const maxSpecial = raw.tier === 'boss' ? 12 : raw.tier === 'elite' ? 6 : 3;
    assert(Array.isArray(raw.special_cards) && raw.special_cards.length <= maxSpecial, '专属卡数量超限');
    assert(Array.isArray(raw.boss_rules) && raw.boss_rules.length <= (raw.tier === 'boss' ? 2 : raw.tier === 'elite' ? 1 : 0), '首领规则数量超限');
    const special = raw.special_cards.map(normalizeCard);
    const all = Object.assign({}, catalog);
    special.forEach(card => { assert(!all[card.id], '专属卡ID冲突'); all[card.id] = card; });
    assert(raw.enemy && Array.isArray(raw.enemy.deck_ids), '敌方套牌缺失');
    assert(raw.enemy.deck_ids.length === 30, '敌方套牌必须30张');
    raw.enemy.deck_ids.forEach(id => assert(all[id], `敌方套牌引用未知卡牌:${id}`));
    const allowedRules = new Set(Object.keys(BOSS_RULE_REGISTRY));
    raw.boss_rules.forEach(rule => assert(rule && allowedRules.has(rule.type), '首领规则不在白名单'));
    return { config: clone(raw), catalog: all };
  }

  function makeHero(name, health, heroPower) {
    return {
      name,
      health,
      maxHealth: health,
      armor: 0,
      mana: 0,
      maxMana: 0,
      maxManaCap: 10,
      fatigue: 0,
      heroPowerUsed: false,
      heroAttacksUsed: 0,
      heroCardName: '',
      heroPowerRefreshOnPlay: false,
      cardsPlayedThisTurn: 0,
      spellsCastThisTurn: 0,
      lastSpellCastId: '',
      handDiscount: 0,
      nextTurnSpellCostMod: 0,
      thisTurnSpellCostMod: 0,
      extraTurns: 0,
      deadMinionCount: 0,
      deadDeathrattleIds: [],
      deadDemonIds: [],
      battlecriesPlayed: [],
      cthunAttack: 6,
      cthunHealth: 6,
      overloadNextTurn: 0,
      pendingBurn: 0,
      pendingHeal: 0,
      cardDiscounts: {},
      freeThisTurnCards: {},
      eternalPlagues: false,
      endlessPortal: null,
      odinArmorAttack: false,
      elizaBonusAtk: 0,
      wheelCountdown: 0,
      summonedMinionCount: 0,
      spellFactionsCast: [],
      handBuffQueue: 0,
      totalCardsMoved: 0,
      weapon: null,
      heroPower: clone(heroPower),
      deck: [],
      hand: [],
      board: [],
      limbo: [],
      graveyard: []
    };
  }

  function heroWeaponAttacksLeft(hero) {
    if (!hero || !hero.weapon || hero.weapon.attack <= 0 || hero.weapon.durability <= 0) return 0;
    const maxAtk = (hero.weapon.keywords || []).includes('windfury') ? 2 : 1;
    return Math.max(0, maxAtk - (hero.heroAttacksUsed || 0));
  }

  function isHighlander(hero) {
    if (!hero || !Array.isArray(hero.deck)) return false;
    return new Set(hero.deck).size === hero.deck.length;
  }

  function hasBoardAura(game, who, auraName) {
    return side(game, who).board.some(u => u.aura === auraName);
  }

  function getCardCost(game, who, card) {
    if (!card) return 0;
    const hero = side(game, who);
    if (hero.freeThisTurnCards && (hero.freeThisTurnCards[card.id] || 0) > 0) return 0;
    let cost = card.cost - (hero.handDiscount || 0) - ((hero.cardDiscounts && hero.cardDiscounts[card.id]) || 0);
    if (card.dynamic_cost === 'ceaseless') {
      const total = (game.player.totalCardsMoved || 0) + (game.enemy.totalCardsMoved || 0) + (game.player.deadMinionCount || 0) + (game.enemy.deadMinionCount || 0);
      cost -= total;
    } else if (card.dynamic_cost === 'dead_minions') {
      cost -= ((game.player.deadMinionCount || 0) + (game.enemy.deadMinionCount || 0));
    } else if (card.dynamic_cost === 'summoned_minions') {
      cost -= (hero.summonedMinionCount || 0);
    }
    if (card.type === 'spell') {
      if (hasBoardAura(game, who, 'kaelthas_third_spell') && ((hero.spellsCastThisTurn || 0) % 3 === 2)) {
        return 0;
      }
      cost += (hero.thisTurnSpellCostMod || 0);
    }
    return clamp(cost, 0, 20);
  }

  function applyStartOfGame(game) {
    for (const who of ['player', 'enemy']) {
      const hero = side(game, who);
      const cards = hero.deck.map(id => game.catalog[id]).filter(Boolean);
      if (cards.some(c => c.start_of_game === 'baku_odd') && cards.every(c => c.cost % 2 === 1)) {
        hero.heroPower.damage = (hero.heroPower.damage || 1) + 1;
        hero.heroPower.armor = (hero.heroPower.armor || 0) + 2;
        hero.heroPower.name = '噬月·' + hero.heroPower.name;
        hero.heroPower.desc = '【奇数对战开始强化】' + hero.heroPower.desc + '（额外+1伤/+2甲）';
        game.log.push(`对战开始时：【奇数体系】激活，${hero.name}的英雄技能获得史诗升级！`);
      }
      if (cards.some(c => c.start_of_game === 'genn_even') && cards.every(c => c.cost % 2 === 0)) {
        hero.heroPower.cost = 1;
        hero.heroPower.name = '灰鬃·' + hero.heroPower.name;
        hero.heroPower.desc = '【偶数对战开始强化】费用降至1费！' + hero.heroPower.desc;
        game.log.push(`对战开始时：【偶数体系】激活，${hero.name}的英雄技能费用永久变为1费！`);
      }
    }
  }

  function getBondHeroPower(bondStage) {
    return BOND_HERO_POWERS[bondStage] || BOND_HERO_POWERS['敌对未婚夫妻'];
  }

  function getEnemyHeroPower(tier, enemyName) {
    if (tier === 'boss') {
      return { name: '强敌威压', cost: 2, damage: 2, armor: 1, desc: '对敌方英雄造成2点伤害并获得1点护甲。' };
    }
    if (tier === 'elite') {
      return { name: '战阵整备', cost: 2, damage: 1, armor: 2, desc: '对敌方英雄造成1点伤害并获得2点护甲。' };
    }
    return { name: `${String(enemyName || '敌军').slice(0, 4)}攻势`, cost: 2, damage: 1, armor: 0, desc: '对敌方英雄造成1点伤害。' };
  }

  function recordHistory(game, entry) {
    game.history = game.history || [];
    game.history.push(Object.assign({ turn: game.turn }, entry));
    if (game.history.length > 30) game.history.shift();
  }

  function createGame(options) {
    const normalizedCards = (options.cards || []).map(normalizeCard);
    const catalog = {};
    normalizedCards.forEach(card => {
      catalog[card.id] = card;
      if (Array.isArray(card.tokens)) {
        card.tokens.forEach(tok => {
          if (tok && tok.id && !catalog[tok.id]) {
            try { catalog[tok.id] = normalizeCard(Object.assign({ token: true, rarity: 'common', faction: card.faction }, tok)); } catch (_e) {}
          }
        });
      }
    });
    const battleInput = options.lenient
      ? sanitizeBattleConfig(options.battle, normalizedCards, options.bossPresets, options.seed)
      : options.battle;
    const checked = validateBattleConfig(battleInput, catalog);
    let entropy = '';
    if (!options.seed) {
      try {
        if (typeof crypto !== 'undefined' && crypto && typeof crypto.getRandomValues === 'function') {
          const buf = new Uint32Array(2);
          crypto.getRandomValues(buf);
          entropy = '-' + buf[0].toString(36) + buf[1].toString(36);
        } else {
          entropy = '-' + Math.floor(Math.random() * 1e9).toString(36) + '-' + (typeof Date !== 'undefined' ? Date.now().toString(36) : '0');
        }
      } catch (_e) {
        entropy = '-' + Math.floor(Math.random() * 1e9).toString(36);
      }
    }
    const seedStr = String(options.seed || (checked.config.battle_id + entropy));
    const random = seeded(seedStr);

    let playerIds = Array.isArray(options.playerDeck) ? options.playerDeck.slice() : [];
    if (options.lenient && (playerIds.length !== 30 || playerIds.some(id => !checked.catalog[id]))) {
      playerIds = defaultStarterDeck(Object.values(checked.catalog));
    }
    assert(playerIds.length === 30, '玩家套牌必须30张');
    playerIds.forEach(id => assert(checked.catalog[id], `玩家套牌引用未知卡牌:${id}`));

    const playerPower = getBondHeroPower(options.bondStage);
    const enemyPower = checked.config.enemy.hero_power
      ? clone(checked.config.enemy.hero_power)
      : getEnemyHeroPower(checked.config.tier, checked.config.enemy.name);

    const game = {
      protocol: 'lr-hearth-v1',
      battleId: checked.config.battle_id,
      seed: seedStr,
      rngCalls: 0,
      tier: checked.config.tier,
      enemyTitle: checked.config.enemy.title || '',
      enemyDesc: checked.config.enemy.description || '',
      enemyPortrait: checked.config.enemy.portrait || '',
      enemyDeckIds: checked.config.enemy.deck_ids.slice(),
      bondStage: options.bondStage || '敌对未婚夫妻',
      phase: options.enableMulligan ? 'mulligan' : 'play',
      mulliganDone: !options.enableMulligan,
      firstPlayer: 'player',
      coinGranted: false,
      turn: 0,
      active: 'player',
      winner: null,
      triggerDepth: 0,
      uidSeq: 0,
      log: [],
      history: [],
      lastEvents: [],
      pendingDiscover: null,
      interactiveDiscover: options.interactiveDiscover !== false,
      catalog: checked.catalog,
      bossRules: clone(checked.config.boss_rules || []),
      triggeredRules: {},
      player: makeHero(options.playerName || '王子与绯涅', 30, playerPower),
      enemy: makeHero(checked.config.enemy.name, clamp(checked.config.enemy.max_health, 1, 80), enemyPower)
    };

    const nextRand = function () {
      game.rngCalls += 1;
      return random();
    };
    Object.defineProperty(game, 'random', { value: nextRand, enumerable: false, configurable: true });

    game.player.deck = shuffle(playerIds, game.random);
    game.enemy.deck = shuffle(checked.config.enemy.deck_ids, game.random);
    // Fair 50/50 Coin Flip for First/Second Player in live games (enableMulligan or explicit coinFlip)
    const firstPlayer = (options.firstPlayer === 'player' || options.firstPlayer === 'enemy')
      ? options.firstPlayer
      : ((options.enableMulligan || options.coinFlip) ? (game.random() < 0.5 ? 'player' : 'enemy') : 'player');
    game.firstPlayer = firstPlayer;
    game.active = firstPlayer;
    if (game.bossRules.some(r => r.type === 'odin_boss_aura')) game.enemy.odinArmorAttack = true;
    applyStartOfGame(game);
    // First player gets 3 starting cards; second player gets 4 starting cards (+ Lucky Coin after Mulligan)
    draw(game, 'player', firstPlayer === 'player' ? 3 : 4);
    if (Array.isArray(checked.config.enemy.give_player_cards)) {
      checked.config.enemy.give_player_cards.forEach(cid => {
        if (game.catalog[cid] && game.player.hand.length < 10) game.player.hand.push(cid);
      });
    }
    if (!game.bossRules.some(r => r.type === 'no_draw_mode')) {
      draw(game, 'enemy', firstPlayer === 'enemy' ? 3 : 4);
    }
    if (Array.isArray(checked.config.enemy.start_board)) {
      checked.config.enemy.start_board.forEach(cid => {
        if (game.catalog[cid] && game.enemy.board.length < 7) summon(game, 'enemy', game.catalog[cid], true);
      });
    }
    if (!options.enableMulligan) {
      const second = firstPlayer === 'player' ? 'enemy' : 'player';
      const skipEnemyCoin = second === 'enemy' && game.bossRules.some(r => r.type === 'no_draw_mode');
      if (!skipEnemyCoin && game.catalog.tok_the_coin && side(game, second).hand.length < 10) {
        side(game, second).hand.push('tok_the_coin');
        game.coinGranted = true;
      }
      startTurn(game, firstPlayer);
    }
    return game;
  }

  function rehydrateGame(saved) {
    const game = clone(saved);
    assert(game && game.protocol === 'lr-hearth-v1' && game.battleId, '战斗存档格式无效');
    const baseRandom = seeded(game.seed || game.battleId);
    const targetCalls = clamp(game.rngCalls || 0, 0, 100000);
    for (let i = 0; i < targetCalls; i += 1) baseRandom();
    const nextRand = function () {
      game.rngCalls = (game.rngCalls || 0) + 1;
      return baseRandom();
    };
    Object.defineProperty(game, 'random', { value: nextRand, enumerable: false, configurable: true });
    game.triggerDepth = 0;
    game.lastEvents = game.lastEvents || [];
    game.history = game.history || [];
    if (game.pendingDiscover === undefined) game.pendingDiscover = null;
    if (game.interactiveDiscover === undefined) game.interactiveDiscover = true;
    for (const h of [game.player, game.enemy]) {
      h.limbo = h.limbo || [];
      h.maxManaCap = h.maxManaCap || 10;
      h.heroAttacksUsed = h.heroAttacksUsed || 0;
      if (h.weapon === undefined) h.weapon = null;
      if (h.heroCardName === undefined) h.heroCardName = '';
    }
    return game;
  }

  function confirmMulligan(game, replaceIndices) {
    assert(game.phase === 'mulligan' && !game.mulliganDone, '当前不在起手换牌阶段');
    const unique = Array.from(new Set((replaceIndices || []).map(Number)))
      .filter(i => Number.isInteger(i) && i >= 0 && i < game.player.hand.length)
      .sort((a, b) => b - a);
    if (unique.length) {
      const returned = [];
      unique.forEach(idx => {
        const [id] = game.player.hand.splice(idx, 1);
        if (id) returned.push(id);
      });
      draw(game, 'player', returned.length);
      returned.forEach(id => game.player.deck.push(id));
      game.player.deck = shuffle(game.player.deck, game.random);
      game.log.push(`${game.player.name}调整了${returned.length}张起手手牌`);
    } else {
      game.log.push(`${game.player.name}保留了全部起手手牌`);
    }
    game.mulliganDone = true;
    game.phase = 'play';
    const first = game.firstPlayer || 'player';
    const second = first === 'player' ? 'enemy' : 'player';
    const skipEnemyCoin = second === 'enemy' && game.bossRules.some(r => r.type === 'no_draw_mode');
    if (!skipEnemyCoin && !game.coinGranted && game.catalog.tok_the_coin && side(game, second).hand.length < 10) {
      side(game, second).hand.push('tok_the_coin');
      game.coinGranted = true;
      if (second === 'player') game.log.push('后手获得《双冠幸运币》！');
    }
    startTurn(game, first);
    return game;
  }

  function side(game, who) { return who === 'enemy' ? game.enemy : game.player; }
  function opponent(who) { return who === 'player' ? 'enemy' : 'player'; }

  function pushEvent(game, evt) {
    game.lastEvents = game.lastEvents || [];
    game.lastEvents.push(evt);
    if (game.lastEvents.length > 24) game.lastEvents.shift();
  }

  function matchTriggerSubject(subject, listenerWho, listenerUid, actorWho, actorUidOrHero) {
    const isHero = actorUidOrHero === 'hero';
    const isFriendly = actorWho === listenerWho;
    if (subject === 'self') return !isHero && actorUidOrHero === listenerUid;
    if (subject === 'any_unit') return !isHero;
    if (subject === 'any_character') return true;
    if (subject === 'friendly_minion') return !isHero && isFriendly;
    if (subject === 'enemy_minion') return !isHero && !isFriendly;
    if (subject === 'friendly_hero') return isHero && isFriendly;
    if (subject === 'enemy_hero') return isHero && !isFriendly;
    if (subject === 'any_hero') return isHero;
    return false;
  }

  function dispatchBoardTriggers(game, eventName, actorWho, actorUidOrHero) {
    if (game.winner || (game.triggerDepth || 0) >= MAX_TRIGGER_DEPTH) return;
    const isTurnTick = eventName === 'turn_start' || eventName === 'turn_end';
    for (const listenerWho of ['player', 'enemy']) {
      const hero = side(game, listenerWho);
      const board = hero.board.slice();
      for (const unit of board) {
        if (game.winner) return;
        if (!unit.triggers || !unit.triggers.length) continue;
        if (!hero.board.some(live => live.uid === unit.uid)) continue;
        for (const trig of unit.triggers) {
          if (trig.event !== eventName) continue;
          const matched = (isTurnTick && trig.subject === 'self' && actorWho === listenerWho)
            || matchTriggerSubject(trig.subject, listenerWho, unit.uid, actorWho, actorUidOrHero);
          if (!matched) continue;
          resolveEffect(game, listenerWho, trig.effect, {
            sourceCard: game.catalog[unit.cardId],
            selfUid: unit.uid,
            isSpell: false
          });
        }
      }
      // Also fire weapon triggers (e.g. friendly_minion death, weapon kill, turn_end)
      if (!game.winner && hero.weapon && Array.isArray(hero.weapon.triggers) && hero.weapon.triggers.length) {
        for (const trig of hero.weapon.triggers) {
          if (game.winner) return;
          if (trig.event !== eventName) continue;
          const matched = (isTurnTick && trig.subject === 'self' && actorWho === listenerWho)
            || matchTriggerSubject(trig.subject, listenerWho, 'weapon', actorWho, actorUidOrHero);
          if (!matched) continue;
          resolveEffect(game, listenerWho, trig.effect, {
            sourceCard: game.catalog[hero.weapon.cardId],
            selfUid: 'weapon',
            isSpell: false
          });
        }
      }
    }
  }

  function draw(game, who, amount) {
    const hero = side(game, who);
    const count = clamp(amount, 0, 10);
    let drawGuard = 0;
    for (let i = 0; i < count && drawGuard < 24; i += 1) {
      drawGuard += 1;
      if (game.winner) break;
      // Kil'jaeden Endless Portal auto-replenish
      if (!hero.deck.length && hero.endlessPortal) {
        const demons = Object.values(game.catalog).filter(c => !c.token && c.type === 'minion' && c.faction === 'asmodeus');
        if (demons.length) {
          const pick = demons[Math.floor(game.random() * demons.length)];
          hero.deck.push(pick.id);
        }
      }
      if (!hero.deck.length) {
        hero.fatigue += 1;
        damageHero(game, who, hero.fatigue);
        game.log.push(`${hero.name}牌库枯竭，受到${hero.fatigue}点疲劳伤害`);
        recordHistory(game, { side: who, kind: 'fatigue', icon: '疲', title: `${hero.name}受到疲劳`, detail: `牌库已空，承受 ${hero.fatigue} 点疲劳伤害。` });
      } else {
        const id = hero.deck.pop();
        hero.totalCardsMoved = (hero.totalCardsMoved || 0) + 1;
        const drawnCard = game.catalog[id];
        const cardName = (drawnCard && drawnCard.name) || id;
        // Cast When Drawn (Plagues / Incindius Eruptions)
        if (drawnCard && drawnCard.cast_when_drawn && drawnCard.spell) {
          game.log.push(`【抽到时施放】《${cardName}》自动触发！`);
          let eff = clone(drawnCard.spell);
          if (id === 'tok_eruption_cast' && hero.board.some(u => u.cardId === 'leg_incindius_ember')) {
            eff.value = (eff.value || 1) + 1;
          }
          resolveEffect(game, who, eff, { sourceCard: drawnCard, isSpell: true });
          resolveDeaths(game);
          if (id === 'tok_plague_curse' && hero.eternalPlagues) {
            hero.deck.splice(Math.floor(game.random() * (hero.deck.length + 1)), 0, id);
            game.log.push('【永夜疫病】因腐潮疫使光环重新洗回牌库！');
          }
          i -= 1; // cast-when-drawn draws a replacement card
          continue;
        }
        if (hero.hand.length < 10) {
          hero.hand.push(id);
          if (who === 'player') game.log.push(`${hero.name}抽到《${cardName}》`);
          // Puppetmaster Dorian aura: copy drawn minion as 1-cost into hand!
          if (drawnCard && drawnCard.type === 'minion' && hasBoardAura(game, who, 'dorian_copy_draw') && hero.hand.length < 10) {
            hero.hand.push(id);
            hero.cardDiscounts = hero.cardDiscounts || {};
            hero.cardDiscounts[id] = Math.max(hero.cardDiscounts[id] || 0, Math.max(0, drawnCard.cost - 1));
            game.log.push(`【人偶戏班】复制了1费《${cardName}》置入手牌！`);
          }
        } else {
          hero.graveyard.push(id);
          game.log.push(`${hero.name}手牌已满，《${cardName}》化作余烬`);
          recordHistory(game, { side: who, kind: 'burn', icon: '烬', title: `爆牌：《${cardName}》`, detail: `${hero.name}手牌已满（10张），抽到的牌化作余烬。` });
        }
      }
    }
  }

  function gainArmor(game, who, amount) {
    const val = Math.max(0, Number(amount) || 0);
    if (!val) return;
    const hero = side(game, who);
    hero.armor += val;
    pushEvent(game, { kind: 'armor', who, target: 'hero', value: val });
    // Odin Prime aura: gaining armor grants hero equal attack this turn via temp weapon!
    if (hero.odinArmorAttack && game.active === who) {
      if (!hero.weapon) {
        hero.weapon = { cardId: 'leg_odin_prime', name: '铁壁战意', faction: 'royal', rarity: 'legendary', attack: val, durability: 1, maxDurability: 1, keywords: [], deathrattle: null, on_attack: null, on_turn_start: null, on_turn_end: null };
      } else {
        hero.weapon.attack += val;
      }
      game.log.push(`【铁壁统帅】获得护甲转化为英雄 +${val} 攻击力！`);
    }
  }

  function damageHero(game, who, amount) {
    const hero = side(game, who);
    let value = Math.max(0, Number(amount) || 0);
    if (!value) return 0;
    if (who === 'enemy' && hero.board.some(u => u.cardId === 'tok_trapped_soul')) {
      game.log.push(`【冰魂护体】${hero.name}处于免疫状态，必须先消灭场上的被禁锢冰魂！`);
      return 0;
    }
    const absorbed = Math.min(hero.armor, value);
    hero.armor -= absorbed;
    value -= absorbed;
    hero.health -= value;
    pushEvent(game, { kind: 'damage', who, target: 'hero', value: amount });
    checkWinner(game);
    if (!game.winner && who === game.active && amount > 0) {
      hero.board.slice().forEach(u => {
        if (u.on_hero_damage && !game.winner) {
          resolveEffect(game, who, u.on_hero_damage, { sourceCard: game.catalog[u.cardId], selfUid: u.uid, isSpell: false });
        }
      });
    }
    if (!game.winner && amount > 0) dispatchBoardTriggers(game, 'damaged', who, 'hero');
    return amount;
  }

  function healHero(game, who, amount) {
    const val = Math.max(0, Number(amount) || 0);
    if (!val) return 0;
    const hero = side(game, who);
    const before = hero.health;
    hero.health = Math.min(hero.maxHealth, hero.health + val);
    const actual = hero.health - before;
    const overheal = (before + val) - hero.maxHealth;
    if (actual > 0) {
      pushEvent(game, { kind: 'heal', who, target: 'hero', value: actual });
      dispatchBoardTriggers(game, 'healed', who, 'hero');
    }
    if (overheal > 0) {
      dispatchBoardTriggers(game, 'overhealed', who, 'hero');
    }
    return actual;
  }

  function checkWinner(game) {
    if (game.player.health <= 0 && game.enemy.health <= 0) game.winner = 'draw';
    else if (game.enemy.health <= 0) game.winner = 'player';
    else if (game.player.health <= 0) game.winner = 'enemy';
    if (game.winner) game.phase = 'ended';
  }

  function startTurn(game, who) {
    if (game.winner) return;
    game.phase = 'play';
    game.active = who;
    game.turn += 1;
    const hero = side(game, who);
    const cap = hero.maxManaCap || 10;
    hero.maxMana = Math.min(cap, hero.maxMana + 1);
    const locked = clamp(hero.overloadNextTurn || 0, 0, hero.maxMana);
    hero.overloadNextTurn = 0;
    hero.mana = Math.max(0, hero.maxMana - locked);
    if (locked > 0) game.log.push(`【过载】${hero.name}本回合锁定了 ${locked} 点法力水晶`);
    hero.heroPowerUsed = false;
    if (hero.heroPower && hero.heroPower.baseCost != null) hero.heroPower.cost = hero.heroPower.baseCost;
    hero.freeThisTurnCards = {};
    hero.heroAttacksUsed = 0;
    hero.cardsPlayedThisTurn = 0;
    hero.spellsCastThisTurn = 0;
    hero.lastSpellCastId = '';
    hero.thisTurnSpellCostMod = hero.nextTurnSpellCostMod || 0;
    hero.nextTurnSpellCostMod = 0;
    // Resolve delayed volcano burn/heal marks on hero & friendly minions
    if (hero.pendingHeal > 0) {
      const hAmt = hero.pendingHeal;
      hero.pendingHeal = 0;
      healHero(game, who, hAmt);
      game.log.push(`【熔炉余温】${hero.name}恢复了 ${hAmt} 点生命`);
    }
    if (hero.pendingBurn > 0 && !game.winner) {
      const bAmt = hero.pendingBurn;
      hero.pendingBurn = 0;
      damageHero(game, who, bAmt);
      game.log.push(`【熔岩灼烧】${hero.name}受到 ${bAmt} 点延迟灼烧伤害`);
    }
    hero.board.slice().forEach(unit => {
      if (unit.pendingHeal > 0) {
        const hAmt = unit.pendingHeal;
        unit.pendingHeal = 0;
        unit.health = Math.min(unit.maxHealth, unit.health + hAmt);
        pushEvent(game, { kind: 'heal', who, target: unit.uid, value: hAmt });
      }
      if (unit.pendingBurn > 0 && !game.winner) {
        const bAmt = unit.pendingBurn;
        unit.pendingBurn = 0;
        hitUnit(game, who, unit, bAmt, {});
      }
    });
    hero.board.forEach(unit => {
      if (unit.frozen) {
        unit.attacksLeft = 0;
        unit.frozen = false;
      } else {
        unit.attacksLeft = unit.keywords.includes('windfury') ? 2 : 1;
      }
      unit.summonedThisTurn = false;
      unit.rushOnly = false;
    });
    // Trigger on_turn_start for board minions (e.g. Doomsayer, Nat Pagle) & weapon (Skull of the Man'ari)
    hero.board.slice().forEach(unit => {
      if (unit.on_turn_start && !game.winner && hero.board.some(live => live.uid === unit.uid)) {
        resolveEffect(game, who, unit.on_turn_start, { sourceCard: game.catalog[unit.cardId], selfUid: unit.uid, isSpell: false });
      }
    });
    if (hero.weapon && hero.weapon.on_turn_start && !game.winner) {
      resolveEffect(game, who, hero.weapon.on_turn_start, { sourceCard: game.catalog[hero.weapon.cardId], isSpell: false });
    }
    if (!game.winner) dispatchBoardTriggers(game, 'turn_start', who, 'hero');
    resolveDeaths(game);
    game.xatmaRebornUsed = { player: false, enemy: false };
    if (!game.winner && !(who === 'enemy' && game.bossRules.some(r => r.type === 'no_draw_mode'))) {
      draw(game, who, 1);
    }
    if (who === 'enemy' && !game.winner) applyBossTurnRules(game);
  }

  function endTurn(game, who) {
    assert(game.phase === 'play' && game.active === who, '不是当前行动方');
    assert(!game.pendingDiscover, '请先完成发现三选一');
    const hero = side(game, who);
    // Trigger on_turn_end for board minions (e.g. Ragnaros, Thaurissan, Ysera, Vargoth) and equipped weapon (Aluneth)
    hero.board.slice().forEach(unit => {
      if (unit.on_turn_end && !game.winner && hero.board.some(live => live.uid === unit.uid)) {
        resolveEffect(game, who, unit.on_turn_end, { sourceCard: game.catalog[unit.cardId], selfUid: unit.uid, isSpell: false });
      }
    });
    if (hero.weapon && hero.weapon.on_turn_end && !game.winner) {
      resolveEffect(game, who, hero.weapon.on_turn_end, { sourceCard: game.catalog[hero.weapon.cardId], isSpell: false });
    }
    if (!game.winner) dispatchBoardTriggers(game, 'turn_end', who, 'hero');
    if (hero.endlessPortal) {
      hero.endlessPortal.bonus = Math.min(20, (hero.endlessPortal.bonus || 2) + 2);
    }
    if (hero.wheelCountdown > 0 && !game.winner) {
      hero.wheelCountdown -= 1;
      if (hero.wheelCountdown <= 0) {
        const foeKey = opponent(who);
        side(game, foeKey).armor = 0;
        side(game, foeKey).health = 0;
        game.log.push('【终焉之轮倒计时归零】时空钟鸣响彻全场，直接消灭敌方英雄！');
        checkWinner(game);
      } else {
        game.log.push(`【终焉之轮】距离终结敌方英雄还剩 ${hero.wheelCountdown} 回合！`);
      }
    }
    if (who === 'player' && !game.winner && hero.mana > 0 && game.bossRules.some(r => r.type === 'geddon_mana_burn')) {
      damageHero(game, 'player', 3);
      game.log.push(`【熔火戒律】${hero.name}回合结束仍有 ${hero.mana} 点未用法力，受到3点烈焰灼烧！`);
    }
    if (who === 'enemy' && !game.winner) applyBossEndTurnRules(game);
    resolveDeaths(game);
    if (!game.winner) {
      if ((hero.extraTurns || 0) > 0) {
        hero.extraTurns = 0;
        hero.inExtraTurn = true;
        game.log.push(`【打开时空之门】生效！${hero.name}立即获得一个额外回合！`);
        recordHistory(game, { side: who, kind: 'extra_turn', icon: '时', title: '时空之门 · 额外回合！', detail: `${hero.name}撕裂时间流，连续展开下一个回合！` });
        startTurn(game, who);
      } else {
        hero.inExtraTurn = false;
        startTurn(game, opponent(who));
      }
    }
  }

  function nextUid(game, who) {
    game.uidSeq = (game.uidSeq || 0) + 1;
    return `${who}-u${game.uidSeq}`;
  }

  function summon(game, who, card, summonedByEffect, sourceTarget) {
    const hero = side(game, who);
    if (hero.board.length >= 7) return null;
    const hasCharge = card.keywords.includes('charge');
    const hasRush = card.keywords.includes('rush');
    const attacks = (hasCharge || hasRush) ? (card.keywords.includes('windfury') ? 2 : 1) : 0;
    const unit = {
      uid: nextUid(game, who),
      cardId: card.id,
      name: card.name,
      faction: card.faction || 'frontier',
      tribe: card.tribe || '',
      rarity: card.rarity || 'common',
      archetype: card.archetype || '',
      aura: card.aura || '',
      attack: card.attack,
      health: card.health,
      maxHealth: card.health,
      baseAttack: card.attack,
      baseHealth: card.health,
      buffs: [],
      spellDamage: card.spell_damage || (card.keywords.includes('spell_damage') ? 1 : 0),
      keywords: card.keywords.slice(),
      deathrattle: card.deathrattle ? clone(card.deathrattle) : null,
      on_attack: card.on_attack ? clone(card.on_attack) : null,
      on_turn_start: card.on_turn_start ? clone(card.on_turn_start) : null,
      on_turn_end: card.on_turn_end ? clone(card.on_turn_end) : null,
      on_spell_cast: card.on_spell_cast ? clone(card.on_spell_cast) : null,
      on_minion_summon: card.on_minion_summon ? clone(card.on_minion_summon) : null,
      on_damage_taken: card.on_damage_taken ? clone(card.on_damage_taken) : null,
      on_hero_damage: card.on_hero_damage ? clone(card.on_hero_damage) : null,
      triggers: card.triggers ? clone(card.triggers) : [],
      on_kill_bounce_free: Boolean(card.on_kill_bounce_free),
      pendingBurn: 0,
      pendingHeal: 0,
      summonedThisTurn: true,
      attacksLeft: attacks,
      rushOnly: hasRush && !hasCharge,
      rebornUsed: false,
      frenzyUsed: false,
      frozen: false
    };
    hero.board.push(unit);
    hero.summonedMinionCount = (hero.summonedMinionCount || 0) + 1;
    if (hero.elizaBonusAtk > 0) {
      unit.attack += hero.elizaBonusAtk;
      unit.buffs.push({ source: '战歌光环', atk: hero.elizaBonusAtk, hp: 0 });
    }
    if (hero.endlessPortal && card.faction === 'asmodeus') {
      const b = hero.endlessPortal.bonus || 2;
      unit.attack += b; unit.health += b; unit.maxHealth += b;
      unit.buffs.push({ source: '炎境裂隙', atk: b, hp: b });
    }
    if (!summonedByEffect && hero.handBuffQueue > 0) {
      const hb = hero.handBuffQueue;
      hero.handBuffQueue = 0;
      unit.attack += hb; unit.health += hb; unit.maxHealth += hb;
      unit.buffs.push({ source: '手牌锻造', atk: hb, hp: hb });
    }
    pushEvent(game, { kind: 'summon', who, uid: unit.uid, name: unit.name });
    dispatchBoardTriggers(game, 'summon', who, unit.uid);
    // Trigger on_minion_summon for OTHER friendly minions already on board (e.g. Knife Juggler!)
    hero.board.slice().forEach(other => {
      if (other.uid !== unit.uid && other.on_minion_summon && !game.winner) {
        resolveEffect(game, who, other.on_minion_summon, { sourceCard: game.catalog[other.cardId], selfUid: other.uid, summonedUid: unit.uid, isSpell: false });
      }
    });
    const selfBcTrigs = (!summonedByEffect && Array.isArray(unit.triggers))
      ? unit.triggers.filter(tr => tr && tr.subject === 'self' && tr.event === 'battlecry' && tr.effect)
      : [];
    if (!summonedByEffect && (card.battlecry || selfBcTrigs.length)) {
      if (card.battlecry && card.battlecry.op !== 'shudderwock_replay') {
        hero.battlecriesPlayed = hero.battlecriesPlayed || [];
        hero.battlecriesPlayed.push({ cardId: card.id, effect: clone(card.battlecry) });
      }
      const repeat = (hasBoardAura(game, who, 'double_battlecry') || (who === 'enemy' && game.bossRules.some(r => r.type === 'shudder_double_bc'))) ? 2 : 1;
      for (let r = 0; r < repeat && !game.winner; r += 1) {
        if (card.battlecry) {
          resolveEffect(game, who, card.battlecry, { sourceCard: card, selfUid: unit.uid, chosenTarget: sourceTarget, isSpell: false });
        }
        selfBcTrigs.forEach(tr => {
          if (!game.winner) resolveEffect(game, who, tr.effect, { sourceCard: card, selfUid: unit.uid, chosenTarget: sourceTarget, isSpell: false });
        });
      }
      dispatchBoardTriggers(game, 'battlecry', who, unit.uid);
    }
    // Karazhan Magic Mirror boss passive: when player plays a minion, enemy gets a 1/1 copy!
    if (!summonedByEffect && who === 'player' && !game.winner && game.bossRules.some(r => r.type === 'magic_mirror') && game.enemy.board.length < 7) {
      const mir = summon(game, 'enemy', card, true);
      if (mir) {
        mir.attack = 1; mir.health = 1; mir.maxHealth = 1;
        game.log.push(`【梦境魔镜】复制了1/1镜像《${card.name}》到敌方场上！`);
      }
    }
    // Adventure boss passive triggers on enemy minion play
    if (!summonedByEffect && who === 'enemy' && !game.winner) {
      if (game.bossRules.some(r => r.type === 'khadgar_double_summon') && hero.cardsPlayedThisTurn === 0 && hero.board.length < 7) {
        const mir = summon(game, 'enemy', card, true);
        if (mir) { mir.attack = 1; mir.health = 1; mir.maxHealth = 1; game.log.push(`【达拉然镜像】复制了1/1《${card.name}》！`); }
      }
      if (game.bossRules.some(r => r.type === 'hagatha_spell_echo') && hero.hand.length < 10) {
        const sp = hero.deck.find(id => game.catalog[id] && game.catalog[id].type === 'spell');
        if (sp) { hero.hand.push(sp); game.log.push(`【女巫回响】${hero.name}额外获得了一张法术复制！`); }
      }
    }
    // Patches-style auto-pull from deck OR hand when playing a frontier/asmodeus minion!
    if (!summonedByEffect && (card.faction === 'frontier' || card.faction === 'asmodeus') && hero.board.length < 7) {
      let pCard = null;
      const dIdx = hero.deck.findIndex(id => game.catalog[id] && game.catalog[id].aura === 'patches_pull');
      if (dIdx >= 0) {
        const [pid] = hero.deck.splice(dIdx, 1);
        pCard = game.catalog[pid];
        if (pCard) {
          summon(game, who, pCard, true);
          game.log.push(`“我来掌管这片海域！”《${pCard.name}》从牌库直接空降战场！`);
        }
      } else {
        const hIdx = hero.hand.findIndex(id => game.catalog[id] && game.catalog[id].aura === 'patches_pull');
        if (hIdx >= 0) {
          const [pid] = hero.hand.splice(hIdx, 1);
          pCard = game.catalog[pid];
          if (pCard) {
            summon(game, who, pCard, true);
            game.log.push(`“我来掌管这片海域！”《${pCard.name}》从手牌免费空降战场！`);
          }
        }
      }
    }
    return unit;
  }

  function findUnit(game, uid) {
    for (const who of ['player', 'enemy']) {
      const unit = side(game, who).board.find(item => item.uid === uid);
      if (unit) return { who, unit };
    }
    return null;
  }

  function spellPower(game, who) {
    return side(game, who).board.reduce((sum, u) => sum + (u.spellDamage || (u.keywords.includes('spell_damage') ? 1 : 0)), 0);
  }

  function hitUnit(game, whoOwner, unit, amount, opts) {
    const o = typeof opts === 'boolean' ? { poisonous: opts } : (opts || {});
    if (amount <= 0) return 0;
    if (unit.keywords.includes('divine_shield')) {
      unit.keywords = unit.keywords.filter(k => k !== 'divine_shield');
      pushEvent(game, { kind: 'shield_break', who: whoOwner, uid: unit.uid });
      return 0;
    }
    unit.health -= amount;
    if (o.poisonous && amount > 0) unit.health = 0;
    if (o.freeze && amount > 0) unit.frozen = true;
    pushEvent(game, { kind: 'damage', who: whoOwner, target: unit.uid, value: amount });
    if (unit.on_damage_taken && !game.winner) {
      resolveEffect(game, whoOwner, unit.on_damage_taken, { sourceCard: game.catalog[unit.cardId], selfUid: unit.uid, isSpell: false });
    }
    if (!game.winner) dispatchBoardTriggers(game, 'damaged', whoOwner, unit.uid);
    if (unit.health > 0 && unit.keywords.includes('frenzy') && !unit.frenzyUsed) {
      unit.frenzyUsed = true;
      unit.attack += 2;
      unit.health += 1;
      unit.maxHealth += 1;
      game.log.push(`${unit.name}触发【暴怒】，获得+2/+1`);
    }
    return amount;
  }

  const CHOOSE_TARGETS = new Set(['choose', 'enemy_minion', 'friendly_minion', 'any_minion', 'any_character', 'enemy_character']);

  function requiresTarget(card) {
    if (!card) return false;
    const eff = card.type === 'spell' ? card.spell : card.battlecry;
    if (!eff || !CHOOSE_TARGETS.has(eff.target)) return false;
    return ['damage', 'buff', 'buff_spell_damage', 'heal', 'destroy', 'silence', 'silence_and_freeze', 'mind_control', 'bounce', 'grant_deathrattle', 'destroy_taunt', 'set_hero_hp', 'strip_keyword', 'gain_random_bonus_keyword'].includes(eff.op);
  }

  function getValidTargets(game, who, card) {
    const eff = card.type === 'spell' ? card.spell : card.battlecry;
    if (!eff || !CHOOSE_TARGETS.has(eff.target)) return [];
    const foe = opponent(who);
    const isSpell = card.type === 'spell';
    const tgtMode = eff.target;
    const enemyUnits = side(game, foe).board
      .filter(u => !u.keywords.includes('stealth') && (!isSpell || !u.keywords.includes('elusive')))
      .map(u => u.uid);
    const friendlyUnits = side(game, who).board
      .filter(u => !isSpell || !u.keywords.includes('elusive'))
      .map(u => u.uid);

    if (eff.op === 'set_hero_hp') return ['enemy_hero', 'self_hero'];
    if (eff.op === 'destroy_taunt') {
      return side(game, foe).board.filter(u => u.keywords.includes('taunt') && !u.keywords.includes('stealth')).map(u => u.uid);
    }
    if (tgtMode === 'enemy_minion') return enemyUnits;
    if (tgtMode === 'friendly_minion') return friendlyUnits;
    if (tgtMode === 'any_minion') return [...enemyUnits, ...friendlyUnits];
    if (tgtMode === 'any_character') return ['enemy_hero', 'self_hero', ...enemyUnits, ...friendlyUnits];
    if (tgtMode === 'enemy_character') return ['enemy_hero', ...enemyUnits];

    if (eff.op === 'buff' || eff.op === 'buff_spell_damage' || eff.op === 'grant_deathrattle' || eff.op === 'gain_random_bonus_keyword') {
      return friendlyUnits;
    }
    if (eff.op === 'heal') {
      return ['self_hero', ...friendlyUnits];
    }
    if (eff.op === 'destroy' || eff.op === 'mind_control' || eff.op === 'bounce' || eff.op === 'silence_and_freeze') {
      return enemyUnits;
    }
    if (eff.op === 'silence') {
      return [...enemyUnits, ...friendlyUnits];
    }
    if (eff.op === 'damage') {
      return ['enemy_hero', ...enemyUnits];
    }
    return [];
  }

  function targetDisplayName(game, who, targetKey) {
    if (!targetKey) return '';
    if (targetKey === 'enemy_hero' || targetKey === 'hero') return side(game, opponent(who)).name;
    if (targetKey === 'self_hero') return side(game, who).name;
    const found = findUnit(game, targetKey);
    return found ? found.unit.name : '';
  }

  function equipWeapon(game, who, card, sourceTarget) {
    const hero = side(game, who);
    if (hero.weapon) {
      const old = hero.weapon;
      hero.graveyard.push(old.cardId);
      hero.weapon = null;
      if (old.deathrattle) {
        resolveEffect(game, who, old.deathrattle, { sourceCard: game.catalog[old.cardId], isSpell: false });
      }
    }
    hero.weapon = {
      cardId: card.id,
      name: card.name,
      faction: card.faction || 'frontier',
      tribe: card.tribe || '',
      rarity: card.rarity || 'common',
      archetype: card.archetype || '',
      attack: card.attack,
      durability: card.durability,
      maxDurability: card.durability,
      keywords: card.keywords.slice(),
      deathrattle: card.deathrattle ? clone(card.deathrattle) : null,
      on_attack: card.on_attack ? clone(card.on_attack) : null,
      on_turn_start: card.on_turn_start ? clone(card.on_turn_start) : null,
      on_turn_end: card.on_turn_end ? clone(card.on_turn_end) : null,
      triggers: Array.isArray(card.triggers) ? clone(card.triggers) : []
    };
    pushEvent(game, { kind: 'equip', who, name: card.name });
    if (card.battlecry) {
      resolveEffect(game, who, card.battlecry, { sourceCard: card, chosenTarget: sourceTarget, isSpell: false });
    }
  }

  function playCard(game, who, handIndex, target) {
    assert(game.phase === 'play' && game.active === who && !game.winner, '现在不能出牌');
    assert(!game.pendingDiscover, '请先完成发现三选一');
    const hero = side(game, who);
    const id = hero.hand[handIndex];
    assert(id, '手牌不存在');
    const card = game.catalog[id];
    assert(card, '未知卡牌');
    const actualCost = getCardCost(game, who, card);
    assert(hero.mana >= actualCost, '法力水晶不足');
    if (card.type === 'minion') assert(hero.board.length < 7, '战场随从已满（最多7名）');

    if (requiresTarget(card)) {
      const valid = getValidTargets(game, who, card);
      if (card.type === 'spell') {
        assert(valid.length > 0, '当前没有合法目标');
        assert(target && valid.includes(target), '请先选择一个合法目标');
      } else if (valid.length > 0 && target) {
        assert(valid.includes(target), '战吼目标不合法');
      }
    }

    const tgtName = targetDisplayName(game, who, target);
    const wasFreeBounce = hero.freeThisTurnCards && (hero.freeThisTurnCards[card.id] || 0) > 0;
    if (wasFreeBounce) hero.freeThisTurnCards[card.id] -= 1;
    hero.mana -= actualCost;
    hero.hand.splice(handIndex, 1);
    hero.totalCardsMoved = (hero.totalCardsMoved || 0) + 1;
    hero.limbo.push(id);
    // Sonya Waterdancer aura: playing a 1-cost card adds a 0-cost copy to hand!
    if (actualCost === 1 && hasBoardAura(game, who, 'sonya_copy_1cost') && hero.hand.length < 10) {
      hero.hand.push(id);
      hero.freeThisTurnCards = hero.freeThisTurnCards || {};
      hero.freeThisTurnCards[id] = (hero.freeThisTurnCards[id] || 0) + 1;
      game.log.push(`【银雾折影】将一张0费复制《${card.name}》置入手牌！`);
    }
    const iconMap = { spell: '法', weapon: '武', hero: '冠', minion: '召' };
    const typeText = card.type === 'minion'
      ? ` ${card.attack}/${card.health} 随从`
      : card.type === 'weapon'
        ? ` ${card.attack}/${card.durability} 武器`
        : card.type === 'hero'
          ? ` +${card.armor}甲 英雄牌`
          : ' 法术';
    game.log.push(`${hero.name}打出《${card.name}》${tgtName ? '→' + tgtName : ''}`);
    recordHistory(game, {
      side: who,
      kind: card.type,
      icon: iconMap[card.type] || '牌',
      cardId: card.id,
      title: `${who === 'player' ? '我方' : '敌方'}打出《${card.name}》`,
      detail: `${actualCost}费${typeText}${tgtName ? ` · 目标：${tgtName}` : ''}${card.text ? ` · ${card.text}` : ''}`
    });

    try {
      if (card.type === 'minion') {
        summon(game, who, card, false, target);
      } else if (card.type === 'weapon') {
        equipWeapon(game, who, card, target);
      } else if (card.type === 'hero') {
        if (card.armor > 0) gainArmor(game, who, card.armor);
        if (card.max_mana_cap > (hero.maxManaCap || 10)) {
          hero.maxManaCap = card.max_mana_cap;
          game.log.push(`${hero.name}突破法力桎梏，水晶上限提升至 ${hero.maxManaCap}！`);
        }
        if (card.hero_power) {
          hero.heroPower = clone(card.hero_power);
          hero.heroPowerUsed = false;
        }
        if (card.refresh_hero_power) hero.heroPowerRefreshOnPlay = true;
        if (card.equip_weapon && game.catalog[card.equip_weapon]) {
          equipWeapon(game, who, game.catalog[card.equip_weapon]);
        }
        hero.heroCardName = card.name;
        pushEvent(game, { kind: 'hero_transform', who, name: card.name });
        if (card.battlecry) {
          resolveEffect(game, who, card.battlecry, { sourceCard: card, chosenTarget: target, isSpell: false });
        }
        if (Array.isArray(card.triggers) && card.triggers.length) {
          card.triggers.filter(tr => tr && tr.subject === 'self' && tr.event === 'battlecry' && tr.effect).forEach(tr => {
            if (!game.winner) resolveEffect(game, who, tr.effect, { sourceCard: card, chosenTarget: target, isSpell: false });
          });
        }
        hero.graveyard.push(id);
      } else {
        hero.spellsCastThisTurn = (hero.spellsCastThisTurn || 0) + 1;
        hero.lastSpellCastId = card.id;
        hero.spellFactionsCast = hero.spellFactionsCast || [];
        if (card.faction && !hero.spellFactionsCast.includes(card.faction)) hero.spellFactionsCast.push(card.faction);
        resolveEffect(game, who, card.spell, { sourceCard: card, chosenTarget: target, isSpell: true });
        if (Array.isArray(card.extra_spell_effects) && card.extra_spell_effects.length) {
          card.extra_spell_effects.forEach(extraEff => {
            if (!game.winner) resolveEffect(game, who, extraEff, { sourceCard: card, chosenTarget: target, isSpell: true });
          });
        }
        hero.graveyard.push(id);
        // Lorewalker Cho mirror aura on either side of the board!
        if (hasBoardAura(game, 'player', 'cho_mirror_spell') || hasBoardAura(game, 'enemy', 'cho_mirror_spell')) {
          const opp = side(game, opponent(who));
          if (opp.hand.length < 10) {
            opp.hand.push(card.id);
            game.log.push(`【游学映照】将《${card.name}》的复制置入了${opp.name}的手牌！`);
          }
        }
        // Trigger passive hero power spellburst (e.g. hero_dawngrasp_amber: permanent spellburst deal 1 random enemy damage!)
        if (hero.heroPower && hero.heroPower.passive && hero.heroPower.on_spell_cast_damage > 0 && !game.winner) {
          resolveEffect(game, who, { op: 'damage', target: 'random_enemy', value: hero.heroPower.on_spell_cast_damage }, { isSpell: false });
          game.log.push(`【${hero.heroPower.name}·法术迸发】随机对一个敌人造成 ${hero.heroPower.on_spell_cast_damage} 点伤害！`);
        }
        // Trigger on_spell_cast for friendly minions on board (Arcane Conductor, Flamewaker, Auctioneer, Antonidas!)
        hero.board.slice().forEach(u => {
          if (u.on_spell_cast && !game.winner && hero.board.some(live => live.uid === u.uid)) {
            resolveEffect(game, who, u.on_spell_cast, { sourceCard: game.catalog[u.cardId], selfUid: u.uid, isSpell: false });
          }
        });
        dispatchBoardTriggers(game, 'cast_spell', who, 'hero');
      }
      dispatchBoardTriggers(game, 'play_card', who, 'hero');
      hero.cardsPlayedThisTurn = (hero.cardsPlayedThisTurn || 0) + 1;
      if (hero.heroPowerRefreshOnPlay) {
        if (hero.heroPowerUsed && hero.heroPower && hero.heroPower.refresh_cost_to != null) {
          hero.heroPower.cost = hero.heroPower.refresh_cost_to;
        }
        hero.heroPowerUsed = false;
      }
      const limboIdx = hero.limbo.lastIndexOf(id);
      if (limboIdx >= 0) hero.limbo.splice(limboIdx, 1);
    } finally {
      hero.limbo = [];
    }
    resolveDeaths(game);
    return card;
  }

  function useHeroPower(game, who, target) {
    assert(game.phase === 'play' && game.active === who && !game.winner, '现在不能使用英雄技能');
    assert(!game.pendingDiscover, '请先完成发现三选一');
    const hero = side(game, who);
    const foe = opponent(who);
    const power = hero.heroPower;
    assert(power && !power.passive, '当前英雄技能为被动技能，无需手动点击');
    assert(!hero.heroPowerUsed, '本回合已使用过英雄技能');
    assert(hero.mana >= (power.cost || 0), '法力水晶不足');

    const chosen = target || 'enemy_hero';
    if (chosen !== 'enemy_hero' && chosen !== 'self_hero') {
      const foundTgt = findUnit(game, chosen);
      if (foundTgt && foundTgt.unit) {
        assert(!foundTgt.unit.keywords.includes('elusive'), '无法以扰魔随从为英雄技能目标');
        assert(!foundTgt.unit.keywords.includes('stealth'), '无法以潜行随从为英雄技能目标');
      }
    }
    hero.mana -= (power.cost || 0);
    hero.heroPowerUsed = true;

    if (power.armor > 0) gainArmor(game, who, power.armor);
    if (power.heal > 0) healHero(game, who, power.heal);
    if (power.gain_mana > 0) {
      const cap = hero.maxManaCap || 10;
      hero.mana = Math.min(cap, hero.mana + power.gain_mana);
    }
    if (power.gain_max_mana > 0) {
      const cap = hero.maxManaCap || 10;
      hero.maxMana = Math.min(cap, hero.maxMana + power.gain_max_mana);
      hero.mana = Math.min(cap, hero.mana + power.gain_max_mana);
    }
    if (power.draw > 0) draw(game, who, power.draw);
    if (power.summon_card_id && game.catalog[power.summon_card_id]) {
      const sCnt = clamp(power.summon_count || 1, 1, 3);
      for (let si = 0; si < sCnt && hero.board.length < 7; si += 1) {
        summon(game, who, game.catalog[power.summon_card_id], true);
      }
    }
    if (power.special) {
      const opp = side(game, foe);
      if (power.special === 'summon_from_deck_no_bc') {
        const mIdx = hero.deck.findIndex(id => game.catalog[id] && game.catalog[id].type === 'minion');
        if (mIdx >= 0 && hero.board.length < 7) {
          const [cid] = hero.deck.splice(mIdx, 1);
          const u = summon(game, who, game.catalog[cid], true);
          if (u) game.log.push(`【空钩垂钓】${hero.name}从牌库直接钓出《${u.name}》！`);
        }
      } else if (power.special === 'garr_pulse') {
        [...hero.board, ...opp.board].forEach(u => hitUnit(game, hero.board.includes(u) ? who : foe, u, 1, {}));
        resolveDeaths(game);
      } else if (power.special === 'steal_player_deck_card') {
        if (opp.deck.length && hero.hand.length < 10) {
          const cid = opp.deck[Math.floor(game.random() * opp.deck.length)];
          hero.hand.push(cid);
          game.log.push(`【顺手牵羊】${hero.name}复制了一张对手牌库里的卡牌！`);
        }
      } else if (power.special === 'buff_friendly_rush' && hero.board.length) {
        const pick = hero.board[Math.floor(game.random() * hero.board.length)];
        pick.attack += 2;
        if (!pick.keywords.includes('rush')) pick.keywords.push('rush');
        if (pick.attacksLeft <= 0) { pick.attacksLeft = 1; pick.rushOnly = true; }
      } else if (power.special === 'trigger_friendly_dr') {
        const drUnits = hero.board.filter(u => Boolean(u.deathrattle));
        if (drUnits.length) {
          const pick = drUnits[Math.floor(game.random() * drUnits.length)];
          resolveEffect(game, who, pick.deathrattle, { sourceCard: game.catalog[pick.cardId], selfUid: pick.uid, isSpell: false });
          resolveDeaths(game);
        }
      } else if (power.special === 'destroy_enemy_minion' && opp.board.length) {
        const pick = opp.board.slice().sort((a, b) => (b.attack + b.health) - (a.attack + a.health))[0];
        if (pick) { pick.health = 0; pushEvent(game, { kind: 'destroy', who: foe, target: pick.uid }); resolveDeaths(game); }
      } else if (power.special === 'give_dream_card') {
        resolveEffect(game, who, { op: 'ysera_dream', target: 'self_hero', value: 1 }, { isSpell: false });
      } else if (power.special === 'burn_player_deck' && opp.deck.length) {
        const burned = opp.deck.pop();
        opp.graveyard.push(burned);
        game.log.push(`【删史焚卷】烧毁了对手牌库顶的《${(game.catalog[burned] && game.catalog[burned].name) || burned}》！`);
      } else if (power.special === 'buff_all_friendly') {
        hero.board.forEach(u => { u.attack += 1; u.health += 1; u.maxHealth += 1; pushEvent(game, { kind: 'buff', who, target: u.uid, attack: 1, health: 1 }); });
      } else if (power.special === 'humility_random_enemy' && opp.board.length) {
        const pick = opp.board.slice().sort((a, b) => b.attack - a.attack)[0];
        if (pick) { pick.attack = 1; game.log.push(`【王权制衡】将《${pick.name}》的攻击力降为了 1！`); }
      } else if (power.special === 'ragnaros_4') {
        const pool = ['hero', ...opp.board.filter(u => u.health > 0).map(u => u.uid)];
        const pick = pool[Math.floor(game.random() * pool.length)] || 'hero';
        if (pick === 'hero') damageHero(game, foe, 4);
        else { const f = findUnit(game, pick); if (f) hitUnit(game, f.who, f.unit, 4, {}); }
        resolveDeaths(game);
      } else if (power.special === 'buff_random_shield' && hero.board.length) {
        const pick = hero.board[Math.floor(game.random() * hero.board.length)];
        pick.attack += 2; pick.health += 2; pick.maxHealth += 2;
        if (!pick.keywords.includes('divine_shield')) pick.keywords.push('divine_shield');
      }
    }

    let tgtLabel = '';
    if (power.damage > 0) {
      if (chosen === 'enemy_hero' || chosen === 'hero') {
        tgtLabel = side(game, foe).name;
        const d = damageHero(game, foe, power.damage);
        if (power.lifesteal && d > 0) healHero(game, who, d);
        if (power.apply_burn > 0) {
          side(game, foe).pendingBurn = (side(game, foe).pendingBurn || 0) + power.apply_burn;
        }
        game.log.push(`${hero.name}发动【${power.name}】，对${tgtLabel}造成${power.damage}点伤害`);
      } else {
        const found = findUnit(game, chosen);
        assert(found && found.who === foe && !found.unit.keywords.includes('stealth') && !found.unit.keywords.includes('elusive'), '技能目标无效、潜行或魔免');
        tgtLabel = found.unit.name;
        const d = hitUnit(game, found.who, found.unit, power.damage, { freeze: Boolean(power.freeze) });
        if (power.lifesteal && d > 0) healHero(game, who, d);
        if (power.apply_burn > 0 && found.unit.health > 0) {
          found.unit.pendingBurn = (found.unit.pendingBurn || 0) + power.apply_burn;
        }
        const killed = found.unit.health <= 0;
        game.log.push(`${hero.name}发动【${power.name}】，对${tgtLabel}造成${power.damage}点伤害`);
        if (killed && power.kill_draw > 0) draw(game, who, power.kill_draw);
        if (killed && power.kill_summon_id && game.catalog[power.kill_summon_id] && hero.board.length < 7) {
          summon(game, who, game.catalog[power.kill_summon_id], true);
        }
        resolveDeaths(game);
      }
    } else {
      game.log.push(`${hero.name}发动【${power.name}】`);
    }
    recordHistory(game, {
      side: who,
      kind: 'power',
      icon: '誓',
      title: `${who === 'player' ? '我方' : '敌方'}发动【${power.name}】`,
      detail: `${tgtLabel ? `目标：${tgtLabel} · ` : ''}${power.desc || ''}`
    });
    checkWinner(game);
    return power;
  }

  function discardFromHand(game, ownerWho, count) {
    const hero = side(game, ownerWho);
    const n = clamp(count, 0, 5);
    for (let i = 0; i < n && hero.hand.length > 0 && !game.winner; i += 1) {
      const idx = Math.floor(game.random() * hero.hand.length);
      const [cardId] = hero.hand.splice(idx, 1);
      if (!cardId) continue;
      hero.graveyard.push(cardId);
      const card = game.catalog[cardId];
      const cname = (card && card.name) || cardId;
      game.log.push(`${hero.name}弃掉了《${cname}》`);
      dispatchBoardTriggers(game, 'discard', ownerWho, 'hero');
      recordHistory(game, { side: ownerWho, kind: 'discard', icon: '弃', cardId, title: `弃牌：《${cname}》`, detail: `${hero.name}随机弃掉了《${cname}》。` });
      if (card && card.on_discard) {
        if (card.on_discard.op === 'summon' && !card.on_discard.card_id && card.type === 'minion') {
          if (hero.board.length < 7) {
            summon(game, ownerWho, card, true);
            game.log.push(`《${cname}》被弃时自动跳上战场！`);
          }
        } else {
          resolveEffect(game, ownerWho, card.on_discard, { sourceCard: card, isSpell: false });
        }
      }
    }
  }

  function chooseDiscover(game, optionIndex) {
    assert(game.pendingDiscover && Array.isArray(game.pendingDiscover.options), '当前没有待选择的发现项');
    const pending = game.pendingDiscover;
    const idx = clamp(optionIndex, 0, pending.options.length - 1);
    const cardId = pending.options[idx];
    const hero = side(game, pending.who);
    game.pendingDiscover = null;
    if (cardId && game.catalog[cardId]) {
      if (hero.hand.length < 10) {
        hero.hand.push(cardId);
        const cname = game.catalog[cardId].name;
        game.log.push(`${hero.name}发现了《${cname}》并置入手牌`);
        recordHistory(game, { side: pending.who, kind: 'discover', icon: '觅', cardId, title: `发现：《${cname}》`, detail: `从${pending.label || '牌堆'}发现了《${cname}》的复制。` });
      } else {
        hero.graveyard.push(cardId);
        game.log.push(`${hero.name}手牌已满，发现的卡牌化作余烬`);
      }
    }
    return cardId;
  }

  function resolveEffect(game, who, effect, ctx) {
    if (!effect || game.winner) return;
    game.triggerDepth = (game.triggerDepth || 0) + 1;
    if (game.triggerDepth > MAX_TRIGGER_DEPTH) {
      game.log.push('契约回路达到触发上限，强制收束连锁');
      game.triggerDepth -= 1;
      return;
    }

    try {
      const enemy = opponent(who);
      const mine = side(game, who);
      const foe = side(game, enemy);
      const cap = mine.maxManaCap || 10;
      const sourceCard = ctx && ctx.sourceCard;
      const isSpell = Boolean(ctx && ctx.isSpell);
      const hasLifesteal = Boolean(sourceCard && sourceCard.keywords && sourceCard.keywords.includes('lifesteal'));
      const hasFreeze = Boolean(sourceCard && sourceCard.keywords && sourceCard.keywords.includes('freeze'));
      const bonus = isSpell ? spellPower(game, who) : 0;
      const rawTarget = CHOOSE_TARGETS.has(effect.target) ? ((ctx && ctx.chosenTarget) || '') : effect.target;
      let totalDamageDealt = 0;

      if (effect.op === 'draw') {
        draw(game, rawTarget === 'enemy_hero' ? enemy : who, effect.value);
      } else if (effect.op === 'armor') {
        gainArmor(game, rawTarget === 'enemy_hero' ? enemy : who, (effect.value || 0) + bonus);
      } else if (effect.op === 'gain_mana') {
        mine.mana = Math.min(cap, mine.mana + effect.value);
      } else if (effect.op === 'gain_max_mana') {
        mine.maxMana = Math.min(cap, mine.maxMana + effect.value);
        if (!effect.empty) mine.mana = Math.min(cap, mine.mana + effect.value);
      } else if (effect.op === 'heal') {
        const healVal = (effect.value || 0) + bonus;
        const healUnit = (ownerKey, u) => {
          const beforeHp = u.health;
          u.health = Math.min(u.maxHealth, u.health + healVal);
          const actualH = u.health - beforeHp;
          const overH = (beforeHp + healVal) - u.maxHealth;
          if (actualH > 0) {
            pushEvent(game, { kind: 'heal', who: ownerKey, target: u.uid, value: actualH });
            dispatchBoardTriggers(game, 'healed', ownerKey, u.uid);
          }
          if (overH > 0) {
            dispatchBoardTriggers(game, 'overhealed', ownerKey, u.uid);
          }
        };
        if (rawTarget === 'enemy_hero') healHero(game, enemy, healVal);
        else if (rawTarget === 'all_friendly_minions') mine.board.slice().forEach(u => healUnit(who, u));
        else if (rawTarget === 'all_minions') {
          mine.board.slice().forEach(u => healUnit(who, u));
          foe.board.slice().forEach(u => healUnit(enemy, u));
        } else if (rawTarget === 'all_characters') {
          healHero(game, who, healVal);
          healHero(game, enemy, healVal);
          mine.board.slice().forEach(u => healUnit(who, u));
          foe.board.slice().forEach(u => healUnit(enemy, u));
        } else if (rawTarget === 'random_friendly_minion') {
          const pool = mine.board.filter(u => u.health > 0);
          if (pool.length) healUnit(who, pool[Math.floor(game.random() * pool.length)]);
        } else if (rawTarget && rawTarget !== 'self_hero' && rawTarget !== 'self') {
          const found = findUnit(game, rawTarget);
          if (found) healUnit(found.who, found.unit);
          else healHero(game, who, healVal);
        } else {
          healHero(game, who, healVal);
        }
      } else if (effect.op === 'damage') {
        const dmg = Math.max(0, (effect.value || 0) + bonus);
        if (rawTarget === 'player_hero') {
          totalDamageDealt += damageHero(game, 'player', dmg);
        } else if (rawTarget === 'enemy_hero') {
          totalDamageDealt += damageHero(game, enemy, dmg);
        } else if (rawTarget === 'self_hero') {
          totalDamageDealt += damageHero(game, who, dmg);
        } else if (rawTarget === 'all_characters') {
          totalDamageDealt += damageHero(game, who, dmg);
          totalDamageDealt += damageHero(game, enemy, dmg);
          mine.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, who, u, dmg, { freeze: hasFreeze });
          });
          foe.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, enemy, u, dmg, { freeze: hasFreeze });
          });
        } else if (rawTarget === 'all_minions') {
          mine.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, who, u, dmg, { freeze: hasFreeze });
          });
          foe.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, enemy, u, dmg, { freeze: hasFreeze });
          });
        } else if (rawTarget === 'all_enemy_minions') {
          foe.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, enemy, u, dmg, { freeze: hasFreeze });
          });
        } else if (rawTarget === 'all_enemies') {
          totalDamageDealt += damageHero(game, enemy, dmg);
          foe.board.slice().forEach(u => {
            totalDamageDealt += hitUnit(game, enemy, u, dmg, { freeze: hasFreeze });
          });
        } else if (rawTarget === 'random_enemy_minion') {
          const pool = foe.board.filter(u => u.health > 0 && !u.keywords.includes('stealth'));
          if (pool.length) {
            const pick = pool[Math.floor(game.random() * pool.length)];
            totalDamageDealt += hitUnit(game, enemy, pick, dmg, { freeze: hasFreeze });
          }
        } else if (rawTarget === 'random_enemy') {
          const pool = ['enemy_hero', ...foe.board.filter(u => !u.keywords.includes('stealth')).map(u => u.uid)];
          const pick = pool[Math.floor(game.random() * pool.length)] || 'enemy_hero';
          if (pick === 'enemy_hero') totalDamageDealt += damageHero(game, enemy, dmg);
          else {
            const f = findUnit(game, pick);
            if (f) totalDamageDealt += hitUnit(game, f.who, f.unit, dmg, { freeze: hasFreeze });
          }
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) totalDamageDealt += hitUnit(game, found.who, found.unit, dmg, { freeze: hasFreeze });
        }
        if (hasLifesteal && totalDamageDealt > 0) {
          healHero(game, who, totalDamageDealt);
        }
      } else if (effect.op === 'summon') {
        const token = game.catalog[effect.card_id] || (ctx && ctx.sourceCard && ctx.sourceCard.type === 'minion' ? ctx.sourceCard : null);
        if (token && token.type === 'minion') {
          const count = Math.max(1, effect.value || 1);
          for (let i = 0; i < count; i += 1) {
            if (mine.board.length < 7) summon(game, who, token, true);
          }
        }
      } else if (effect.op === 'buff') {
        const buffSrc = (ctx && ctx.sourceCard && ctx.sourceCard.name) || '战阵增益';
        const applyBuff = u => {
          const da = effect.attack || 0;
          const dh = effect.health || 0;
          const kws = effect.grant_keywords || [];
          u.attack = Math.max(0, u.attack + da);
          u.health += dh;
          u.maxHealth += Math.max(0, dh);
          kws.forEach(k => { if (!u.keywords.includes(k)) u.keywords.push(k); });
          u.buffs = u.buffs || [];
          u.buffs.push({ source: buffSrc, atk: da, hp: dh, kws: kws.slice() });
          pushEvent(game, { kind: 'buff', who, target: u.uid, attack: da, health: dh });
        };
        if (rawTarget === 'all_friendly_minions') {
          mine.board.forEach(u => {
            if (ctx && ctx.selfUid && u.uid === ctx.selfUid) return;
            applyBuff(u);
          });
        } else if (rawTarget === 'all_minions') {
          mine.board.forEach(applyBuff);
          foe.board.forEach(applyBuff);
        } else if (rawTarget === 'random_friendly_minion') {
          const pool = mine.board.filter(u => u.health > 0 && (!ctx || !ctx.selfUid || u.uid !== ctx.selfUid));
          if (pool.length) applyBuff(pool[Math.floor(game.random() * pool.length)]);
        } else if (rawTarget === 'self' && ctx && ctx.selfUid) {
          const f = findUnit(game, ctx.selfUid);
          if (f) applyBuff(f.unit);
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) applyBuff(found.unit);
        }
      } else if (effect.op === 'buff_spell_damage') {
        const targetUid = rawTarget === 'self' ? (ctx && ctx.selfUid) : rawTarget;
        const found = targetUid ? findUnit(game, targetUid) : null;
        if (found) {
          const inc = Math.max(1, effect.value || 1);
          found.unit.spellDamage = (found.unit.spellDamage || 0) + inc;
          if (!found.unit.keywords.includes('spell_damage')) found.unit.keywords.push('spell_damage');
          if (effect.attack) found.unit.attack = Math.max(0, found.unit.attack + effect.attack);
          if (effect.health) { found.unit.health += effect.health; found.unit.maxHealth += Math.max(0, effect.health); }
          pushEvent(game, { kind: 'spell_damage', who: found.who, target: found.unit.uid, value: inc });
          game.log.push(`${found.unit.name}法术伤害+${inc}（当前法强+${found.unit.spellDamage}）`);
        }
      } else if (effect.op === 'destroy') {
        if (rawTarget === 'all_minions') {
          [...mine.board, ...foe.board].forEach(u => { u.health = 0; pushEvent(game, { kind: 'destroy', who, target: u.uid }); });
          game.log.push('毁灭之力席卷全场，所有随从化为灰烬！');
        } else if (rawTarget === 'all_enemy_minions') {
          foe.board.forEach(u => { u.health = 0; pushEvent(game, { kind: 'destroy', who: enemy, target: u.uid }); });
        } else if (rawTarget === 'random_enemy_minion') {
          if (foe.board.length) {
            const pick = foe.board[Math.floor(game.random() * foe.board.length)];
            pick.health = 0;
            pushEvent(game, { kind: 'destroy', who: enemy, target: pick.uid });
            game.log.push(`精准消灭了《${pick.name}》`);
          }
        } else if (rawTarget === 'random_enemy') {
          const pool = foe.board.filter(u => u.health > 0);
          if (pool.length) {
            const pick = pool[Math.floor(game.random() * pool.length)];
            pick.health = 0;
            pushEvent(game, { kind: 'destroy', who: enemy, target: pick.uid });
            game.log.push(`精准消灭了《${pick.name}》`);
          }
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) {
            found.unit.health = 0;
            pushEvent(game, { kind: 'destroy', who: found.who, target: found.unit.uid });
            game.log.push(`直接消灭了《${found.unit.name}》`);
          }
        }
      } else if (effect.op === 'silence') {
        const doSilence = u => {
          u.keywords = [];
          u.deathrattle = null;
          u.on_attack = null;
          u.on_turn_start = null;
          u.on_turn_end = null;
          u.on_spell_cast = null;
          u.on_minion_summon = null;
          u.on_damage_taken = null;
          u.on_hero_damage = null;
          u.triggers = [];
          u.spellDamage = 0;
          u.frozen = false;
          const baseCard = game.catalog[u.cardId];
          if (baseCard) {
            u.attack = baseCard.attack;
            u.maxHealth = baseCard.health;
            u.health = Math.min(u.health, baseCard.health);
          }
          pushEvent(game, { kind: 'silence', who, target: u.uid });
          game.log.push(`《${u.name}》被沉默了`);
        };
        if (rawTarget === 'all_enemy_minions') foe.board.forEach(doSilence);
        else if (rawTarget === 'all_minions') { mine.board.forEach(doSilence); foe.board.forEach(doSilence); }
        else if (rawTarget === 'random_enemy_minion') {
          if (foe.board.length) doSilence(foe.board[Math.floor(game.random() * foe.board.length)]);
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) doSilence(found.unit);
        }
      } else if (effect.op === 'mind_control') {
        let found = rawTarget ? findUnit(game, rawTarget) : null;
        if (!found && rawTarget === 'random_enemy_minion' && foe.board.length) {
          found = { who: enemy, unit: foe.board[Math.floor(game.random() * foe.board.length)] };
        }
        if (found && found.who === enemy) {
          foe.board = foe.board.filter(u => u.uid !== found.unit.uid);
          if (mine.board.length < 7) {
            found.unit.attacksLeft = found.unit.keywords.includes('charge') ? 1 : 0;
            found.unit.rushOnly = false;
            mine.board.push(found.unit);
            pushEvent(game, { kind: 'mind_control', who, target: found.unit.uid, name: found.unit.name });
            game.log.push(`${mine.name}夺取了《${found.unit.name}》的控制权！`);
          } else {
            found.unit.health = 0;
            foe.graveyard.push(found.unit.cardId);
            game.log.push(`战场已满，《${found.unit.name}》在精神震荡中溃散`);
          }
        }
      } else if (effect.op === 'bounce') {
        const doBounce = (ownerKey, u) => {
          const ownerHero = side(game, ownerKey);
          ownerHero.board = ownerHero.board.filter(x => x.uid !== u.uid);
          pushEvent(game, { kind: 'bounce', who: ownerKey, target: u.uid, name: u.name });
          if (ownerHero.hand.length < 10) {
            ownerHero.hand.push(u.cardId);
            game.log.push(`《${u.name}》被弹回${ownerHero.name}手牌`);
          } else {
            ownerHero.graveyard.push(u.cardId);
            game.log.push(`${ownerHero.name}手牌已满，《${u.name}》化作余烬`);
          }
        };
        if (rawTarget === 'all_minions') {
          mine.board.slice().forEach(u => doBounce(who, u));
          foe.board.slice().forEach(u => doBounce(enemy, u));
        } else if (rawTarget === 'all_enemy_minions') {
          foe.board.slice().forEach(u => doBounce(enemy, u));
        } else if (rawTarget === 'random_enemy_minion') {
          if (foe.board.length) doBounce(enemy, foe.board[Math.floor(game.random() * foe.board.length)]);
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) doBounce(found.who, found.unit);
        }
      } else if (effect.op === 'grant_deathrattle') {
        const applyDr = u => {
          if (effect.attack) u.attack = Math.max(0, u.attack + effect.attack);
          if (effect.health) { u.health += effect.health; u.maxHealth += Math.max(0, effect.health); }
          (effect.grant_keywords || []).forEach(k => { if (!u.keywords.includes(k)) u.keywords.push(k); });
          if (effect.grant_effect) u.deathrattle = clone(effect.grant_effect);
        };
        if (rawTarget === 'all_friendly_minions') mine.board.forEach(applyDr);
        else if (rawTarget === 'random_friendly_minion') {
          if (mine.board.length) {
            const pick = mine.board[Math.floor(game.random() * mine.board.length)];
            applyDr(pick);
          }
        } else if (rawTarget) {
          const found = findUnit(game, rawTarget);
          if (found) applyDr(found.unit);
        }
      } else if (effect.op === 'discard') {
        discardFromHand(game, rawTarget === 'enemy_hand' ? enemy : who, effect.value || 1);
      } else if (effect.op === 'swap_hands') {
        const tmp = mine.hand;
        mine.hand = foe.hand;
        foe.hand = tmp;
        game.log.push('双生戏法发动：双方交换了全部手牌！');
        recordHistory(game, { side: who, kind: 'swap', icon: '换', title: '双方交换手牌！', detail: `${mine.name}与${foe.name}互换了所有手牌。` });
      } else if (effect.op === 'swap_decks') {
        const tmp = mine.deck;
        mine.deck = foe.deck;
        foe.deck = tmp;
        game.log.push('换家魔术发动：双方交换了整副牌库！');
        recordHistory(game, { side: who, kind: 'swap', icon: '库', title: '双方交换牌库！', detail: `${mine.name}与${foe.name}互换了剩余牌库。` });
      } else if (effect.op === 'add_card') {
        const cid = effect.card_id;
        const cnt = Math.max(1, effect.value || 1);
        for (let i = 0; i < cnt; i += 1) {
          if (cid && game.catalog[cid] && mine.hand.length < 10) mine.hand.push(cid);
        }
      } else if (effect.op === 'discover_from') {
        const src = effect.source || 'self_deck';
        const labelMap = { self_deck: '我方牌库', enemy_deck: '敌方牌库', enemy_hand: '敌方手牌', self_hand: '我方手牌' };
        const zone = src === 'enemy_deck' ? foe.deck : src === 'enemy_hand' ? foe.hand : src === 'self_hand' ? mine.hand : mine.deck;
        const unique = Array.from(new Set(zone)).filter(id => Boolean(game.catalog[id]));
        const picked = shuffle(unique, game.random).slice(0, 3);
        if (picked.length) {
          if (who === 'player' && game.active === 'player' && game.interactiveDiscover) {
            game.pendingDiscover = { who, source: src, label: labelMap[src] || '牌堆', options: picked };
          } else {
            picked.sort((a, b) => (game.catalog[b].cost || 0) - (game.catalog[a].cost || 0));
            if (mine.hand.length < 10) {
              mine.hand.push(picked[0]);
              game.log.push(`${mine.name}从${labelMap[src] || '牌堆'}发现了一张牌`);
            }
          }
        }
      } else if (effect.op === 'chaos_cast') {
        const times = clamp(effect.value || 5, 1, 10);
        for (let i = 0; i < times && !game.winner; i += 1) {
          const roll = Math.floor(game.random() * 6);
          if (roll === 0) resolveEffect(game, who, { op: 'damage', target: 'random_enemy', value: 3 }, { isSpell: false });
          else if (roll === 1) resolveEffect(game, who, { op: 'damage', target: 'all_enemy_minions', value: 2 }, { isSpell: false });
          else if (roll === 2) resolveEffect(game, who, { op: 'heal', target: 'self_hero', value: 4 }, { isSpell: false });
          else if (roll === 3) resolveEffect(game, who, { op: 'armor', target: 'self_hero', value: 4 }, { isSpell: false });
          else if (roll === 4) resolveEffect(game, who, { op: 'draw', target: 'self_hero', value: 1 }, { isSpell: false });
          else resolveEffect(game, who, { op: 'buff', target: 'all_friendly_minions', attack: 1, health: 1 }, { isSpell: false });
        }
      } else if (effect.op === 'reno_full_heal') {
        if (isHighlander(mine)) {
          const need = Math.max(0, mine.maxHealth - mine.health);
          if (need > 0) healHero(game, who, need);
          game.log.push(`【宇宙触发】“我们要发财啦！”${mine.name}瞬间恢复所有生命值！`);
        } else {
          game.log.push('牌库中仍有重复卡牌，未触发宇宙满血效果。');
        }
      } else if (effect.op === 'zephrys_wish') {
        if (isHighlander(mine)) {
          const wishPool = [];
          if (foe.board.length >= 3 && game.catalog.spell_twisting_nether) wishPool.push('spell_twisting_nether');
          if (mine.health <= 15 && game.catalog.ch6_spell_tidal_heal) wishPool.push('ch6_spell_tidal_heal');
          if (game.catalog.tok_antonidas_fireball) wishPool.push('tok_antonidas_fireball');
          if (game.catalog.spell_assassinate) wishPool.push('spell_assassinate');
          if (game.catalog.spell_silence_ward) wishPool.push('spell_silence_ward');
          const opts = Array.from(new Set(wishPool)).slice(0, 3);
          if (opts.length) {
            if (who === 'player' && game.interactiveDiscover) {
              game.pendingDiscover = { who, source: 'zephrys', label: '完美许愿池', options: opts };
            } else if (mine.hand.length < 10) {
              mine.hand.push(opts[0]);
            }
            game.log.push('【宇宙触发】“你的愿望，我的使命！”神灯献上最完美的解牌！');
          }
        }
      } else if (effect.op === 'edwin_combo') {
        const cnt = Math.max(0, mine.cardsPlayedThisTurn || 0);
        const f = ctx && ctx.selfUid ? findUnit(game, ctx.selfUid) : null;
        if (f && cnt > 0) {
          f.unit.attack += cnt * 2;
          f.unit.health += cnt * 2;
          f.unit.maxHealth += cnt * 2;
          game.log.push(`【连击×${cnt}】${f.unit.name}获得 +${cnt * 2}/+${cnt * 2}！`);
        }
      } else if (effect.op === 'shudderwock_replay') {
        const prevs = (mine.battlecriesPlayed || []).slice(-8);
        game.log.push(`【现实撕裂】重放本局 ${prevs.length} 次历史战吼！`);
        for (const item of prevs) {
          if (game.winner) break;
          const effCopy = clone(item.effect);
          if (effCopy.target === 'choose') {
            effCopy.target = effCopy.op === 'damage' ? 'random_enemy' : (effCopy.op === 'destroy' ? 'random_enemy_minion' : 'self_hero');
          }
          resolveEffect(game, who, effCopy, { sourceCard: game.catalog[item.cardId], selfUid: ctx && ctx.selfUid, isSpell: false });
        }
      } else if (effect.op === 'nzoth_resurrect') {
        const ids = shuffle((mine.deadDeathrattleIds || []).slice(), game.random);
        let cnt = 0;
        for (const cid of ids) {
          if (mine.board.length >= 7) break;
          if (game.catalog[cid] && game.catalog[cid].type === 'minion') {
            summon(game, who, game.catalog[cid], true);
            cnt += 1;
          }
        }
        game.log.push(`【古神唤灵】复活了 ${cnt} 名亡语随从！`);
      } else if (effect.op === 'guldan_resurrect') {
        const ids = shuffle((mine.deadDemonIds || []).slice(), game.random);
        let cnt = 0;
        for (const cid of ids) {
          if (mine.board.length >= 7) break;
          if (game.catalog[cid] && game.catalog[cid].type === 'minion') {
            summon(game, who, game.catalog[cid], true);
            cnt += 1;
          }
        }
        game.log.push(`【红莲冥唤】复活了 ${cnt} 名炎盟魔族随从！`);
      } else if (effect.op === 'denathrius_burst') {
        const shots = clamp(5 + (mine.deadMinionCount || 0), 5, 30);
        let healed = 0;
        for (let i = 0; i < shots && !game.winner; i += 1) {
          const pool = ['enemy_hero', ...foe.board.filter(u => u.health > 0).map(u => u.uid)];
          const pick = pool[Math.floor(game.random() * pool.length)] || 'enemy_hero';
          if (pick === 'enemy_hero') healed += damageHero(game, enemy, 1);
          else {
            const f = findUnit(game, pick);
            if (f) healed += hitUnit(game, f.who, f.unit, 1, {});
          }
        }
        if (healed > 0) healHero(game, who, healed);
        game.log.push(`【注能审判】对敌人随机倾泻 ${shots} 点吸血伤害！`);
      } else if (effect.op === 'set_hero_hp') {
        const tgtWho = rawTarget === 'self_hero' ? who : enemy;
        const tgtHero = side(game, tgtWho);
        tgtHero.health = Math.min(tgtHero.maxHealth, 15);
        game.log.push(`【生命之焰】将${tgtHero.name}的剩余生命值直接定格为 15！`);
      } else if (effect.op === 'destroy_taunt') {
        const found = rawTarget ? findUnit(game, rawTarget) : null;
        if (found && found.unit.keywords.includes('taunt')) {
          found.unit.health = 0;
          game.log.push(`【破盾斩杀】瞬间消灭了嘲讽随从《${found.unit.name}》！`);
        }
      } else if (effect.op === 'deathwing_wipe') {
        [...mine.board, ...foe.board].forEach(u => {
          if (ctx && ctx.selfUid && u.uid === ctx.selfUid) return;
          u.health = 0;
        });
        discardFromHand(game, who, mine.hand.length);
        game.log.push('【灭世掀桌】消灭所有其他随从并弃掉全部手牌！');
      } else if (effect.op === 'eat_enemy_minion') {
        const mIndices = [];
        foe.hand.forEach((cid, i) => { if (game.catalog[cid] && game.catalog[cid].type === 'minion') mIndices.push(i); });
        if (mIndices.length) {
          const pickIdx = mIndices[Math.floor(game.random() * mIndices.length)];
          const [eatenId] = foe.hand.splice(pickIdx, 1);
          const eaten = game.catalog[eatenId];
          foe.graveyard.push(eatenId);
          const f = ctx && ctx.selfUid ? findUnit(game, ctx.selfUid) : null;
          if (f && eaten) {
            f.unit.attack += eaten.attack;
            f.unit.health += eaten.health;
            f.unit.maxHealth += eaten.health;
            game.log.push(`【吃手手！】一口吞掉对手手牌里的《${eaten.name}》，获得 +${eaten.attack}/+${eaten.health}！`);
          }
        }
      } else if (effect.op === 'theotar_swap') {
        if (foe.hand.length && mine.hand.length < 10) {
          const stealIdx = Math.floor(game.random() * foe.hand.length);
          const [stolen] = foe.hand.splice(stealIdx, 1);
          mine.hand.push(stolen);
          game.log.push(`【顺手牵羊】先从对手手牌偷取了一张《${(game.catalog[stolen] && game.catalog[stolen].name) || stolen}》！`);
        }
        if (mine.hand.length && foe.hand.length) {
          const myIdx = Math.floor(game.random() * mine.hand.length);
          const foeIdx = Math.floor(game.random() * foe.hand.length);
          const myCard = mine.hand[myIdx];
          mine.hand[myIdx] = foe.hand[foeIdx];
          foe.hand[foeIdx] = myCard;
          game.log.push('【癫狂交换】再与对手精准发现并互换了一张手牌！');
        }
      } else if (effect.op === 'spell_cost_mod') {
        const delta = Number(effect.attack || effect.value || 5);
        foe.nextTurnSpellCostMod = (foe.nextTurnSpellCostMod || 0) + delta;
        game.log.push(delta > 0 ? `【法术封锁】对手下回合所有法术法力消耗 +${delta}！` : '【魔力风暴】对手下回合所有法术法力消耗变为 0！');
      } else if (effect.op === 'thaurissan_discount') {
        mine.handDiscount = Math.min(5, (mine.handDiscount || 0) + 1);
        game.log.push(`【大帝减费】${mine.name}的手牌法力消耗永久 -1（当前累计 -${mine.handDiscount}）！`);
      } else if (effect.op === 'extra_turn') {
        if (!mine.inExtraTurn) {
          mine.extraTurns = 1;
          game.log.push(`【时空之门开启】${mine.name}将在本回合结束后立即获得一个额外回合！`);
        }
      } else if (effect.op === 'myra_draw_all') {
        const n = mine.deck.length;
        for (let i = 0; i < n && !game.winner; i += 1) {
          const cid = mine.deck.shift();
          if (mine.hand.length < 10) mine.hand.push(cid);
          else mine.graveyard.push(cid);
        }
        game.log.push(`【不稳定元素】一口气抽空了剩余 ${n} 张牌库！`);
      } else if (effect.op === 'cthun_buff') {
        const inc = Math.max(1, effect.value || 2);
        mine.cthunAttack = (mine.cthunAttack || 6) + inc;
        mine.cthunHealth = (mine.cthunHealth || 6) + inc;
        game.log.push(`【古神祈祷】无论它在何处，你的沉睡古神获得 +${inc}/+${inc}（当前 ${mine.cthunAttack}/${mine.cthunHealth}）！`);
      } else if (effect.op === 'cthun_burst') {
        const f = ctx && ctx.selfUid ? findUnit(game, ctx.selfUid) : null;
        if (f) {
          f.unit.attack = Math.max(f.unit.attack, mine.cthunAttack || 6);
          f.unit.health = Math.max(f.unit.health, mine.cthunHealth || 6);
          f.unit.maxHealth = Math.max(f.unit.maxHealth, mine.cthunHealth || 6);
        }
        const shots = clamp(mine.cthunAttack || 6, 1, 24);
        for (let i = 0; i < shots && !game.winner; i += 1) {
          const pool = ['enemy_hero', ...foe.board.filter(u => u.health > 0).map(u => u.uid)];
          const pick = pool[Math.floor(game.random() * pool.length)] || 'enemy_hero';
          if (pick === 'enemy_hero') damageHero(game, enemy, 1);
          else {
            const u = findUnit(game, pick);
            if (u) hitUnit(game, u.who, u.unit, 1, {});
          }
        }
        game.log.push(`【古神降临】向所有敌人疯狂扫射 ${shots} 发虚空弹幕！`);
      } else if (effect.op === 'ysera_dream') {
        const dreams = ['tok_dream_sap', 'tok_dream_awakens', 'tok_dream_drake', 'tok_dream_nightmare'].filter(id => Boolean(game.catalog[id]));
        if (dreams.length && mine.hand.length < 10) {
          const pick = dreams[Math.floor(game.random() * dreams.length)];
          mine.hand.push(pick);
          game.log.push(`【梦境赐礼】获得一张专属梦境牌《${game.catalog[pick].name}》！`);
        }
      } else if (effect.op === 'vargoth_recast') {
        if (mine.lastSpellCastId && game.catalog[mine.lastSpellCastId] && game.catalog[mine.lastSpellCastId].spell && game.catalog[mine.lastSpellCastId].spell.op !== 'extra_turn') {
          const sp = clone(game.catalog[mine.lastSpellCastId].spell);
          if (sp.target === 'choose') sp.target = sp.op === 'damage' ? 'random_enemy' : 'self_hero';
          game.log.push(`【法术复读】再次自动施放《${game.catalog[mine.lastSpellCastId].name}》！`);
          resolveEffect(game, who, sp, { sourceCard: game.catalog[mine.lastSpellCastId], isSpell: true });
        }
      } else if (effect.op === 'summon_from_hand') {
        const mIndices = [];
        mine.hand.forEach((cid, i) => {
          const c = game.catalog[cid];
          if (c && c.type === 'minion' && (!effect.faction || c.faction === effect.faction)) mIndices.push(i);
        });
        if (mIndices.length && mine.board.length < 7) {
          const pickIdx = mIndices[Math.floor(game.random() * mIndices.length)];
          const [cid] = mine.hand.splice(pickIdx, 1);
          summon(game, who, game.catalog[cid], true);
          game.log.push(`【颅骨召唤】从手牌免费拉出了《${game.catalog[cid].name}》！`);
        }
      } else if (effect.op === 'equip_weapon_id') {
        if (effect.card_id && game.catalog[effect.card_id]) {
          equipWeapon(game, who, game.catalog[effect.card_id]);
          game.log.push(`【遗志传承】装备了传说武器《${game.catalog[effect.card_id].name}》！`);
        }
      } else if (effect.op === 'chance_draw') {
        if (game.random() < 0.5) {
          draw(game, who, 1);
          game.log.push('【垂钓上钩】成功钓起一张手牌！');
        }
      } else if (effect.op === 'summon_for_enemy') {
        const tok = game.catalog[effect.card_id];
        const cnt = Math.max(1, effect.value || 2);
        if (tok && tok.type === 'minion') {
          for (let i = 0; i < cnt; i += 1) {
            if (foe.board.length < 7) summon(game, enemy, tok, true);
          }
        }
      } else if (effect.op === 'discount_hand_spells') {
        const dec = Math.max(1, effect.value || 1);
        mine.cardDiscounts = mine.cardDiscounts || {};
        const seen = new Set();
        mine.hand.forEach(cid => {
          const c = game.catalog[cid];
          if (c && c.type === 'spell' && !seen.has(cid)) {
            seen.add(cid);
            mine.cardDiscounts[cid] = Math.min(5, (mine.cardDiscounts[cid] || 0) + dec);
          }
        });
        game.log.push(`【三曜减费】${mine.name}手牌中的所有法术牌法力值消耗永久 -${dec}！`);
      } else if (effect.op === 'volcano_mark_all') {
        damageHero(game, who, 1);
        mine.pendingHeal = (mine.pendingHeal || 0) + 2;
        mine.board.slice().forEach(u => {
          hitUnit(game, who, u, 1, {});
          if (u.health > 0) u.pendingHeal = (u.pendingHeal || 0) + 2;
        });
        damageHero(game, enemy, 1);
        foe.pendingBurn = (foe.pendingBurn || 0) + 2;
        foe.board.slice().forEach(u => {
          hitUnit(game, enemy, u, 1, {});
          if (u.health > 0) u.pendingBurn = (u.pendingBurn || 0) + 2;
        });
        game.log.push('【熔炉余烬】对全场所有角色造成1点伤害！我方下回合初恢复2血，敌方下回合初再受2伤！');
      } else if (effect.op === 'fatigue_self') {
        mine.fatigue = (mine.fatigue || 0) + 1;
        damageHero(game, who, mine.fatigue);
        game.log.push(`【逆风透支】${mine.name}承受了一次疲劳伤害（-${mine.fatigue}血）`);
      } else if (effect.op === 'roland_three_coins') {
        const logs = [];
        if (game.random() < 0.5) {
          foe.board.forEach(u => { u.attack += 2; pushEvent(game, { kind: 'buff', who: enemy, target: u.uid, attack: 2, health: 0 }); });
          logs.push('硬币①正：敌方全随从+2攻');
        } else {
          foe.board.forEach(u => { u.frozen = true; });
          logs.push('硬币①反：冻结敌方全随从');
        }
        if (game.random() < 0.5) {
          mine.maxMana = Math.min(cap, mine.maxMana + 2);
          mine.mana = Math.min(cap, mine.mana + 2);
          logs.push('硬币②正：获得2个实心法力水晶');
        } else {
          mine.overloadNextTurn = (mine.overloadNextTurn || 0) + 2;
          logs.push('硬币②反：下回合过载2法力');
        }
        if (game.random() < 0.5) {
          draw(game, enemy, 2);
          logs.push('硬币③正：敌方抽2张牌');
        } else {
          draw(game, who, 2);
          logs.push('硬币③反：己方抽2张牌');
        }
        game.log.push('【命运赌局】' + logs.join('；') + '！');
      } else if (effect.op === 'myra_refill_discount') {
        let drawn = 0;
        while (mine.hand.length < 10 && mine.deck.length > 0 && !game.winner) {
          draw(game, who, 1);
          drawn += 1;
        }
        mine.cardDiscounts = mine.cardDiscounts || {};
        const seen = new Set();
        mine.deck.forEach(cid => {
          if (!seen.has(cid)) {
            seen.add(cid);
            mine.cardDiscounts[cid] = Math.min(5, (mine.cardDiscounts[cid] || 0) + 1);
          }
        });
        game.log.push(`【头条孤注】抽满手牌（抽了${drawn}张），并使牌库剩余卡牌法力消耗永久 -1！`);
      } else if (effect.op === 'gain_random_bonus_keyword') {
        const kwPool = ['divine_shield', 'lifesteal', 'reborn', 'elusive', 'windfury', 'rush', 'poisonous', 'stealth'];
        const grantKw = f => {
          const pool = kwPool.filter(k => !f.unit.keywords.includes(k));
          if (pool.length) {
            const kw = pool[Math.floor(game.random() * pool.length)];
            f.unit.keywords.push(kw);
            if (kw === 'rush') { f.unit.attacksLeft = Math.max(f.unit.attacksLeft, 1); f.unit.rushOnly = true; }
            if (kw === 'windfury' && f.unit.attacksLeft > 0) f.unit.attacksLeft = 2;
            pushEvent(game, { kind: 'buff', who: f.who, target: f.unit.uid, attack: 0, health: 0 });
            game.log.push(`${f.unit.name}获得随机额外效果【${KEYWORD_LABELS[kw] || kw}】！`);
          }
        };
        if (rawTarget === 'all_friendly_minions') {
          mine.board.forEach(u => grantKw({ who, unit: u }));
        } else if (rawTarget === 'random_friendly_minion') {
          if (mine.board.length) grantKw({ who, unit: mine.board[Math.floor(game.random() * mine.board.length)] });
        } else if (rawTarget && rawTarget !== 'self' && rawTarget !== 'self_hero') {
          const f = findUnit(game, rawTarget);
          if (f) grantKw(f);
        } else if (ctx && ctx.selfUid) {
          const f = findUnit(game, ctx.selfUid);
          if (f) grantKw(f);
        }
      } else if (effect.op === 'prince_rally_cecilia') {
        const tok = game.catalog.tok_cecilia_1_1 || {
          id: 'tok_cecilia_1_1', name: '塞西莉亚', faction: 'royal', rarity: 'legendary',
          type: 'minion', cost: 1, attack: 1, health: 1, keywords: ['taunt'], tribe: 'human', token: true
        };
        if (mine.board.length < 7) summon(game, who, tok, true);
        const bonusPool = ['taunt', 'divine_shield', 'lifesteal', 'reborn', 'elusive', 'windfury', 'rush', 'poisonous', 'stealth'];
        const buffSrc = (ctx && ctx.sourceCard && ctx.sourceCard.name) || '罗塞利亚王储·圣铠承冠';
        mine.board.forEach(u => {
          u.attack += 1;
          u.health += 1;
          u.maxHealth += 1;
          const avail = bonusPool.filter(k => !u.keywords.includes(k));
          let kwText = '';
          if (avail.length) {
            const kw = avail[Math.floor(game.random() * avail.length)];
            u.keywords.push(kw);
            if (kw === 'rush') { u.attacksLeft = Math.max(u.attacksLeft, 1); u.rushOnly = true; }
            if (kw === 'windfury' && u.attacksLeft > 0) u.attacksLeft = 2;
            kwText = `、${KEYWORD_LABELS[kw] || kw}`;
          }
          u.buffs = u.buffs || [];
          u.buffs.push(`${buffSrc}：+1/+1${kwText}`);
          pushEvent(game, { kind: 'buff', who, target: u.uid, attack: 1, health: 1 });
        });
        game.log.push(`【${buffSrc}】召唤了1/1嘲讽【塞西莉亚】，并使所有友方随从获得+1/+1与随机未拥有的额外效果！`);
      } else if (effect.op === 'feine_prince_nova') {
        const allUnits = [...mine.board, ...foe.board];
        const hasPrince = allUnits.some(u => {
          if (ctx && u.uid === ctx.selfUid) return false;
          const cid = String(u.cardId || '');
          const nm = String(u.name || '');
          return cid.startsWith('init_prince_') || cid.includes('prince') || /王子|王储|罗塞利亚/.test(nm);
        });
        const selfFound = ctx && ctx.selfUid ? findUnit(game, ctx.selfUid) : null;
        if (hasPrince && selfFound) {
          if (!selfFound.unit.keywords.includes('taunt')) {
            selfFound.unit.keywords.push('taunt');
            selfFound.unit.buffs = selfFound.unit.buffs || [];
            selfFound.unit.buffs.push('焚天红莲：获得嘲讽');
          }
          pushEvent(game, { kind: 'buff', who: selfFound.who, target: selfFound.unit.uid, attack: 0, health: 0 });
          game.log.push('【焚天红莲】感应到场上的王子，挺身护前获得了【嘲讽】！');
        } else {
          game.log.push('【焚天红莲】场上未见王子随从，未触发嘲讽护盾。');
        }
      } else if (effect.op === 'strip_keyword') {
        let found = rawTarget ? findUnit(game, rawTarget) : null;
        if (!found && rawTarget === 'random_enemy_minion' && foe.board.length) {
          const withKws = foe.board.filter(u => Array.isArray(u.keywords) && u.keywords.length > 0);
          const pick = (withKws.length ? withKws : foe.board)[Math.floor(game.random() * (withKws.length ? withKws.length : foe.board.length))];
          if (pick) found = { who: enemy, unit: pick };
        }
        if (found) {
          const kws = Array.isArray(found.unit.keywords) ? found.unit.keywords : [];
          if (kws.length > 0) {
            const idx = Math.floor(game.random() * kws.length);
            const removed = kws.splice(idx, 1)[0];
            if (removed === 'windfury' && found.unit.attacksLeft > 1) found.unit.attacksLeft = 1;
            pushEvent(game, { kind: 'buff', who: found.who, target: found.unit.uid, attack: 0, health: 0 });
            game.log.push(`${(ctx && ctx.sourceCard && ctx.sourceCard.name) || '战吼'}使 ${found.unit.name} 失去了【${KEYWORD_LABELS[removed] || removed}】！`);
          } else {
            game.log.push(`${found.unit.name} 没有可失去的额外效果。`);
          }
        }
      } else if (effect.op === 'random_split_damage') {
        const shots = clamp((effect.value || 4) + bonus, 1, 24);
        for (let i = 0; i < shots && !game.winner; i += 1) {
          const pool = ['enemy_hero', ...foe.board.filter(u => u.health > 0).map(u => u.uid)];
          const pick = pool[Math.floor(game.random() * pool.length)] || 'enemy_hero';
          if (pick === 'enemy_hero') damageHero(game, enemy, 1);
          else {
            const f = findUnit(game, pick);
            if (f) hitUnit(game, f.who, f.unit, 1, {});
          }
        }
        game.log.push(`【炽焰倾泻】随机向所有敌人分配了 ${shots} 点伤害！`);
      } else if (effect.op === 'shuffle_into_deck') {
        const dstHero = rawTarget === 'enemy_deck' ? foe : mine;
        const cnt = clamp(effect.value || 3, 1, 10);
        if (effect.card_id && game.catalog[effect.card_id]) {
          for (let i = 0; i < cnt; i += 1) {
            dstHero.deck.splice(Math.floor(game.random() * (dstHero.deck.length + 1)), 0, effect.card_id);
          }
          if (effect.card_id === 'tok_plague_curse') dstHero.eternalPlagues = true;
          game.log.push(`向${dstHero.name}的牌库洗入了 ${cnt} 张《${game.catalog[effect.card_id].name}》！`);
        }
      } else if (effect.op === 'open_endless_portal') {
        const demons = Object.values(game.catalog).filter(c => !c.token && c.type === 'minion' && c.faction === 'asmodeus');
        mine.deck = [];
        for (let i = 0; i < 15 && demons.length; i += 1) {
          mine.deck.push(demons[Math.floor(game.random() * demons.length)].id);
        }
        mine.endlessPortal = { bonus: 2 };
        game.log.push(`【红莲无尽之门开启】${mine.name}的牌库化作无尽炎盟传送门，每回合门内随从永久+2/+2！`);
      } else if (effect.op === 'odin_aura') {
        mine.odinArmorAttack = true;
        game.log.push(`【铁壁统帅】本局此后${mine.name}每次获得护甲，都将化作英雄攻击力！`);
      } else if (effect.op === 'sif_spell_power') {
        const f = ctx && ctx.selfUid ? findUnit(game, ctx.selfUid) : null;
        const extra = (mine.spellFactionsCast || []).length;
        if (f && extra > 0) {
          f.unit.spellDamage = (f.unit.spellDamage || 0) + extra;
          pushEvent(game, { kind: 'spell_damage', who: f.who, target: f.unit.uid, value: extra });
          game.log.push(`【星纹共鸣】${f.unit.name}根据施放派系额外获得法强+${extra}（当前法强+${f.unit.spellDamage}）！`);
        }
      } else if (effect.op === 'wheel_of_death') {
        mine.deck = [];
        mine.wheelCountdown = 5;
        game.log.push('【终焉之轮转动】牌库化作虚无，5个回合后直接消灭敌方英雄！');
      } else if (effect.op === 'symphony_of_sins') {
        const movs = ['tok_sin_pride', 'tok_sin_wrath', 'tok_sin_greed'].filter(id => Boolean(game.catalog[id]));
        if (movs.length) {
          const pickIdx = Math.floor(game.random() * movs.length);
          const playedId = movs[pickIdx];
          const playedCard = game.catalog[playedId];
          if (playedCard && playedCard.spell) {
            resolveEffect(game, who, playedCard.spell, { sourceCard: playedCard, isSpell: true });
          }
          movs.forEach((mid, i) => {
            if (i !== pickIdx) mine.deck.splice(Math.floor(game.random() * (mine.deck.length + 1)), 0, mid);
          });
          game.log.push(`【乌尔萨恩七乐章】奏响《${playedCard.name}》，并将其余乐章洗入牌库！`);
        }
      } else if (effect.op === 'barrel_execute') {
        if (mine.health <= 20 && foe.board.length) {
          const top = foe.board.slice().sort((a, b) => b.attack - a.attack)[0];
          if (top) {
            top.health = 0;
            pushEvent(game, { kind: 'destroy', who: enemy, target: top.uid });
            game.log.push(`【千锁封印】直接消灭了敌方最高攻随从《${top.name}》！`);
          }
        }
      } else if (effect.op === 'eliza_aura') {
        mine.elizaBonusAtk = (mine.elizaBonusAtk || 0) + 1;
        game.log.push(`【赤刃誓训】本局此后${mine.name}召唤的所有随从永久获得 +1/+0（累计 +${mine.elizaBonusAtk}）！`);
      } else if (effect.op === 'buff_unattacked') {
        mine.board.forEach(u => {
          if (ctx && ctx.selfUid && u.uid === ctx.selfUid) return;
          if (u.attacksLeft > 0 || u.summonedThisTurn) {
            u.attack += 2; u.health += 2; u.maxHealth += 2;
            pushEvent(game, { kind: 'buff', who, target: u.uid, attack: 2, health: 2 });
          }
        });
      } else if (effect.op === 'pozzik_give') {
        for (let i = 0; i < 2; i += 1) {
          if (foe.hand.length < 10 && game.catalog.tok_audio_bot) foe.hand.push('tok_audio_bot');
        }
        game.log.push('【双铆伴奏】将两张3/3【机械伴奏】塞入了对手手牌！');
      } else if (effect.op === 'pozzik_pull') {
        let pulled = 0;
        for (let i = foe.hand.length - 1; i >= 0; i -= 1) {
          if (foe.hand[i] === 'tok_audio_bot' && mine.board.length < 7) {
            foe.hand.splice(i, 1);
            summon(game, who, game.catalog.tok_audio_bot, true);
            pulled += 1;
          }
        }
        if (pulled > 0) game.log.push(`【安可返场】将对手手牌中滞留的 ${pulled} 名【机械伴奏】召唤到了我方战场！`);
      } else if (effect.op === 'hand_buff_minion') {
        mine.handBuffQueue = (mine.handBuffQueue || 0) + (effect.value || 3);
        game.log.push(`【星界传火】你打出的下一名随从将获得 +${effect.value || 3}/+${effect.value || 3}！`);
      } else if (effect.op === 'swap_minion_stats') {
        const myMin = mine.board.slice().sort((a, b) => a.attack - b.attack)[0];
        const foeMax = foe.board.slice().sort((a, b) => b.attack - a.attack)[0];
        if (myMin && foeMax) {
          const [ta, th, tm] = [myMin.attack, myMin.health, myMin.maxHealth];
          myMin.attack = foeMax.attack; myMin.health = foeMax.health; myMin.maxHealth = foeMax.maxHealth;
          foeMax.attack = ta; foeMax.health = th; foeMax.maxHealth = tm;
          pushEvent(game, { kind: 'buff', who, target: myMin.uid, attack: 0, health: 0 });
          pushEvent(game, { kind: 'buff', who: enemy, target: foeMax.uid, attack: 0, health: 0 });
          game.log.push(`【冰泉垂钓】互换了《${myMin.name}》与《${foeMax.name}》的攻血身材！`);
        }
      } else if (effect.op === 'marin_treasure') {
        const pool = ['tok_marin_crown', 'tok_marin_wand', 'tok_marin_goblet'].filter(id => Boolean(game.catalog[id]));
        const rewardSide = foe; // chest deathrattle rewards the opponent of whoever held the chest
        if (pool.length && rewardSide.hand.length < 10) {
          const pick = pool[Math.floor(game.random() * pool.length)];
          rewardSide.hand.push(pick);
          game.log.push(`【宝箱开启！】${rewardSide.name}获得了传说珍宝《${game.catalog[pick].name}》！`);
        }
      } else if (effect.op === 'cheese_summon') {
        const pool = Object.values(game.catalog).filter(c => !c.token && c.type === 'minion' && c.cost === 2);
        for (let i = 0; i < 3 && mine.board.length < 7 && pool.length; i += 1) {
          summon(game, who, pool[Math.floor(game.random() * pool.length)], true);
        }
      } else if (effect.op === 'freeze_all_enemies') {
        foe.board.forEach(u => { u.frozen = true; });
        game.log.push('【酒馆歇业】冻结了所有敌方随从！');
      } else if (effect.op === 'summon_random_legendaries') {
        const legs = Object.values(game.catalog).filter(c => !c.token && c.type === 'minion' && c.rarity === 'legendary');
        const cnt = clamp(effect.value || 2, 1, 4);
        for (let i = 0; i < cnt && mine.board.length < 7 && legs.length; i += 1) {
          summon(game, who, legs[Math.floor(game.random() * legs.length)], true);
        }
      } else if (effect.op === 'draw_and_discount') {
        const cnt = clamp(effect.value || 3, 1, 5);
        mine.cardDiscounts = mine.cardDiscounts || {};
        for (let i = 0; i < cnt && !game.winner; i += 1) {
          const beforeLen = mine.hand.length;
          draw(game, who, 1);
          if (mine.hand.length > beforeLen) {
            const drawnId = mine.hand[mine.hand.length - 1];
            mine.cardDiscounts[drawnId] = Math.min(8, (mine.cardDiscounts[drawnId] || 0) + 3);
          }
        }
      } else if (effect.op === 'draw_and_copy') {
        const beforeLen = mine.hand.length;
        draw(game, who, 1);
        if (mine.hand.length > beforeLen) {
          const cid = mine.hand[mine.hand.length - 1];
          for (let i = 0; i < 3 && mine.hand.length < 10; i += 1) mine.hand.push(cid);
        }
      } else if (effect.op === 'destroy_void_spawns') {
        [...mine.board, ...foe.board].forEach(u => {
          if (u.cardId === 'tok_void_spawn') {
            u.health = 0;
            pushEvent(game, { kind: 'destroy', who: mine.board.includes(u) ? who : enemy, target: u.uid });
          }
        });
        game.log.push('【初焰长明烛】驱散并消灭了场上所有【无界虚空之子】！');
      } else if (effect.op === 'silence_and_freeze') {
        const found = rawTarget ? findUnit(game, rawTarget) : null;
        if (found) {
          resolveEffect(game, who, { op: 'silence', target: rawTarget, value: 1 }, { isSpell: false });
          found.unit.frozen = true;
        }
      }

      if (effect.armor > 0 && effect.op !== 'armor') gainArmor(game, who, effect.armor + bonus);
      if (effect.draw > 0 && effect.op !== 'draw') draw(game, who, effect.draw);
      if (effect.heal_self > 0 && effect.op !== 'heal') healHero(game, who, effect.heal_self + bonus);
      if (effect.gain_mana > 0 && effect.op !== 'gain_mana') mine.mana = Math.min(cap, mine.mana + effect.gain_mana);
      if (effect.random_enemy_dmg > 0) {
        const pool = ['enemy_hero', ...foe.board.filter(u => u.health > 0 && !u.keywords.includes('stealth')).map(u => u.uid)];
        const pick = pool[Math.floor(game.random() * pool.length)] || 'enemy_hero';
        const rd = effect.random_enemy_dmg + bonus;
        if (pick === 'enemy_hero') damageHero(game, enemy, rd);
        else {
          const rf = findUnit(game, pick);
          if (rf) hitUnit(game, rf.who, rf.unit, rd, { freeze: hasFreeze });
        }
      }
      if (effect.buff_random_friendly > 0 && mine.board.length > 0) {
        const ru = mine.board[Math.floor(game.random() * mine.board.length)];
        const bv = effect.buff_random_friendly;
        ru.attack += bv;
        ru.health += bv;
        ru.maxHealth += bv;
        ru.buffs = ru.buffs || [];
        ru.buffs.push(`${(ctx && ctx.sourceCard && ctx.sourceCard.name) || '秘牌增益'}：+${bv}/+${bv}`);
        pushEvent(game, { kind: 'buff', who, target: ru.uid, attack: bv, health: bv });
      }
      if (effect.self_damage > 0) damageHero(game, who, effect.self_damage);
      if (effect.enemy_heal > 0) healHero(game, enemy, effect.enemy_heal);
      if (effect.discard > 0 && effect.op !== 'discard') discardFromHand(game, who, effect.discard);
    } finally {
      game.triggerDepth -= 1;
    }
  }

  function attack(game, who, attackerUid, target) {
    assert(game.phase === 'play' && game.active === who && !game.winner, '现在不能发起攻击');
    assert(!game.pendingDiscover, '请先完成发现三选一');
    const mine = side(game, who);
    const foeKey = opponent(who);
    const foe = side(game, foeKey);
    const attacker = mine.board.find(unit => unit.uid === attackerUid);
    assert(attacker && attacker.attacksLeft > 0, '该随从本回合无法继续攻击');
    assert(attacker.attack > 0, '攻击力为0的随从不能发起攻击');
    const taunts = foe.board.filter(unit => unit.keywords.includes('taunt') && !unit.keywords.includes('stealth'));

    if (target === 'hero' || target === 'enemy_hero') {
      assert(!taunts.length, '必须先击破敌方具有【嘲讽】的护卫');
      assert(!attacker.rushOnly, '【突袭】随从在登场回合只能攻击敌方随从');
      dispatchBoardTriggers(game, 'attack', who, attacker.uid);
      dispatchBoardTriggers(game, 'attacked', foeKey, 'hero');
      const dealt = damageHero(game, foeKey, attacker.attack);
      if (attacker.keywords.includes('lifesteal') && dealt > 0) healHero(game, who, dealt);
      game.log.push(`${attacker.name}直击${foe.name}，造成${attacker.attack}点伤害`);
      recordHistory(game, {
        side: who,
        kind: 'attack_hero',
        icon: '剑',
        cardId: attacker.cardId,
        title: `${attacker.name} 直击 ${foe.name}`,
        detail: `造成 ${attacker.attack} 点伤害（${foe.name} 剩余 ${Math.max(0, foe.health)}血 / ${foe.armor}甲）`
      });
    } else {
      const defIdx = foe.board.findIndex(unit => unit.uid === target);
      const defender = defIdx >= 0 ? foe.board[defIdx] : null;
      assert(defender && !defender.keywords.includes('stealth'), '目标不存在或处于【潜行】状态');
      if (taunts.length) assert(defender.keywords.includes('taunt'), '必须优先攻击具有【嘲讽】的随从');

      const defHpBefore = defender.health;
      dispatchBoardTriggers(game, 'attack', who, attacker.uid);
      dispatchBoardTriggers(game, 'attacked', foeKey, defender.uid);
      // Snapshot simultaneous combat damage BEFORE hitUnit() triggers Frenzy/damaged buffs!
      const atkDmg = attacker.attack;
      const defDmg = defender.attack;
      const dealt = hitUnit(game, foeKey, defender, atkDmg, {
        poisonous: attacker.keywords.includes('poisonous'),
        freeze: attacker.keywords.includes('freeze')
      });
      const taken = hitUnit(game, who, attacker, defDmg, {
        poisonous: defender.keywords.includes('poisonous'),
        freeze: defender.keywords.includes('freeze')
      });
      if (attacker.keywords.includes('lifesteal') && dealt > 0) healHero(game, who, dealt);
      if (defender.keywords.includes('lifesteal') && taken > 0) healHero(game, foeKey, taken);

      // Modular keyword: cleave (横扫)
      if (attacker.keywords.includes('cleave')) {
        [foe.board[defIdx - 1], foe.board[defIdx + 1]].filter(Boolean).forEach(adj => {
          hitUnit(game, foeKey, adj, atkDmg, { poisonous: attacker.keywords.includes('poisonous'), freeze: attacker.keywords.includes('freeze') });
        });
      }
      // Modular keyword: thorns (反伤：受击后自动反击攻击者一次)
      if (defender.keywords.includes('thorns') && attacker.health > 0) {
        const counterDmg = Math.max(1, defender.attack);
        hitUnit(game, who, attacker, counterDmg, { poisonous: defender.keywords.includes('poisonous') });
        game.log.push(`${defender.name}触发【反伤】，自动反击${attacker.name}造成${counterDmg}点伤害！`);
      }
      // Modular keyword: overkill (超杀)
      if (attacker.keywords.includes('overkill') && defender.health < 0 && defHpBefore > 0) {
        draw(game, who, 1);
        game.log.push(`${attacker.name}触发【超杀】，抽一张牌`);
      }
      if (defender.health <= 0 && defHpBefore > 0) {
        dispatchBoardTriggers(game, 'kill', who, attacker.uid);
      }
      // Special minion trigger: on_kill_bounce_free (月下红莲剑灵：击杀随从立即回手且本回合0费)
      if (attacker.on_kill_bounce_free && defender.health <= 0 && attacker.health > 0) {
        mine.board = mine.board.filter(u => u.uid !== attacker.uid);
        if (mine.hand.length < 10) {
          mine.hand.push(attacker.cardId);
          mine.freeThisTurnCards = mine.freeThisTurnCards || {};
          mine.freeThisTurnCards[attacker.cardId] = (mine.freeThisTurnCards[attacker.cardId] || 0) + 1;
          pushEvent(game, { kind: 'bounce', who, target: attacker.uid, name: attacker.name });
          game.log.push(`【红莲归鞘】${attacker.name}消灭目标后立刻回到手牌，本回合可免费再次出战！`);
        }
      }

      game.log.push(`${attacker.name}与${defender.name}交锋`);
      recordHistory(game, {
        side: who,
        kind: 'attack_unit',
        icon: '⚔',
        cardId: attacker.cardId,
        title: `${attacker.name} 交锋 ${defender.name}`,
        detail: `${attacker.name}造成${dealt}伤（自身受${taken}伤）${defender.health <= 0 ? ` · 击杀${defender.name}` : ''}`
      });
    }

    attacker.keywords = attacker.keywords.filter(k => k !== 'stealth');
    attacker.attacksLeft -= 1;
    attacker.rushOnly = false;
    if (attacker.on_attack && !game.winner) {
      resolveEffect(game, who, attacker.on_attack, { sourceCard: game.catalog[attacker.cardId], selfUid: attacker.uid, isSpell: false });
    }
    resolveDeaths(game);
  }

  function heroAttack(game, who, target) {
    assert(game.phase === 'play' && game.active === who && !game.winner, '现在不能发起攻击');
    assert(!game.pendingDiscover, '请先完成发现三选一');
    const mine = side(game, who);
    const foeKey = opponent(who);
    const foe = side(game, foeKey);
    const wep = mine.weapon;
    assert(wep && wep.attack > 0 && wep.durability > 0, '未装备可攻击的武器');
    assert(heroWeaponAttacksLeft(mine) > 0, '本回合英雄攻击次数已用尽');

    const taunts = foe.board.filter(unit => unit.keywords.includes('taunt') && !unit.keywords.includes('stealth'));
    if (target === 'hero' || target === 'enemy_hero') {
      assert(!taunts.length, '必须先击破敌方具有【嘲讽】的护卫');
      dispatchBoardTriggers(game, 'attack', who, 'hero');
      dispatchBoardTriggers(game, 'attacked', foeKey, 'hero');
      const dealt = damageHero(game, foeKey, wep.attack);
      if (wep.keywords.includes('lifesteal') && dealt > 0) healHero(game, who, dealt);
      game.log.push(`${mine.name}挥舞《${wep.name}》直击${foe.name}，造成${wep.attack}点伤害`);
      recordHistory(game, {
        side: who, kind: 'weapon_hero', icon: '刃', cardId: wep.cardId,
        title: `${mine.name} 挥刃直击 ${foe.name}`,
        detail: `使用《${wep.name}》造成 ${wep.attack} 点伤害。`
      });
    } else {
      const defIdx = foe.board.findIndex(unit => unit.uid === target);
      const defender = defIdx >= 0 ? foe.board[defIdx] : null;
      assert(defender && !defender.keywords.includes('stealth'), '目标不存在或处于【潜行】状态');
      if (taunts.length) assert(defender.keywords.includes('taunt'), '必须优先攻击具有【嘲讽】的随从');
      dispatchBoardTriggers(game, 'attack', who, 'hero');
      dispatchBoardTriggers(game, 'attacked', foeKey, defender.uid);
      const dealt = hitUnit(game, foeKey, defender, wep.attack, {
        poisonous: wep.keywords.includes('poisonous'),
        freeze: wep.keywords.includes('freeze')
      });
      const taken = defender.attack > 0 ? damageHero(game, who, defender.attack) : 0;
      if (wep.keywords.includes('lifesteal') && dealt > 0) healHero(game, who, dealt);
      if (wep.keywords.includes('cleave')) {
        [foe.board[defIdx - 1], foe.board[defIdx + 1]].filter(Boolean).forEach(adj => {
          const splash = hitUnit(game, foeKey, adj, wep.attack, {
            poisonous: wep.keywords.includes('poisonous'),
            freeze: wep.keywords.includes('freeze')
          });
          if (wep.keywords.includes('lifesteal') && splash > 0) healHero(game, who, splash);
        });
      }
      if (defender.keywords.includes('thorns')) {
        const counterDmg = Math.max(1, defender.attack);
        damageHero(game, who, counterDmg);
        game.log.push(`${defender.name}触发【反伤】，自动反击${mine.name}造成${counterDmg}点伤害！`);
      }
      if (defender.health <= 0 && !game.winner) {
        dispatchBoardTriggers(game, 'kill', who, 'weapon');
        dispatchBoardTriggers(game, 'kill', who, 'hero');
      }
      game.log.push(`${mine.name}持《${wep.name}》斩击${defender.name}（自身受${taken}伤）`);
      recordHistory(game, {
        side: who, kind: 'weapon_unit', icon: '刃', cardId: wep.cardId,
        title: `${mine.name} 斩击 ${defender.name}`,
        detail: `《${wep.name}》造成${dealt}伤，英雄受${taken}伤。`
      });
    }

    mine.heroAttacksUsed = (mine.heroAttacksUsed || 0) + 1;
    if (wep.on_attack && !game.winner) {
      resolveEffect(game, who, wep.on_attack, { sourceCard: game.catalog[wep.cardId], isSpell: false });
    }
    wep.durability -= 1;
    if (wep.durability <= 0) {
      const broken = mine.weapon;
      mine.weapon = null;
      mine.graveyard.push(broken.cardId);
      game.log.push(`《${broken.name}》耐久耗尽碎裂${broken.deathrattle ? '（触发亡语）' : ''}`);
      if (broken.deathrattle && !game.winner) {
        resolveEffect(game, who, broken.deathrattle, { sourceCard: game.catalog[broken.cardId], isSpell: false });
      }
    }
    resolveDeaths(game);
  }

  function resolveDeaths(game) {
    let guard = 0;
    let changed = true;
    while (changed && guard < 24) {
      guard += 1;
      changed = false;
      for (const who of ['player', 'enemy']) {
        const hero = side(game, who);
        const dead = hero.board.filter(unit => unit.health <= 0);
        if (!dead.length) continue;
        changed = true;
        hero.board = hero.board.filter(unit => unit.health > 0);
        dead.forEach(unit => {
          hero.graveyard.push(unit.cardId);
          hero.deadMinionCount = (hero.deadMinionCount || 0) + 1;
          if (unit.deathrattle) {
            hero.deadDeathrattleIds = hero.deadDeathrattleIds || [];
            hero.deadDeathrattleIds.push(unit.cardId);
          }
          if (unit.faction === 'asmodeus') {
            hero.deadDemonIds = hero.deadDemonIds || [];
            hero.deadDemonIds.push(unit.cardId);
          }
          pushEvent(game, { kind: 'death', who, uid: unit.uid, name: unit.name });
          dispatchBoardTriggers(game, 'death', who, unit.uid);
          const selfDrTrigs = Array.isArray(unit.triggers)
            ? unit.triggers.filter(tr => tr && tr.subject === 'self' && (tr.event === 'death' || tr.event === 'deathrattle') && tr.effect)
            : [];
          game.log.push(`${unit.name}退场${(unit.deathrattle || selfDrTrigs.length) ? '（触发亡语）' : ''}`);
          if (unit.deathrattle || selfDrTrigs.length) {
            const drTimes = (hasBoardAura(game, who, 'double_deathrattle') || (who === 'enemy' && game.bossRules.some(r => r.type === 'baron_double_dr'))) ? 2 : 1;
            for (let t = 0; t < drTimes && !game.winner; t += 1) {
              if (unit.deathrattle) {
                resolveEffect(game, who, unit.deathrattle, { sourceCard: game.catalog[unit.cardId], isSpell: false });
              }
              selfDrTrigs.forEach(tr => {
                if (!game.winner) resolveEffect(game, who, tr.effect, { sourceCard: game.catalog[unit.cardId], isSpell: false });
              });
            }
            dispatchBoardTriggers(game, 'deathrattle', who, unit.uid);
          }
          const xatmaAuto = game.bossRules.some(r => r.type === 'xatma_first_reborn') && game.xatmaRebornUsed && !game.xatmaRebornUsed[who];
          if ((unit.keywords.includes('reborn') || xatmaAuto) && !unit.rebornUsed && hero.board.length < 7) {
            if (xatmaAuto && !unit.keywords.includes('reborn')) game.xatmaRebornUsed[who] = true;
            const card = game.catalog[unit.cardId];
            if (card) {
              const reborn = summon(game, who, card, true);
              if (reborn) {
                reborn.health = 1;
                reborn.maxHealth = card.health;
                reborn.keywords = reborn.keywords.filter(k => k !== 'reborn');
                reborn.rebornUsed = true;
                game.log.push(`${unit.name}浴火复生（剩余1点生命）`);
              }
            }
          }
        });
      }
    }
    checkWinner(game);
  }

  function applyBossTurnRules(game) {
    game.bossRules.forEach((rule, index) => {
      if (game.winner) return;
      if (rule.type === 'turn_damage') {
        const v = clamp(rule.value, 1, 10);
        damageHero(game, 'player', v);
        game.log.push(`首领战技触发：对${game.player.name}造成${v}点压制伤害`);
        recordHistory(game, { side: 'enemy', kind: 'boss', icon: '王', title: '首领战技 · 压制', detail: `对${game.player.name}造成 ${v} 点压制伤害。` });
      } else if (rule.type === 'turn_armor') {
        const v = clamp(rule.value, 1, 10);
        gainArmor(game, 'enemy', v);
        game.log.push(`首领战技触发：${game.enemy.name}加固${v}点护甲`);
        recordHistory(game, { side: 'enemy', kind: 'boss', icon: '王', title: '首领战技 · 加固', detail: `${game.enemy.name}获得 +${v} 点护甲。` });
      } else if (rule.type === 'turn_summon' && game.catalog[rule.card_id] && game.enemy.board.length < 7) {
        const summoned = summon(game, 'enemy', game.catalog[rule.card_id], true);
        if (summoned) {
          game.log.push(`首领战技触发：召唤《${summoned.name}》`);
          recordHistory(game, { side: 'enemy', kind: 'boss', icon: '王', title: `首领召援 · ${summoned.name}`, detail: `召唤 ${summoned.attack}/${summoned.health} 援军入场。` });
        }
      } else if (rule.type === 'low_health_buff' && !game.triggeredRules[index] && game.enemy.health <= clamp(rule.threshold, 1, 79)) {
        game.triggeredRules[index] = true;
        const atk = clamp(rule.attack, 1, 8);
        const hp = clamp(rule.health, 1, 8);
        game.enemy.board.forEach(unit => {
          unit.attack += atk;
          unit.health += hp;
          unit.maxHealth += hp;
        });
        game.log.push(`首领狂怒触发：敌方全体随从获得+${atk}/+${hp}！`);
        recordHistory(game, { side: 'enemy', kind: 'boss', icon: '狂', title: '首领狂怒', detail: `敌方全体随从获得 +${atk}/+${hp}！` });
      } else if (rule.type === 'patchwerk_hateful') {
        if (game.player.board.length) {
          const pick = game.player.board[Math.floor(game.random() * game.player.board.length)];
          pick.health = 0;
          pushEvent(game, { kind: 'destroy', who: 'player', target: pick.uid });
          game.log.push(`【仇恨打击】直接消灭了我方随从《${pick.name}》！`);
          recordHistory(game, { side: 'enemy', kind: 'boss', icon: '王', title: '帕奇维克·仇恨打击', detail: `消灭了我方随从《${pick.name}》。` });
        } else {
          damageHero(game, 'player', 3);
          game.log.push('【仇恨打击】场上无随从，对我方英雄造成3点伤害！');
        }
      } else if (rule.type === 'loatheb_spores') {
        game.player.nextTurnSpellCostMod = (game.player.nextTurnSpellCostMod || 0) + 1;
        game.log.push('【孢子封锁】我方下回合所有法术法力消耗 +1！');
      } else if (rule.type === 'nefarian_spell_steal') {
        const pSpells = game.player.deck.filter(id => game.catalog[id] && game.catalog[id].type === 'spell');
        if (pSpells.length && game.enemy.hand.length < 10) {
          const cid = pSpells[Math.floor(game.random() * pSpells.length)];
          game.enemy.hand.push(cid);
          game.log.push(`【真龙窃法】${game.enemy.name}偷取了一张我方法术的复制！`);
        }
      } else if (rule.type === 'lichking_frostmourne' && !game.triggeredRules[index] && game.enemy.health <= Math.floor(game.enemy.maxHealth / 2)) {
        game.triggeredRules[index] = true;
        game.enemy.weapon = { cardId: 'wep_frostmourne_glan', name: '霜之哀伤', faction: 'royal', rarity: 'legendary', attack: 3, durability: 3, maxDurability: 3, keywords: ['lifesteal'], deathrattle: null, on_attack: null, on_turn_start: null, on_turn_end: null };
        const guardCard = game.catalog.royal_pike_line;
        if (guardCard) {
          for (let i = 0; i < 2 && game.enemy.board.length < 7; i += 1) summon(game, 'enemy', guardCard, true);
        }
        game.log.push('【霜之哀伤降临】首领装备3/3吸血霜剑并召唤两名2/3嘲讽护卫！');
        recordHistory(game, { side: 'enemy', kind: 'boss', icon: '王', title: '巫妖王·霜之哀伤', detail: '装备3/3吸血霜剑并召唤两名2/3嘲讽护卫！' });
      } else if (rule.type === 'azari_burn_deck') {
        if (game.player.deck.length) {
          const burned = game.player.deck.pop();
          game.player.graveyard.push(burned);
          game.log.push(`【吞噬牌库】${game.enemy.name}焚毁了我方牌库顶的《${(game.catalog[burned] && game.catalog[burned].name) || burned}》！`);
        }
      } else if (rule.type === 'togwaggle_treasure' && (game.turn % 4 === 0 || game.turn % 4 === 2)) {
        if (game.enemy.board.length) {
          const pick = game.enemy.board[Math.floor(game.random() * game.enemy.board.length)];
          pick.attack += 2; pick.health += 2; pick.maxHealth += 2;
          if (!pick.keywords.includes('divine_shield')) pick.keywords.push('divine_shield');
          pushEvent(game, { kind: 'buff', who: 'enemy', target: pick.uid, attack: 2, health: 2 });
          game.log.push(`【狗头人劫宝】强化《${pick.name}》+2/+2并赋予圣盾！`);
        }
      } else if (rule.type === 'darkness_candles') {
        if (game.enemy.board.length) {
          const pick = game.enemy.board[Math.floor(game.random() * game.enemy.board.length)];
          pick.attack += 1; pick.health += 1; pick.maxHealth += 1;
          if (!pick.keywords.includes('stealth')) pick.keywords.push('stealth');
          pushEvent(game, { kind: 'buff', who: 'enemy', target: pick.uid, attack: 1, health: 1 });
        }
      } else if (rule.type === 'plague_lord_curse' && game.turn % 4 === 0) {
        if (game.catalog.tok_plague_curse) {
          game.player.deck.splice(Math.floor(game.random() * (game.player.deck.length + 1)), 0, 'tok_plague_curse');
          game.log.push('【沙海疫病】向我方牌库洗入了一张【永夜疫病】！');
        }
      } else if (rule.type === 'vustrasz_chests') {
        const aliveChests = game.enemy.board.filter(u => u.cardId === 'tok_golden_chest').length;
        const missing = Math.max(0, 3 - aliveChests);
        if (missing > 0) {
          damageHero(game, 'player', missing);
          game.player.board.slice().forEach(u => hitUnit(game, 'player', u, missing, {}));
          game.log.push(`【贪婪吐息】缺少 ${missing} 座宝箱，对所有我方角色造成 ${missing} 点火焰伤害！`);
        }
      } else if (rule.type === 'lichking_phase7' && !game.triggeredRules[index] && (game.turn >= 14 || game.enemy.health <= Math.floor(game.enemy.maxHealth / 2))) {
        game.triggeredRules[index] = true;
        game.enemy.weapon = { cardId: 'wep_frostmourne_glan', name: '霜之哀伤', faction: 'royal', rarity: 'legendary', attack: 5, durability: 3, maxDurability: 3, keywords: ['lifesteal'], deathrattle: null, on_attack: null, on_turn_start: null, on_turn_end: null };
        const soulCard = game.catalog.tok_trapped_soul;
        if (soulCard) {
          for (let i = 0; i < 3 && game.enemy.board.length < 7; i += 1) summon(game, 'enemy', soulCard, true);
        }
        game.log.push('【永冬冰封】霜后拔出5/3霜之哀伤并召唤3名被禁锢冰魂，冰魂全灭前本体绝对免疫！');
      } else if (rule.type === 'odin_boss_aura') {
        game.enemy.odinArmorAttack = true;
        gainArmor(game, 'enemy', 2);
      }
    });
    resolveDeaths(game);
  }

  function applyBossEndTurnRules(game) {
    game.bossRules.forEach(rule => {
      if (game.winner) return;
      if (rule.type === 'xol_beams' && game.enemy.hand.length < 10) {
        const rays = ['tok_ray_frost', 'tok_ray_death', 'tok_ray_chaos'].filter(id => Boolean(game.catalog[id]));
        if (rays.length) {
          const cid = rays[Math.floor(game.random() * rays.length)];
          game.enemy.hand.push(cid);
          game.log.push(`【星穹射线】${game.enemy.name}获得了专属法术《${game.catalog[cid].name}》！`);
        }
      } else if (rule.type === 'kelthuzad_resurrect') {
        const deadMinions = (game.enemy.graveyard || []).filter(id => game.catalog[id] && game.catalog[id].type === 'minion');
        if (deadMinions.length && game.enemy.board.length < 7) {
          const cid = deadMinions[Math.floor(game.random() * deadMinions.length)];
          summon(game, 'enemy', game.catalog[cid], true);
          game.log.push(`【冰封复生】复活了阵亡随从《${game.catalog[cid].name}》！`);
        }
      } else if (rule.type === 'ragnaros_fireball') {
        const pool = ['hero', ...game.player.board.filter(u => u.health > 0).map(u => u.uid)];
        const pick = pool[Math.floor(game.random() * pool.length)] || 'hero';
        if (pick === 'hero') damageHero(game, 'player', 4);
        else {
          const f = findUnit(game, pick);
          if (f) hitUnit(game, f.who, f.unit, 4, {});
        }
        game.log.push('【死吧，虫子！】首领向我方随机目标倾泻4点火焰伤害！');
      } else if (rule.type === 'emperor_cost_cut') {
        game.enemy.handDiscount = Math.min(5, (game.enemy.handDiscount || 0) + 1);
        game.log.push('【炉心压费】敌方手牌法力消耗永久 -1！');
      } else if (rule.type === 'chess_auto_fire') {
        const shots = game.enemy.board.length;
        for (let i = 0; i < shots && !game.winner; i += 1) {
          const pool = ['hero', ...game.player.board.filter(u => u.health > 0).map(u => u.uid)];
          const pick = pool[Math.floor(game.random() * pool.length)] || 'hero';
          if (pick === 'hero') damageHero(game, 'player', 1);
          else {
            const f = findUnit(game, pick);
            if (f) hitUnit(game, f.who, f.unit, 1, {});
          }
        }
        if (shots > 0) game.log.push(`【阵线齐射】敌方棋阵自动齐射 ${shots} 发！`);
      }
    });
  }

  function unitThreatScore(u) {
    if (!u) return 0;
    let s = u.attack * 2.2 + u.health;
    if (u.aura) s += 6;
    if (u.spellDamage > 0) s += u.spellDamage * 2.5;
    if (u.on_turn_end || u.on_spell_cast || u.on_turn_start) s += 5;
    if (u.keywords.includes('windfury')) s += 4;
    if (u.keywords.includes('taunt')) s += 2;
    if (u.keywords.includes('lifesteal') || u.keywords.includes('poisonous')) s += 3;
    return s;
  }

  function pickAiTarget(game, who, card) {
    const valid = getValidTargets(game, who, card);
    if (!valid.length) return null;
    const eff = card.type === 'spell' ? card.spell : card.battlecry;
    if (!eff) return valid[0];
    const mine = side(game, who);
    const foe = side(game, opponent(who));
    if (eff.op === 'buff' || eff.op === 'grant_deathrattle') {
      const best = mine.board
        .filter(u => valid.includes(u.uid))
        .sort((a, b) => ((b.attacksLeft > 0 ? 4 : 0) + b.health + (b.keywords.includes('windfury') ? 4 : 0)) - ((a.attacksLeft > 0 ? 4 : 0) + a.health + (a.keywords.includes('windfury') ? 4 : 0)))[0];
      return (best && best.uid) || valid[0];
    }
    if (eff.op === 'destroy' || eff.op === 'mind_control' || eff.op === 'bounce' || eff.op === 'silence' || eff.op === 'destroy_taunt') {
      const top = foe.board
        .filter(u => valid.includes(u.uid))
        .sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0];
      return (top && top.uid) || valid[0];
    }
    if (eff.op === 'set_hero_hp') {
      return foe.health > 18 ? 'enemy_hero' : (mine.health < 12 ? 'self_hero' : 'enemy_hero');
    }
    if (eff.op === 'heal') {
      if (mine.health <= 18) return 'self_hero';
      const hurt = mine.board.filter(u => valid.includes(u.uid) && u.health < u.maxHealth).sort((a, b) => (b.maxHealth - b.health) - (a.maxHealth - a.health))[0];
      return (hurt && hurt.uid) || 'self_hero';
    }
    if (eff.op === 'damage') {
      const dmg = (eff.value || 0) + (card.type === 'spell' ? spellPower(game, who) : 0);
      if (foe.health + foe.armor <= dmg && valid.includes('enemy_hero')) return 'enemy_hero';
      const killable = foe.board
        .filter(u => valid.includes(u.uid) && !u.keywords.includes('divine_shield') && u.health <= dmg)
        .sort((a, b) => unitThreatScore(b) - unitThreatScore(a));
      if (killable[0]) return killable[0].uid;
      const highThreat = foe.board
        .filter(u => valid.includes(u.uid))
        .sort((a, b) => unitThreatScore(b) - unitThreatScore(a));
      if (highThreat[0] && unitThreatScore(highThreat[0]) >= 10) return highThreat[0].uid;
      return valid.includes('enemy_hero') ? 'enemy_hero' : valid[0];
    }
    return valid[0];
  }

  function scoreEnemyCard(game, card) {
    const enemy = game.enemy;
    const player = game.player;
    const cost = getCardCost(game, 'enemy', card);
    const eff = card.type === 'spell' ? card.spell : card.battlecry;
    let score = cost * 3 + 2;

    if (card.type === 'hero') return score + 18;
    if (card.type === 'weapon') return enemy.weapon ? -5 : score + 9;

    // Play Spell-Damage / Aura minions BEFORE spells!
    if (card.type === 'minion') {
      score += card.attack + card.health * 0.8;
      if (card.spell_damage > 0 || card.aura || card.on_spell_cast) score += 9;
      if (card.keywords.includes('taunt') && enemy.health <= 16) score += 6;
      if (card.keywords.includes('charge') || card.keywords.includes('rush')) score += 4;
    }

    if (eff) {
      const pBoardPower = player.board.reduce((s, u) => s + unitThreatScore(u), 0);
      const eBoardPower = enemy.board.reduce((s, u) => s + unitThreatScore(u), 0);
      if (eff.op === 'destroy' && eff.target === 'all_minions') {
        if (pBoardPower <= eBoardPower + 4) return -10; // Don't wipe own winning board!
        score += 16;
      }
      if (eff.op === 'damage' && eff.target === 'all_enemy_minions') {
        if (player.board.length === 0) return -10;
        score += player.board.length * 4;
      }
      if (eff.op === 'heal' && eff.target === 'self_hero' && enemy.health >= enemy.maxHealth - 2) return -5;
      if ((eff.op === 'heal' || eff.op === 'armor') && enemy.health <= 16) score += 8;
      if (eff.op === 'mind_control' || eff.op === 'destroy') {
        const best = player.board.slice().sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0];
        if (!best || unitThreatScore(best) < 7) return -2;
        score += unitThreatScore(best);
      }
      if (eff.op === 'extra_turn') score += 20;
    }
    return score;
  }

  function hasEnemyLethal(game) {
    const taunts = game.player.board.filter(x => x.keywords.includes('taunt') && !x.keywords.includes('stealth'));
    if (taunts.length) return false;
    const boardAtk = game.enemy.board
      .filter(u => u.attacksLeft > 0 && !u.rushOnly && u.attack > 0)
      .reduce((sum, u) => sum + u.attack * u.attacksLeft, 0);
    const wepAtk = heroWeaponAttacksLeft(game.enemy) * (game.enemy.weapon ? game.enemy.weapon.attack : 0);
    const hpAtk = (!game.enemy.heroPowerUsed && game.enemy.mana >= (game.enemy.heroPower.cost || 0)) ? (game.enemy.heroPower.damage || 0) : 0;
    return (boardAtk + wepAtk + hpAtk) >= (game.player.health + game.player.armor);
  }

  function pickEnemyAttackTarget(game, live) {
    const taunts = game.player.board.filter(x => x.keywords.includes('taunt') && !x.keywords.includes('stealth'));
    const exposed = game.player.board.filter(x => !x.keywords.includes('stealth'));
    if (taunts.length) {
      // Pop Divine Shield with small attacker or finish lowest-HP taunt cleanly
      const exact = taunts.filter(t => !t.keywords.includes('divine_shield') && t.health <= live.attack).sort((a, b) => b.health - a.health)[0];
      if (exact) return exact.uid;
      taunts.sort((a, b) => a.health - b.health);
      return taunts[0].uid;
    }
    if (live.rushOnly) {
      if (!exposed.length) return null;
      const clean = exposed.filter(x => !x.keywords.includes('divine_shield') && x.health <= live.attack).sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0];
      return (clean && clean.uid) || exposed.sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0].uid;
    }
    if (hasEnemyLethal(game)) return 'hero';
    // Value trade: kill high-threat minion while surviving cleanly, OR trade up favorably
    const valueKill = exposed
      .filter(x => !x.keywords.includes('divine_shield') && x.health <= live.attack && (live.keywords.includes('divine_shield') || x.attack < live.health || unitThreatScore(x) >= unitThreatScore(live) + 3))
      .sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0];
    if (valueKill) return valueKill.uid;
    // If player has dangerous aura/high-attack minion and enemy is low HP, prioritize clearing
    const urgent = exposed.filter(x => unitThreatScore(x) >= 14).sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0];
    if (urgent && game.enemy.health <= 15) return urgent.uid;
    return 'hero';
  }

  function runEnemyTurn(game) {
    if (game.winner || game.active !== 'enemy') return game;
    let guard = 24;
    while (guard > 0 && !game.winner) {
      guard -= 1;
      const playableIndices = [];
      game.enemy.hand.forEach((id, index) => {
        const c = game.catalog[id];
        if (!c || getCardCost(game, 'enemy', c) > game.enemy.mana) return;
        if (c.type === 'minion' && game.enemy.board.length >= 7) return;
        if (requiresTarget(c) && getValidTargets(game, 'enemy', c).length === 0) return;
        const sc = scoreEnemyCard(game, c);
        if (sc >= 0) playableIndices.push({ index, card: c, score: sc });
      });
      if (!playableIndices.length) break;
      playableIndices.sort((a, b) => b.score - a.score);
      const pick = playableIndices[0];
      const target = requiresTarget(pick.card) ? pickAiTarget(game, 'enemy', pick.card) : undefined;
      try {
        playCard(game, 'enemy', pick.index, target);
      } catch (_err) {
        break;
      }
    }

    // Attack with smallest minions first to pop shields cleanly
    const attackers = game.enemy.board.slice().sort((a, b) => a.attack - b.attack);
    for (const unit of attackers) {
      if (game.winner) break;
      let atkGuard = 3;
      while (atkGuard > 0 && !game.winner) {
        atkGuard -= 1;
        const live = game.enemy.board.find(u => u.uid === unit.uid);
        if (!live || live.attacksLeft <= 0 || live.attack <= 0) break;
        const target = pickEnemyAttackTarget(game, live);
        if (!target) break;
        try {
          attack(game, 'enemy', live.uid, target);
        } catch (_err) {
          break;
        }
      }
    }

    // Enemy hero weapon attacks
    let wepGuard = 2;
    while (wepGuard > 0 && !game.winner && heroWeaponAttacksLeft(game.enemy) > 0) {
      wepGuard -= 1;
      const taunts = game.player.board.filter(x => x.keywords.includes('taunt') && !x.keywords.includes('stealth'));
      const target = taunts.length ? taunts[0].uid : 'hero';
      try {
        heroAttack(game, 'enemy', target);
      } catch (_err) {
        break;
      }
    }

    if (!game.winner && game.enemy.heroPower && !game.enemy.heroPower.passive && !game.enemy.heroPowerUsed && game.enemy.mana >= (game.enemy.heroPower.cost || 0)) {
      const hpDmg = game.enemy.heroPower.damage || 0;
      const snipe = hpDmg > 0
        ? game.player.board.filter(u => !u.keywords.includes('stealth') && !u.keywords.includes('elusive') && !u.keywords.includes('divine_shield') && u.health <= hpDmg).sort((a, b) => unitThreatScore(b) - unitThreatScore(a))[0]
        : null;
      try {
        useHeroPower(game, 'enemy', snipe ? snipe.uid : 'enemy_hero');
      } catch (_err) { /* ignore */ }
    }

    if (!game.winner && game.active === 'enemy') {
      endTurn(game, 'enemy');
      if (!game.winner && game.active === 'enemy') {
        return runEnemyTurn(game);
      }
    }
    return game;
  }

  function verifyInvariants(game) {
    for (const who of ['player', 'enemy']) {
      const h = side(game, who);
      assert(h.hand.length <= 10, `${who}手牌超上限`);
      assert(h.board.length <= 7, `${who}随从超上限`);
      assert(h.limbo.length === 0, `${who}存在滞留limbo卡牌`);
      const cap = h.maxManaCap || 10;
      assert(h.mana >= 0 && h.mana <= cap && h.maxMana >= 0 && h.maxMana <= cap, `${who}法力越界`);
      const uids = h.board.map(u => u.uid);
      assert(new Set(uids).size === uids.length, `${who}场上随从UID重复`);
    }
    return true;
  }

  function result(game) {
    return {
      protocol: game.protocol,
      battle_id: game.battleId,
      tier: game.tier,
      winner: game.winner,
      turns: game.turn,
      player_health: Math.max(0, game.player.health),
      player_armor: Math.max(0, game.player.armor),
      enemy_name: game.enemy.name,
      enemy_health: Math.max(0, game.enemy.health),
      player_fatigue: game.player.fatigue,
      enemy_fatigue: game.enemy.fatigue
    };
  }

  return {
    KEYWORD_REGISTRY,
    KEYWORDS,
    KEYWORD_LABELS,
    KEYWORD_DESCS,
    resolveKeyword,
    TRIBE_REGISTRY,
    TRIBE_LABELS,
    resolveTribe,
    SPELL_SCHOOL_REGISTRY,
    SPELL_SCHOOL_LABELS,
    resolveSpellSchool,
    BOSS_RULE_REGISTRY,
    OPS,
    BOND_HERO_POWERS,
    seeded,
    shuffle,
    mapFaction,
    normalizeCard,
    defaultStarterDeck,
    sampleDeckFromCatalog,
    sanitizeBattleConfig,
    validateBattleConfig,
    getBondHeroPower,
    heroWeaponAttacksLeft,
    isHighlander,
    getCardCost,
    spellPower,
    requiresTarget,
    getValidTargets,
    createGame,
    rehydrateGame,
    confirmMulligan,
    chooseDiscover,
    draw,
    playCard,
    useHeroPower,
    attack,
    heroAttack,
    pickAiTarget,
    scoreEnemyCard,
    pickEnemyAttackTarget,
    endTurn,
    runEnemyTurn,
    resolveEffect,
    verifyInvariants,
    result
  };
});

(function (root) {
  'use strict';

  // === STUDIO FOLEY SAMPLED AUDIO ENGINE (+ WEB AUDIO FALLBACK) ===
  let audioCtx = null;
  let sfxEnabled = true;
  let sfxBaseUrl = '';
  let sfxVer = '';
  const sampleBuffers = new Map();
  const sampleLoading = new Map();
  const SAMPLE_FILES = {
    card_draw: 'sfx/card_draw.wav',
    card_pickup: 'sfx/card_pickup.wav',
    summon_thud: 'sfx/summon_thud.wav',
    summon_legendary: 'sfx/summon_legendary.wav',
    hit_light: 'sfx/hit_light.wav',
    hit_heavy: 'sfx/hit_heavy.wav',
    spell_cast: 'sfx/spell_cast.wav',
    shield_break: 'sfx/shield_break.wav',
    heal_chime: 'sfx/heal_chime.wav',
    armor_equip: 'sfx/armor_equip.wav',
    end_turn: 'sfx/end_turn.wav',
    death_shatter: 'sfx/death_shatter.wav',
    coin_flip: 'sfx/coin_flip.wav',
    victory_fanfare: 'sfx/victory_fanfare.wav'
  };

  function ensureAudio() {
    if (!sfxEnabled) return null;
    try {
      const AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function loadSample(key) {
    if (!sfxBaseUrl || !SAMPLE_FILES[key] || typeof fetch !== 'function') return null;
    if (sampleBuffers.has(key)) return Promise.resolve(sampleBuffers.get(key));
    if (sampleLoading.has(key)) return sampleLoading.get(key);
    const url = sfxBaseUrl + SAMPLE_FILES[key] + (sfxVer ? ('?v=' + sfxVer) : '');
    const p = fetch(url)
      .then(res => (res && res.ok ? res.arrayBuffer() : null))
      .then(ab => {
        if (!ab) return null;
        const ctx = ensureAudio();
        if (!ctx || typeof ctx.decodeAudioData !== 'function') return null;
        return ctx.decodeAudioData(ab.slice(0));
      })
      .then(buf => {
        if (buf) sampleBuffers.set(key, buf);
        return buf || null;
      })
      .catch(() => null);
    sampleLoading.set(key, p);
    return p;
  }

  function playSample(key, vol, jitter, rateBase) {
    if (!sfxEnabled) return true;
    const ctx = ensureAudio();
    const buf = sampleBuffers.get(key);
    if (ctx && buf) {
      try {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const rBase = rateBase || 1;
        const j = jitter != null ? jitter : 0.06;
        src.playbackRate.value = Math.max(0.6, rBase + (Math.random() - 0.5) * j);
        const g = ctx.createGain();
        g.gain.value = vol != null ? vol : 0.78;
        src.connect(g);
        g.connect(ctx.destination);
        src.start(0);
        return true;
      } catch (_e) {}
    }
    if (sfxBaseUrl && SAMPLE_FILES[key]) {
      loadSample(key);
      if (typeof Audio !== 'undefined') {
        try {
          const url = sfxBaseUrl + SAMPLE_FILES[key] + (sfxVer ? ('?v=' + sfxVer) : '');
          const a = new Audio(url);
          a.volume = Math.min(1, vol != null ? vol : 0.72);
          a.play().catch(() => {});
          return true;
        } catch (_e) {}
      }
    }
    return false;
  }

  function tone(freq, freqEnd, duration, type, gainVal, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(Math.max(30, freq), t0);
    if (freqEnd && freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + duration);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gainVal || 0.12, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function noiseBurst(duration, filterFreq, gainVal, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const size = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < size; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / size);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq || 900, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gainVal || 0.14, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(t0);
  }

  const BGM_TRACKS = [
    { file: 'bgm/bgm_01.wav', name: '炉边暖火' },
    { file: 'bgm/bgm_02.wav', name: '双冠酒馆' },
    { file: 'bgm/bgm_03.wav', name: '黎痕晨行' },
    { file: 'bgm/bgm_04.wav', name: '圣泉夜宴' },
    { file: 'bgm/bgm_05.wav', name: '风雪商港' },
    { file: 'bgm/bgm_06.wav', name: '断旗营火' },
    { file: 'bgm/bgm_07.wav', name: '红莲夜市' },
    { file: 'bgm/bgm_08.wav', name: '龙骨麦酒' },
    { file: 'bgm/bgm_09.wav', name: '潮汐歌谣' },
    { file: 'bgm/bgm_10.wav', name: '守望钟塔' },
    { file: 'bgm/bgm_11.wav', name: '誓火交锋' },
    { file: 'bgm/bgm_12.wav', name: '百日之晨' }
  ];
  let bgmEnabled = true;
  let bgmIdx = 0;
  let bgmAudio = null;

  function playBgmCurrent() {
    if (!bgmEnabled || !sfxBaseUrl || typeof Audio === 'undefined') return;
    const track = BGM_TRACKS[bgmIdx % BGM_TRACKS.length];
    const url = sfxBaseUrl + track.file + (sfxVer ? ('?v=' + sfxVer) : '');
    try {
      if (!bgmAudio) {
        bgmAudio = new Audio();
        bgmAudio.loop = true;
        bgmAudio.volume = 0.24;
      }
      if (bgmAudio.src !== url) bgmAudio.src = url;
      bgmAudio.play().catch(() => {});
    } catch (_e) {}
  }

  const SFX = {
    BGM_TRACKS,
    initBase(baseUrl, ver, chapterHint) {
      if (!baseUrl) return;
      sfxBaseUrl = baseUrl.endsWith('/') ? baseUrl : (baseUrl + '/');
      sfxVer = ver || '';
      if (chapterHint != null) {
        const chMap = [0, 0, 3, 5, 6, 7, 8, 9, 11];
        bgmIdx = chMap[Math.max(1, Math.min(8, Number(chapterHint) || 1))] || 0;
      }
      if (typeof fetch !== 'function') return;
      ['card_draw', 'card_pickup', 'summon_thud', 'summon_legendary', 'hit_light', 'hit_heavy', 'spell_cast', 'shield_break', 'heal_chime', 'armor_equip', 'end_turn', 'death_shatter', 'coin_flip', 'victory_fanfare'].forEach(k => loadSample(k));
    },
    isBgmEnabled() { return bgmEnabled; },
    currentBgmName() { return (BGM_TRACKS[bgmIdx % BGM_TRACKS.length] || BGM_TRACKS[0]).name; },
    ensureBgm() { if (bgmEnabled) playBgmCurrent(); },
    toggleBgm() {
      bgmEnabled = !bgmEnabled;
      if (!bgmEnabled && bgmAudio) { try { bgmAudio.pause(); } catch (_e) {} }
      else if (bgmEnabled) playBgmCurrent();
      return bgmEnabled;
    },
    nextBgm() {
      bgmIdx = (bgmIdx + 1) % BGM_TRACKS.length;
      bgmEnabled = true;
      playBgmCurrent();
      return this.currentBgmName();
    },
    isEnabled() { return sfxEnabled; },
    toggle() { sfxEnabled = !sfxEnabled; return sfxEnabled; },
    hover() {},
    pickup() {
      if (playSample('card_pickup', 0.24, 0.06, 0.96)) return;
    },
    endTurnFlip() {
      if (playSample('end_turn', 0.46, 0.03, 0.98)) return;
    },
    heroPower() {
      if (playSample('spell_cast', 0.44, 0.04, 1.0)) return;
    },
    weaponEquip() {
      if (playSample('armor_equip', 0.54, 0.04, 0.9)) return;
    },
    death() {
      if (playSample('death_shatter', 0.45, 0.06, 0.96)) return;
    },
    propCrystal() {
      if (playSample('coin_flip', 0.36, 0.05, 1.0)) return;
    },
    propAnvil() {
      if (playSample('armor_equip', 0.4, 0.05, 0.9)) return;
    },
    draw() {
      if (playSample('card_draw', 0.36, 0.06, 0.98)) return;
    },
    summon(isLegendary) {
      if (playSample(isLegendary ? 'summon_legendary' : 'summon_thud', isLegendary ? 0.54 : 0.48, 0.04, 0.98)) return;
    },
    spell() {
      if (playSample('spell_cast', 0.44, 0.05, 0.98)) return;
    },
    hit(heavy) {
      if (playSample(heavy ? 'hit_heavy' : 'hit_light', heavy ? 0.56 : 0.44, 0.05, 0.98)) return;
    },
    shieldBreak() {
      if (playSample('shield_break', 0.42, 0.04, 0.96)) return;
    },
    heal() {
      if (playSample('heal_chime', 0.38, 0.04, 0.98)) return;
    },
    armor() {
      if (playSample('armor_equip', 0.42, 0.04, 0.96)) return;
    },
    turn(isPlayer) {
      if (isPlayer) playSample('coin_flip', 0.28, 0.02, 0.92);
    },
    victory() {
      if (playSample('victory_fanfare', 0.52, 0.02, 1.0)) return;
    },
    heavyHit() {
      try {
        if (playSample('hit_heavy', 0.62, 0.03, 0.88)) return;
      } catch (_e) {}
    },
    defeat() {
      playSample('death_shatter', 0.45, 0.02, 0.78);
    }
  };

  // === 60FPS CANVAS 2D PARTICLE & SHOCKWAVE VFX ENGINE ===
  function createCanvasEngine(canvas) {
    if (!canvas || !canvas.getContext) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const particles = [];
    const rings = [];
    const ambient = [];
    const weatherDrops = [];
    const ripples = [];
    let weatherMode = 'sunny';
    let rafId = null;
    let width = 640;
    let height = 540;
    let stopped = false;

    function seedWeather() {
      weatherDrops.length = 0;
      ripples.length = 0;
      const count = weatherMode === 'storm' ? 96
        : weatherMode === 'rain' ? 68
        : weatherMode === 'snow' ? 54
        : weatherMode === 'sandstorm' ? 84
        : weatherMode === 'embers' ? 46
        : weatherMode === 'petals' ? 38
        : weatherMode === 'spores' ? 44
        : weatherMode === 'fireflies' ? 34
        : weatherMode === 'aurora' ? 48
        : weatherMode === 'starlight' ? 44 : 26;
      for (let i = 0; i < count; i += 1) {
        weatherDrops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 10 + Math.random() * 16,
          r: 1.4 + Math.random() * 2.8,
          vx: (weatherMode === 'rain' || weatherMode === 'storm') ? -2.6 - Math.random() * 1.8
            : weatherMode === 'sandstorm' ? 6.5 + Math.random() * 5.5
            : weatherMode === 'petals' ? 0.6 + Math.random() * 1.1
            : weatherMode === 'snow' ? (Math.random() - 0.5) * 0.9
            : (Math.random() - 0.5) * 0.5,
          vy: weatherMode === 'storm' ? 12 + Math.random() * 6
            : weatherMode === 'rain' ? 9.5 + Math.random() * 5
            : weatherMode === 'snow' ? 0.8 + Math.random() * 1.4
            : weatherMode === 'petals' ? 0.7 + Math.random() * 1.1
            : weatherMode === 'sandstorm' ? 0.8 + Math.random() * 1.6
            : (weatherMode === 'embers' || weatherMode === 'spores') ? -0.6 - Math.random() * 1.2
            : (Math.random() - 0.5) * 0.4,
          alpha: 0.28 + Math.random() * 0.58,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function setWeather(mode) {
      weatherMode = mode || 'sunny';
      seedWeather();
    }

    function resize() {
      const parent = canvas.parentElement;
      if (!parent || !parent.getBoundingClientRect) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(300, Math.round(rect.height));
      const dpr = Math.min(2, root.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedAmbient() {
      ambient.length = 0;
      for (let i = 0; i < 20; i += 1) {
        ambient.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.18 - Math.random() * 0.36,
          r: 1.1 + Math.random() * 2.1,
          alpha: 0.18 + Math.random() * 0.4,
          color: i % 3 === 0 ? '#6bc8ff' : (i % 2 === 0 ? '#ffd882' : '#ff6f7d'),
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function spawnBurst(x, y, opts) {
      const o = opts || {};
      const count = o.count || 24;
      const colors = o.colors || ['#fff3cc', '#ffb84d', '#ff5468'];
      const speedMin = o.speedMin || 1.4;
      const speedMax = o.speedMax || 6.4;
      const gravity = o.gravity != null ? o.gravity : 0.12;
      const life = o.life || 34;
      const size = o.size || 3.4;
      for (let i = 0; i < count; i += 1) {
        const ang = o.angle != null
          ? o.angle + (Math.random() - 0.5) * (o.spread || 1.1)
          : Math.random() * Math.PI * 2;
        const spd = speedMin + Math.random() * (speedMax - speedMin);
        particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: size * (0.45 + Math.random() * 0.85),
          color: colors[i % colors.length],
          life: life * (0.7 + Math.random() * 0.5),
          maxLife: life,
          gravity,
          drag: o.drag != null ? o.drag : 0.94,
          shape: o.shape || 'circle'
        });
      }
      if (o.ring !== false) {
        rings.push({
          x, y,
          r: o.ringStart || 10,
          maxR: o.ringMax || 62,
          color: o.ringColor || colors[0],
          lineWidth: o.ringWidth || 4,
          alpha: 0.95
        });
      }
    }

    function spawnTrailPoint(x, y, color) {
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        r: 2.2 + Math.random() * 2.4,
        color: color || '#ff9b54',
        life: 18,
        maxLife: 18,
        gravity: 0.02,
        drag: 0.92,
        shape: 'circle'
      });
    }

    function tick() {
      if (stopped) return;
      ctx.clearRect(0, 0, width, height);

      // Weather atmospheric layer (rain / snow / sunny / sandstorm / embers / starlight)
      ctx.save();
      if (weatherMode === 'sunny') {
        const gSun = ctx.createLinearGradient(0, 0, width * 0.55, height * 0.55);
        gSun.addColorStop(0, 'rgba(255,232,164,0.14)');
        gSun.addColorStop(1, 'rgba(255,232,164,0)');
        ctx.fillStyle = gSun;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'lighter';
        for (const d of weatherDrops) {
          d.x += d.vx + Math.sin(d.phase) * 0.2;
          d.y += d.vy;
          d.phase += 0.02;
          if (d.x < 0) d.x = width; if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height; if (d.y > height) d.y = 0;
          ctx.globalAlpha = d.alpha * (0.45 + 0.55 * Math.sin(d.phase));
          ctx.fillStyle = '#fff0b8';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'rain') {
        ctx.strokeStyle = 'rgba(166,216,255,0.48)';
        ctx.lineWidth = 1.2;
        for (const d of weatherDrops) {
          d.x += d.vx; d.y += d.vy;
          if (d.y > height || d.x < -20) {
            if (Math.random() < 0.25 && ripples.length < 18) ripples.push({ x: Math.random() * width, y: height * 0.25 + Math.random() * height * 0.55, r: 2, alpha: 0.55 });
            d.x = Math.random() * (width + 120); d.y = -20;
          }
          ctx.globalAlpha = d.alpha;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.vx * 1.3, d.y + d.len); ctx.stroke();
        }
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.r += 0.7; rp.alpha *= 0.92;
          if (rp.alpha < 0.04) { ripples.splice(i, 1); continue; }
          ctx.globalAlpha = rp.alpha;
          ctx.strokeStyle = 'rgba(180,226,255,0.6)';
          ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 1.6, rp.r * 0.65, 0, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (weatherMode === 'snow') {
        for (const d of weatherDrops) {
          d.phase += 0.03;
          d.x += d.vx + Math.sin(d.phase) * 0.55;
          d.y += d.vy;
          if (d.y > height + 10) { d.y = -10; d.x = Math.random() * width; }
          if (d.x < -10) d.x = width + 8; if (d.x > width + 10) d.x = -8;
          ctx.globalAlpha = d.alpha * 0.9;
          ctx.fillStyle = '#eef7ff';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'sandstorm') {
        ctx.fillStyle = 'rgba(196,142,72,0.12)';
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = 'rgba(235,190,120,0.45)';
        ctx.lineWidth = 1.5;
        for (const d of weatherDrops) {
          d.x += d.vx; d.y += d.vy;
          if (d.x > width + 40) { d.x = -30; d.y = Math.random() * height; }
          if (d.y > height + 10) d.y = -10;
          ctx.globalAlpha = d.alpha * 0.75;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.len * 1.6, d.y - d.vy); ctx.stroke();
        }
      } else if (weatherMode === 'embers') {
        ctx.globalCompositeOperation = 'lighter';
        for (const d of weatherDrops) {
          d.phase += 0.05;
          d.x += Math.sin(d.phase) * 0.8;
          d.y += d.vy;
          if (d.y < -12) { d.y = height + 10; d.x = Math.random() * width; }
          ctx.globalAlpha = d.alpha;
          ctx.fillStyle = d.phase % 2 > 1 ? '#ff7a3d' : '#ffd166';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'starlight') {
        ctx.globalCompositeOperation = 'lighter';
        for (const d of weatherDrops) {
          d.phase += 0.035;
          d.x += Math.cos(d.phase) * 0.35;
          d.y += Math.sin(d.phase) * 0.35;
          ctx.globalAlpha = d.alpha * (0.35 + 0.65 * Math.abs(Math.sin(d.phase)));
          ctx.fillStyle = d.r > 2.2 ? '#7de0ff' : '#d8b4fe';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.1, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'petals') {
        for (const d of weatherDrops) {
          d.phase += 0.04;
          d.x += d.vx + Math.sin(d.phase) * 0.7;
          d.y += d.vy;
          if (d.y > height + 12) { d.y = -10; d.x = Math.random() * width; }
          if (d.x > width + 14) d.x = -10;
          ctx.save();
          ctx.translate(d.x, d.y);
          ctx.rotate(d.phase * 1.2);
          ctx.globalAlpha = d.alpha * 0.92;
          ctx.fillStyle = d.r > 2.6 ? '#ffd1e3' : '#fff0f6';
          ctx.beginPath(); ctx.ellipse(0, 0, d.r * 1.8, d.r * 0.9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      } else if (weatherMode === 'spores') {
        ctx.globalCompositeOperation = 'lighter';
        for (const d of weatherDrops) {
          d.phase += 0.03;
          d.x += Math.sin(d.phase) * 0.55;
          d.y += d.vy * 0.75;
          if (d.y < -14) { d.y = height + 10; d.x = Math.random() * width; }
          const glow = 0.4 + 0.6 * Math.abs(Math.sin(d.phase * 1.4));
          ctx.globalAlpha = d.alpha * glow;
          ctx.fillStyle = d.r > 2.5 ? '#5ef2ff' : '#c084fc';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'fireflies') {
        ctx.globalCompositeOperation = 'lighter';
        for (const d of weatherDrops) {
          d.phase += 0.045;
          d.x += Math.cos(d.phase * 0.7) * 0.65;
          d.y += Math.sin(d.phase * 0.9) * 0.5;
          if (d.x < 0) d.x = width; if (d.x > width) d.x = 0;
          if (d.y < 0) d.y = height; if (d.y > height) d.y = 0;
          const pulse = 0.25 + 0.75 * Math.pow(Math.abs(Math.sin(d.phase)), 2);
          ctx.globalAlpha = d.alpha * pulse;
          ctx.fillStyle = d.r > 2.4 ? '#d9ff70' : '#ffe875';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.4, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'aurora') {
        ctx.globalCompositeOperation = 'lighter';
        const gAur = ctx.createLinearGradient(0, 0, width, height * 0.5);
        gAur.addColorStop(0, 'rgba(64,224,208,0.11)');
        gAur.addColorStop(0.5, 'rgba(168,85,247,0.13)');
        gAur.addColorStop(1, 'rgba(251,191,36,0.08)');
        ctx.fillStyle = gAur;
        ctx.fillRect(0, 0, width, height * 0.55);
        for (const d of weatherDrops) {
          d.phase += 0.03;
          d.x += Math.sin(d.phase) * 0.45;
          d.y += 0.25;
          if (d.y > height) { d.y = -6; d.x = Math.random() * width; }
          ctx.globalAlpha = d.alpha * (0.4 + 0.6 * Math.abs(Math.sin(d.phase)));
          ctx.fillStyle = d.r > 2.4 ? '#67e8f9' : '#e879f9';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.15, 0, Math.PI * 2); ctx.fill();
        }
      } else if (weatherMode === 'storm') {
        ctx.strokeStyle = 'rgba(180,224,255,0.62)';
        ctx.lineWidth = 1.45;
        for (const d of weatherDrops) {
          d.x += d.vx; d.y += d.vy;
          if (d.y > height || d.x < -20) {
            if (Math.random() < 0.3 && ripples.length < 24) ripples.push({ x: Math.random() * width, y: height * 0.2 + Math.random() * height * 0.6, r: 2, alpha: 0.6 });
            d.x = Math.random() * (width + 140); d.y = -20;
          }
          ctx.globalAlpha = d.alpha;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.vx * 1.5, d.y + d.len * 1.2); ctx.stroke();
        }
        if (Math.random() < 0.008) {
          ctx.fillStyle = 'rgba(220,242,255,0.22)';
          ctx.fillRect(0, 0, width, height);
        }
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.r += 0.85; rp.alpha *= 0.91;
          if (rp.alpha < 0.04) { ripples.splice(i, 1); continue; }
          ctx.globalAlpha = rp.alpha;
          ctx.strokeStyle = 'rgba(200,236,255,0.65)';
          ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 1.7, rp.r * 0.65, 0, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();

      // Ambient embers & mana motes
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const a of ambient) {
        a.x += a.vx + Math.sin(a.phase) * 0.14;
        a.y += a.vy;
        a.phase += 0.03;
        if (a.y < -10) { a.y = height + 8; a.x = Math.random() * width; }
        if (a.x < -10) a.x = width + 8;
        if (a.x > width + 10) a.x = -8;
        ctx.globalAlpha = a.alpha * (0.65 + 0.35 * Math.sin(a.phase * 1.7));
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding shockwave rings
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const rg = rings[i];
        rg.r += (rg.maxR - rg.r) * 0.22 + 1.5;
        rg.alpha *= 0.85;
        if (rg.alpha < 0.04 || rg.r >= rg.maxR) { rings.splice(i, 1); continue; }
        ctx.globalAlpha = rg.alpha;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = Math.max(1, rg.lineWidth * rg.alpha);
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Active burst particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.life -= 1;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        const ratio = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = ratio;
        ctx.fillStyle = p.color;
        if (p.shape === 'shard') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.vx * 0.5);
          ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.r * ratio), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      rafId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(tick) : null;
    }

    resize();
    seedAmbient();
    seedWeather();
    tick();

    return {
      resize,
      setWeather,
      burstImpact(x, y, heavy) {
        spawnBurst(x, y, {
          count: heavy ? 42 : 26,
          colors: ['#fff7d6', '#ffbc52', '#ff475a', '#c91c34'],
          speedMin: heavy ? 2.4 : 1.6,
          speedMax: heavy ? 9.5 : 6.4,
          size: heavy ? 4.4 : 3.2,
          ringMax: heavy ? 92 : 64,
          ringWidth: heavy ? 6 : 4,
          ringColor: '#ff6678'
        });
      },
      burstHeavyImpact(x, y) {
        spawnBurst(x, y, {
          count: 64,
          colors: ['#ffffff', '#ffe57f', '#ff9234', '#ff2a46', '#990b22'],
          speedMin: 3.2,
          speedMax: 13.5,
          gravity: 0.16,
          life: 44,
          size: 5.4,
          shape: 'shard',
          ringStart: 14,
          ringMax: 165,
          ringWidth: 9,
          ringColor: '#ffdd66'
        });
        spawnBurst(x, y, {
          count: 28,
          colors: ['#fff2cc', '#ff4d63'],
          speedMin: 1.8,
          speedMax: 7.5,
          gravity: 0.04,
          life: 36,
          size: 4.2,
          ringStart: 8,
          ringMax: 118,
          ringWidth: 6.5,
          ringColor: '#ff3b52'
        });
      },
      burstSummon(x, y, isLegendary) {
        spawnBurst(x, y, {
          count: isLegendary ? 50 : 22,
          colors: isLegendary ? ['#ffffff', '#ffe58f', '#f4b942', '#ff6478'] : ['#ffe8b3', '#d4a359', '#b8864c'],
          speedMin: 1.2,
          speedMax: isLegendary ? 8.5 : 4.8,
          gravity: isLegendary ? 0.04 : 0.08,
          size: isLegendary ? 4.5 : 3.2,
          ringMax: isLegendary ? 115 : 58,
          ringWidth: isLegendary ? 6 : 3.5,
          ringColor: '#ffe082'
        });
      },
      burstSpell(x, y, variant) {
        const isCyan = variant === 'cyan';
        spawnBurst(x, y, {
          count: 34,
          colors: isCyan ? ['#ffffff', '#7de0ff', '#2b95f0'] : ['#fff4cc', '#ff8c42', '#e02446'],
          speedMin: 1.8,
          speedMax: 7.8,
          gravity: 0.05,
          size: 3.8,
          ringMax: 76,
          ringColor: isCyan ? '#7de0ff' : '#ff6a45'
        });
      },
      burstHeal(x, y) {
        spawnBurst(x, y, {
          count: 20,
          colors: ['#e0ffea', '#5cf28c', '#20c45e'],
          speedMin: 0.8,
          speedMax: 3.6,
          gravity: -0.09,
          size: 3.2,
          ringMax: 52,
          ringColor: '#5cf28c'
        });
      },
      burstBuff(x, y) {
        spawnBurst(x, y, {
          count: 28,
          colors: ['#ffffff', '#ffe885', '#7bf5a8', '#f5b841'],
          speedMin: 1.0,
          speedMax: 5.2,
          gravity: -0.11,
          size: 3.4,
          ringMax: 66,
          ringWidth: 4.5,
          ringColor: '#ffe078'
        });
      },
      burstDestroy(x, y) {
        spawnBurst(x, y, {
          count: 38,
          colors: ['#ff3b5c', '#9b2cf5', '#2a0820', '#ff94a8'],
          speedMin: 2.0,
          speedMax: 8.8,
          gravity: 0.14,
          size: 4.2,
          shape: 'shard',
          ringMax: 86,
          ringWidth: 5.5,
          ringColor: '#d946ef'
        });
      },
      burstSilence(x, y) {
        spawnBurst(x, y, {
          count: 22,
          colors: ['#f8fafc', '#cbd5e1', '#a78bfa'],
          speedMin: 0.9,
          speedMax: 4.0,
          gravity: -0.02,
          size: 2.8,
          ringMax: 62,
          ringWidth: 3.5,
          ringColor: '#e2e8f0'
        });
      },
      burstMindControl(x, y) {
        spawnBurst(x, y, {
          count: 34,
          colors: ['#f5d0fe', '#c084fc', '#7e22ce', '#38bdf8'],
          speedMin: 1.5,
          speedMax: 7.2,
          gravity: -0.04,
          size: 3.8,
          ringMax: 92,
          ringWidth: 5,
          ringColor: '#c084fc'
        });
      },
      burstBounce(x, y) {
        spawnBurst(x, y, {
          count: 24,
          colors: ['#e0f2fe', '#7dd3fc', '#38bdf8'],
          speedMin: 1.4,
          speedMax: 5.8,
          gravity: -0.18,
          size: 3.2,
          ringMax: 64,
          ringColor: '#7dd3fc'
        });
      },
      burstDiscard(x, y) {
        spawnBurst(x, y, {
          count: 26,
          colors: ['#fde047', '#fb923c', '#ef4444'],
          speedMin: 1.6,
          speedMax: 6.2,
          gravity: -0.12,
          size: 3.4,
          shape: 'shard',
          ringMax: 58,
          ringColor: '#fb923c'
        });
      },
      burstMiracle(x, y) {
        spawnBurst(x, y, {
          count: 58,
          colors: ['#ffffff', '#fde047', '#f59e0b', '#38bdf8', '#f472b6'],
          speedMin: 2.0,
          speedMax: 10.2,
          gravity: 0.02,
          size: 4.6,
          ringMax: 145,
          ringWidth: 7,
          ringColor: '#fde047'
        });
      },
      burstArmor(x, y) {
        spawnBurst(x, y, {
          count: 18,
          colors: ['#ffffff', '#d0dfee', '#8aa1b8'],
          speedMin: 1.4,
          speedMax: 4.8,
          gravity: 0.14,
          size: 3.5,
          shape: 'shard',
          ringMax: 48,
          ringColor: '#d0dfee'
        });
      },
      burstShield(x, y) {
        spawnBurst(x, y, {
          count: 28,
          colors: ['#ffffff', '#fff0a8', '#f5c242'],
          speedMin: 2.2,
          speedMax: 7.4,
          gravity: 0.16,
          size: 4,
          shape: 'shard',
          ringMax: 74,
          ringColor: '#ffe074'
        });
      },
      burstDraw(x, y) {
        spawnBurst(x, y, {
          count: 14,
          colors: ['#e0f5ff', '#6bc8ff', '#ffe294'],
          speedMin: 0.9,
          speedMax: 3.6,
          gravity: -0.04,
          size: 2.6,
          ringMax: 40,
          ringColor: '#6bc8ff'
        });
      },
      trail: spawnTrailPoint,
      destroy() {
        stopped = true;
        if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
      }
    };
  }

  // === BESPOKE ILLUSTRATED SVG ARTWORK FOR FACTIONS & HEROES ===
  const FACTION_ART = {
    royal: '<svg viewBox="0 0 80 56" class="hs-art-svg"><defs><linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4d3a24"/><stop offset="100%" stop-color="#1e1712"/></linearGradient></defs><rect width="80" height="56" fill="url(#gr)"/><circle cx="40" cy="28" r="22" fill="rgba(243,202,116,.14)"/><path d="M40 8L58 17V31C58 41 50 47 40 50C30 47 22 41 22 31V17L40 8Z" fill="rgba(226,184,106,.24)" stroke="#f3ca74" stroke-width="2"/><path d="M40 14V44M29 25H51" stroke="#fff0c2" stroke-width="2.2" stroke-linecap="round"/></svg>',
    asmodeus: '<svg viewBox="0 0 80 56" class="hs-art-svg"><defs><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5c1b2c"/><stop offset="100%" stop-color="#1c0b12"/></linearGradient></defs><rect width="80" height="56" fill="url(#ga)"/><path d="M22 44C20 26 28 14 40 8C52 14 60 26 58 44C50 38 45 45 40 48C35 45 30 38 22 44Z" fill="rgba(255,84,104,.28)" stroke="#ff6b7e" stroke-width="1.8"/><path d="M24 14C29 21 34 22 40 19C46 22 51 21 56 14" stroke="#ffd485" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M40 12L44 38L40 45L36 38Z" fill="#fff2cc"/></svg>',
    tide: '<svg viewBox="0 0 80 56" class="hs-art-svg"><defs><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#174454"/><stop offset="100%" stop-color="#0d1c26"/></linearGradient></defs><rect width="80" height="56" fill="url(#gt)"/><circle cx="40" cy="28" r="18" fill="none" stroke="#68d2e8" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="40" cy="28" r="10" fill="rgba(104,210,232,.25)" stroke="#d6f6ff" stroke-width="1.6"/><path d="M12 36Q26 26 40 36T68 36" stroke="#7de4f7" stroke-width="2" fill="none"/></svg>',
    frontier: '<svg viewBox="0 0 80 56" class="hs-art-svg"><defs><linearGradient id="gf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#473526"/><stop offset="100%" stop-color="#1c1512"/></linearGradient></defs><rect width="80" height="56" fill="url(#gf)"/><polygon points="40,7 46,23 63,28 46,33 40,49 34,33 17,28 34,23" fill="rgba(219,176,120,.26)" stroke="#e4bc82" stroke-width="1.8"/><circle cx="40" cy="28" r="5" fill="#fff0cc"/></svg>',
    bond: '<svg viewBox="0 0 80 56" class="hs-art-svg"><defs><linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6b1f3b"/><stop offset="55%" stop-color="#3c1b36"/><stop offset="100%" stop-color="#1a0e1a"/></linearGradient></defs><rect width="80" height="56" fill="url(#gb)"/><path d="M18 40L24 18L40 28L56 18L62 40Z" fill="rgba(243,202,116,.28)" stroke="#f6cf78" stroke-width="2"/><path d="M40 10C46 18 48 25 40 36C32 25 34 18 40 10Z" fill="#ff667e" stroke="#fff2cc" stroke-width="1.4"/></svg>'
  };

  const HERO_ART = {
    player: '<svg viewBox="0 0 96 96" class="hs-hero-svg"><defs><radialGradient id="hpG" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#6b2e4c"/><stop offset="55%" stop-color="#281d3d"/><stop offset="100%" stop-color="#110c19"/></radialGradient></defs><rect width="96" height="96" fill="url(#hpG)"/><circle cx="48" cy="40" r="28" fill="rgba(243,202,116,.13)"/><path d="M22 86C24 62 34 54 48 54C62 54 72 62 74 86Z" fill="#2c182a" stroke="#e5ba68" stroke-width="1.8"/><path d="M24 38L30 16L48 27L66 16L72 38Z" fill="rgba(243,202,116,.3)" stroke="#f6d27a" stroke-width="2.2"/><path d="M31 24C24 14 25 8 31 6M65 24C72 14 71 8 65 6" stroke="#ff8a9b" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M48 18C54 27 55 34 48 45C41 34 42 27 48 18Z" fill="#ff5e76" stroke="#fff4d2" stroke-width="1.5"/></svg>',
    enemy: '<svg viewBox="0 0 96 96" class="hs-hero-svg"><defs><radialGradient id="heG" cx="50%" cy="35%" r="65%"><stop offset="0%" stop-color="#6e1e26"/><stop offset="60%" stop-color="#2b1218"/><stop offset="100%" stop-color="#12090c"/></radialGradient></defs><rect width="96" height="96" fill="url(#heG)"/><path d="M20 88C23 61 33 52 48 52C63 52 73 61 76 88Z" fill="#261015" stroke="#c84b58" stroke-width="1.8"/><path d="M32 34L48 14L64 34L58 50H38Z" fill="#3b161e" stroke="#e39c62" stroke-width="2"/><circle cx="41" cy="36" r="3" fill="#ff6674"/><circle cx="55" cy="36" r="3" fill="#ff6674"/><path d="M24 22L72 66M72 22L24 66" stroke="rgba(255,196,120,.35)" stroke-width="2.5"/></svg>'
  };

  root.LRHearthFX = { SFX, createCanvasEngine, FACTION_ART, HERO_ART };
})(typeof globalThis !== 'undefined' ? globalThis : this);

(function (root) {
  'use strict';

  let writeChain = Promise.resolve();

  function api(name) {
    try {
      if (typeof root[name] === 'function') return root[name].bind(root);
      if (root.TavernHelper && typeof root.TavernHelper[name] === 'function') {
        return root.TavernHelper[name].bind(root.TavernHelper);
      }
      if (root.parent && root.parent !== root) {
        if (typeof root.parent[name] === 'function') return root.parent[name].bind(root.parent);
        if (root.parent.TavernHelper && typeof root.parent.TavernHelper[name] === 'function') {
          return root.parent.TavernHelper[name].bind(root.parent.TavernHelper);
        }
      }
    } catch (_err) {}
    return null;
  }

  function currentFloorOption() {
    try {
      const getMsgId = api('getCurrentMessageId');
      if (getMsgId) {
        const id = getMsgId();
        if (id !== undefined && id !== null) return { type: 'message', message_id: id };
      }
    } catch (_err) {}
    return { type: 'message' };
  }

  function extractFullStatData(vars) {
    if (!vars || typeof vars !== 'object') return null;
    if (vars.stat_data && typeof vars.stat_data === 'object') return vars.stat_data;
    if (vars.data && vars.data.stat_data && typeof vars.data.stat_data === 'object') return vars.data.stat_data;
    if (vars.旅程 || vars.战斗系统 || vars.关系) return vars;
    return null;
  }

  function readAllStatData() {
    const floor = currentFloorOption();
    try {
      if (typeof root.Mvu !== 'undefined' && root.Mvu && typeof root.Mvu.getMvuData === 'function') {
        const d = extractFullStatData(root.Mvu.getMvuData(floor));
        if (d) return d;
      }
      if (root.parent && root.parent.Mvu && typeof root.parent.Mvu.getMvuData === 'function') {
        const d = extractFullStatData(root.parent.Mvu.getMvuData(floor));
        if (d) return d;
      }
    } catch (_err) {}
    const getter = api('getVariables');
    if (getter) {
      try {
        const d = extractFullStatData(getter(floor));
        if (d) return d;
      } catch (_err) {}
      try {
        const d2 = extractFullStatData(getter({ type: 'message' }));
        if (d2) return d2;
      } catch (_err) {}
    }
    const getAll = api('getAllVariables');
    if (getAll) {
      try {
        const d3 = extractFullStatData(getAll());
        if (d3) return d3;
      } catch (_err) {}
    }
    return null;
  }

  root.LRMVU = {
    api,
    readFull() {
      return readAllStatData() || {};
    },
    read() {
      const full = readAllStatData();
      return (full && full.战斗系统 && typeof full.战斗系统 === 'object') ? full.战斗系统 : {};
    },
    update(mutator) {
      const updater = api('updateVariablesWith');
      if (!updater) return Promise.resolve(false);
      const floor = currentFloorOption();
      writeChain = writeChain
        .then(() => updater(vars => {
          const host = (vars && vars.stat_data && typeof vars.stat_data === 'object')
            ? vars.stat_data
            : vars;
          host.战斗系统 = (host.战斗系统 && typeof host.战斗系统 === 'object') ? host.战斗系统 : {};
          mutator(host.战斗系统, host);
          return vars;
        }, floor))
        .then(res => {
          try {
            const emit = api('eventEmit');
            const mvuObj = (typeof root.Mvu !== 'undefined' && root.Mvu) || (root.parent && root.parent.Mvu);
            const evName = mvuObj && mvuObj.events && mvuObj.events.VARIABLE_UPDATE_ENDED;
            if (emit && evName) emit(evName, res);
          } catch (_e) {}
          return res;
        })
        .catch(error => {
          console.error('[LRMVU] MVU写入失败', error);
          return false;
        });
      return writeChain;
    },
    async sendBattleContinuation(messageText) {
      await writeChain;
      const slash = api('triggerSlash');
      if (slash) {
        const safeText = String(messageText || '').replace(/\r?\n/g, ' ');
        await slash('/send ' + safeText);
        await slash('/trigger');
        return true;
      }
      return false;
    },
    flush() {
      return writeChain;
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);

(function () {
  'use strict';
  const root = document.getElementById('lrh-root');
  const bootMsg = document.getElementById('lrh-boot-msg');
  if (bootMsg) bootMsg.textContent = '牌局脚本已启动，正在摆开炉石典藏棋盘……';

  const CARDS = [{"id":"royal_scout","name":"王冠斥候","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“白石官道上的每一块路碑，都曾记过归乡者的脚步。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"royal_shieldbearer","name":"黎痕持盾卫","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":3,"keywords":["taunt"],"text":"嘲讽。","flavor":"“桥还没合拢之前，我们的盾就是桥栏。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"royal_field_medic","name":"白帐战地医官","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"heal","target":"self_hero","value":3},"text":"战吼：为己方英雄恢复3点生命。","flavor":"“绷带不分西岸灰砖还是东岸黑曜。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"royal_pike_line","name":"王畿长枪列兵","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["taunt"],"text":"嘲讽。","flavor":"“停战钟响了，但军姿不会一夜生锈。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"royal_vow_aegis","name":"王室誓盾术","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":5,"draw":1},"text":"获得5点护甲，并抽一张牌。","flavor":"“礼甲之下，仍是百战余生的铁骨。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"holy"},{"id":"royal_rose_press","name":"白蔷薇书记官","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1},"deathrattle":{"op":"armor","target":"self_hero","value":2},"text":"战吼：抽一张牌。亡语：获得2点护甲。","flavor":"“被禁刊的水印下，藏着不肯被抹掉的名字。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"royal_snow_warden","name":"格兰雪堡铁卫","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“风雪和流言，都休想越过北境胸墙。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"royal_griffin_lancer","name":"鹫巢突骑","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["charge","divine_shield"],"text":"冲锋，圣盾。","flavor":"“骑士的荣誉不在宴席，而在第一轮冲锋。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"royal_helion_blessing","name":"赫利昂圣印加持","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":3,"keywords":[],"spell":{"op":"buff","target":"choose","attack":2,"health":3},"text":"使一个随从获得+2/+3。","flavor":"“纵使圣都议论纷纷，金印依旧沉重。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"holy"},{"id":"royal_broken_banner_gunner","name":"断旗火铳手","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":4,"attack":4,"health":3,"keywords":[],"battlecry":{"op":"damage","target":"choose","value":2},"text":"战吼：造成2点伤害。","flavor":"“第六十八年之后，古老城墙学会了敬畏硝烟。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"royal_cannonflower_salvo","name":"炮花坡齐射","faction":"royal","class":"royal","rarity":"rare","chapter":3,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"对所有敌方随从造成2点伤害。","flavor":"“旧日的弹坑里，如今开满了带铁锈香的金属花。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"oath"},{"id":"royal_amber_tactician","name":"琥珀学院军略师","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"法术伤害+1。战吼：抽一张牌。","flavor":"“真正的沙盘，从来不在讲堂的玻璃柜里。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"royal_grey_crown_paladin","name":"灰冠督军骑士","faction":"royal","class":"royal","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“王冠若不能庇护平民，便只是一圈冰冷的铁。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"royal_returning_fleet","name":"归旗港重甲卫队","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["taunt"],"battlecry":{"op":"armor","target":"self_hero","value":4},"text":"嘲讽。战吼：获得4点护甲。","flavor":"“百年漂泊的旧旗，终于等到了靠岸的钟声。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"asmo_ember_blade","name":"赤黑礼剑侍","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":2,"keywords":[],"text":"","flavor":"“公主殿下退后半步时，便是我们上前之时。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"asmo_warning_slash","name":"三寸寒锋","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"damage","target":"choose","value":2},"text":"造成2点伤害。","flavor":"“这一剑只划界限——再越雷池半步，便不止三寸了。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"fel"},{"id":"asmo_duskhorn_envoy","name":"暮角飞地密使","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"潜行。亡语：抽一张牌。","flavor":"“低照度的街巷里，暮角族记得每一扇后门的暗号。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"asmo_flame_bolt","name":"统御炎血","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":["lifesteal"],"spell":{"op":"damage","target":"any_minion","value":3},"text":"吸血。对一个随从造成3点伤害。","flavor":"“阿斯摩德的火焰不是毁灭狂热，而是绝对的秩序与统御。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"asmo_sky_raider","name":"倒悬翼都风猎手","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["rush"],"text":"突袭。","flavor":"“习惯了倒挂在云崖下的人，从不觉得地面有多安全。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_volcano_forger","name":"焚誓火山铸甲师","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"战吼：使所有其他友方随从获得+1攻击力。","flavor":"“能在熔岩边敲打誓铁的手，握剑也一样稳。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_dream_eater","name":"食梦驿巡夜灵","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["lifesteal"],"text":"吸血。","flavor":"“睡前互报真名吧，免得噩梦替你记住别的归途。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"spore"},{"id":"asmo_contract_arbiter","name":"阿斯摩德契约裁决官","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":3,"attack":3,"health":5,"keywords":["taunt"],"battlecry":{"op":"damage","target":"enemy_hero","value":2},"text":"嘲讽。战吼：对敌方英雄造成2点伤害。","flavor":"“虚伪的誓言在契约庭上连半息都撑不过。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_bloodmoon_gladiator","name":"血月竞技城斗士","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["rush","windfury"],"text":"突袭，风怒。","flavor":"“胜者的披风足够裹住两名并肩幸存的搭档。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_dragonbone_toast","name":"龙骨酒乡年酿","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":7},"text":"为己方英雄恢复7点生命。","flavor":"“共饮第一杯是真规矩——至于交杯，那是弥珥莎现编的。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"holy"},{"id":"asmo_blackveil_corsair","name":"黑纱夜港劫掠者","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":3,"attack":4,"health":2,"keywords":["stealth"],"text":"潜行。","flavor":"“夜港的灯火只照亮付过买路钱的船帆。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_silent_librarian","name":"无声塔守卷灵","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":4,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"法术伤害+1。战吼：抽两张牌。","flavor":"“不能用声音朗读的禁卷，会直接在血脉里发烫。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_crimson_judgment","name":"王庭红莲业火","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":5,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":3},"text":"对所有敌人造成3点伤害。","flavor":"“乌尔萨恩从不祈求怜悯，只以烈焰丈量资格。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fire"},{"id":"asmo_primordial_warden","name":"初焰圣窟古卫","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"minion","cost":6,"attack":6,"health":5,"keywords":["rush","lifesteal"],"text":"突袭，吸血。","flavor":"“被宗教涂抹成欲望污名的血脉，最初不过是一团守夜的火。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"demon"},{"id":"tide_glow_spore","name":"月菌荧光孢灵","faction":"tide","class":"tide","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["spell_damage"],"text":"法术伤害+1。","flavor":"“在地下海乘舟，两个人的呼吸节律必须一致。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"tide_bluewheat_harvest","name":"蓝麦谷丰饶术","faction":"tide","class":"tide","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"获得一个法力水晶并补充它。","flavor":"“耐高魔的新麦种，长在偏见不敢踏足的田垄上。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"nature"},{"id":"tide_slime_bouncer","name":"温泉乡凝露史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":3,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“它能稳稳托起两杯热果酒，也能弹开一记重锤。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"tide_forest_shifter","name":"潮移森林守望者","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["reborn"],"text":"复生。","flavor":"“林线随魔潮涨落，守林人的誓言却从未搬迁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_white_shadow_hound","name":"白影葡萄谷灵兽","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["rush","reborn"],"text":"突袭，复生。","flavor":"“它替夜采的酿酒人领路，从不管山谷今年归哪国管辖。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"tide_moonwheel_scholar","name":"月轮学园共修生","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"战吼：抽一张牌。","flavor":"“同一张课桌上，角魔与人类一样会为期末论文发愁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_seven_lamp_scribe","name":"七灯抄写院遗灵","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["reborn"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"复生。亡语：抽一张牌。","flavor":"“史书被撕去的那一页，墨迹还在灰烬下呼吸。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"tide_grey_pact_surge","name":"灰契潮汐涌流","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"draw":1},"text":"造成4点伤害，并抽一张牌。","flavor":"“维拉希尔不问血统，只问你是否愿为共同之城守约。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"tide_nereus_shellguard","name":"涅柔斯背城巨甲卫","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":3,"health":7,"keywords":["taunt"],"text":"嘲讽。","flavor":"“整座城市驮在巨龟背上迁徙，每一步都是山岳。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_clocktower_automaton","name":"守望钟塔构装体","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt","reborn"],"text":"嘲讽，复生。","flavor":"“无旗七日的最后一夜，钟塔仍在替撤离的孤儿报时。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"tide_starfurnace_core","name":"沉星炉余烬脉动","faction":"tide","class":"tide","rarity":"epic","chapter":8,"type":"spell","cost":6,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":4},"text":"对所有敌方随从造成4点伤害。","flavor":"“导流还是封炉，每一种抉择都要有人亲手按落闸门。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"nature"},{"id":"tide_skywhale_leviathan","name":"云鲸商路领航巨兽","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"嘲讽。战吼：为己方英雄恢复4点生命。","flavor":"“双人观景鞍悬在云海之上，连风声都安静下来。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"front_rivet_artisan","name":"裂谷双铆桥匠","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":2},"text":"战吼：获得2点护甲。","flavor":"“桥必须比国王活得更久。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"front_ironcrow_courier","name":"铁鸦驿快骑","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["charge"],"text":"冲锋。","flavor":"“封脉钉断了官驿，断不了认路的夜鸦。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"front_nameless_cutthroat","name":"无姓市集影刃","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":2,"attack":1,"health":2,"keywords":["stealth","poisonous"],"text":"潜行，剧毒。","flavor":"“在这里没人问你的国籍，只看你出得起几枚铜钟币。”","archetype":"ch2_market_rogue","pool":"universal","tribe":"windhorn"},{"id":"front_copperbell_quartermaster","name":"铜钟自由港军需商","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"gain_mana","target":"self_hero","value":1},"text":"战吼：本回合获得1个临时法力水晶。","flavor":"“所谓自由港，就是两边开战时照样能把盐卖出去。”","archetype":"ch2_holy_cleric","pool":"universal","tribe":"construct"},{"id":"front_holy_spring_gambler","name":"圣泉赌城荷官","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"damage","target":"random_enemy","value":2},"text":"战吼：随机对一个敌人造成2点伤害。","flavor":"“情侣共用一枚筹码下注？这局我押那位银发小姐赢。”","archetype":"ch2_holy_cleric","pool":"universal","tribe":"human"},{"id":"front_melvia_herbalist","name":"梅尔维亚泉镇药师","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":2,"health":4,"keywords":[],"battlecry":{"op":"heal","target":"self_hero","value":3},"text":"战吼：为己方英雄恢复3点生命。","flavor":"“以泉水洗去旅尘是古礼——谁说非得未婚夫妻亲手洗的？”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"front_bonebell_herder","name":"骨铃牧场驭兽人","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":1},"text":"战吼：召唤一名2/1并具有突袭的巡路斥候。","flavor":"“风吹骨铃响三声，荒原上的驼兽便知道该绕路了。”","archetype":"ch3_bone_herder","pool":"universal","tribe":"undead"},{"id":"front_mirrorswamp_stalker","name":"镜鳞沼宫猎手","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":1,"health":4,"keywords":["taunt","poisonous"],"text":"嘲讽，剧毒。","flavor":"“浅沼如镜，踩碎倒影的人往往连水花都来不及看清。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_salga_outrider","name":"萨尔迦游庭骑手","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":5,"health":4,"keywords":["rush"],"text":"突袭。","flavor":"“整座帐庭都在巨兽背上摇晃，站不稳可没法拔剑。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_thousand_lock_warden","name":"千锁关守门铁卫","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"text":"嘲讽。","flavor":"“过关的双结系在一处，是规矩，也是担保。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_hundred_face_illusionist","name":"百相市幻形师","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["divine_shield","stealth"],"text":"圣盾，潜行。","flavor":"“在百相市买一张假脸很容易，难的是记住自己原本是谁。”","archetype":"ch5_asmo_noble","pool":"universal","tribe":"human"},{"id":"front_auletin_lampwright","name":"奥蕾汀灯坊匠师","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":2,"health":2},"text":"战吼：使一个友方随从获得+2/+2。","flavor":"“一盏好焰灯，能在魔潮退去的黑夜里照亮三条街。”","archetype":"ch5_tower_librarian","pool":"universal","tribe":"human"},{"id":"front_shadowswap_duelist","name":"影换城双影剑客","faction":"frontier","class":"frontier","rarity":"rare","chapter":6,"type":"minion","cost":5,"attack":3,"health":5,"keywords":["windfury","stealth"],"text":"风怒，潜行。","flavor":"“交换半刻影子只需站定——并不用像某位护卫说的那样鼻尖贴鼻尖。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"front_ash_veteran","name":"百骸原守墓老兵","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt"],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"嘲讽。亡语：为己方英雄恢复3点生命。","flavor":"“活下来的人替死去的人看路，仅此而已。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"undead"},{"id":"front_rift_vanguard","name":"裂潮天堑开路先锋","faction":"frontier","class":"frontier","rarity":"rare","chapter":8,"type":"minion","cost":6,"attack":6,"health":6,"keywords":["rush"],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"突袭。战吼：获得3点护甲。","flavor":"“天堑不是国界，而是需要两边一起架桥的深渊。”","archetype":"ch8_royal_paladin","pool":"universal","tribe":"human"},{"id":"front_edran_colossus","name":"埃德兰长阶石肤巨卫","faction":"frontier","class":"frontier","rarity":"epic","chapter":8,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“登顶长阶的半途，总有只够两个人并肩坐下看灯火的石台。”","archetype":"ch8_rift_leviathan","pool":"universal","tribe":"human"},{"id":"bond_bridge_rivet","name":"黎痕双生铆钉","faction":"bond","class":"bond","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":5},"text":"获得5点护甲。","flavor":"“黎痕人不戴婚戒，只共握一枚尚未打入桥梁的铁铆钉。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"holy"},{"id":"bond_twin_flame","name":"同命誓火","faction":"bond","class":"bond","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":["lifesteal"],"spell":{"op":"damage","target":"choose","value":3},"text":"吸血。造成3点伤害。","flavor":"“腕间同命一脉相通——弄伤了你，本公主的手腕也会疼。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"fire"},{"id":"bond_public_act","name":"无瑕的恋人演出","faction":"bond","class":"bond","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":1,"health":1},"text":"使所有友方随从获得+1/+1。","flavor":"“镜头前笑得越甜，藏在袖口下的剑拍越准。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"oath"},{"id":"bond_mirsha_brew","name":"弥珥莎·风角急援","faction":"bond","class":"bond","rarity":"epic","chapter":3,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["rush"],"text":"突袭。攻击时，抽一张牌。","flavor":"“打架归打架，待会儿庆功酒可别忘了留我一杯！”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"windhorn","on_attack":{"op":"draw","value":1}},{"id":"bond_feine_rapier","name":"绯涅·红莲礼剑","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush","divine_shield"],"battlecry":{"op":"strip_keyword","target":"any_minion"},"text":"突袭，圣盾。战吼：选择一个随从，使其随机失去一个额外效果。","flavor":"“跟紧我的剑拍，罗塞利亚的殿下——后背只留给你半寸。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"bond_cecilia_banner","name":"塞西莉亚·不退战旗","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":1},"text":"嘲讽。战吼：使所有其他友方随从获得+2/+1。","flavor":"“只要我还站着，混乱就休想越过殿下的防线一步。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"bond_hundred_dawn","name":"百日新生之誓","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":6,"armor":6,"draw":2},"text":"为己方英雄恢复6点生命，获得6点护甲，并抽两张牌。","flavor":"“和平不是忘记伤痕，而是记得一切后仍握紧彼此的手。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"bond_velashir_crown","name":"维拉希尔潮汐残响","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"minion","cost":7,"attack":5,"health":7,"keywords":["taunt","spell_damage"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"嘲讽，法术伤害+1。战吼：对所有敌方随从造成2点伤害。","flavor":"“被删去的共同之国，在七日终夜将未竟之火交予来者。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"tidefolk"},{"id":"front_roadside_golem","name":"路边巨石像","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":10,"attack":8,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“王冠大道旁风化百年的普通护路石像——块头大得吓人，却只是寻常旧构装。”","archetype":"ch1_golem_road","pool":"universal","tribe":"construct"},{"id":"royal_toman_bridge","name":"托曼·双铆","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"text":"嘲讽。亡语：获得4点护甲并抽一张牌。","flavor":"“两个儿子死在裂谷两岸的老桥匠：‘桥必须比国王活得更久。’”","archetype":"ch1_human_knight","pool":"regional","deathrattle":{"op":"armor","target":"self_hero","value":4,"draw":1},"tribe":"human"},{"id":"royal_evelyn_press","name":"伊芙琳·战地记者","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"battlecry":{"op":"draw","target":"self_hero","value":2,"self_damage":2},"text":"潜行。战吼：抽两张牌，对己方英雄造成2点伤害。","flavor":"“为了独家真相把自己送进炮火，她从不觉得这笔买卖亏本。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"asmo_garoya_horn","name":"迦罗娅·断角","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"type":"minion","cost":3,"attack":4,"health":4,"keywords":["taunt","frenzy"],"text":"嘲讽，暴怒。","flavor":"“左角折在终战最后一夜，但看见踩踏中的孩子，她仍会第一个挡上去。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"tide_lida_bluewheat","name":"莉妲的耐魔麦种","faction":"tide","class":"tide","rarity":"legendary","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"亡语：获得一个法力水晶并补充它。","flavor":"“麦穗钟村在蓝苔与火把之间抢救下来的第一捧耐高魔麦种。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"front_dual_candy","name":"黎痕冷热双层糖","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":["freeze"],"spell":{"op":"damage","target":"choose","value":1,"draw":1},"text":"冻结。造成1点伤害，并抽一张牌。","flavor":"“上层薄荷霜、下层魔境火蜜——摊主说必须未婚夫妻一块儿咬下。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"frost"},{"id":"asmo_mirrorlake_boat","name":"镜湖双人舟","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"choose","attack":2,"health":2,"draw":1},"text":"使一个友方随从获得+2/+2，并抽一张牌。","flavor":"“两人步调不一致就会原地打转——湖面倒影看得一清二楚。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"arcane"},{"id":"front_nameless_phantom","name":"无姓市集传说怪盗","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":2,"attack":4,"health":1,"keywords":["charge"],"on_attack":{"op":"damage","target":"self_hero","value":2},"text":"冲锋。攻击时：对己方英雄造成2点伤害。","flavor":"“没人知道他的真名，只知道他偷过两位国王的印章，也总顺手割伤雇主的钱袋。”","archetype":"ch2_market_rogue","pool":"regional","tribe":"windhorn"},{"id":"front_snow_giant","name":"格兰雪原冰巨兽","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":8,"attack":7,"health":9,"keywords":["freeze"],"text":"冻结。","flavor":"“北境暴雪里常见的巨型毛兽，靠蓄热石也未必能驱赶。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"royal_helion_inquisitor","name":"赫利昂圣庭执事","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["elusive","lifesteal"],"text":"魔免，吸血。","flavor":"“圣都高墙之内，神迹与政治审查从来同出一门。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"demon"},{"id":"front_casino_all_in","name":"圣泉赌城孤注一掷","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","value":2,"gain_mana":1},"text":"抽两张牌，在本回合获得1点法力值。","flavor":"“两位王族共用一枚筹码押上桌时，连荷官的手都抖了半拍。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"royal_greyfeather_vow","name":"灰羽修院静默祷词","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"heal","target":"choose","value":4},"text":"为一个目标恢复4点生命。","flavor":"“修院收留两族逃兵，从不问他们曾向哪面旗帜宣誓。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"front_heatstone_share","name":"雪堡共抱蓄热石","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":6},"text":"获得6点护甲。","flavor":"“规矩只说轮流抱石取暖，弥珥莎偏要添一句‘分开抱会被雪灵笑话’。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"frost"},{"id":"royal_amber_archmage","name":"琥珀学院大贤者","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["spell_damage","elusive"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"法强+2，魔免。战吼：对所有敌方随从造成2点伤害。","flavor":"“她把整座学院的法阵刻进了一枚琥珀怀表里。”","archetype":"ch2_amber_mage","pool":"regional","spell_damage":2,"tribe":"demon"},{"id":"royal_broken_banner_cleaver","name":"断旗军镇斩阵老兵","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["cleave"],"text":"横扫。","flavor":"“百年战争教会他的最后一件事：战壕里从没有一对一的决斗。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"front_wailing_wall_echo","name":"哭墙谷回声守望","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"minion","cost":2,"attack":1,"health":4,"keywords":["taunt","thorns"],"text":"嘲讽，反伤。","flavor":"“刻满两族亡者姓名的石谷，风吹过时像千万人同时叹息。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"human"},{"id":"royal_cannonflower_sapper","name":"炮花坡排爆工兵","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":3,"health":2,"keywords":[],"deathrattle":{"op":"damage","target":"all_enemy_minions","value":1},"text":"亡语：对所有敌方随从造成1点伤害。","flavor":"“塞西莉亚的旧宅地基，如今建起了边境最忙的排爆站。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"front_bone_ferryman","name":"换骨渡口摆渡人","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"type":"minion","cost":3,"attack":5,"health":4,"keywords":["reborn","lifesteal"],"deathrattle":{"op":"draw","target":"enemy_hero","value":1},"text":"复生，吸血。亡语：你的对手抽一张牌。","flavor":"“生者付铜币，死者付名字——他摆渡了两岸百年的归魂。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"undead"},{"id":"asmo_redfang_survivor","name":"赤牙俘营幸存者","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["frenzy"],"text":"暴怒。","flavor":"“从铁栅栏里活下来的人，最懂得如何把伤疤变成铠甲。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"demon"},{"id":"front_nameless_grave_lamp","name":"无主墓园引魂焰","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":6},"text":"为己方英雄恢复6点生命。","flavor":"“人族熄灯，魔族点焰——唯有在这座墓园，人们学会了彼此不打扰。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"fire"},{"id":"royal_cecilia_drill","name":"塞西莉亚的铁壁号令","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"spell","cost":4,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":1,"health":2,"armor":3},"text":"使所有友方随从获得+1/+2，己方英雄获得3点护甲。","flavor":"“停止复仇不等于背叛死者——活下去的阵线才配守住他们的名字。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"holy"},{"id":"asmo_ash_colossus","name":"焚誓火山岩巨人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":9,"attack":9,"health":9,"keywords":[],"text":"","flavor":"“在焚誓火山口，这种块头只是替锻坊搬运矿渣的苦力。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"asmo_feine_blade_dance","name":"红莲三寸剑舞","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"spell","cost":1,"keywords":["lifesteal"],"spell":{"op":"damage","target":"choose","value":3},"text":"吸血。造成3点伤害。","flavor":"“外人面前温顺挽臂，刀锋出鞘时却足以斩断整条伏击线。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"fire"},{"id":"asmo_inverted_windlord","name":"倒悬翼都风翼领主","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["charge","windfury"],"on_attack":{"op":"fatigue_self","target":"self_hero","value":1},"text":"冲锋，风怒。攻击时：对己方英雄造成一次疲劳伤害。","flavor":"“贴着倒悬云崖俯冲的传奇翼将，快到连气流都会割伤乘风者。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"tide_mushroom_leviathan","name":"月菌地下海浮鲸","faction":"tide","class":"tide","rarity":"epic","chapter":4,"type":"minion","cost":6,"attack":4,"health":7,"keywords":["elusive","taunt"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"魔免，嘲讽。战吼：为己方英雄恢复4点生命。","flavor":"“唯有呼吸节律一致的旅伴，才能在荧光菌海里不被暗流吞没。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"asmo_dream_inn_vow","name":"食梦驿互名之夜","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":2,"enemy_heal":2},"text":"抽两张牌，为敌方英雄恢复2点生命。","flavor":"“睡前互报真名以防迷失——绯涅听出她夸大了后半句，却没有拆穿。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"arcane"},{"id":"front_verna_emberfolk","name":"维尔纳旧街烬民铁匠","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":1,"health":2},"text":"战吼：使一个友方随从获得+1/+2。","flavor":"“世代定居魔境的人族后裔，打出的铁器既耐火也认人。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_lockgate_oathknot","name":"千锁关双结通行印","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":8},"text":"获得8点护甲。","flavor":"“弥珥莎故意把担保双结系得短到两人必须肩贴肩过关。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"holy"},{"id":"asmo_hesar_decree","name":"魔王赫萨尔的铁敕","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":3,"self_damage":3},"text":"对所有敌方随从造成3点伤害，对己方英雄造成3点伤害。","flavor":"“为了魔族存续，他愿焚烧一切棋子——包括自己与唯一的女儿。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"asmo_arena_overkiller","name":"血月竞技城断斧霸主","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":6,"health":4,"keywords":["rush","overkill"],"text":"突袭，超杀。","flavor":"“竞技城欢呼的不是血腥，而是敢于赌上一切破局的勇气。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_dragonbone_brawler","name":"龙骨酒乡老兵酒豪","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["frenzy"],"text":"暴怒。","flavor":"“当年两族逃兵一起搭起的酿酒棚，如今酿出大陆最烈的年酒。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"dragon"},{"id":"front_blackveil_smuggler","name":"黑纱夜港走私船长","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["stealth"],"on_attack":{"op":"draw","target":"self_hero","value":1},"text":"潜行。攻击时：抽一张牌。","flavor":"“停战协定签字前，他的货船早就替两岸运了十年药材。”","archetype":"ch5_night_corsair","pool":"universal","tribe":"windhorn"},{"id":"asmo_twin_nursery_ward","name":"双生子嗣院护幼结界","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":3,"attack":1,"health":6,"keywords":["taunt","divine_shield","elusive"],"text":"嘲讽，圣盾，魔免。","flavor":"“绝不公开院址，也绝不把任何孩子的未来当作王室宣传筹码。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_contract_backlash","name":"阿斯摩德契约反噬","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"self_damage":2},"text":"造成4点伤害，对己方英雄造成2点伤害。","flavor":"“违约者的谎言会在血脉里化作滚烫的铁刺。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"asmo_royal_guard_captain","name":"乌尔萨恩黑金禁卫","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“拱卫王都黑曜阶梯的常备重装卫士。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"front_slime_emperor","name":"温泉乡史莱姆王","faction":"frontier","class":"frontier","rarity":"legendary","chapter":6,"type":"minion","cost":2,"attack":3,"health":4,"keywords":["taunt","divine_shield","reborn"],"battlecry":{"op":"heal","target":"enemy_hero","value":3},"text":"嘲讽，圣盾，复生。战吼：为敌方英雄恢复3点生命。","flavor":"“圆滚滚地泡在硫磺池心，只要不抢它的果酒托盘，它比谁都好说话。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"bond_tideforest_oath","name":"潮移森林不退之誓","faction":"bond","class":"bond","rarity":"legendary","chapter":6,"type":"spell","cost":3,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"armor":3},"text":"使所有友方随从获得+2/+2，己方英雄获得3点护甲。","flavor":"“那夜树洞随魔潮缩紧，她第一次没有在退开时拔剑。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"holy"},{"id":"asmo_mirsha_homeland","name":"白影谷风角酿酒师","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["rush"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"突袭。战吼：为己方英雄恢复4点生命。","flavor":"“温德芙家的风术吹过藤架，也吹散了弥珥莎藏了多年的乡愁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"windhorn"},{"id":"tide_frost_ebb","name":"退潮古都寒汐术","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":3,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"冻结。对所有敌方随从造成2点伤害。","flavor":"“魔潮退去后的古都石阶，夜里会凝出蓝得发冷的霜。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"frost"},{"id":"front_shadow_twin","name":"影换城双影舞者","faction":"frontier","class":"frontier","rarity":"epic","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["stealth","windfury","poisonous"],"text":"潜行，风怒，剧毒。","flavor":"“影裔主持人微笑着提醒：双影仪式并不要求未婚夫妻鼻尖贴鼻尖。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"tide_vespera_elder","name":"维斯佩拉守夜长老","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["reborn"],"text":"复生。","flavor":"“迁徙路上，活得最久的人负责记住每一口井的位置。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_cloudwhale_saddle","name":"云鲸双人观景鞍","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"choose","attack":1,"health":3,"grant_keywords":["taunt"]},"text":"使一个友方随从获得+1/+3并具有嘲讽。","flavor":"“云海之上万籁俱寂，只有护航位的两名护卫假装没回头看。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"nature"},{"id":"tide_vilashir_echo","name":"维拉希尔残响","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":0,"keywords":[],"spell":{"op":"gain_mana","target":"self_hero","value":2,"self_damage":2},"text":"本回合获得2个临时法力水晶，对己方英雄造成2点伤害。","flavor":"“借用一段被史书焚毁的魔力，总要由今生承担灼痛。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"nature"},{"id":"tide_flagless_bell","name":"无旗七日守望钟","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":4,"attack":2,"health":7,"keywords":["taunt","reborn","thorns"],"deathrattle":{"op":"heal","target":"self_hero","value":4},"text":"嘲讽，复生，反伤。亡语：为己方英雄恢复4点生命。","flavor":"“城破最后一夜，钟塔一直响到最后一批孤儿穿过暗道。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"construct"},{"id":"tide_orphan_lantern","name":"无姓孤儿院引路灯","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["divine_shield"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"圣盾。亡语：抽一张牌。","flavor":"“在这里，人族与角魔的孩子共用同一盏防风油灯。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"human"},{"id":"tide_ash_catastrophe","name":"白烬潮汐爆裂","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemies","value":3},"text":"冻结。对所有敌人造成3点伤害。","flavor":"“潮汐冠冕失控的那一刻，白烬吞没了半座沉都。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"frost"},{"id":"tide_greypact_senator","name":"灰契议事宫书记长","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"法强+1。战吼：获得3点护甲。","flavor":"“他把共同国的公民名册封进铅盒，赌百年后总有人会挖出来。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"human"},{"id":"tide_hero_square_sentinel","name":"英雄广场旧日卫士","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":5,"attack":5,"health":5,"keywords":["cleave"],"text":"横扫。","flavor":"“无旗联军压境时，他们没有一面旗帜可举，只守着身后的街巷。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"bond_seven_day_promise","name":"七日终夜的约定","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":5,"draw":2},"text":"为己方英雄恢复5点生命，并抽两张牌。","flavor":"“救不回整座共同国，也要把活下来的人与真相带回百年后的黎明。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"holy"},{"id":"tide_rift_turtle","name":"裂潮深渊石龟","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":8,"attack":6,"health":9,"keywords":["taunt"],"text":"嘲讽。","flavor":"“栖息在魔潮断层边的巨型岩背龟，壳厚如城门。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"bond_sovereign_feine","name":"绯涅·双冠共主","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":6,"attack":6,"health":6,"keywords":["rush","divine_shield","lifesteal","cleave"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"突袭，圣盾，吸血，横扫。战吼：对所有敌方随从造成2点伤害。","flavor":"“我佩王冠与长剑，而这一次，我选择的未来里必须有你。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"demon"},{"id":"royal_adrian_seal","name":"人王阿德里安的国玺","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":8,"draw":2},"text":"获得8点护甲，并抽两张牌。","flavor":"“温和克制的棋手终于发现，自己亲手放出的王子已不再是棋子。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"asmo_dreamfire_phoenix","name":"梦火盆地浴焰灵鸟","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"minion","cost":4,"attack":4,"health":3,"keywords":["rush","reborn","lifesteal"],"text":"突袭，复生，吸血。","flavor":"“在梦火燃起的盆地里，记忆既能灼伤人，也能照亮归途。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"royal_parliament_verdict","name":"圣印议会终审令","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":5},"text":"造成5点伤害。","flavor":"“议会吵了三百年，最终决定胜负的仍是沿途七十二站的真实民心。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"front_edran_step_rest","name":"埃德兰长阶灯火台","faction":"frontier","class":"frontier","rarity":"rare","chapter":8,"type":"spell","cost":1,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":4},"text":"为己方英雄恢复4点生命。","flavor":"“长阶半途只够两人坐下的石台，脚下是人魔两岸连成一片的万家灯火。”","archetype":"ch8_spell_dawn","pool":"universal","spell_school":"fire"},{"id":"bond_newborn_gate","name":"新生门·百日终章","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":7,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":4,"draw":2},"text":"对所有敌人造成4点伤害，并抽两张牌。","flavor":"“第一百日黎明升起，黎痕城的双生桥终于在万民欢呼中合拢。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"arcane"},{"id":"hero_guff_tidecrown","name":"潮汐共主·无尽冠冕","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"hero","cost":5,"armor":5,"max_mana_cap":20,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":1},"hero_power":{"level":6,"name":"潮汐滋养","cost":2,"gain_max_mana":1,"draw":1,"desc":"获得一个法力水晶并抽一张牌（上限20费）。"},"text":"英雄牌：+5甲，法力上限突破至20！战吼：+1最大法力。技能(2费)：+1最大法力并抽1张牌。","flavor":"“古国潮汐冠冕苏醒之刻，十枚水晶的凡俗枷锁轰然碎裂。”","archetype":"ch7_flagless_hero","pool":"regional"},{"id":"hero_feine_crimson_queen","name":"绯涅·红莲契约女王","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"hero","cost":6,"armor":6,"keywords":["lifesteal"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"hero_power":{"level":6,"name":"红莲裁断","cost":2,"damage":3,"kill_draw":1,"desc":"造成3点伤害；若消灭随从则抽一张牌。"},"text":"英雄牌：+6甲。战吼：吸血，对所有敌方随从造成2点伤害。技能(2费)：打3，击杀抽1。","flavor":"“若世人只认铁与火的誓约，那便由我亲自戴上双冠。”","archetype":"ch8_royal_paladin","pool":"regional"},{"id":"wep_feine_rapier","name":"红莲三寸礼剑","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"weapon","cost":3,"attack":3,"durability":2,"keywords":["lifesteal"],"text":"吸血。","flavor":"“绯涅从不离身的仪仗细剑，剑脊暗藏阿斯摩德王庭血纹。”","archetype":"ch1_weapon_blade","pool":"regional"},{"id":"wep_kingsbane_oath","name":"同命誓火短刃","faction":"bond","class":"bond","rarity":"epic","chapter":2,"type":"weapon","cost":2,"attack":2,"durability":3,"keywords":[],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"亡语：抽一张牌。","flavor":"“刃口虽短，却在百日巡礼的每一次险局里都未曾折断。”","archetype":"ch2_weapon_frost","pool":"universal"},{"id":"wep_doomhammer_tide","name":"裂潮毁灭重锤","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"weapon","cost":5,"attack":2,"durability":8,"keywords":["windfury"],"text":"风怒。","flavor":"“沉星炉锻造的潮汐战锤，连挥两次便能震裂码头石堤。”","archetype":"ch6_weapon_tide","pool":"regional"},{"id":"wep_frostmourne_glan","name":"格兰霜之哀伤","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"weapon","cost":6,"attack":4,"durability":3,"keywords":["freeze"],"deathrattle":{"op":"summon","target":"self_hero","card_id":"royal_shieldbearer","value":2},"text":"冻结。亡语：召唤两名2/3嘲讽盾卫。","flavor":"“雪堡古窖深处封存的冰锋，挥落时连北境风雪都为之凝滞。”","archetype":"ch2_weapon_frost","pool":"regional"},{"id":"wep_gorehowl_frontier","name":"断旗血吼巨斧","faction":"frontier","class":"frontier","rarity":"epic","chapter":3,"type":"weapon","cost":7,"attack":7,"durability":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"战吼：获得3点护甲。","flavor":"“百骸原老兵遗留的斩将巨斧，两斧便足以劈开重甲阵线。”","archetype":"ch3_weapon_axe","pool":"universal"},{"id":"wep_aluneth_amber","name":"琥珀法杖·艾露尼斯","faction":"royal","class":"royal","rarity":"legendary","chapter":5,"type":"weapon","cost":5,"attack":0,"durability":3,"keywords":[],"on_turn_end":{"op":"draw","target":"self_hero","value":3},"text":"回合结束时：抽三张牌！","flavor":"“无声图书塔顶层禁藏的秘法权杖，渴求无穷无尽的知识与魔力。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"royal_arcane_conductor","name":"琥珀塔法潮织者","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":4,"attack":2,"health":4,"spell_damage":1,"keywords":["spell_damage"],"on_spell_cast":{"op":"buff_spell_damage","target":"self","value":1,"attack":1,"health":1},"text":"法强+1。在场时你每释放一次法术，该随从法强+1且获得+1/+1！","flavor":"“她站在法阵中央，每多一道咒文，整座学院的魔潮便随之沸腾。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"tide_star_dragon","name":"沉星古龙·阿斯特拉","faction":"tide","class":"tide","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":4,"health":12,"spell_damage":5,"keywords":["spell_damage"],"text":"法强+5！","flavor":"“星尘在其翼膜间流淌，哪怕一缕微火，经它折射也会化作焚城星瀑。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"asmo_volcano_ragnaros","name":"焚誓炎魔之王","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"on_turn_end":{"op":"damage","target":"random_enemy","value":8},"text":"回合结束时：随机对一个敌人造成8点伤害！","flavor":"“让火焰净化一切——哪怕是百年盟约里最顽固的冰霜！”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_flamewaker_dancer","name":"红莲火舞者","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_spell_cast":{"op":"damage","target":"random_enemy","value":2},"text":"在场时你每释放一次法术，随机对一个敌人造成2点伤害。","flavor":"“火山城庆典的舞者，衣袖翻飞间火星四溅。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"royal_auctioneer_scribe","name":"铜钟港拍卖书记官","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"minion","cost":6,"attack":4,"health":4,"keywords":[],"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"在场时你每释放一次法术，抽一张牌！","flavor":"“我这里有全自由港最快的笔杆与最划算的交易。”","archetype":"ch2_amber_mage","pool":"universal","tribe":"construct"},{"id":"front_acolyte_bell","name":"哭墙苦修者","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":1,"health":3,"keywords":[],"on_damage_taken":{"op":"draw","target":"self_hero","value":1},"text":"每当该随从受到伤害，抽一张牌。","flavor":"“让痛楚化作启示——他在石谷里记下了三千个名字。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"human"},{"id":"front_knife_juggler","name":"裂谷飞刀艺人","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"minion","cost":2,"attack":3,"health":2,"keywords":[],"on_minion_summon":{"op":"damage","target":"random_enemy","value":1},"text":"每当你召唤一个其他随从，随机对一个敌人造成1点伤害。","flavor":"“把苹果放你头上——别紧张，我今天还没失手过。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"front_doomsayer","name":"白烬预言者","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":2,"attack":0,"health":7,"keywords":[],"on_turn_start":{"op":"destroy","target":"all_minions"},"text":"你的回合开始时：消灭所有随从！","flavor":"“末日降临了！……这一次，他居然说中了！”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"bond_king_swapdeck","name":"百相市翻箱戏法师","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":8,"attack":5,"health":5,"keywords":[],"battlecry":{"op":"swap_decks","target":"self_hero"},"text":"战吼：与对手交换整副牌库！","flavor":"“台下观众才刚眨眼，两只手提箱里的底牌早已悄悄易主。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"human"},{"id":"asmo_hand_thief_baron","name":"无姓市集拂袖雅盗","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":2,"type":"minion","cost":6,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"swap_hands","target":"self_hero"},"text":"战吼：与对手交换全部手牌！","flavor":"“他欠身致意，袖口拂过桌沿，顺手把你藏了半局的心思一并带走。”","archetype":"ch2_market_rogue","pool":"regional","tribe":"windhorn"},{"id":"asmo_silverware_golem","name":"熔炉弃魂魔像","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["taunt"],"on_discard":{"op":"summon","target":"self_hero"},"text":"嘲讽。当此牌被弃掉时，自动召唤上场！","flavor":"“丢进焚誓炉渣堆的废铁，总会在最意外的时刻自己爬起来。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"construct"},{"id":"bond_yogg_miracle","name":"七十二站命运轮盘","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":10,"attack":7,"health":5,"keywords":[],"battlecry":{"op":"chaos_cast","target":"self_hero","value":5},"text":"战吼：连续随机触发5次百日奇观（轰炸/清场/回血/叠甲/抽牌/全体强化）！","flavor":"“百日巡礼从不按剧本走——向命运低头，或者直接转动它！”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"spell_mind_control","name":"阿斯摩德契约精控","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":8,"keywords":[],"spell":{"op":"mind_control","target":"choose"},"text":"获得一个敌方随从的控制权！","flavor":"“在契约庭，只要签下真名，最忠心的护卫也会立刻调转枪头。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"shadow"},{"id":"spell_twisting_nether","name":"沉都白烬归零","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":8,"keywords":[],"spell":{"op":"destroy","target":"all_minions"},"text":"消灭所有随从！","flavor":"“被删去的古国只留下一句箴言：在白烬面前，众生平等。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"shadow"},{"id":"spell_assassinate","name":"暗巷断喉","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"spell","cost":4,"keywords":[],"spell":{"op":"destroy","target":"choose"},"text":"消灭一个敌方随从。","flavor":"“黑纱夜港的规矩很简单：不管多厚的甲，咽喉总有一道缝。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"shadow"},{"id":"spell_silence_ward","name":"灰羽静默律","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"silence","target":"choose","draw":1},"text":"沉默一个随从，并抽一张牌。","flavor":"“灰羽修院的钟声一响，所有咒纹与执念都归于寂静。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"arcane"},{"id":"spell_sap_wind","name":"风角闷棍","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"bounce","target":"choose"},"text":"将一个敌方随从移回对手手牌。","flavor":"“弥珥莎吹起一阵恰到好处的旋风，把冲在最前的莽夫吹回原地。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"spell_grant_reborn_dr","name":"换骨渡口魂契","faction":"bond","class":"bond","rarity":"rare","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"grant_deathrattle","target":"choose","attack":2,"health":2,"grant_keywords":["reborn"],"grant_effect":{"op":"draw","target":"self_hero","value":1}},"text":"使一个友方随从获得+2/+2、复生，并赋予“亡语：抽一张牌”。","flavor":"“摆渡人亲手系上的红绳，能替你把半条命和一段记忆一起拽回来。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"arcane"},{"id":"spell_discover_self_deck","name":"无声塔溯源检索","faction":"royal","class":"royal","rarity":"rare","chapter":5,"type":"spell","cost":1,"keywords":[],"spell":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"从你的牌库中发现一张牌的复制！","flavor":"“书架高达百尺，但真正要找的那一卷总会自己亮起金边。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"arcane"},{"id":"spell_discover_enemy_deck","name":"影换城窥库窃影","faction":"frontier","class":"frontier","rarity":"rare","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"从对手的牌库中发现一张牌的复制！","flavor":"“影裔的拿手好戏：趁你低头整队，悄悄把你的杀手锏临摹一份。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"shadow"},{"id":"spell_discover_enemy_hand","name":"食梦驿读心窃牌","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"从对手的手牌中发现一张牌的复制！","flavor":"“食梦驿的灯火专照人心底最舍不得打出的那张牌。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"arcane"},{"id":"spell_soulfire_discard","name":"焚誓灵魂之火","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"discard":1},"text":"造成4点伤害，随机弃掉一张手牌。","flavor":"“1费烧穿铁甲的代价，是把手里另一张牌也献给熔炉。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch1_wheat_chick","name":"麦穗村小黄鸡","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":0,"attack":1,"health":1,"keywords":[],"text":"","flavor":"“哪怕只值0费，贴上Buff也能啄穿巨龙的铠甲。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"ch1_bridge_rat","name":"裂谷桥底灰鼠","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["stealth"],"text":"潜行。","flavor":"“黎痕城双生桥铆钉缝里最常住的房客。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"ch1_bell_boy","name":"麦穗钟村报时童","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":1},"text":"战吼：获得1点护甲。","flavor":"“每天清晨敲响三声铜钟，提醒两岸今日尚且和平。”","archetype":"ch1_human_villager","pool":"regional","tribe":"construct"},{"id":"ch1_mirror_swan","name":"镜湖白羽天鹅","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":1},"text":"回合结束时：为己方英雄恢复1点生命。","flavor":"“离宫水面倒映出两座不同旗帜的塔尖。”","archetype":"ch1_frontier_beast","pool":"regional","tribe":"beast"},{"id":"ch1_dusk_scout","name":"暮角飞地角魔斥候","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“在人族王土的飞地里，他们走路比猫还轻。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_rivet_apprentice","name":"双铆桥学徒","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":1,"health":1},"text":"战吼：使一个友方随从获得+1/+1。","flavor":"“师傅说，敲紧一颗铆钉能保桥十年不塌。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"human"},{"id":"ch1_crow_messenger","name":"铁鸦驿信使","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":1,"keywords":["charge"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"冲锋。亡语：抽一张牌。","flavor":"“无论风雪还是暗箭，铁鸦驿的急件从不误期。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"beast"},{"id":"ch1_crown_squire","name":"王冠大道见习侍从","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":1,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“铠甲大了一号，可他站在大道中央一步不退。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"ch1_bluewheat_miller","name":"蓝麦谷磨坊主","faction":"tide","class":"tide","rarity":"common","chapter":1,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":2},"text":"回合结束时：获得2点护甲。","flavor":"“蓝麦粉烤出的面包带着一丝淡淡的魔潮清香。”","archetype":"ch1_human_villager","pool":"regional","tribe":"human"},{"id":"ch1_rose_printer","name":"白蔷薇活字排印匠","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"你每施放一个法术，抽一张牌。","flavor":"“印城的新闻比骑兵跑得还快。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"ch1_bridge_foreman","name":"裂谷总工头·老巴顿","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["taunt"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch1_rivet_apprentice","value":1},"text":"嘲讽。战吼：召唤一名2/2双铆桥学徒。","flavor":"“人魔两边的工钱他都照发，只要干活不偷懒。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"human"},{"id":"ch1_dusk_duelist","name":"暮角红角剑手","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":4,"health":2,"keywords":["divine_shield"],"text":"圣盾。","flavor":"“决斗前先摘下礼帽，是暮角贵族最后的体面。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_mirror_dancer","name":"镜湖水影舞姬","faction":"royal","class":"royal","rarity":"epic","chapter":1,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["elusive"],"on_spell_cast":{"op":"buff","target":"self","attack":1,"health":2},"text":"魔免。你每施放一个法术，该随从获得+1/+2。","flavor":"“她的舞步踩在湖面上，连涟漪都追不上。”","archetype":"ch1_human_knight","pool":"regional","tribe":"windhorn"},{"id":"ch1_twin_bridge_titan","name":"双旗桥古石巨人","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":8,"attack":7,"health":8,"keywords":["taunt"],"text":"嘲讽。朴实厚重的桥梁护卫巨像。","flavor":"“百年前用来压稳桥墩的石像，如今依然矗立。”","archetype":"ch1_golem_road","pool":"universal","tribe":"construct"},{"id":"ch1_heine_saboteur","name":"赫恩·灰誓爆破参谋","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"damage","target":"all_characters","value":2},"on_turn_end":{"op":"damage","target":"random_enemy","value":2},"text":"战吼：对所有随从（含自身）与双方英雄造成2点伤害。回合结束：随机对敌方打2。","flavor":"“两位国王签完字就能体面回宫，那这三百个断手断脚的老工兵，谁给他们发抚恤？”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_feine_first_blade","name":"绯涅·初夜拔剑","faction":"bond","class":"bond","rarity":"legendary","chapter":1,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["rush","divine_shield"],"on_attack":{"op":"armor","target":"self_hero","value":2},"text":"突袭，圣盾。攻击时：获得2点护甲。","flavor":"“第一夜的私室里，她的剑尖离你咽喉只差三寸。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_spell_lantern_pact","name":"黎痕桥头提灯","faction":"bond","class":"bond","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":1},"text":"抽一张牌。","flavor":"“百日之约从桥头第一盏不灭的风灯开始。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"arcane"},{"id":"ch1_spell_swarm_militia","name":"双旗桥誓卫齐集","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"spell","cost":4,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"royal_shieldbearer","value":3},"text":"召唤三名2/3嘲讽盾卫！","flavor":"“号角一响，桥头两岸的守卫立刻列成铁壁。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"holy"},{"id":"ch1_spell_twin_mirror","name":"镜湖双生映象","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"self_hand","target":"self_hero"},"text":"从你的手牌中发现一张牌并复制一张！","flavor":"“湖面不仅照出你的脸，也照出你藏在袖中的底牌。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"arcane"},{"id":"ch1_spell_powder_keg","name":"桥下爆炎引信","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":1,"draw":1},"text":"对所有敌方随从造成1点伤害，并抽一张牌。","flavor":"“一点火星，就足够掀翻整条暗渠的伏兵。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"fire"},{"id":"ch1_wep_guard_halberd","name":"黎痕守城长戟","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"weapon","cost":2,"attack":2,"durability":2,"keywords":[],"text":"","flavor":"“王冠大道卫兵人手一杆的标准制式长戟。”","archetype":"ch1_weapon_blade","pool":"universal"},{"id":"ch1_wep_rivet_wrench","name":"双铆重型扳手","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"weapon","cost":3,"attack":2,"durability":3,"keywords":[],"on_attack":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"攻击时：使所有友方随从获得+1攻击力。","flavor":"“既能拧紧桥梁铆钉，也能敲醒不开眼的刺客。”","archetype":"ch1_weapon_blade","pool":"universal"},{"id":"ch2_port_seagull","name":"铜钟港抢食海鸥","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“码头上最嚣张的强盗，专抢水手手里的炸鱼块。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"construct"},{"id":"ch2_temple_acolyte","name":"赫利昂净火侍童","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"battlecry":{"op":"heal","target":"choose","value":2},"text":"战吼：为一个目标恢复2点生命。","flavor":"“圣殿台阶每晚都要用温水擦拭三遍。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_snow_hare","name":"格兰雪原白绒兔","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":1,"attack":1,"health":1,"keywords":["divine_shield","stealth"],"text":"圣盾，潜行。","flavor":"“雪地里几乎看不见它，直到它撞进你的靴筒。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"ch2_amber_apprentice","name":"琥珀学院新生","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["spell_damage"],"text":"法强+1。","flavor":"“刚拿到法杖第一周，就把宿舍窗帘点着了两次。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"ch2_gamble_bouncer","name":"圣泉赌城保镖","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“出老千可以，但别被他看见。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"human"},{"id":"ch2_greyfeather_nun","name":"灰羽修院守默修女","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"silence","target":"choose"},"text":"战吼：沉默一个随从。","flavor":"“在修院里，高声喧哗的后果是立刻失去声音。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_griffin_chick","name":"鹫巢幼狮鹫","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“翅膀还没长硬，爪子已经足够抓破皮甲。”","archetype":"ch2_ice_beast","pool":"regional","tribe":"beast"},{"id":"ch2_copperbell_broker","name":"铜钟港情报贩子","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"战吼：从对手牌库中发现一张牌的复制。","flavor":"“只要价钱公道，连对方的底牌清单都能买到。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"construct"},{"id":"ch2_snow_forger","name":"格兰雪堡热石匠","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":3},"text":"回合结束时：获得3点护甲。","flavor":"“一块烧红的蓄热石，比三层毛皮还顶用。”","archetype":"ch2_snow_warden","pool":"universal","tribe":"human"},{"id":"ch2_amber_golem","name":"琥珀法阵构装像","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["spell_damage","taunt"],"spell_damage":2,"text":"法强+2，嘲讽。","flavor":"“胸口嵌着三枚高纯度琥珀晶核的学院守卫。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"construct"},{"id":"ch2_nameless_pickpocket","name":"无姓市集扒手","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"on_attack":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"潜行。攻击时：从对手手牌中发现一张牌的复制！","flavor":"“他擦肩而过时，你的钱袋还在，可你的秘密已经没了。”","archetype":"ch2_market_rogue","pool":"universal","tribe":"windhorn"},{"id":"ch2_glan_ice_yeti","name":"格兰冰崖雪人","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["freeze"],"text":"冻结。厚实的雪原巨兽。","flavor":"“被它拍上一巴掌，浑身骨头都要冻僵半天。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"ch2_holy_inquisitor","name":"赫利昂金甲审判官","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":6,"attack":5,"health":5,"keywords":["divine_shield"],"battlecry":{"op":"destroy","target":"random_enemy_minion"},"text":"圣盾。战吼：随机消灭一个敌方随从。","flavor":"“金甲映出圣都钟楼的光，宣判不容辩驳。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_casino_tycoon","name":"圣泉赌城大庄家·罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"roland_three_coins","target":"self_hero","value":3},"text":"战吼：抛三次命运硬币——①敌全随从+2攻/冻结敌全随从；②跳2实心水晶/下回合过载2；③敌抽2牌/己抽2牌！","flavor":"“骰子落桌前，谁也不知道今晚谁赢走整座泉城。”","archetype":"ch2_port_merchant","pool":"regional","tribe":"human"},{"id":"ch2_mirsha_snow_scout","name":"弥珥莎·风雪前锋","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["rush","windfury"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"突袭，风怒。战吼：抽一张牌。","flavor":"“在格兰雪堡外围，她的风角术比暴风雪还快一步。”","archetype":"ch2_snow_warden","pool":"regional","tribe":"windhorn"},{"id":"ch2_helion_high_priest","name":"赫利昂大祭司·奥古斯特","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":7,"attack":5,"health":7,"keywords":["taunt"],"battlecry":{"op":"gain_random_bonus_keyword","target":"self","value":1},"on_turn_end":{"op":"buff","target":"all_friendly_minions","attack":1,"health":1},"text":"嘲讽。战吼：随机获得一个额外效果。回合结束：全体友方随从+1/+1。","flavor":"“他掌管圣都钟声四十年，如今第一次为和谈敲响祝祷。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_spell_snow_freeze","name":"格兰暴风雪","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"冻结。对所有敌方随从造成2点伤害。","flavor":"“一夜风雪封山，连追兵的马蹄都冻在冰层里。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"frost"},{"id":"ch2_spell_holy_nova","name":"赫利昂圣光新星","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":2,"heal_self":2},"text":"对所有敌方随从造成2点伤害，并为己方英雄恢复2点生命。","flavor":"“圣泉广场的晨光照亮每一个受伤的旅人。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"ch2_spell_casino_allin","name":"圣泉孤注一掷","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":3,"discard":1},"text":"抽三张牌，随机弃掉一张手牌。","flavor":"“赢家通吃，输家留下大衣。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"ch2_spell_amber_surge","name":"琥珀魔潮增幅","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"buff_spell_damage","target":"choose","value":2},"text":"使一个友方随从获得法强+2！","flavor":"“把整块高纯琥珀镶进法杖顶端的狂妄之举。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"nature"},{"id":"ch2_wep_ice_spear","name":"格兰寒霜长枪","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"weapon","cost":3,"attack":2,"durability":3,"keywords":["freeze"],"text":"冻结。","flavor":"“枪尖凝结着永不融化的雪堡寒霜。”","archetype":"ch2_weapon_frost","pool":"regional"},{"id":"ch2_wep_pirate_cutlass","name":"自由港弯刀","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"weapon","cost":4,"attack":3,"durability":3,"keywords":["lifesteal"],"text":"吸血。","flavor":"“铜钟港老船长传下来的镀银弯刀。”","archetype":"ch2_weapon_frost","pool":"universal"},{"id":"ch3_bone_lamb","name":"骨铃牧场铃羊","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":0,"attack":0,"health":2,"keywords":["taunt"],"deathrattle":{"op":"heal","target":"self_hero","value":2},"text":"嘲讽。亡语：为己方英雄恢复2点生命。","flavor":"“颈间挂着风干兽骨铃，走起路来叮当作响。”","archetype":"ch3_bone_herder","pool":"universal","tribe":"undead"},{"id":"ch3_trench_medic","name":"梅尔维亚学徒药师","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"亡语：为己方英雄恢复3点生命。","flavor":"“她背着比自己还高的草药篓穿行在旧战壕里。”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"ch3_ash_crow","name":"百骸原食腐鸦","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":1,"attack":2,"health":1,"keywords":[],"on_minion_summon":{"op":"buff","target":"self","attack":1,"health":0},"text":"每当你召唤其他随从，该随从获得+1攻击力。","flavor":"“哪里有战旗倒下，哪里就有黑压压的鸦群。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_redfang_brawler","name":"赤牙营角斗囚徒","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["frenzy"],"text":"暴怒。","flavor":"“镣铐磨破了手腕，也磨出了钢铁般的狠劲。”","archetype":"ch3_demon_prisoner","pool":"regional","tribe":"demon"},{"id":"ch3_wall_mourner","name":"哭墙守碑人","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"on_damage_taken":{"op":"armor","target":"self_hero","value":2},"text":"嘲讽。每当该随从受到伤害，获得2点护甲。","flavor":"“他擦拭着两族亡者的碑文，从不问谁先开的火。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_cannon_loader","name":"炮花坡装填手","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"on_turn_end":{"op":"damage","target":"random_enemy","value":1},"text":"回合结束时：随机对一个敌人造成1点伤害。","flavor":"“火药味渗进了每块砖缝，连野花都开得像火光。”","archetype":"ch3_siege_cannon","pool":"regional","tribe":"human"},{"id":"ch3_grave_lanterner","name":"无主墓园守灯人","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["reborn"],"deathrattle":{"op":"armor","target":"self_hero","value":3},"text":"复生。亡语：获得3点护甲。","flavor":"“只要灯油未尽，迷路的魂魄就不会跌入裂谷。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_broken_vanguard","name":"断旗铁壁盾阵","faction":"royal","class":"royal","rarity":"rare","chapter":3,"type":"minion","cost":4,"attack":2,"health":7,"keywords":["taunt","thorns"],"text":"嘲讽，反伤。","flavor":"“撞上这面盾墙的人，总会先震裂自己的虎口。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"ch3_ferry_wraith","name":"换骨渡口残魂","faction":"tide","class":"tide","rarity":"rare","chapter":3,"type":"minion","cost":4,"attack":4,"health":2,"keywords":["rush","reborn","lifesteal"],"text":"突袭，复生，吸血。","flavor":"“摆渡人的船桨划过雾气，唤起旧日不肯安息的英灵。”","archetype":"ch3_undead_wraith","pool":"regional","tribe":"undead"},{"id":"ch3_siege_mortar","name":"炮花坡重型臼炮","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"minion","cost":5,"attack":2,"health":6,"keywords":[],"on_turn_end":{"op":"damage","target":"all_enemy_minions","value":2},"text":"回合结束时：对所有敌方随从造成2点伤害！","flavor":"“轰鸣声响彻山谷，把整片敌阵化作焦土。”","archetype":"ch3_siege_cannon","pool":"regional","tribe":"human"},{"id":"ch3_bone_behemoth","name":"百骸原巨骨巨兽","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":9,"attack":8,"health":10,"keywords":["taunt"],"text":"嘲讽。由百年战骨堆叠而成的庞然巨物。","flavor":"“它没有名字，只是战争留在大地上的伤疤。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_redfang_berserker","name":"赤牙狂战士·格鲁","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":3,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["cleave"],"on_damage_taken":{"op":"buff","target":"self","attack":2,"health":0},"text":"横扫。每当该随从受到伤害，获得+2攻击力！","flavor":"“越是鲜血淋漓，他的双斧挥得越快！”","archetype":"ch3_demon_prisoner","pool":"regional","tribe":"demon"},{"id":"ch3_cecilia_young","name":"塞西莉亚·旧垒誓卫","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"type":"minion","cost":5,"attack":3,"health":6,"keywords":["taunt","divine_shield","cleave"],"battlecry":{"op":"armor","target":"self_hero","value":5},"text":"嘲讽，圣盾，横扫。战吼：获得5点护甲。","flavor":"“她的旧宅埋在炮花坡下，而她选择用长枪护住活人。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"ch3_melvia_matron","name":"梅尔维亚泉镇大药师","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":4},"text":"回合结束时：为己方英雄恢复4点生命。","flavor":"“泉水洗净硝烟，让双方的伤兵在同一屋檐下醒来。”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"ch3_war_bard","name":"百骸原安魂歌者","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"grant_deathrattle","target":"all_friendly_minions","attack":1,"health":1,"grant_effect":{"op":"draw","target":"self_hero","value":1}},"text":"战吼：使所有友方随从+1/+1，并获得“亡语：抽一张牌”！","flavor":"“记住他们的名字，他们便从未真正消逝。”","archetype":"ch3_war_medic","pool":"regional","tribe":"undead"},{"id":"ch3_spell_brawl_ruins","name":"断旗乱斗","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"spell","cost":5,"keywords":[],"spell":{"op":"destroy","target":"all_enemy_minions","self_damage":3},"text":"消灭所有敌方随从！对己方英雄造成3点伤害。","flavor":"“孤注一掷的焦土战术，伤敌一千亦自损三百。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"shadow"},{"id":"ch3_spell_execute_blow","name":"战壕斩杀","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"spell","cost":3,"keywords":[],"spell":{"op":"destroy","target":"choose","self_damage":1},"text":"消灭一个敌方随从，对己方英雄造成1点伤害。","flavor":"“老兵的刀法不讲花哨，只求一击毙命。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"shadow"},{"id":"ch3_spell_bone_call","name":"骨铃唤群","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"spell","cost":3,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch3_bone_lamb","value":3},"text":"召唤三只0/2嘲讽铃羊（亡语回2血）。","flavor":"“摇动骨铃，整群羊群便护在旅人马车前。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"ch3_spell_war_cry","name":"不退战吼","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":1},"text":"使所有友方随从获得+2/+1。","flavor":"“只要战旗未倒，阵线就绝不后退半步。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"ch3_spell_grave_dig","name":"无主墓园拾遗","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"spell","cost":1,"keywords":[],"spell":{"op":"discover_from","source":"self_deck","target":"self_hero","armor":2},"text":"获得2点护甲，并从你的牌库中发现一张牌的复制。","flavor":"“从旧战甲里翻出一枚尚未褪色的誓约徽章。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"holy"},{"id":"ch3_wep_trench_shovel","name":"工兵破甲铲","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"weapon","cost":1,"attack":1,"durability":3,"keywords":[],"text":"","flavor":"“挖得了战壕，也拍得晕偷袭的斥候。”","archetype":"ch3_weapon_axe","pool":"universal"},{"id":"ch3_wep_deathbite_axe","name":"百骸死亡之咬","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":3,"type":"weapon","cost":4,"attack":4,"durability":2,"keywords":[],"deathrattle":{"op":"damage","target":"all_enemy_minions","value":2},"text":"亡语：对所有敌方随从造成2点伤害！","flavor":"“最后一斧斩碎时，积蓄的战意化作旋风席卷全场。”","archetype":"ch3_weapon_axe","pool":"regional"},{"id":"ch4_ash_imp","name":"焚誓火山灰烬小鬼","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":3,"health":2,"keywords":[],"battlecry":{"op":"damage","target":"self_hero","value":3},"text":"战吼：对己方英雄造成3点伤害。","flavor":"“1费3/2的快乐，代价只是被烫掉三点血皮。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_spore_puff","name":"月菌荧光泡","faction":"tide","class":"tide","rarity":"common","chapter":4,"type":"minion","cost":0,"attack":0,"health":1,"keywords":[],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"亡语：为己方英雄恢复3点生命。","flavor":"“轻轻戳破就会散出治愈伤口的蓝绿孢粉。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"ch4_wing_courier","name":"倒悬翼都急翼信使","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["charge"],"text":"冲锋。","flavor":"“倒挂在云崖屋檐下的翼魔，俯冲快若闪电。”","archetype":"ch4_wing_demon","pool":"regional","tribe":"demon"},{"id":"ch4_swamp_lurker","name":"镜鳞沼宫潜伏者","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["stealth","poisonous"],"text":"潜行，剧毒。","flavor":"“沼泽水面像镜子一样平静，直到毒牙刺破倒影。”","archetype":"ch4_swamp_hunter","pool":"universal","tribe":"human"},{"id":"ch4_dream_siren","name":"食梦驿低语侍女","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["lifesteal"],"battlecry":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"吸血。战吼：从对手手牌中发现一张牌的复制。","flavor":"“在食梦驿睡一觉，你的美梦和底牌都会被她悄悄读去。”","archetype":"ch4_dream_spirit","pool":"regional","tribe":"spore"},{"id":"ch4_dark_glare","name":"焚誓黑眼熔炉侍","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"minion","cost":3,"attack":3,"health":4,"keywords":[],"on_hero_damage":{"op":"gain_mana","target":"self_hero","value":1},"text":"每当己方英雄在你的回合受到伤害，恢复1个法力水晶！","flavor":"“痛楚越烈，熔炉转得越快——自伤术的狂欢引擎！”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_salga_rider","name":"萨尔迦游庭风骑","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":4,"health":3,"keywords":["rush","overkill"],"text":"突袭，超杀。","flavor":"“游庭骑士从不在同一个营地过两夜。”","archetype":"ch4_swamp_hunter","pool":"universal","tribe":"human"},{"id":"ch4_lock_golem","name":"千锁关铁闸魔像","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":6,"attack":5,"health":7,"keywords":["taunt","elusive"],"text":"嘲讽，魔免。","flavor":"“一千道铁锁锁不住归心，却能拦住所有法术。”","archetype":"ch4_lava_golem","pool":"universal","tribe":"construct"},{"id":"ch4_lava_hound","name":"焚誓双头熔岩犬","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":4,"attack":5,"health":4,"keywords":[],"battlecry":{"op":"discard","target":"self_hand","value":1},"text":"战吼：随机弃掉一张手牌。","flavor":"“喂它一张手牌，它就能替你撕碎半条防线。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"ch4_malchezaar_imp","name":"火山契约小鬼","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_hero_damage":{"op":"draw","target":"self_hero","value":1},"text":"每当己方英雄在你的回合自伤，抽一张牌！","flavor":"“每流一滴血，它就递上一张新契约。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_obsidian_colossus","name":"黑曜石熔岩巨人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":10,"attack":9,"health":10,"keywords":[],"text":"","flavor":"“哪怕没有花哨的特效，九点攻击力砸下来谁也扛不住。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"ch4_dream_lord","name":"食梦驿主人·魅影","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["stealth"],"text":"潜行。回合开始时：从对手牌库中发现一张牌的复制！","flavor":"“她笑着为你添茶，顺手把你整副牌库的秘密都记了下来。”","archetype":"ch4_dream_spirit","pool":"regional","on_turn_start":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"tribe":"spore"},{"id":"ch4_volcano_king","name":"焚誓大锻主·巴尔克","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"grant_keywords":["divine_shield"]},"text":"嘲讽。战吼：使所有其他友方随从+2/+2并获得圣盾！","flavor":"“他锻造出的不只是甲胄，还有魔境百年的骄傲。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_feine_volcano_vow","name":"绯涅·食梦互名","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["lifesteal","rush"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"吸血，突袭。战吼：抽一张牌。","flavor":"“那夜在食梦驿，她第一次把真正的名字交到你掌心。”","archetype":"ch4_dream_spirit","pool":"regional","tribe":"spore"},{"id":"ch4_spell_hellfire","name":"焚誓地狱烈焰","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":3,"self_damage":3},"text":"对所有敌人造成3点伤害，对己方英雄造成3点伤害。","flavor":"“火山口的烈焰从不分辨敌我。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch4_spell_dark_pact","name":"火山血契","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"gain_mana","target":"self_hero","value":2,"self_damage":2},"text":"本回合获得2个临时法力水晶，自伤2点。","flavor":"“透支未来的魔力，只为这一回合绝杀。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch4_spell_cataclysm","name":"焚誓天灾","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"spell","cost":4,"keywords":[],"spell":{"op":"destroy","target":"all_minions","discard":2},"text":"消灭所有随从！随机弃掉两张手牌。","flavor":"“4费掀翻整张棋盘的疯狂代价——刚好触发弃魂魔像！”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"shadow"},{"id":"ch4_spell_spore_bloom","name":"月菌海绽放","faction":"tide","class":"tide","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch4_spore_puff","value":4},"text":"召唤四个0/1月菌荧光泡（每个亡语回3血）。","flavor":"“整片地下海亮起柔光，疲惫的旅人瞬间精神一振。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"holy"},{"id":"ch4_spell_lock_seal","name":"千锁封魔印","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"silence","target":"all_enemy_minions","draw":1},"text":"沉默所有敌方随从！并抽一张牌。","flavor":"“千锁关落下铁闸，一切亡语与光环尽数哑火。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"arcane"},{"id":"ch4_wep_lava_whip","name":"焚誓熔岩鞭","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"weapon","cost":3,"attack":4,"durability":2,"keywords":[],"on_attack":{"op":"damage","target":"self_hero","value":1},"text":"攻击时：对己方英雄造成1点伤害。","flavor":"“握柄滚烫，却能把敌人抽得连盾牌都裂开。”","archetype":"ch4_weapon_demon","pool":"regional"},{"id":"hero_volcano_warlord","name":"焚誓炎尊·熔炉化身","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"hero","cost":8,"armor":5,"keywords":[],"battlecry":{"op":"volcano_mark_all","target":"all_characters","value":1},"hero_power":{"level":6,"name":"熔岩轰击","cost":1,"damage":1,"apply_burn":2,"desc":"对一个敌方目标造成1点伤害，使其在下一个敌方回合开始时再受2点灼烧伤害。"},"text":"英雄牌：+5甲。战吼：对所有角色造成1点伤害（我方下回合初恢复2血，敌方下回合初再受2伤）。技能(1费)：打1并附加2点延迟灼烧。","flavor":"“火山之心的古老炎灵回应了你的誓约。”","archetype":"ch4_volcano_forger","pool":"regional"},{"id":"ch5_tavern_drunk","name":"龙骨酒乡醉汉","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":1,"attack":2,"health":1,"keywords":[],"battlecry":{"op":"heal","target":"enemy_hero","value":1},"text":"战吼：为敌方英雄恢复1点生命。","flavor":"“喝完这杯龙骨酒，咱们再打！”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"dragon"},{"id":"ch5_lamp_moth","name":"奥蕾汀灯蛾","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["spell_damage"],"text":"0费 1/1，法强+1！","flavor":"“绕着灯坊琉璃盏打转的小蛾，翅膀洒满秘法鳞粉。”","archetype":"ch5_lamp_craftsman","pool":"universal","tribe":"human"},{"id":"ch5_night_cutpurse","name":"黑纱夜港小贼","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":1,"attack":2,"health":2,"keywords":["stealth"],"text":"潜行。","flavor":"“夜港的雾气是所有小贼最好的披风。”","archetype":"ch5_night_corsair","pool":"regional","tribe":"windhorn"},{"id":"ch5_contract_clerk","name":"契约庭抄录员","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1,"self_damage":1},"text":"战吼：抽一张牌，自伤1点。","flavor":"“每一笔契约都要用一滴指尖血落印。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_arena_rookie","name":"血月竞技场新秀","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["overkill"],"text":"超杀。","flavor":"“观众席的欢呼声是他唯一的盔甲。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"demon"},{"id":"ch5_hundred_mask","name":"百相市千面戏子","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"战吼：从对手手牌中发现一张牌的复制。","flavor":"“戴上你的面具，连你母亲都认不出谁是真的。”","archetype":"ch5_masked_illusionist","pool":"universal","tribe":"human"},{"id":"ch5_silent_owl","name":"无声塔猫头鹰","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"silence","target":"choose"},"text":"战吼：沉默一个随从。","flavor":"“图书馆内严禁喧哗——包括你的亡语。”","archetype":"ch5_tower_librarian","pool":"regional","tribe":"beast"},{"id":"ch5_blood_champion","name":"血月连胜角斗士","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush","lifesteal"],"on_attack":{"op":"buff","target":"self","attack":1,"health":1},"text":"突袭，吸血。每次攻击后获得+1/+1！","flavor":"“血月之下，越战越强的不败斗士。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"demon"},{"id":"ch5_twin_warden","name":"双生子嗣院护卫","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["taunt"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch5_night_cutpurse","value":1},"text":"嘲讽。战吼：召唤一名2/2潜行小贼。","flavor":"“人魔混血的孩子们在这里第一次拥有了安稳的夜晚。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_corsair_admiral","name":"黑纱舰队提督","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":5,"health":4,"keywords":["charge"],"battlecry":{"op":"discard","target":"enemy_hand","value":1},"text":"冲锋。战吼：随机弃掉对手一张手牌！","flavor":"“黑帆靠岸时，最值钱的货物已经被搬空了。”","archetype":"ch5_night_corsair","pool":"regional","tribe":"windhorn"},{"id":"ch5_ursan_goliath","name":"乌尔萨恩黑曜巨卫","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":9,"attack":8,"health":9,"keywords":["taunt"],"text":"嘲讽。王都宫门前的巨型魔像卫士。","flavor":"“重逾千钧的黑曜石雕像，只听王庭号令。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"construct"},{"id":"ch5_librarian_arch","name":"无声塔大馆长·墨语","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":3,"health":6,"keywords":["spell_damage"],"spell_damage":2,"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"法强+2。你每施放一个法术，抽一张牌！","flavor":"“她翻动禁书的速度，比魔潮涨落还快。”","archetype":"ch5_tower_librarian","pool":"regional","tribe":"demon"},{"id":"ch5_asmo_archduke","name":"阿斯摩德大公·雷诺阿","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt","lifesteal"],"battlecry":{"op":"mind_control","target":"random_enemy_minion"},"text":"嘲讽，吸血。战吼：随机夺取一个敌方随从的控制权！","flavor":"“契约庭最高席位的执掌者，一纸文书便能改写立场。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_auletin_master","name":"奥蕾汀琉璃灯神匠","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"on_turn_end":{"op":"buff_spell_damage","target":"self","value":1,"armor":2},"text":"回合结束时：自身法强+1，并获得2点护甲！","flavor":"“每多点亮一盏琉璃灯，整条夜街的魔力便亮一分。”","archetype":"ch5_lamp_craftsman","pool":"regional","tribe":"human"},{"id":"ch5_spell_dirty_trick","name":"百相窃密","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"discard","target":"enemy_hand","value":1,"draw":1},"text":"随机弃掉对手一张手牌，你抽一张牌！","flavor":"“破坏对手手牌的脏牧快乐，谁用谁知道。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"shadow"},{"id":"ch5_spell_blood_pact_draw","name":"乌尔萨恩血契秘卷","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":3,"self_damage":3},"text":"抽三张牌，对己方英雄造成3点伤害。","flavor":"“用鲜血换取手牌优势，是阿斯摩德最经典的交易。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"arcane"},{"id":"ch5_spell_vanish_night","name":"黑纱大消失","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":6,"keywords":[],"spell":{"op":"bounce","target":"all_minions"},"text":"将场上所有随从移回各自拥有者的手牌！","flavor":"“黑纱漫过码头，整场混战瞬间烟消云散（爆牌警告！）。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_spell_dragonbone_feast","name":"龙骨酒乡豪饮","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":4,"keywords":[],"spell":{"op":"buff","target":"choose","attack":4,"health":4,"grant_keywords":["lifesteal"]},"text":"使一个友方随从获得+4/+4与吸血！","flavor":"“一杯陈年龙骨酿下肚，连断剑都敢硬劈巨龙。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_spell_crimson_nova","name":"血月沸腾","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":3,"keywords":["lifesteal"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"吸血。对所有敌方随从造成2点伤害。","flavor":"“竞技场沙地染成绯红，欢呼声震耳欲聋。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_wep_assassin_dagger","name":"黑纱淬毒匕首","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"weapon","cost":3,"attack":1,"durability":3,"keywords":["poisonous"],"text":"剧毒。","flavor":"“刀刃极细，沾着一滴足以放倒巨像的夜港蛇毒。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"ch5_wep_contract_quill","name":"阿斯摩德血契鹅毛笔","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"weapon","cost":4,"attack":2,"durability":3,"keywords":[],"on_attack":{"op":"draw","target":"self_hero","value":1},"text":"攻击时：抽一张牌！","flavor":"“既能签下百年和约，也能顺手划破敌人的咽喉。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"ch6_mini_slime","name":"温泉小水珠史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["reborn"],"text":"0费 1/1，复生。","flavor":"“扑通一声掉进硫磺池，冒出两颗圆滚滚的泡泡。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"ch6_tide_sprite","name":"潮移林荧光灵","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["elusive"],"battlecry":{"op":"gain_mana","target":"self_hero","value":1},"text":"魔免。战吼：本回合恢复1个法力水晶（相当于0费站场！）。","flavor":"“随着潮汐涨落而迁徙的林间光灵。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_grape_picker","name":"白影谷采葡少女","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":2},"text":"回合结束时：为己方英雄恢复2点生命。","flavor":"“弥珥莎家乡的清晨，满山谷都是甜葡萄的香气。”","archetype":"ch6_grape_vintner","pool":"regional","tribe":"windhorn"},{"id":"ch6_shell_crab","name":"涅柔斯寄居甲蟹","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"text":"嘲讽。","flavor":"“背着半截古船船壳横着走的顽固甲壳兽。”","archetype":"ch6_shell_guard","pool":"regional","tribe":"tidefolk"},{"id":"ch6_shadow_apprentice","name":"影换城影子学徒","faction":"frontier","class":"frontier","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["stealth","reborn"],"text":"潜行，复生。","flavor":"“砍中他的影子没用，真正的刀在另一侧。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"ch6_moon_student","name":"月轮学园共修生","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"heal","target":"self_hero","value":2},"text":"法强+1。战吼：恢复2点生命。","flavor":"“人族与魔族的学生坐在同一张课桌前演算潮汐公式。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_slime_splitter","name":"温泉分裂大史莱姆","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["taunt"],"deathrattle":{"op":"summon","target":"self_hero","card_id":"ch6_mini_slime","value":2},"text":"嘲讽。亡语：召唤两只1/1复生小史莱姆！","flavor":"“打散一只，池子里立刻蹦出两只更粘人的！”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"ch6_skywhale_calf","name":"云鲸商路幼鲸","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"嘲讽。战吼：抽一张牌。","flavor":"“跟在商船尾迹后面吐云泡的温顺巨兽。”","archetype":"ch6_sky_whale","pool":"regional","tribe":"tidefolk"},{"id":"ch6_nereus_titan","name":"涅柔斯背城巨龟","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":10,"attack":7,"health":12,"keywords":["taunt","elusive"],"text":"10费 7/12 嘲讽，魔免。背负整座城池的远古巨龟。","flavor":"“整座背城都建在它的龟甲之上，风浪难撼分毫。”","archetype":"ch6_shell_guard","pool":"regional","tribe":"demon"},{"id":"ch6_shadow_master","name":"影换城换影大师","faction":"frontier","class":"frontier","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":4,"health":4,"keywords":["stealth"],"battlecry":{"op":"bounce","target":"choose"},"text":"潜行。战吼：将一个敌方随从移回对手手牌。","flavor":"“双影仪式开始前，他先请不速之客退场。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"ch6_tide_oracle","name":"潮移森林大祭灵","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":3,"health":6,"keywords":[],"on_spell_cast":{"op":"heal","target":"self_hero","value":3},"text":"你每施放一个法术，为己方英雄恢复3点生命。","flavor":"“森林随魔潮移动，只要水流不断，生机便永不枯竭。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_cloudwhale_matriarch","name":"云鲸母舰·天穹航母","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":8,"attack":6,"health":10,"keywords":["taunt"],"on_turn_end":{"op":"summon","target":"self_hero","card_id":"ch6_tide_sprite","value":2},"text":"嘲讽。回合结束时：召唤两只1/2魔免荧光灵！","flavor":"“横跨云海的巨鲸母兽，背上载着整支商队与百盏航灯。”","archetype":"ch6_sky_whale","pool":"regional","tribe":"tidefolk"},{"id":"ch6_vespera_prophet","name":"维斯佩拉迁徙先知","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":2,"empty":true},"text":"战吼：获得两个空的法力水晶。亡语：为敌方英雄恢复3点生命。","flavor":"“超模双跳费的古老智慧，代价是先予对手一线喘息。”","archetype":"ch6_tide_elf","pool":"regional","deathrattle":{"op":"heal","target":"enemy_hero","value":3},"tribe":"tidefolk"},{"id":"ch6_feine_hotspring","name":"绯涅·温泉果酒微醺","faction":"bond","class":"bond","rarity":"legendary","chapter":6,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["elusive"],"on_turn_end":{"op":"heal","target":"self_hero","value":2,"draw":1},"text":"魔免。回合结束时：抽一张牌并为己方英雄恢复2点生命。","flavor":"“白雾缭绕里，她耳尖泛红，嘴硬说只是池水太烫。”","archetype":"ch6_grape_vintner","pool":"regional","tribe":"demon"},{"id":"ch6_spell_wild_growth","name":"潮汐野性成长","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"永久获得一个法力水晶并补满它。","flavor":"“魔潮滋养大地，法力如春水般涌出。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"nature"},{"id":"ch6_spell_nourish","name":"云鲸滋养","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":5,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":2,"draw":2},"text":"永久获得2个法力水晶并补满，且抽两张牌！","flavor":"“云海丰饶，既有跳费又有补牌。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"arcane"},{"id":"ch6_spell_slime_wave","name":"温泉史莱姆海啸","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":4,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch6_mini_slime","value":5},"text":"召唤五只1/1复生小史莱姆铺满战场！","flavor":"“谁把果酒倒进主池了？！整池史莱姆全涌出来了！”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"nature"},{"id":"ch6_spell_tidal_heal","name":"白影葡萄佳酿","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":7},"text":"为己方英雄恢复7点生命。","flavor":"“甜得像夏夜风一样，一口下去疲惫全消。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"holy"},{"id":"ch6_spell_shadow_step","name":"影换回溯","faction":"frontier","class":"frontier","rarity":"common","chapter":6,"type":"spell","cost":0,"keywords":[],"spell":{"op":"bounce","target":"choose"},"text":"0费：将一个随从移回其拥有者手牌。","flavor":"“0费戏法，救自己或恶心对面随你选。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"shadow"},{"id":"ch6_wep_coral_trident","name":"涅柔斯珊瑚三叉戟","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"weapon","cost":4,"attack":3,"durability":3,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":4},"text":"战吼：获得4点护甲。","flavor":"“用深海红珊瑚与魔钢熔铸的背城守卫长戟。”","archetype":"ch6_weapon_tide","pool":"regional"},{"id":"hero_tide_empress","name":"潮移织梦者·海潮化身","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"hero","cost":7,"armor":0,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch6_slime_splitter","value":2},"hero_power":{"level":6,"name":"潮汐唤灵","cost":2,"summon_card_id":"tok_tide_slime","desc":"召唤一只3费1/1的复生嘲讽小史莱姆。"},"text":"英雄牌：无护甲。战吼：召唤两只3/4嘲讽分裂史莱姆。技能(2费)：召唤一只3费1/1复生嘲讽史莱姆。","flavor":"“潮汐森林认可了你们的羁绊，将海潮之力尽数托付。”","archetype":"ch6_tide_elf","pool":"regional"},{"id":"ch7_clock_gear","name":"钟塔小发条齿轮","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["divine_shield"],"text":"0费 1/1，圣盾。","flavor":"“维拉希尔钟塔落下的小小铜齿轮，至今仍在滴答转动。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"ch7_orphan_kid","name":"无姓孤儿院信童","faction":"frontier","class":"frontier","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"亡语：从你的牌库中发现一张牌的复制。","flavor":"“孩子把藏在墙缝里的旧地图交给了你们。”","archetype":"ch7_orphan_lantern","pool":"universal","tribe":"human"},{"id":"ch7_ash_memory","name":"白烬残影","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["reborn"],"text":"复生。","flavor":"“历史可以被烧毁，却总有余烬在风里重新亮起。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"windhorn"},{"id":"ch7_clock_sentry","name":"守望钟塔发条兵","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“百年过去了，它依然在守着早已不存在的城门。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"ch7_scribe_ghost","name":"七灯抄写院书灵","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["spell_damage"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"法强+1。亡语：抽一张牌。","flavor":"“哪怕只剩一缕幽光，也要把最后一页史书抄完。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_greypact_envoy","name":"灰契议事宫外交官","faction":"royal","class":"royal","rarity":"rare","chapter":7,"type":"minion","cost":3,"attack":3,"health":4,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"战吼：从对手牌库中发现一张牌的复制。","flavor":"“共同国当年最擅长的，就是在谈判桌上洞悉全场。”","archetype":"ch7_greypact_senator","pool":"regional","tribe":"human"},{"id":"ch7_flagless_captain","name":"无旗七日队长","faction":"bond","class":"bond","rarity":"rare","chapter":7,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush"],"on_minion_summon":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"突袭。每当你召唤随从，友方随从获得+1攻击力。","flavor":"“没有旗帜，就把同伴的后背当成旗帜。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"ch7_clockwork_giant","name":"维拉希尔巨型发条像","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":10,"attack":8,"health":10,"keywords":["divine_shield","taunt"],"text":"10费 8/10 嘲讽，圣盾。古国最后的机械堡垒。","flavor":"“齿轮轰鸣，百年前的钟声在沉都深处再次回荡。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"construct"},{"id":"ch7_time_weaver","name":"潮汐冠冕时序师","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":5,"attack":3,"health":5,"keywords":["spell_damage"],"on_spell_cast":{"op":"gain_mana","target":"self_hero","value":1},"text":"法强+1。你每施放一个法术，恢复1个法力水晶！","flavor":"“在时间回流的一瞬间，她能一口气甩出整手牌。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_ash_reaper","name":"白烬收割者","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":6,"attack":5,"health":5,"keywords":["cleave","freeze"],"text":"横扫，冻结（一刀冻住敌方三个随从！）。","flavor":"“刀锋所过之处，连记忆都被冻成惨白的灰。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"human"},{"id":"ch7_seven_lamp_keeper","name":"七灯大抄写官·莱拉","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":5,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":2},"on_spell_cast":{"op":"buff_spell_damage","target":"self","value":1},"text":"战吼：抽2张牌。你每施放一个法术，该随从法强+1！","flavor":"“七盏长明灯不熄，维拉希尔的真相便永远不死。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_flagless_marshal","name":"无旗七日大元帅","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt","reborn"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch7_clock_sentry","value":2},"text":"嘲讽，复生。战吼：召唤两名2/3嘲讽圣盾发条兵！","flavor":"“他守住了孤儿院暗道整整七夜，直到最后一人离开。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"construct"},{"id":"ch7_crown_automaton_king","name":"维拉希尔星钟巨神","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":9,"attack":8,"health":8,"keywords":["divine_shield","elusive"],"on_turn_end":{"op":"damage","target":"all_enemy_minions","value":3,"armor":4},"text":"圣盾，魔免。回合结束：敌方随从全打3，己方+4甲！","flavor":"“古国最高杰作，沉睡在湖底等待真正的双冠继承者。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"construct"},{"id":"ch7_spell_erase_history","name":"删史修院禁咒","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":5,"keywords":[],"spell":{"op":"silence","target":"all_enemy_minions","draw":2},"text":"沉默所有敌方随从，并抽两张牌！","flavor":"“他们删掉了整座国家的名字，却删不掉民间的歌谣。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"ch7_spell_clock_rewind","name":"钟塔回拨","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":8},"text":"为己方英雄恢复8点生命。","flavor":"“如果时间能倒回七天，你会不会握紧她的手？”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"holy"},{"id":"ch7_spell_grey_decree","name":"灰契议会终律","faction":"royal","class":"royal","rarity":"epic","chapter":7,"type":"spell","cost":6,"keywords":[],"spell":{"op":"mind_control","target":"choose","self_damage":2},"text":"6费精控！获得一个敌方随从的控制权，对己方英雄造成2点伤害。","flavor":"“以古国公民法之名，征召你为和平而战！”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"shadow"},{"id":"ch7_spell_seven_lamps","name":"七灯齐明","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"draw","value":2,"heal_self":2},"text":"抽两张牌，并为己方英雄恢复2点生命。","flavor":"“七盏灯同时亮起，沉都的雾气散开了。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"ch7_spell_gear_swarm","name":"发条总动员","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"spell","cost":2,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch7_clock_gear","value":3},"text":"召唤三个1/1圣盾小齿轮！","flavor":"“别小看三个1/1圣盾，它们能烦死对面一整回合。”","archetype":"ch7_spell_whiteash","pool":"universal","spell_school":"holy"},{"id":"ch7_spell_ash_judgment","name":"白烬流星","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"choose","value":7},"text":"冻结。造成7点伤害！","flavor":"“一道炽白星火坠落，瞬间粉碎最坚固的防线。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"frost"},{"id":"ch7_wep_clock_hand","name":"守望钟塔长指针","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"weapon","cost":5,"attack":4,"durability":3,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":3},"text":"回合结束时：获得3点护甲。","flavor":"“拆自沉都大钟塔的精铜长针，挥动时伴随清脆钟鸣。”","archetype":"ch7_weapon_relic","pool":"regional"},{"id":"ch7_wep_seven_lamp_scepter","name":"七灯古国权杖","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"weapon","cost":3,"attack":1,"durability":4,"keywords":[],"on_attack":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"攻击时：从你的牌库中发现一张牌的复制！","flavor":"“每挥动一次，便从古国书库中唤出一页失传秘术。”","archetype":"ch7_weapon_relic","pool":"regional"},{"id":"ch8_dawn_spark","name":"初焰微光","faction":"bond","class":"bond","rarity":"common","chapter":8,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["charge"],"text":"0费 1/1，冲锋！","flavor":"“第100日拂晓的第一缕火苗，微弱却不可阻挡。”","archetype":"ch8_dreamfire_phoenix","pool":"regional","tribe":"spore"},{"id":"ch8_step_pilgrim","name":"埃德兰长阶朝圣者","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":1,"attack":1,"health":3,"keywords":["taunt"],"battlecry":{"op":"heal","target":"self_hero","value":2},"text":"嘲讽。战吼：恢复2点生命。","flavor":"“沿着长阶点亮灯火的人，有穿着人族斗篷的，也有露着魔角的。”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"human"},{"id":"ch8_star_wisp","name":"沉星炉星屑灵","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["spell_damage"],"deathrattle":{"op":"gain_mana","target":"self_hero","value":1},"text":"法强+1。亡语：本回合获得1个临时法力水晶。","flavor":"“沉星炉溢出的星火，化作灵动的光点。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"ch8_port_marine","name":"归旗港水兵","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["rush"],"text":"突袭。","flavor":"“远航归来的水兵们第一眼就看见了并肩而立的双冠旗。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_dream_moth","name":"梦火彩翼灵","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":8,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["lifesteal"],"text":"吸血。","flavor":"“飞过梦火盆地时，翅膀映出你们一路走过的七十二站。”","archetype":"ch8_dreamfire_phoenix","pool":"regional","tribe":"spore"},{"id":"ch8_council_knight","name":"圣印议会卫士","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“议会高墙之下，真正守卫和平的是手握誓约的人。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_primordial_flame","name":"初焰圣窟炎灵","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":8,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["spell_damage"],"spell_damage":2,"text":"法强+2。","flavor":"“人魔两族同源的最初之火，至今仍在圣窟跳动。”","archetype":"ch8_primordial_warden","pool":"regional","tribe":"demon"},{"id":"ch8_starfurnace_golem","name":"沉星炉星钢巨像","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":8,"attack":8,"health":8,"keywords":["taunt"],"text":"8费 8/8 嘲讽。沉星炉铸造的巨型星钢卫士。","flavor":"“在百日终点的长阶前，它是最后一道考验。”","archetype":"ch8_rift_leviathan","pool":"regional","tribe":"human"},{"id":"ch8_rift_hydra","name":"裂潮天堑三头魔兽","faction":"frontier","class":"frontier","rarity":"epic","chapter":8,"type":"minion","cost":6,"attack":5,"health":7,"keywords":["cleave","windfury"],"on_attack":{"op":"damage","target":"self_hero","value":2},"text":"横扫，风怒！攻击时：对己方英雄造成2点伤害。","flavor":"“撕裂天堑的狂暴巨兽，连斩两下足以清穿整张桌面！”","archetype":"ch8_rift_leviathan","pool":"universal","tribe":"beast"},{"id":"ch8_twin_banner_bearer","name":"新生门双冠旗手","faction":"bond","class":"bond","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"grant_keywords":["taunt"]},"text":"嘲讽。战吼：使所有其他友方随从+2/+2并获得嘲讽！","flavor":"“金冠与红莲并排升起的那一刻，欢呼声响彻阿尔德维亚。”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"human"},{"id":"ch8_adrian_king","name":"人王阿德里安","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"minion","cost":8,"attack":6,"health":8,"keywords":["taunt","divine_shield"],"battlecry":{"op":"armor","target":"self_hero","value":10},"text":"嘲讽，圣盾。战吼：获得10点护甲。","flavor":"“深沉克制的君主终于放下棋盘，认可了你走出的新路。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_demon_emperor","name":"魔皇·阿斯摩德之影","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":8,"health":8,"keywords":["lifesteal"],"battlecry":{"op":"damage","target":"all_enemies","value":3},"on_turn_end":{"op":"damage","target":"enemy_hero","value":3},"text":"吸血。战吼：对所有敌人打3！回合结束：对敌方英雄打3。","flavor":"“他凝视着自己最骄傲的女儿，第一次没有再提战争。”","archetype":"ch8_primordial_warden","pool":"regional","tribe":"windhorn"},{"id":"ch8_feine_newborn_bride","name":"绯涅·新生门誓约新娘","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["divine_shield","lifesteal","windfury"],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"圣盾，吸血，风怒。战吼：抽两张牌！","flavor":"“第一百日黎明，她摘下礼剑，笑着向你伸出手：‘这一次，我选你。’”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"demon"},{"id":"ch8_primordial_dragon","name":"初焰圣窟双生古龙","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":10,"attack":10,"health":10,"keywords":["taunt","elusive","lifesteal"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":4},"text":"嘲讽，魔免，吸血。战吼：对所有敌方随从造成4点伤害！","flavor":"“一翼炽金、一翼绯红，见证两族重归同源的太古龙神。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"ch8_spell_dawn_miracle","name":"百日巡礼终极奇观","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":7,"keywords":[],"spell":{"op":"chaos_cast","target":"self_hero","value":6},"text":"连续触发6次百日巡礼命运奇观！","flavor":"“七十二站的风土与民心在这一刻化作不可思议的奇迹！”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"oath"},{"id":"ch8_spell_pyroblast_sun","name":"沉星炎爆术","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"spell","cost":10,"keywords":[],"spell":{"op":"damage","target":"choose","value":10},"text":"造成10点巨额伤害！","flavor":"“十费炎爆砸脸——经典永不过时！”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"fire"},{"id":"ch8_spell_twin_blessing","name":"双冠神圣赐福","faction":"bond","class":"bond","rarity":"rare","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"grant_deathrattle","target":"choose","attack":3,"health":3,"grant_keywords":["divine_shield","taunt"],"grant_effect":{"op":"heal","target":"self_hero","value":5}},"text":"使一个友方随从+3/+3、圣盾、嘲讽，并赋予“亡语：回5血”！","flavor":"“王冠与红莲的双重加护，令最普通的卫兵也化身传说。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"ch8_spell_swap_fate","name":"梦火逆转乾坤","faction":"bond","class":"bond","rarity":"epic","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"swap_hands","target":"self_hero","draw":1},"text":"与对手交换全部手牌，然后你抽一张牌！","flavor":"“在梦火盆地，一切筹码都可以一夜逆转。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"fire"},{"id":"ch8_spell_newborn_march","name":"新生门凯旋行军","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":3,"health":3,"armor":4},"text":"使所有友方随从获得+3/+3，己方获得4点护甲！","flavor":"“万民夹道欢呼，百日长征终抵新生之门。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"ch8_wep_ashbringer_twin","name":"双冠灰烬使者","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"weapon","cost":5,"attack":5,"durability":3,"keywords":["lifesteal"],"deathrattle":{"op":"armor","target":"self_hero","value":6},"text":"吸血！亡语：获得6点护甲。","flavor":"“以初焰与圣印共铸的传说之剑，剑鸣如黎明钟声。”","archetype":"ch8_weapon_crown","pool":"regional"},{"id":"hero_twin_sovereigns","name":"双冠同命·百日共主","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"hero","cost":10,"armor":10,"keywords":[],"max_mana_cap":20,"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"draw":2},"hero_power":{"level":7,"name":"双冠终誓","cost":2,"damage":3,"armor":3,"heal":2,"draw":1,"gain_mana":1,"desc":"打3、+3甲、回2血、抽1张牌并回复1点法力值！"},"text":"英雄牌：+10甲，上限20费！战吼：全友军+2/+2并抽2。技能(2费)：打3/+3甲/回2血/抽1并回复1点法力！","flavor":"“第一百日，你们不再是被命运摆布的质子与公主，而是新纪元的缔造者。”","archetype":"ch8_twin_crown_guard","pool":"regional"},{"id":"tok_leeroy_whelp","name":"裂谷雏龙","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"text":"","flavor":"“冲得太猛，把巢里的两只小龙都惊醒了。”","archetype":"ch1_frontier_beast","tribe":"dragon"},{"id":"tok_boom_bot","name":"赫恩爆炎机器人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"deathrattle":{"op":"damage","target":"random_enemy","value":5},"text":"亡语：随机对一个敌人造成5点伤害！","flavor":"“警告：轻拿轻放，随时可能把对面大怪炸上天。”","archetype":"ch3_siege_cannon","tribe":"construct"},{"id":"tok_antonidas_fireball","name":"红莲火球术","faction":"royal","class":"royal","rarity":"rare","chapter":2,"pool":"universal","type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":6},"token":true,"text":"衍生法术：造成6点伤害！","flavor":"“你需要我的帮助——再来一发火球！”","archetype":"ch4_spell_hellfire","spell_school":"fire"},{"id":"tok_jaraxxus_infernal","name":"焚誓地狱火","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"pool":"regional","type":"minion","cost":6,"attack":6,"health":6,"keywords":[],"token":true,"text":"","flavor":"“地狱火从天而降！”","archetype":"ch4_lava_golem","tribe":"construct"},{"id":"tok_jaraxxus_claw","name":"魔皇血怒巨爪","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"weapon","cost":3,"attack":3,"durability":8,"keywords":[],"token":true,"text":"衍生武器 3/8！","flavor":"“你面对的是燃烧魔境的真正君主！”","archetype":"ch4_weapon_demon"},{"id":"tok_jaina_elemental","name":"格兰寒霜水元素","faction":"royal","class":"royal","rarity":"rare","chapter":2,"pool":"regional","type":"minion","cost":4,"attack":3,"health":6,"keywords":["freeze","lifesteal"],"token":true,"text":"冻结，吸血。","flavor":"“每一击都冻彻骨髓，并将敌人的体温化作生机。”","archetype":"ch2_ice_beast","tribe":"elemental"},{"id":"tok_dream_sap","name":"梦境·风角归返","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":0,"keywords":[],"spell":{"op":"bounce","target":"choose"},"token":true,"text":"梦境衍生（0费）：将一个敌方随从移回对手手牌！","flavor":"“梦醒时分，拦路者已不知所踪。”","archetype":"ch6_spell_tide","spell_school":"nature"},{"id":"tok_dream_awakens","name":"梦境·初焰苏醒","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":5},"token":true,"text":"梦境衍生（2费）：对所有敌人造成5点伤害！","flavor":"“绿龙翻了个身，整片战场化作梦境火海。”","archetype":"ch8_spell_dawn","spell_school":"fire"},{"id":"tok_dream_drake","name":"梦境·欢笑幼龙","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"minion","cost":4,"attack":7,"health":6,"keywords":["elusive"],"token":true,"text":"扰魔。","flavor":"“它只在梦里现身，法术根本摸不到它的鳞片。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"tok_dream_nightmare","name":"梦境·绯红噩梦","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":0,"keywords":[],"spell":{"op":"buff","target":"choose","attack":5,"health":5},"token":true,"text":"梦境衍生（0费）：使一个友方随从获得+5/+5！","flavor":"“0费+5/+5的梦境爆发，专为绝杀而生。”","archetype":"ch5_spell_contract","spell_school":"nature"},{"id":"leg_baku_moon","name":"血月悬都，乌尔萨恩","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"minion","cost":9,"attack":7,"health":8,"keywords":[],"start_of_game":"baku_odd","text":"对战开始时：如果你的套牌中只有奇数费牌，永久升级你的英雄技能（+1伤/+2甲）！","flavor":"“赤月升过魔都尖塔之夜，凡立誓独行者，火势自初战便已烧透长空。”","archetype":"ch5_blood_gladiator","tribe":"demon"},{"id":"leg_genn_grey","name":"雪原独狼·格雷伯爵","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":6,"attack":6,"health":5,"keywords":[],"start_of_game":"genn_even","text":"对战开始时：如果你的套牌中只有偶数费牌，你的英雄技能费用永久变为1费！","flavor":"“风雪磨平了他的锋芒，却让每一次出手都轻快得像呼吸一样自然。”","archetype":"ch2_snow_warden","tribe":"beast"},{"id":"leg_reno_roland","name":"满堂喝彩的圣泉罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":6,"attack":4,"health":6,"keywords":[],"battlecry":{"op":"reno_full_heal","target":"self_hero"},"text":"战吼（宇宙）：如果你的牌库里没有相同的牌，为你的英雄恢复所有生命值！","flavor":"“只要桌上的筹码不重样，圣泉赌城最潇洒的豪客就永远能笑着翻盘。”","archetype":"ch2_port_merchant","tribe":"human"},{"id":"leg_brann_barton","name":"两锤定铆·老巴顿","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"aura":"double_battlecry","text":"在场光环：你的所有战吼效果触发两次！","flavor":"“双生桥干了一辈子的老工头：凡事敲上两遍铆钉，才算对得起过桥的人。”","archetype":"ch1_human_artisan","tribe":"human"},{"id":"leg_baron_ferry","name":"忘川双桨·换骨老渡夫","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":4,"attack":1,"health":7,"keywords":[],"aura":"double_deathrattle","text":"在场光环：你的所有亡语效果触发两次！","flavor":"“渡口雾浓，他总要往返划上两趟，好让每一段未竟的遗愿都被听见。”","archetype":"ch3_undead_wraith","tribe":"undead"},{"id":"leg_thaurissan_forger","name":"炉心铸星·加罗亚","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":6,"attack":5,"health":4,"keywords":[],"on_turn_end":{"op":"thaurissan_discount","target":"self_hero"},"text":"回合结束时：你手牌中所有卡牌的法力值消耗永久减少(1)点！","flavor":"“火山锻坊炉火不熄，他把沉重魔晶淬炼得轻若鸿毛，令手中百术皆可齐发。”","archetype":"ch4_volcano_forger","tribe":"demon"},{"id":"leg_antonidas_amber","name":"琥珀高塔的燃火导师","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"minion","cost":7,"attack":5,"health":7,"keywords":[],"on_spell_cast":{"op":"add_card","target":"self_hero","card_id":"tok_antonidas_fireball","value":1},"text":"你每施放一个法术，将一张4费打6【红莲火球术】置入你的手牌！","flavor":"“塔顶灯火长明，只要门徒念出第一道咒文，他便随手添上一团炽烈红莲。”","archetype":"ch2_amber_mage","tribe":"demon"},{"id":"leg_vargoth_scribe","name":"连夜加印的伊芙琳","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"pool":"regional","type":"minion","cost":4,"attack":2,"health":6,"keywords":[],"on_turn_end":{"op":"vargoth_recast","target":"self_hero"},"text":"回合结束时：再次自动施放你本回合最后施放过的一个法术！","flavor":"“白蔷薇印城的首席记者从不嫌头条太响——好文章，自然要连夜再印一版。”","archetype":"ch1_human_artisan","tribe":"human"},{"id":"leg_cho_lida","name":"麦浪传歌·莉妲","faction":"tide","class":"tide","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":2,"attack":0,"health":4,"keywords":[],"aura":"cho_mirror_spell","text":"在场光环：每当任意玩家施放法术，将其复制置入另一方手牌！","flavor":"“蓝麦谷的姑娘最爱记词，无论谁在风里唱起新调，她都会笑着唱还给你。”","archetype":"ch1_human_villager","tribe":"human"},{"id":"leg_kaelthas_sun","name":"圣坛三曜·赫利昂圣子","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"minion","cost":5,"attack":4,"health":7,"keywords":[],"aura":"kaelthas_third_spell","text":"在场光环：每回合你施放的每第三个法术法力值消耗变为(0)点！","flavor":"“三道晨曦在圣坛次第点亮，第三声祷词落下时，整座穹顶皆为之呼应。”","archetype":"ch2_holy_cleric","tribe":"human"},{"id":"leg_leeroy_mirsha","name":"不管不顾的弥珥莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":4,"attack":6,"health":2,"keywords":["charge"],"battlecry":{"op":"summon_for_enemy","target":"enemy_hero","card_id":"tok_leeroy_whelp","value":2},"text":"冲锋。战吼：为对手召唤两条1/1裂谷雏龙！","flavor":"“还商量什么阵型！风角一吹先冲进去再说——哪怕惊醒了整窝雏龙！”","archetype":"ch2_snow_warden","tribe":"dragon"},{"id":"leg_shudderwock_shadow","name":"影换城的千面回响","faction":"frontier","class":"frontier","rarity":"legendary","chapter":6,"pool":"regional","type":"minion","cost":9,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"shudderwock_replay","target":"self_hero"},"text":"战吼：重复你在本局对战中使用过的所有其他战吼效果（最多8次）！","flavor":"“万面镜廊骤然震颤，今夜发生过的所有奇闻异事在同一瞬齐齐重演。”","archetype":"ch6_shadow_duelist","tribe":"windhorn"},{"id":"leg_nzoth_grave","name":"百骸原的古战场低语","faction":"tide","class":"tide","rarity":"legendary","chapter":3,"pool":"regional","type":"minion","cost":10,"attack":5,"health":7,"keywords":[],"battlecry":{"op":"nzoth_resurrect","target":"self_hero"},"text":"战吼：复活你在本局对战中死亡的所有亡语随从（直至铺满战场）！","flavor":"“夜风拂过百年荒冢，曾倒在旗帜下的旧日英魂再度听见集结的号角。”","archetype":"ch3_undead_wraith","tribe":"undead"},{"id":"leg_edwin_toman","name":"力挽桥头的老队长托曼","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"pool":"regional","type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"edwin_combo","target":"self"},"text":"连击：本回合你每使用过一张其他牌，便获得+2/+2！","flavor":"“身后同袍越是齐心，这位守了黎痕城半辈子的老队长便越是寸步不让。”","archetype":"ch1_human_knight","tribe":"human"},{"id":"leg_patches_corsair","name":"鸣炮抢滩的黑纱独眼","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":["charge"],"aura":"patches_pull","text":"冲锋。当你打出行旅或炎盟随从时，自动从你的牌库或手牌免费空降上场！","flavor":"“黑纱夜港的炮声才刚响起，那个戴眼罩的小家伙就已经踩着硝烟跳上甲板。”","archetype":"ch5_night_corsair","tribe":"windhorn"},{"id":"leg_myra_unstable","name":"孤注一掷的头条底稿","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"spell","cost":7,"keywords":[],"spell":{"op":"myra_refill_discount","target":"self_hero","value":1},"text":"抽满你的手牌，并使牌库中剩余的所有牌法力值消耗永久减少(1)点！","flavor":"“伊芙琳把整座报社压箱底的秘密全摊在阳光下——赢，或者连同底稿一起烧尽。”","archetype":"ch2_spell_holy","spell_school":"arcane"},{"id":"leg_denathrius_asmo","name":"契约庭终审·阿斯摩德","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"minion","cost":10,"attack":10,"health":10,"keywords":["lifesteal"],"battlecry":{"op":"denathrius_burst","target":"all_enemies"},"text":"吸血。战吼：造成5点伤害（本局每阵亡1名友方随从额外+1），随机分配给所有敌人！","flavor":"“王庭大殿钟声落定，所有流过的血与签下的债，此刻尽数归于裁断。”","archetype":"ch5_asmo_noble","tribe":"demon"},{"id":"leg_boom_heine","name":"怀抱双雷的赫恩","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_boom_bot","value":2},"text":"战吼：召唤两个1/1【赫恩爆炎机器人】（亡语随机对敌人打5）！","flavor":"“他从不怪笑，只冷静地抛起两枚铜壳雷——‘谈和平前，先接住百年战争的旧账。’”","archetype":"ch1_demon_envoy","tribe":"construct"},{"id":"leg_sylvanas_feine","name":"红莲冷眸·绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"deathrattle":{"op":"mind_control","target":"random_enemy_minion"},"text":"亡语：随机获得一个敌方随从的控制权！","flavor":"“她微抬下颌，绯红眼底不见半分怯意——就算退场，也要带走你最倚重的棋子。”","archetype":"ch3_veteran_soldier","tribe":"demon"},{"id":"leg_loatheb_spore","name":"月菌海的静谧孢王","faction":"tide","class":"tide","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"battlecry":{"op":"spell_cost_mod","target":"enemy_hero","attack":5,"value":5},"text":"战吼：下个回合敌方所有法术的法力值消耗增加(5)点！","flavor":"“幽蓝菌伞缓缓合拢，整座地下海的魔潮仿佛瞬间凝滞，万法俱哑。”","archetype":"ch4_spore_creature","tribe":"spore"},{"id":"leg_theotar_duke","name":"端杯浅笑的百相伯爵","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"pool":"universal","type":"minion","cost":5,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"theotar_swap","target":"self_hero"},"text":"战吼：先额外偷取对手一张手牌，再从敌方与我方手牌中发现并互换一张牌！","flavor":"“礼貌地举起红茶杯，他笑着提议：不如我们交换各自口袋里最有趣的那张牌？”","archetype":"ch5_masked_illusionist","tribe":"demon"},{"id":"leg_mutanus_slime","name":"馋嘴的深渊大史莱姆","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"pool":"regional","type":"minion","cost":7,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"eat_enemy_minion","target":"self_hero"},"text":"战吼：吃掉对手手牌中的一张随从牌，并获得其全部攻击力与生命值！","flavor":"“泡腻了温泉的大块头张开圆嘴，把你藏在袖里舍不得拿出的王牌当成点心吞了下去。”","archetype":"ch6_slime_spirit","tribe":"slime"},{"id":"leg_thalnos_scribe","name":"七灯院的残墨书灵","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"pool":"universal","type":"minion","cost":2,"attack":1,"health":1,"keywords":["spell_damage"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"法强+1。亡语：抽一张牌。","flavor":"“七盏油灯下的一缕残魂，哪怕散尽最后一点微光，也要把下一页递到你手里。”","archetype":"ch7_ancient_scribe","tribe":"tidefolk"},{"id":"leg_alex_dawn","name":"初焰红龙，生命之翼","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"pool":"regional","type":"minion","cost":9,"attack":8,"health":8,"keywords":[],"battlecry":{"op":"set_hero_hp","target":"choose"},"text":"战吼：将任意一名英雄的剩余生命值直接变为15！","flavor":"“双翼掠过黎明云海，炽热龙息既能焚去强敌半数生机，也能把垂危者拉回人间。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"leg_black_knight","name":"断旗古道的无名黑骑","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":4,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"destroy_taunt","target":"choose"},"text":"战吼：直接消灭一个具有【嘲讽】的敌方随从！","flavor":"“铁甲无徽，长枪笔直——凡挡在古道中央的厚盾巨像，皆在其一枪之下碎裂。”","archetype":"ch3_veteran_soldier","tribe":"human"},{"id":"leg_deathwing_ash","name":"白烬蔽日，灭世黑龙","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":7,"pool":"regional","type":"minion","cost":10,"attack":12,"health":12,"keywords":[],"battlecry":{"op":"deathwing_wipe","target":"self_hero"},"text":"战吼：消灭场上所有其他随从，并弃掉你所有的手牌！","flavor":"“遮天黑翼落下，万物尽归白烬——棋盘之上，唯余巨龙与命运独存。”","archetype":"ch7_ash_colossus","tribe":"dragon"},{"id":"leg_tirion_cecilia","name":"独守炮花坡的塞西莉亚","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"pool":"regional","type":"minion","cost":8,"attack":6,"health":6,"keywords":["taunt","divine_shield"],"deathrattle":{"op":"equip_weapon_id","target":"self_hero","card_id":"ch8_wep_ashbringer_twin"},"text":"嘲讽，圣盾。亡语：为你装备一把5/3吸血【双冠灰烬使者】！","flavor":"“炮火早已停息，她仍立于旧垒之前；即便身陨，手中的双冠长剑也会交到你掌心。”","archetype":"ch3_veteran_soldier","tribe":"human"},{"id":"leg_cthun_cultist","name":"沉星古神信徒","faction":"tide","class":"tide","rarity":"common","chapter":8,"pool":"universal","type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"cthun_buff","target":"self_hero","value":2},"text":"战吼：无论它在何处，使你的【沉星炉底的苏醒之瞳】获得+2/+2！","flavor":"“沉星炉低鸣不止，远古星神正在苏醒。”","archetype":"ch8_primordial_warden","tribe":"human"},{"id":"leg_cthun_god","name":"沉星炉底的苏醒之瞳","faction":"tide","class":"tide","rarity":"legendary","chapter":8,"pool":"regional","type":"minion","cost":10,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"cthun_burst","target":"all_enemies"},"text":"战吼：按其养成后的攻击力，向所有敌人随机发射等量虚空弹幕！","flavor":"“沉星炉深处传来低沉脉动，漫天星火顺着古老凝视倾泻而下。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"leg_millhouse_mage","name":"吹牛闯祸的学徒米尔","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":2,"attack":4,"health":4,"keywords":["rush"],"battlecry":{"op":"spell_cost_mod","target":"enemy_hero","attack":-20,"value":0},"text":"突袭。战吼：下个回合敌方所有法术的法力值消耗变为(0)点！","flavor":"“‘看我这一手无敌魔阵！’——下一秒，他不小心把整间教室的魔力阀门全拧开了。”","archetype":"ch2_amber_mage","tribe":"human"},{"id":"leg_nat_angler","name":"镜湖垂竿的老帕格","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":2,"attack":0,"health":4,"keywords":[],"on_turn_start":{"op":"chance_draw","target":"self_hero"},"text":"你的回合开始时：有50%几率抽一张牌！","flavor":"“岸上人魔争得不可开交，老帕格只管守着镜湖浮漂：‘嘘，快要咬钩了。’”","archetype":"ch1_human_villager","tribe":"human"},{"id":"leg_waygate_vilashir","name":"维拉希尔的回溯之门","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"pool":"regional","type":"spell","cost":5,"keywords":[],"spell":{"op":"extra_turn","target":"self_hero"},"text":"【第7篇穿越时空专属传说】本回合结束后，你立即获得一个额外的回合！","flavor":"“沉都钟声倒转，被历史抹去的七日悄然重开——命运给了你再走一步的余地。”","archetype":"ch7_spell_whiteash","spell_school":"arcane"},{"id":"leg_ysera_dream","name":"枕云织梦的翡翠古龙","faction":"tide","class":"tide","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":9,"attack":4,"health":12,"keywords":[],"on_turn_end":{"op":"ysera_dream","target":"self_hero"},"text":"回合结束时：将一张专属超模【梦境牌】置入你的手牌！","flavor":"“食梦驿的夜风轻拂云端，古龙每一次呼吸，都会在旅人枕畔留下一片翠绿梦境。”","archetype":"ch4_dream_spirit","tribe":"dragon"},{"id":"leg_wep_skull","name":"焚誓古颅祭器","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"weapon","cost":5,"attack":0,"durability":3,"keywords":[],"on_turn_start":{"op":"summon_from_hand","target":"self_hero","faction":"asmodeus","value":1},"text":"你的回合开始时：从你的手牌中免费召唤一个炎盟随从上场！","flavor":"“熔岩深处供奉的古老魔器，每逢晨曦便自虚空中唤来沉睡的强援。”","archetype":"ch4_weapon_demon"},{"id":"leg_wep_valanyr","name":"圣印代传战锤","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"pool":"regional","type":"weapon","cost":6,"attack":4,"durability":2,"keywords":[],"deathrattle":{"op":"grant_deathrattle","target":"random_friendly_minion","attack":2,"health":1,"grant_effect":{"op":"equip_weapon_id","target":"self_hero","card_id":"leg_wep_valanyr"}},"text":"亡语：使随机一个友方随从+2/+1并赋予“亡语：重新装备此战锤”！","flavor":"“锤柄刻满历代守卫的姓氏——只要信念不断，它便会一双接一双手地传下去。”","archetype":"ch8_weapon_crown"},{"id":"hero_jaraxxus_demon","name":"焚誓魔君，烈焰亲临","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"hero","cost":8,"armor":5,"keywords":[],"equip_weapon":"tok_jaraxxus_claw","hero_power":{"level":7,"name":"地狱火降临","cost":2,"summon_card_id":"tok_jaraxxus_infernal","desc":"召唤一个6/6的焚誓地狱火！"},"text":"英雄牌：+5甲，装备3/8血怒巨爪！技能(2费)：召唤6/6地狱火！","flavor":"“火山王庭的号角震彻裂谷，真火化作披风与利爪，焚尽一切虚伪盟约。”","archetype":"ch4_volcano_forger"},{"id":"hero_jaina_frost","name":"北境霜后，永冬降临","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"hero","cost":7,"armor":5,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_jaina_elemental","value":2},"hero_power":{"level":7,"name":"冰冷血脉","cost":2,"damage":1,"lifesteal":true,"freeze":true,"kill_summon_id":"tok_jaina_elemental","desc":"造成1点吸血冻结伤害；若消灭随从则召唤3/6水元素！"},"text":"英雄牌：+5甲，战吼召唤两个3/6冻结吸血水元素。技能(2费)：打1吸血冻结，击杀再召水元素！","flavor":"“格兰雪原的风雪在她指尖凝成冰冠，连最滚烫的战意也在寒雾中缓缓冻结。”","archetype":"ch2_snow_warden"},{"id":"hero_anduin_reaper","name":"月下拔剑的绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":5,"pool":"regional","type":"hero","cost":8,"armor":5,"keywords":[],"refresh_hero_power":true,"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_moonblade_sword","value":1},"hero_power":{"level":7,"name":"红莲连射","cost":2,"refresh_cost_to":1,"damage":2,"desc":"造成2点伤害；你每打出一张牌便刷新此技能！本回合内刷新一次后变为1费（回合结束恢复2费）。"},"text":"英雄牌：+5甲。战吼：召唤5费4/5突袭【月下红莲剑灵】（击杀随从立刻回手且本回合0费）。技能(2费)：打2，出牌刷新且刷新后本回合降为1费。","flavor":"“银发在夜风里扬起，长剑出鞘如连珠落雨——这一次，她不再留手。”","archetype":"ch5_asmo_noble"},{"id":"hero_guldan_blood","name":"血月王座·阿斯摩德魔皇","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"hero","cost":10,"armor":5,"keywords":[],"battlecry":{"op":"guldan_resurrect","target":"self_hero"},"hero_power":{"level":7,"name":"虹吸红莲","cost":1,"damage":3,"lifesteal":true,"desc":"造成3点伤害（吸血）！"},"text":"英雄牌：+5甲，战吼复活本局阵亡的所有炎盟魔族随从！技能(1费)：吸血打3！","flavor":"“乌尔萨恩的血月为他加冕，尘封百年的炎盟旧部再度响应王庭召唤。”","archetype":"ch5_asmo_noble"},{"id":"hero_reno_roland_lone","name":"独行圣泉的浪客罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"hero","cost":8,"armor":5,"keywords":[],"battlecry":{"op":"destroy","target":"all_enemy_minions"},"hero_power":{"level":7,"name":"决斗左轮","cost":2,"damage":2,"armor":2,"desc":"造成2点伤害，并获得2点护甲。"},"text":"英雄牌：+5甲，战吼清空所有敌方随从！技能(2费)：打2、+2甲。","flavor":"“摘下礼帽吹散枪口余烟，他笑着清开整条长街：‘今晚的舞台，归我了。’”","archetype":"ch2_port_merchant"},{"id":"hero_rexxar_mirsha","name":"踏雪寻踪的弥珥莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":6,"pool":"regional","type":"hero","cost":6,"armor":5,"keywords":[],"hero_power":{"level":7,"name":"风角唤兽","cost":1,"summon_card_id":"tok_mirsha_hound","desc":"召唤一个2费1/1的【踏雪猎伴】（回合结束时获得+1/+1）。"},"text":"英雄牌：+5甲。技能(1费)：召唤一个2费1/1的踏雪猎伴（回合结束时+1/+1）。","flavor":"“北风卷起她的翠绿披风，角弓满月，荒野中的每一头灵兽都在回应她的呼哨。”","archetype":"ch6_grape_vintner"},{"id":"hero_dawngrasp_amber","name":"执掌三曜的琥珀大导师","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"hero","cost":7,"armor":5,"keywords":[],"battlecry":{"op":"discount_hand_spells","target":"self_hero","value":1},"hero_power":{"level":7,"name":"奥术迸发","cost":0,"passive":true,"on_spell_cast_damage":1,"desc":"被动法术迸发（不会移除）：你每施放一个法术，随机对一个敌人造成1点伤害。"},"text":"英雄牌：+5甲。战吼：为你手牌中的所有法术牌法力值消耗永久减少(1)点。被动技能：施放法术时随机对敌人造成1点伤害。","flavor":"“霜雪、烈焰与奥术在她掌心归于一线，琥珀学院百年的底蕴此刻倾囊而出。”","archetype":"ch2_amber_mage"},{"id":"hero_tamsin_feine","name":"暗夜签契的绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"pool":"regional","type":"hero","cost":6,"armor":5,"keywords":[],"battlecry":{"op":"damage","target":"all_enemy_minions","value":3},"hero_power":{"level":7,"name":"暗火契印","cost":2,"draw":1,"summon_card_id":"ch5_night_cutpurse","desc":"抽一张牌，并召唤一名2/2潜行暗影卫！"},"text":"英雄牌：+5甲，战吼对所有敌方随从造成3点伤害！技能(2费)：抽1并召2/2潜行卫！","flavor":"“无人知晓的深夜里，她以指尖红莲落印，将整场险局的筹码尽数握在掌中。”","archetype":"ch4_dream_spirit"},{"id":"tok_mirsha_hound","name":"踏雪猎伴","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":1,"keywords":[],"on_turn_end":{"op":"buff","target":"self","attack":1,"health":1},"text":"回合结束时：获得+1/+1。","flavor":"“只要雪还没停，风角猎犬就永远在长大。”","archetype":"ch6_demon_beast","pool":"regional","token":true,"tribe":"beast"},{"id":"tok_tide_slime","name":"复生嘲讽小史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":1,"health":1,"keywords":["reborn","taunt"],"text":"嘲讽，复生。","flavor":"“别看它软乎乎的，挡起路来比城墙还倔。”","archetype":"ch6_tide_slime","pool":"regional","token":true,"tribe":"slime"},{"id":"tok_moonblade_sword","name":"月下红莲剑灵","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["rush"],"on_kill_bounce_free":true,"text":"突袭。该随从每消灭一个随从，立刻回到手牌中并在本回合内费用变为(0)点（回合结束恢复原费）。","flavor":"“一剑落，一剑归鞘，月光尚未移开半寸。”","archetype":"ch5_demon_noble","pool":"regional","token":true,"tribe":"demon"},{"id":"tok_astalor_2","name":"誓火守卫·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"token":true,"pool":"regional","archetype":"ch1_human_knight","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_astalor_3","value":1,"armor":5},"text":"战吼：获得5点护甲，并将8费【终焰裁决·阿斯塔洛】置入手牌。","flavor":"“第二段誓言，用来替身后的人挡住冷箭。”","tribe":"human"},{"id":"tok_astalor_3","name":"终焰裁决·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"token":true,"pool":"regional","archetype":"ch1_human_knight","battlecry":{"op":"random_split_damage","target":"all_enemies","value":14},"text":"战吼：随机对所有敌人造成总计14点伤害！","flavor":"“第三段誓言，只留给不肯停战的人。”","tribe":"human"},{"id":"tok_plague_curse","name":"永夜疫病","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"spell","cost":1,"keywords":[],"token":true,"cast_when_drawn":true,"pool":"regional","archetype":"ch7_sunken_leviathan","spell":{"op":"damage","target":"self_hero","value":2},"text":"抽到时施放：对己方英雄造成2点伤害（并再抽一张牌）。","flavor":"“潮水退去之后，留在旧城墙缝里的寒意。”","spell_school":"shadow"},{"id":"tok_eruption_cast","name":"烈焰爆发","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"token":true,"cast_when_drawn":true,"pool":"regional","archetype":"ch4_magma_wyrm","spell":{"op":"damage","target":"all_enemies","value":1},"text":"抽到时施放：对所有敌人造成1点伤害（并再抽一张牌）。","flavor":"“赤渊地脉每次心跳，都会溅出一星火花。”","spell_school":"fire"},{"id":"tok_golden_chest","name":"圣泉黄金宝箱","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":0,"health":8,"keywords":[],"token":true,"pool":"universal","archetype":"ch2_casino_dealer","deathrattle":{"op":"marin_treasure","target":"enemy_hero","value":1},"text":"亡语：使你的对手获得一张传说级【圣泉珍宝】！","flavor":"“马林发誓锁芯没动过手脚——至于谁砸开它，他不管。”","tribe":"human"},{"id":"tok_marin_crown","name":"奇迹王冠","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch7_relic_crown","spell":{"op":"summon_random_legendaries","target":"self_hero","value":2},"text":"随机召唤两名传说随从！","flavor":"“戴上它的人，总能召来两段意想不到的传奇。”","spell_school":"oath"},{"id":"tok_marin_wand","name":"奇妙魔杖","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch2_amber_owl","spell":{"op":"draw_and_discount","target":"self_hero","value":3},"text":"抽三张牌，并使其法力值消耗永久减少(3)点！","flavor":"“大堂经理压箱底的私藏，专治手气发黑。”","spell_school":"arcane"},{"id":"tok_marin_goblet","name":"黄金酒杯","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch5_vampire_lady","spell":{"op":"draw_and_copy","target":"self_hero","value":1},"text":"抽一张牌，并将三张它的复制置入你的手牌！","flavor":"“一杯满上，三杯同醉。”","spell_school":"arcane"},{"id":"tok_sin_pride","name":"傲慢乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"draw_and_discount","target":"self_hero","value":1},"text":"抽一张牌，并使其法力值消耗永久减少(3)点。","flavor":"“乌尔萨恩宫廷圆舞曲的第一小节。”","spell_school":"shadow"},{"id":"tok_sin_wrath","name":"狂怒乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"damage","target":"all_characters","value":4},"text":"对所有角色造成4点伤害。","flavor":"“铜管齐鸣时，连吊灯都在震颤。”","spell_school":"shadow"},{"id":"tok_sin_greed","name":"贪婪乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2},"text":"使所有友方随从获得+2/+2。","flavor":"“每一个音符都在向听众索要掌声。”","spell_school":"shadow"},{"id":"tok_ouroboros_serpent","name":"赤渊熔岩巨蛇","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"token":true,"pool":"regional","archetype":"ch4_magma_wyrm","text":"","flavor":"“女伯爵在血月下豢养的地下巨兽。”","tribe":"dragon"},{"id":"tok_audio_bot","name":"机械伴奏","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_tavern_bard","text":"","flavor":"“叮叮当当，节奏永远比乐手本人还准。”","tribe":"construct"},{"id":"tok_delicious_cheese","name":"焦糖美味奶酪","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":2,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_tavern_bard","spell":{"op":"cheese_summon","target":"self_hero","value":3},"text":"随机召唤三名法力值消耗为(2)点的随从！","flavor":"“香气飘过三条街，连巡逻卫兵都忍不住凑过来。”","spell_school":"nature"},{"id":"leg_astalor_1","name":"初焰誓卫·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"pool":"universal","archetype":"ch1_human_knight","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_astalor_2","value":1},"text":"战吼：将5费【誓火守卫·阿斯塔洛】置入你的手牌（可逐阶进化至终焰裁决）！","flavor":"“一段誓言分三次兑现，每一段都比前一段更灼热。”","tribe":"human"},{"id":"leg_helya_plague","name":"腐潮疫使·维尔娜","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"pool":"regional","archetype":"ch7_time_mage","battlecry":{"op":"shuffle_into_deck","target":"enemy_deck","card_id":"tok_plague_curse","value":3},"text":"战吼：向敌方牌库洗入3张【永夜疫病】；本局此后疫病抽到后自动重新洗回敌方牌库！","flavor":"“沉没古城最擅长保存的东西，从来不是黄金，而是余毒。”","tribe":"human"},{"id":"leg_incindius_ember","name":"熔心爆燃·伊辛","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"pool":"regional","archetype":"ch4_magma_wyrm","battlecry":{"op":"shuffle_into_deck","target":"self_deck","card_id":"tok_eruption_cast","value":5},"text":"战吼：向你的牌库洗入5张【烈焰爆发】（抽到时对所有敌人打1）。此随从在场时，爆发伤害额外+1！","flavor":"“只要地脉还没熄火，每一次抽牌都是一场火山喷发。”","tribe":"dragon"},{"id":"leg_zilliax_deluxe","name":"白石圣装·奇利亚斯","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":5,"health":5,"keywords":["taunt","divine_shield","lifesteal","rush","reborn","elusive"],"pool":"regional","archetype":"ch8_furnace_titan","text":"嘲讽，圣盾，吸血，突袭，复生，魔免。","flavor":"“团结、精确、完美——白石工坊最引以为傲的礼装机兵。”","tribe":"construct"},{"id":"leg_sonya_shadow","name":"银雾折影·薇尔","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":[],"aura":"sonya_copy_1cost","pool":"regional","archetype":"ch6_shadow_assassin","text":"在场光环：你每打出一张法力值消耗为(1)点的牌，将一张0费复制置入你的手牌！","flavor":"“雾里走过一人，落地却有两道影子。”","tribe":"windhorn"},{"id":"leg_marin_manager","name":"圣泉大堂经理·马林","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"pool":"regional","archetype":"ch2_casino_dealer","battlecry":{"op":"summon_for_enemy","target":"enemy_hero","card_id":"tok_golden_chest","value":1},"text":"战吼：为对手召唤一个0/8的【圣泉黄金宝箱】（击破它即可获得传说级珍宝）！","flavor":"“贵宾请慢用，砸开箱子就算本店今日头彩！”","tribe":"human"},{"id":"leg_ceaseless_expanse","name":"星穹无界·裂隙终焉","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":15,"attack":15,"health":15,"keywords":[],"dynamic_cost":"ceaseless","pool":"regional","archetype":"ch7_spell_rewind","battlecry":{"op":"destroy","target":"all_minions","value":1},"text":"本局双方每抽牌、出牌或有随从阵亡，费用减少(1)点。战吼：消灭场上所有随从！","flavor":"“在百年战火燃尽的裂隙深处，群星静静等待一切归零。”","tribe":"human"},{"id":"leg_kiljaeden_portal","name":"红莲无尽之门·赫萨尔","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":7,"attack":7,"health":7,"keywords":[],"pool":"regional","archetype":"ch5_spell_eclipse","battlecry":{"op":"open_endless_portal","target":"self_hero","value":2},"text":"战吼：将你的牌库替换为无尽炎盟传送门！每回合结束时，传送门里的炎盟随从永久获得+2/+2！","flavor":"“只要王座仍燃着初焰，乌尔萨恩的军团就永无尽头。”","tribe":"demon"},{"id":"leg_odin_prime","name":"铁壁统帅·奥丁","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"pool":"regional","archetype":"ch8_royal_commander","battlecry":{"op":"odin_aura","target":"self_hero","value":1},"text":"战吼：本局对战中，每当你获得护甲，你的英雄在本回合获得等量攻击力！","flavor":"“最坚固的盾墙，从来不是为了挨打而铸造的。”","tribe":"human"},{"id":"leg_sif_weaver","name":"星纹织法者·西芙","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":6,"attack":4,"health":10,"keywords":["spell_damage"],"spell_damage":2,"pool":"regional","archetype":"ch2_amber_owl","battlecry":{"op":"sif_spell_power","target":"self","value":1},"text":"法强+2。战吼：本局你每施放过一种阵营的法术，此随从额外获得法强+1！","flavor":"“把不同派系的魔纹织进同一幅披风，只需一根稳如磐石的针。”","tribe":"human"},{"id":"leg_wheel_death","name":"百日倒计时·终焉之轮","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":8,"type":"spell","cost":8,"keywords":[],"pool":"regional","archetype":"ch7_bell_tower","spell":{"op":"wheel_of_death","target":"self_hero","value":5},"text":"摧毁你的牌库。5个回合后，直接消灭敌方英雄！","flavor":"“当第100日的钟声落下，所有借口都将失去意义。”","spell_school":"shadow"},{"id":"leg_symphony_sins","name":"乌尔萨恩七乐章","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"spell","cost":5,"keywords":[],"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"symphony_of_sins","target":"self_hero","value":1},"text":"随机奏响一首强力乐章（傲慢/狂怒/贪婪），并将剩余乐章洗入你的牌库！","flavor":"“王庭乐师从不重复同一段旋律——除非听众还活着。”","spell_school":"shadow"},{"id":"leg_dorian_puppet","name":"人偶戏班主·多里安","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":2,"health":6,"keywords":[],"aura":"dorian_copy_draw","pool":"universal","archetype":"ch5_relic_mask","text":"在场光环：你每抽到一张随从牌，将一张1费复制置入你的手牌！","flavor":"“丝线轻轻一抖，台下观众就成了台上戏子。”","tribe":"human"},{"id":"leg_bob_bartender","name":"铆钉酒馆老板·鲍勃","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":6,"attack":4,"health":5,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"freeze_all_enemies","target":"all_enemy_minions","value":1},"text":"战吼：冻结所有敌方随从（“伙计们，打烊时间到了，都冷静点！”）。","flavor":"“别在我的吧台前掀桌子——先喝完这杯再说。”","tribe":"human"},{"id":"leg_sheriff_barrel","name":"千锁关典狱长·巴雷尔","faction":"royal","class":"royal","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"pool":"regional","archetype":"ch4_iron_jailer","battlecry":{"op":"barrel_execute","target":"enemy_hero","value":1},"text":"战吼：如果己方英雄生命值小于或等于20，直接消灭敌方攻击力最高的随从！","flavor":"“进了千锁关的铁桶，再凶的悍匪也得老实蹲着。”","tribe":"human"},{"id":"leg_reska_pitboss","name":"矿坑督军·雷斯卡","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":3,"type":"minion","cost":12,"attack":6,"health":3,"keywords":["rush"],"dynamic_cost":"dead_minions","pool":"regional","archetype":"ch3_ghost_cavalry","deathrattle":{"op":"mind_control","target":"random_enemy_minion","value":1},"text":"突袭。本局每有1名随从阵亡，费用减少(1)点。亡语：随机获得一个敌方随从的控制权！","flavor":"“谁说战死就能下班？签了契约就得接着挖。”","tribe":"undead"},{"id":"leg_fye_sunset","name":"落日熔金龙·菲伊","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":9,"attack":4,"health":12,"keywords":["taunt","rush","lifesteal"],"dynamic_cost":"summoned_minions","pool":"regional","archetype":"ch1_canyon_wyvern","text":"嘲讽，突袭，吸血。本局你每召唤过1名随从，此牌费用减少(1)点！","flavor":"“每当海面被夕阳烧成金红，云鲸群便知道它醒了。”","tribe":"dragon"},{"id":"leg_eliza_goreblade","name":"赤刃教官·伊丽莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":4,"health":3,"keywords":[],"pool":"regional","archetype":"ch3_banner_maiden","deathrattle":{"op":"eliza_aura","target":"self_hero","value":1},"text":"亡语：本局对战中，你此后召唤的所有随从永久获得+1/+0！","flavor":"“挥剑的角度差一寸，胜负就差十里。”","tribe":"demon"},{"id":"leg_afkay_bridge","name":"午睡守桥官·阿凯","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":5,"attack":4,"health":6,"keywords":[],"pool":"universal","archetype":"ch1_bridge_foreman","on_turn_end":{"op":"buff_unattacked","target":"all_friendly_minions","attack":2,"health":2},"text":"回合结束时：使所有本回合未攻击的其他友方随从获得+2/+2！","flavor":"“歇够了再动手，力气才够把对面掀翻。”","tribe":"human"},{"id":"leg_vona_countess","name":"血誓女伯爵·沃娜","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":6,"attack":6,"health":5,"keywords":["rush"],"pool":"regional","archetype":"ch5_vampire_lady","deathrattle":{"op":"summon","target":"self_hero","card_id":"tok_ouroboros_serpent","value":1},"text":"突袭。亡语：召唤一只8/8的【赤渊熔岩巨蛇】！","flavor":"“她退场的那一刻，才是宴会真正失控的开始。”","tribe":"dragon"},{"id":"leg_pozzik_audio","name":"双铆乐师·普兹克","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":4,"attack":5,"health":4,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"pozzik_give","target":"enemy_hero","value":2},"deathrattle":{"op":"pozzik_pull","target":"self_hero","value":2},"text":"战吼：将两张3费3/3【机械伴奏】塞入对手手牌；亡语：召唤所有仍在对手手牌中的【机械伴奏】上场！","flavor":"“节奏我已经替你起好了，跟不上拍子就别怪机器自己上台！”","tribe":"construct"},{"id":"leg_fyrakk_blaze","name":"赤渊烬龙·菲莱克","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":9,"attack":7,"health":7,"keywords":[],"pool":"regional","archetype":"ch4_magma_wyrm","battlecry":{"op":"random_split_damage","target":"all_enemies","value":12},"text":"战吼：喷吐炽烈龙息，随机向所有敌人倾泻12点火焰伤害！","flavor":"“它飞过火山裂谷时，连黑曜石都软得像蜡。”","tribe":"dragon"},{"id":"leg_gorgonzormu_cheese","name":"焦糖奶酪匠·巴尔","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_delicious_cheese","value":1},"text":"战吼：将一张2费【焦糖美味奶酪】置入你的手牌（召唤三名2费随从）！","flavor":"“没有什么谈判是一块刚出炉的拉丝奶酪解决不了的。”","tribe":"human"},{"id":"leg_shaffar_star","name":"星界传火者·沙法尔","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch7_time_mage","battlecry":{"op":"hand_buff_minion","target":"self_hero","value":3},"text":"战吼：使你打出的下一名随从获得+3/+3！","flavor":"“薪火相传，一盏星灯足以点亮整支队列。”","tribe":"human"},{"id":"leg_voljin_fisher","name":"冰泉钓客·沃金","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch6_hot_spring_fox","battlecry":{"op":"swap_minion_stats","target":"self_hero","value":1},"text":"战吼：使你场上攻击力最低的随从与敌方攻击力最高的随从互换攻血身材！","flavor":"“急什么？等大鱼自己咬钩，换过来就是了。”","tribe":"human"},{"id":"ch1_bomb_sapper","name":"桥墩爆破学徒","faction":"asmodeus","class":"asmodeus","tribe":"demon","rarity":"rare","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"pool":"regional","archetype":"ch1_spell_firebomb","deathrattle":{"op":"damage","target":"all_characters","value":1},"text":"亡语：对所有角色造成1点伤害。","flavor":"“赫恩教给学徒的第一课：点完引信跑慢了，大家一起上天。”"},{"id":"ch1_fuse_runner","name":"灰誓引信手","faction":"frontier","class":"frontier","tribe":"human","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"regional","archetype":"ch1_spell_firebomb","battlecry":{"op":"summon","target":"self_hero","card_id":"tok_bridge_barrel","value":1},"text":"战吼：召唤一个0/2嘲讽【混源爆炎桶】（亡语对所有角色打2）。","flavor":"“推桶进桥洞的活计给三倍工钱——前提是活着领。”"},{"id":"ch1_lake_carp","name":"镜湖金鳞锦鲤","faction":"tide","class":"tide","tribe":"beast","rarity":"rare","chapter":1,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["taunt"],"pool":"regional","archetype":"ch1_mirror_spirit","text":"嘲讽。","flavor":"“老帕格钓了十年空钩，就为了等它自己游上来晒太阳。”"},{"id":"ch1_lake_turtle","name":"镜湖老岩龟","faction":"tide","class":"tide","tribe":"beast","rarity":"epic","chapter":1,"type":"minion","cost":5,"attack":3,"health":7,"keywords":["taunt","divine_shield"],"pool":"regional","archetype":"ch6_giant_crab","text":"嘲讽，圣盾。","flavor":"“背甲上长满青苔，连离宫建起来之前它就在湖底打盹。”"},{"id":"ch2_vault_guard","name":"圣泉金库保镖","faction":"frontier","class":"frontier","tribe":"construct","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["taunt"],"pool":"regional","archetype":"univ_golem","triggers":[{"subject":"friendly_minion","event":"damaged","effect":{"op":"buff","target":"self","attack":1,"health":0}}],"text":"嘲讽。每当一名友方随从受到伤害，获得+1攻击力。","flavor":"“在罗兰的赌场里，砸箱子之前先掂量掂量保镖的铁拳。”"},{"id":"ch3_trench_sentry","name":"百骸战壕哨兵","faction":"frontier","class":"frontier","tribe":"undead","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["taunt","reborn"],"pool":"regional","archetype":"ch3_ghost_cavalry","text":"嘲讽，复生。","flavor":"“没人吹撤退号，他就一直站着。”"},{"id":"ch4_lock_chain","name":"千锁缚魂链","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":4,"type":"spell","cost":3,"keywords":[],"pool":"regional","archetype":"ch4_iron_jailer","spell":{"op":"silence_and_freeze","target":"choose","value":1,"draw":1},"text":"沉默并冻结一个敌方随从，抽一张牌。","flavor":"“千锁关的铁链不问出身，锁上便动弹不得。”"},{"id":"ch4_dream_moth","name":"食梦星云粉蛾","faction":"tide","class":"tide","tribe":"spore","rarity":"rare","chapter":4,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"pool":"regional","archetype":"ch4_glow_jellyfish","deathrattle":{"op":"ysera_dream","target":"self_hero","value":1},"text":"亡语：将一张随机梦境牌置入你的手牌。","flavor":"“翅膀扇落一点星尘，便够旅人做一整夜旧梦。”"},{"id":"ch5_silence_bell","name":"无声塔铜铃","faction":"royal","class":"royal","spell_school":"arcane","rarity":"rare","chapter":5,"type":"spell","cost":2,"keywords":[],"pool":"universal","archetype":"ch7_bell_tower","spell":{"op":"silence","target":"all_enemy_minions","value":1},"text":"沉默所有敌方随从。","flavor":"“墨语馆长轻轻一摇，整座塔里连咒语都得闭嘴。”"},{"id":"ch6_wine_slime","name":"醉酒果冻史莱姆","faction":"tide","class":"tide","tribe":"slime","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["reborn"],"pool":"regional","archetype":"ch6_slime_spirit","on_attack":{"op":"freeze_all_enemies","target":"all_enemy_minions","value":1},"text":"复生。攻击时：冻结敌方随从。","flavor":"“喝了半坛冰薄荷果酒，走起路来晃晃悠悠却冷得吓人。”"},{"id":"ch7_clockwork_pawn","name":"维拉希尔发条卫","faction":"tide","class":"tide","tribe":"construct","rarity":"common","chapter":7,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["taunt"],"pool":"regional","archetype":"ch7_clock_spider","text":"嘲讽。","flavor":"“齿轮转了一百年，依然守在暗道门口。”"},{"id":"ch8_star_acolyte","name":"沉星炉守望信徒","faction":"asmodeus","class":"asmodeus","tribe":"elemental","rarity":"epic","chapter":8,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"pool":"regional","archetype":"ch8_furnace_titan","triggers":[{"subject":"friendly_hero","event":"damaged","effect":{"op":"damage","target":"enemy_hero","value":2}}],"text":"每当己方英雄受到伤害，对敌方英雄造成2点伤害。","flavor":"“星火有灵，加诸己身之痛必将如数奉还。”"},{"id":"tok_bridge_barrel","name":"混源爆炎桶","faction":"frontier","class":"frontier","tribe":"construct","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":0,"health":2,"keywords":["taunt"],"token":true,"pool":"regional","archetype":"ch1_spell_firebomb","deathrattle":{"op":"damage","target":"all_characters","value":2},"text":"嘲讽。亡语：对所有角色造成2点伤害。","flavor":"“人族铁壳配魔族爆炎芯——碰一下双方都别想好过。”"},{"id":"tok_trapped_soul","name":"被禁锢的冰魂","faction":"royal","class":"royal","tribe":"undead","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":6,"keywords":[],"token":true,"pool":"regional","archetype":"ch2_frost_witch","text":"在场时，敌方英雄获得免疫。","flavor":"“先斩断冻结它们的寒霜锁链，才能伤到霜后本体。”"},{"id":"tok_void_spawn","name":"无界虚空之子","faction":"asmodeus","class":"asmodeus","tribe":"elemental","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"token":true,"pool":"regional","archetype":"ch8_rift_leviathan","text":"可被【初焰长明烛】直接消灭。","flavor":"“从沉星炉裂缝渗出的暗影巨像。”"},{"id":"tok_dawn_candle","name":"初焰长明烛","faction":"royal","class":"royal","spell_school":"holy","rarity":"legendary","chapter":8,"type":"spell","cost":0,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_relic_lantern","spell":{"op":"destroy_void_spawns","target":"all_minions","value":1},"text":"消灭场上所有【无界虚空之子】！","flavor":"“三盏长明烛，只在最暗的一刻点亮。”"},{"id":"tok_ray_frost","name":"星穹冰霜射线","faction":"tide","class":"tide","spell_school":"frost","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":["freeze"],"token":true,"pool":"regional","archetype":"ch2_spell_blizzard","spell":{"op":"damage","target":"all_enemy_minions","value":1},"text":"对所有敌方随从造成1点伤害并冻结它们。","flavor":"“苏醒之瞳投下的第一束凝视。”"},{"id":"tok_ray_death","name":"星穹毁灭射线","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"destroy","target":"random_enemy_minion","value":1},"text":"随机消灭一名敌方随从。","flavor":"“目光落处，化作白烬。”"},{"id":"tok_ray_chaos","name":"星穹混乱射线","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_relic_mask","spell":{"op":"mind_control","target":"random_enemy_minion","value":1},"text":"随机获得一名敌方随从的控制权。","flavor":"“意志稍有动摇，便倒戈相向。”"},{"id":"tok_mirror_wisp","name":"梦境镜影","faction":"tide","class":"tide","tribe":"spore","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"pool":"regional","archetype":"ch4_spell_dreamfog","text":"","flavor":"“镜面里走出的半个自己。”"},{"id":"tok_the_coin","name":"双冠幸运币","faction":"bond","rarity":"common","type":"spell","spell_school":"arcane","cost":0,"token":true,"pool":"universal","chapter":1,"text":"仅在本回合中，获得一个法力水晶。","flavor":"后手者执币，以半步之机反夺先手。","spell":{"op":"gain_mana","target":"self_hero","value":1}},{"id":"starter_prince_oath","name":"初誓执剑 · 晨曦王子","faction":"royal","rarity":"legendary","type":"minion","tribe":"human","cost":4,"attack":3,"health":4,"keywords":["rush"],"pool":"universal","chapter":1,"text":"突袭。战吼：抽一张牌，并使你的英雄获得2点护甲。","flavor":"百日誓约的第一日，他尚未习惯身侧那道红莲剑影，却已学会先一步挡在风雪之前。","battlecry":{"op":"armor","target":"self_hero","value":2,"draw":1}},{"id":"starter_feine_spark","name":"红莲初绽 · 绯涅","faction":"bond","rarity":"legendary","type":"minion","tribe":"demon","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","chapter":1,"text":"战吼：对一个敌方随从造成2点伤害，并抽一张牌。","flavor":"别误会，我只是讨厌有人挡在马车前耽误吃晚饭。","battlecry":{"op":"damage","target":"enemy_minion","value":2,"draw":1}},{"id":"starter_cecilia_vanguard","name":"塞西莉亚 · 守誓先驱","faction":"royal","rarity":"epic","type":"minion","tribe":"human","cost":4,"attack":3,"health":5,"keywords":["taunt","divine_shield"],"pool":"universal","chapter":1,"text":"嘲讽，圣盾。","flavor":"白蔷薇盾阵从不后退半步——哪怕身后站着的是魔族公主。"},{"id":"starter_mirsha_scout","name":"弥珥莎 · 寻风斥候","faction":"frontier","rarity":"epic","type":"minion","tribe":"windhorn","cost":2,"attack":2,"health":2,"keywords":[],"pool":"universal","chapter":1,"text":"战吼：抽一张牌。","flavor":"前头三里路有埋伏，顺带一提，街角那家糖铺刚出炉！","battlecry":{"op":"draw","target":"self_hero","value":1}},{"id":"starter_star_chart","name":"双冠星图推演","faction":"bond","rarity":"common","type":"spell","spell_school":"arcane","cost":3,"pool":"universal","chapter":1,"text":"抽两张牌。","flavor":"灯下展开百日路线图，每一笔圈点都多一分胜算。","spell":{"op":"draw","target":"self_hero","value":2}},{"id":"starter_swift_riposte","name":"礼剑轻点","faction":"royal","rarity":"common","type":"spell","spell_school":"physical","cost":2,"pool":"universal","chapter":1,"text":"对一个角色造成2点伤害。抽一张牌。","flavor":"王室剑术的起手式：点到为止，顺手探明虚实。","spell":{"op":"damage","target":"any_character","value":2,"draw":1}},{"id":"ch1_arch_militia_captain","name":"黎痕民兵队长","type":"minion","faction":"royal","tribe":"human","rarity":"rare","chapter":1,"cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":2},"text":"战吼：召唤两名【王冠斥候】。","flavor":"“一个人守不住断桥，三个人就能把桥头钉成铁板。”"},{"id":"ch1_arch_rally_horn","name":"双冠集结号角","type":"spell","faction":"royal","spell_school":"oath","rarity":"epic","chapter":1,"cost":4,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2},"text":"使所有友方随从获得+2/+2。","flavor":"“号角吹响时，连乡间斥候也会挺起王室禁军的脊梁。”"},{"id":"ch2_arch_lucky_broker","name":"圣泉骰子掮客","type":"minion","faction":"frontier","tribe":"human","rarity":"rare","chapter":2,"cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"discover_from","target":"self_hero","value":1},"text":"战吼：从你的牌库中发现一张牌的复制。","flavor":"“牌桌上的好运从不靠祈祷，靠的是多留一张底牌。”"},{"id":"ch2_arch_frost_speaker","name":"格兰雪原霜语者","type":"minion","faction":"royal","tribe":"human","rarity":"epic","chapter":2,"cost":5,"attack":4,"health":5,"keywords":["freeze"],"battlecry":{"op":"freeze_all_enemies","target":"all_enemy_minions","draw":1},"text":"冻结。战吼：冻结所有敌方随从，抽一张牌。","flavor":"“只要风雪够大，再急的追兵也得在港外等到天亮。”"},{"id":"ch3_arch_grave_herald","name":"百骸唤魂号手","type":"minion","faction":"frontier","tribe":"undead","rarity":"epic","chapter":3,"cost":4,"attack":3,"health":4,"keywords":["reborn"],"deathrattle":{"op":"buff","target":"all_friendly_minions","attack":1,"health":2},"text":"复生。亡语：使所有友方随从获得+1/+2。","flavor":"“哪怕只剩最后一口气，残旗也绝不落地。”"},{"id":"ch3_arch_veteran_oath","name":"断旗老兵的遗嘱","type":"spell","faction":"royal","spell_school":"oath","rarity":"rare","chapter":3,"cost":2,"keywords":[],"spell":{"op":"grant_deathrattle","target":"friendly_minion","grant_effect":{"op":"draw","target":"self_hero","value":2}},"text":"使一个友方随从获得“亡语：抽两张牌”。","flavor":"“把我的勋章带回去，替我看看百日后的和平。”"},{"id":"ch4_arch_ember_zealot","name":"焚誓烈焰狂徒","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"rare","chapter":4,"cost":2,"attack":4,"health":3,"keywords":["rush"],"battlecry":{"op":"damage","target":"self_hero","value":3},"text":"突袭。战吼：对己方英雄造成3点伤害。","flavor":"“火山口最不缺的，就是拿命换先手的疯子。”"},{"id":"ch4_arch_bloodfire_cleaver","name":"赤渊焚骨斩手","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"epic","chapter":4,"cost":4,"attack":5,"health":3,"keywords":["rush","overkill"],"triggers":[{"subject":"friendly_hero","event":"damaged","effect":{"op":"buff","target":"self","attack":2,"health":1}}],"text":"突袭，超杀。每当我方英雄受到伤害，获得+2/+1。","flavor":"“流血越多，他的刀锋就烧得越亮。”"},{"id":"ch5_arch_velvet_duelist","name":"乌尔萨恩暗纱剑客","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"rare","chapter":5,"cost":3,"attack":3,"health":3,"keywords":["lifesteal"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"buff","target":"self","attack":1,"health":1}}],"text":"吸血。每当你施放一个法术，获得+1/+1。","flavor":"“黑夜诸城的礼剑，总是和暗影咒文一起出鞘。”"},{"id":"ch5_arch_blood_pact_siphon","name":"赤月血契虹吸","type":"spell","faction":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":5,"cost":4,"keywords":["lifesteal"],"spell":{"op":"damage","target":"enemy_minion","value":5,"draw":1},"text":"吸血。对一个敌方随从造成5点伤害，抽一张牌。","flavor":"“在乌尔萨恩，违约者的魔力永远归债主所有。”"},{"id":"ch6_arch_coral_sprout","name":"珊瑚潮汐育晶师","type":"minion","faction":"tide","tribe":"tidefolk","rarity":"rare","chapter":6,"cost":3,"attack":2,"health":4,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":1,"empty":true},"text":"战吼：获得一个空的法力水晶。","flavor":"“潮水涨得越快，深海巨兽苏醒得就越早。”"},{"id":"ch6_arch_tide_chorus","name":"雾礁潮灵合唱","type":"spell","faction":"tide","spell_school":"nature","rarity":"epic","chapter":6,"cost":5,"keywords":[],"spell":{"op":"summon","card_id":"ch1_wheat_chick","value":3,"armor":5},"text":"召唤三名随从并获得5点护甲。","flavor":"“海雾升起时，整片礁群都会替旅人挡下风浪。”"},{"id":"ch7_arch_star_scribe","name":"守望钟塔星纹书吏","type":"minion","faction":"tide","tribe":"elemental","rarity":"epic","chapter":7,"cost":3,"attack":2,"health":4,"spell_damage":1,"keywords":["spell_damage"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"buff_spell_damage","target":"self","value":1}}],"text":"法术伤害+1。每当你施放一个法术，该随从获得法术伤害+1。","flavor":"“被抹去的王国把整座星穹图书馆折进了这一枚钟摆里。”"},{"id":"ch7_arch_chrono_surge","name":"钟摆回溯脉冲","type":"spell","faction":"tide","spell_school":"arcane","rarity":"rare","chapter":7,"cost":2,"keywords":[],"spell":{"op":"damage","target":"any_character","value":2,"draw":1},"text":"对一个角色造成2点伤害，抽一张牌。","flavor":"“时间回拨半秒，足够让奥术飞弹穿透一切防线。”"},{"id":"ch8_arch_twincrown_colossus","name":"双冠圣殿誓火巨像","type":"minion","faction":"bond","tribe":"construct","rarity":"epic","chapter":8,"cost":8,"attack":7,"health":9,"keywords":["taunt","divine_shield"],"battlecry":{"op":"armor","target":"self_hero","value":6},"text":"嘲讽，圣盾。战吼：获得6点护甲。","flavor":"“以百日同行为基，以双冠誓火为铠。”"},{"id":"ch8_arch_hundredth_vow","name":"百日终章 · 同命齐鸣","type":"spell","faction":"bond","spell_school":"oath","rarity":"legendary","chapter":8,"cost":7,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":3,"health":3,"armor":5,"draw":2},"text":"使所有友方随从获得+3/+3，获得5点护甲并抽两张牌。","flavor":"“百日走完的那一刻，所有并肩而行的人都会回应你们的名字。”"},{"id":"init_prince_swarm","name":"晨曦执旗 · 集结号手","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":2},"text":"战吼：召唤两名1/1突袭【王冠斥候】。","flavor":"“只要王旗还在前线立着，散落的边境哨兵就会立刻拢成战阵。”","archetype":"低费铺场"},{"id":"init_prince_spell","name":"王室秘典 · 轻锋咏唱","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"spell_damage":1,"keywords":["spell_damage"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"draw","target":"self_hero","value":1}}],"text":"法术伤害+1。每当你施放一个法术，抽一张牌。","flavor":"“剑招与术式从来不分家，每一剑递出都是下一道咒文的起手。”","archetype":"低费法术"},{"id":"init_prince_draw","name":"边境星图 · 破晓参谋","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"战吼：抽两张牌。","flavor":"“行军百日，决定生死的往往不是兵力，而是比对手早半刻看清地图。”","archetype":"低费快速过牌"},{"id":"init_prince_burn","name":"白蔷薇破阵 · 断锋突刺","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":3,"attack":4,"health":2,"keywords":["charge"],"battlecry":{"op":"damage","target":"enemy_hero","value":2},"text":"冲锋。战吼：对敌方英雄造成2点伤害。","flavor":"“既然谈判桌上讨不到公道，那就把剑尖直接递到对面咽喉前。”","archetype":"低费直伤抢血"},{"id":"init_prince_late","name":"罗塞利亚王储 · 圣铠承冠","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":7,"attack":5,"health":5,"keywords":["taunt"],"battlecry":{"op":"prince_rally_cecilia"},"text":"嘲讽。战吼：召唤一个1/1并具有嘲讽的【塞西莉亚】，然后使己方所有随从获得+1/+1和一个随机未拥有的额外效果。","flavor":"“王冠不是戴来炫耀的，是用来替身后所有人顶住风暴的。”","archetype":"高费后期大核"},{"id":"init_feine_swarm","name":"赤渊号令 · 焰锋列阵","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"asmo_ember_blade","value":2},"text":"战吼：召唤两名1/2【赤黑礼剑侍】。","flavor":"“乌尔萨恩嫡女抬手之间，炎盟剑侍便已封死整条长街。”","archetype":"低费铺场"},{"id":"init_feine_spell","name":"红莲咏火 · 炎血织咒","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"damage","target":"random_enemy","value":2}}],"text":"每当你施放一个法术，随机对一个敌人造成2点伤害。","flavor":"“每一道燃起的火纹，都像她眼底未曾熄灭的战意。”","archetype":"低费法术"},{"id":"init_feine_draw","name":"阿斯摩德契约 · 血墨翻页","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":2,"attack":3,"health":2,"keywords":[],"battlecry":{"op":"discover_from","target":"self_hero","value":1,"draw":1,"self_damage":2},"text":"战吼：对己方英雄造成2点伤害，抽一张牌，并从牌库中发现一张牌的复制。","flavor":"“魔族的契约从不免费，但付得起代价的人永远多一张底牌。”","archetype":"低费快速过牌"},{"id":"init_feine_burn","name":"红莲三寸 · 绝影直刺","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":3,"attack":4,"health":3,"keywords":["rush","lifesteal"],"battlecry":{"op":"damage","target":"choose","value":3},"text":"突袭，吸血。战吼：对一个敌人造成3点伤害。","flavor":"“三寸寒锋不是警告，是她给对手留下的最后一步退路。”","archetype":"低费直伤抢血"},{"id":"init_feine_late","name":"乌尔萨恩嫡女 · 焚天红莲","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":7,"attack":7,"health":7,"keywords":["rush","lifesteal","cleave"],"battlecry":{"op":"feine_prince_nova"},"text":"突袭，吸血，横扫。战吼：如果场上（无论敌我）存在王子随从，则获得嘲讽。","flavor":"“当红莲彻底绽放时，整座战场都只剩下焦土与余烬。”","archetype":"高费后期大核"},{"id":"tok_cecilia_1_1","name":"塞西莉亚","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":1,"attack":1,"health":1,"keywords":["taunt"],"tribe":"human","token":true,"art":"cards/bond_cecilia_banner.webp","text":"嘲讽。","flavor":"殿下所指之处，便是白蔷薇的盾墙。"}];
  const BOSS_PRESETS = {"boss_ch1_heine":{"id":"boss_ch1_heine","category":"surface_boss","chapter":1,"location":"L009/L001","tier":"elite","enemy":{"name":"赫恩·瓦尔克","title":"第1章明面BOSS · 灰誓老账房","description":"被两族上层同时抛弃的前首席爆破参谋。开局在桥面布下2只0/2嘲讽混源爆炎桶，以冷静精密的爆破阵型与唯一传说《怀抱双雷的赫恩》考验两位王储。","portrait":"boss_ch1_heine","max_health":26,"hero_power":{"name":"点引信","cost":1,"special":"garr_pulse","desc":"对所有随从造成1点伤害（小心连环引爆爆炎桶！）。"},"start_board":["tok_bridge_barrel","tok_bridge_barrel"],"deck_recipe":{"factions":{"royal":0.35,"asmodeus":0.45,"frontier":0.2},"chapters":[1],"spell_ratio":0.25,"curve":{"1-2":0.45,"3-4":0.35,"5+":0.2},"rarity_weights":{"common":65,"rare":25,"epic":10,"legendary":0},"max_legendaries":1},"featured_cards":["leg_boom_heine","ch1_bomb_sapper","ch1_bomb_sapper","ch1_fuse_runner","ch1_fuse_runner","ch1_spell_powder_keg"]},"boss_rules":[{"type":"turn_armor","value":1}]},"hidden_ch1_pagle":{"id":"hidden_ch1_pagle","category":"hidden_boss","chapter":1,"location":"L004","tier":"elite","enemy":{"name":"镜湖老帕格·垂钓之神","title":"第1章隐藏BOSS · 静水空钩","description":"开局0手牌且回合初不抽牌，2费技能直接从完全随机洗好的3~5费纯随从牌库钓大鱼上场（跳过战吼）。","portrait":"hidden_ch1_pagle","max_health":32,"hero_power":{"name":"空钩垂钓","cost":2,"special":"summon_from_deck_no_bc","desc":"从随机洗好的牌库中直接召唤一名随从上场（不触发战吼）。"},"deck_recipe":{"factions":["all"],"spell_ratio":0,"curve":{"3":0.35,"4":0.4,"5":0.25},"rarity_weights":{"common":55,"rare":30,"epic":12,"legendary":3}},"featured_cards":["ch1_lake_carp","ch1_lake_carp","ch1_lake_turtle","ch1_lake_turtle"]},"boss_rules":[{"type":"no_draw_mode"}]},"boss_ch2_phantom":{"id":"boss_ch2_phantom","category":"surface_boss","chapter":2,"location":"L018","tier":"elite","enemy":{"name":"无姓市集传说怪盗","title":"第2章明面BOSS · 拂袖雅盗","description":"黑市无冕之王，擅长2费顺手牵羊窃取玩家牌库复制，配合低费潜行与快攻随从打节奏差。","portrait":"boss_ch2_phantom","max_health":30,"hero_power":{"name":"顺手牵羊","cost":2,"special":"steal_player_deck_card","desc":"从玩家牌库中随机偷取一张牌的复制置入手牌。"},"deck_recipe":{"factions":{"frontier":0.7,"royal":0.3},"chapters":[1,2],"spell_ratio":0.3,"curve":{"1-2":0.5,"3-4":0.35,"5+":0.15},"rarity_weights":{"common":50,"rare":30,"epic":15,"legendary":5}},"featured_cards":["front_nameless_phantom","ch2_vault_guard","ch2_vault_guard"]},"boss_rules":[{"type":"darkness_candles"}]},"hidden_ch2_frostqueen":{"id":"hidden_ch2_frostqueen","category":"hidden_boss","chapter":2,"location":"L012","tier":"boss","enemy":{"name":"北境霜后·冰封遗影","title":"第2章隐藏BOSS · 永冬古窖","description":"半血或第7回合拔出5/3霜之哀伤并召唤3名2/6被禁锢冰魂，冰魂全灭前霜后本体绝对免疫！","portrait":"hidden_ch2_frostqueen","max_health":40,"hero_power":{"name":"冰封秘宝","cost":2,"damage":1,"freeze":true,"lifesteal":true,"kill_summon_id":"tok_jaina_elemental","desc":"造成1点吸血冻结伤害；若消灭随从则召唤3/6水元素。"},"deck_recipe":{"factions":{"royal":0.5,"tide":0.5},"chapters":[2,6,7],"spell_ratio":0.35,"curve":{"1-2":0.25,"3-4":0.4,"5+":0.35},"min_legendaries":5},"featured_cards":["hero_jaina_frost","wep_frostmourne_glan","royal_amber_archmage"]},"boss_rules":[{"type":"lichking_phase7"}]},"hidden_ch2_roland":{"id":"hidden_ch2_roland","category":"hidden_boss","chapter":2,"location":"L016","tier":"boss","enemy":{"name":"圣泉大庄家·罗兰","title":"第2章隐藏BOSS · 黄金宝库","description":"开局场上摆满3座0/8黄金宝箱（砸破可得传说珍宝）；但每少1座宝箱，罗兰每回合初都会对全场敌人多喷1点怒火！","portrait":"hidden_ch2_roland","max_health":38,"hero_power":{"name":"豪客加注","cost":2,"special":"buff_random_shield","desc":"随机使一名友方随从获得+2/+2并赋予圣盾。"},"start_board":["tok_golden_chest","tok_golden_chest","tok_golden_chest"],"deck_recipe":{"factions":["all"],"spell_ratio":0.25,"curve":{"1-2":0.3,"3-4":0.4,"5+":0.3},"min_legendaries":5},"featured_cards":["ch2_casino_tycoon","leg_marin_manager","ch2_vault_guard","ch2_vault_guard","leg_gorgonzormu_cheese"]},"boss_rules":[{"type":"vustrasz_chests"}]},"boss_ch3_hawks":{"id":"boss_ch3_hawks","category":"surface_boss","chapter":3,"location":"L027","tier":"elite","enemy":{"name":"主战派双面特使团","title":"第3章明面BOSS · 无主墓园","description":"人魔两族鹰派暗中勾结的精锐处决小队，半血触发全军狂怒。","portrait":"boss_ch3_hawks","max_health":34,"hero_power":{"name":"绝境督战","cost":2,"special":"buff_friendly_rush","desc":"随机使一名友方随从+2攻并获得突袭。"},"deck_recipe":{"factions":{"royal":0.5,"asmodeus":0.5},"chapters":[3],"spell_ratio":0.25,"curve":{"1-2":0.35,"3-4":0.4,"5+":0.25}},"featured_cards":["ch3_cecilia_young","leg_eliza_goreblade","ch3_trench_sentry","ch3_trench_sentry"]},"boss_rules":[{"type":"low_health_buff","threshold":17,"attack":2,"health":1}]},"hidden_ch3_ossuary":{"id":"hidden_ch3_ossuary","category":"hidden_boss","chapter":3,"location":"L019","tier":"boss","enemy":{"name":"百骸古神·沉眠骸潮","title":"第3章隐藏BOSS · 亡者回响","description":"双方每回合首个阵亡随从自动获得复生！古神还能2费主动触发友方亡语。","portrait":"hidden_ch3_ossuary","max_health":42,"hero_power":{"name":"亡者回响","cost":2,"special":"trigger_friendly_dr","desc":"随机触发一名友方随从的亡语效果。"},"deck_recipe":{"factions":{"frontier":0.5,"asmodeus":0.3,"royal":0.2},"chapters":[3],"spell_ratio":0.22,"curve":{"1-2":0.3,"3-4":0.45,"5+":0.25},"min_legendaries":5},"featured_cards":["front_bone_ferryman","leg_reska_pitboss","ch3_trench_sentry","ch3_trench_sentry","ch3_war_bard"]},"boss_rules":[{"type":"xatma_first_reborn"},{"type":"baron_double_dr"}]},"boss_ch4_warden":{"id":"boss_ch4_warden","category":"surface_boss","chapter":4,"location":"L036","tier":"boss","enemy":{"name":"千锁关铁狱典狱长","title":"第4章明面BOSS · 千锁大阵","description":"100%纯血魔境铁卫，手持4费铁锁斩决专克单核大怪，必须铺场破阵！","portrait":"boss_ch4_warden","max_health":36,"hero_power":{"name":"铁锁斩决","cost":4,"special":"destroy_enemy_minion","desc":"直接消灭敌方身材最大的随从。"},"deck_recipe":{"factions":["asmodeus"],"chapters":[4],"spell_ratio":0.28,"curve":{"1-2":0.3,"3-4":0.4,"5+":0.3},"min_legendaries":5},"featured_cards":["ch4_lock_chain","ch4_lock_chain","leg_wep_skull","leg_thaurissan_forger"]},"boss_rules":[{"type":"turn_armor","value":2}]},"hidden_ch4_emeralddragon":{"id":"hidden_ch4_emeralddragon","category":"hidden_boss","chapter":4,"location":"L033","tier":"boss","enemy":{"name":"枕云织梦的翡翠古龙","title":"第4章隐藏BOSS · 梦境魔镜","description":"每当你打出一张随从，古龙立刻在自己场上复制一个1/1同名镜像，同时不断赐予梦境牌！","portrait":"hidden_ch4_emeralddragon","max_health":44,"hero_power":{"name":"梦境赐礼","cost":2,"special":"give_dream_card","desc":"将一张随机梦境牌置入敌方手牌。"},"deck_recipe":{"factions":{"tide":0.5,"asmodeus":0.3,"frontier":0.2},"chapters":[4,6],"spell_ratio":0.3,"curve":{"1-2":0.25,"3-4":0.35,"5+":0.4},"min_legendaries":6},"featured_cards":["ch4_dream_moth","ch4_dream_moth","ch4_dream_lord","leg_fye_sunset"]},"boss_rules":[{"type":"magic_mirror"}]},"boss_ch5_archduke":{"id":"boss_ch5_archduke","category":"surface_boss","chapter":5,"location":"L045","tier":"boss","enemy":{"name":"血统派大公长老团","title":"第5章明面BOSS · 熔火戒律","description":"100%纯血乌尔萨恩炎魔贵族！若你回合结束留有未用法力，将受到3点烈焰灼烧惩戒！","portrait":"boss_ch5_archduke","max_health":38,"hero_power":{"name":"血月汲取","cost":2,"damage":2,"lifesteal":true,"desc":"造成2点吸血伤害。"},"deck_recipe":{"factions":["asmodeus"],"chapters":[5],"spell_ratio":0.32,"curve":{"1-2":0.28,"3-4":0.38,"5+":0.34},"min_legendaries":5},"featured_cards":["leg_vona_countess","leg_symphony_sins","ch5_spell_crimson_nova"]},"boss_rules":[{"type":"geddon_mana_burn"}]},"hidden_ch5_moyu":{"id":"hidden_ch5_moyu","category":"hidden_boss","chapter":5,"location":"L042","tier":"boss","enemy":{"name":"无声塔大馆长·墨语","title":"第5章隐藏BOSS · 禁书静默","description":"强制静默馆规使玩家所有法术消耗+1，2费技能每回合焚毁玩家牌库顶1张牌！","portrait":"hidden_ch5_moyu","max_health":42,"hero_power":{"name":"删史焚卷","cost":2,"special":"burn_player_deck","desc":"直接摧毁玩家牌库顶的1张牌。"},"deck_recipe":{"factions":{"royal":0.4,"asmodeus":0.4,"tide":0.2},"chapters":[5,7],"spell_ratio":0.42,"curve":{"1-2":0.25,"3-4":0.45,"5+":0.3},"min_legendaries":5},"featured_cards":["ch5_silence_bell","ch5_silence_bell","wep_aluneth_amber","leg_theotar_duke"]},"boss_rules":[{"type":"loatheb_spores"},{"type":"hagatha_spell_echo"}]},"hidden_ch6_slimeking":{"id":"hidden_ch6_slimeking","category":"hidden_boss","chapter":6,"location":"L052","tier":"boss","enemy":{"name":"馋嘴的深渊大史莱姆","title":"第6章隐藏BOSS · 果酒海啸","description":"100%纯潮汐史莱姆王！每回合首次出怪自动分裂1/1镜像，2费技能掀起复生史莱姆海啸。","portrait":"hidden_ch6_slimeking","max_health":42,"hero_power":{"name":"果酒海啸","cost":2,"summon_card_id":"ch6_mini_slime","summon_count":2,"desc":"召唤两只1/1复生小史莱姆。"},"deck_recipe":{"factions":["tide"],"chapters":[6],"spell_ratio":0.25,"curve":{"1-2":0.35,"3-4":0.4,"5+":0.25},"min_legendaries":5},"featured_cards":["ch6_wine_slime","ch6_wine_slime","ch6_slime_splitter","ch6_spell_slime_wave","hero_tide_empress"]},"boss_rules":[{"type":"khadgar_double_summon"}]},"boss_ch7_clocktitan":{"id":"boss_ch7_clocktitan","category":"surface_boss","chapter":7,"location":"L062","tier":"boss","enemy":{"name":"维拉希尔星钟巨神","title":"第7章明面BOSS · 钟塔象棋","description":"古国终极青铜构装体，回合末按存活随从数量自动齐射炮火！","portrait":"boss_ch7_clocktitan","max_health":45,"hero_power":{"name":"发条增援","cost":2,"summon_card_id":"ch7_clockwork_pawn","desc":"召唤一名2/2嘲讽【维拉希尔发条卫】。"},"deck_recipe":{"factions":{"tide":0.6,"royal":0.4},"chapters":[7],"spell_ratio":0.28,"curve":{"1-2":0.3,"3-4":0.4,"5+":0.3},"min_legendaries":5},"featured_cards":["ch7_clockwork_pawn","ch7_clockwork_pawn","tide_flagless_bell","leg_shaffar_star"]},"boss_rules":[{"type":"chess_auto_fire"}]},"hidden_ch7_marshal":{"id":"hidden_ch7_marshal","category":"hidden_boss","chapter":7,"location":"L060","tier":"boss","enemy":{"name":"无旗七日大元帅","title":"第7章隐藏BOSS · 百年试剑","description":"人魔共同国无名统帅，每回合叠甲并自动转化为英雄攻击力，以不退战旗鼓舞全军。","portrait":"hidden_ch7_marshal","max_health":48,"hero_power":{"name":"背靠背死守","cost":2,"special":"buff_all_friendly","desc":"使所有友方随从获得+1/+1。"},"deck_recipe":{"factions":{"royal":0.5,"asmodeus":0.5},"chapters":[3,7],"spell_ratio":0.22,"curve":{"1-2":0.25,"3-4":0.4,"5+":0.35},"min_legendaries":6},"featured_cards":["leg_odin_prime","bond_cecilia_banner","ch7_flagless_captain","leg_astalor_1"]},"boss_rules":[{"type":"odin_boss_aura"}]},"boss_ch8_adrian":{"id":"boss_ch8_adrian","category":"surface_boss","chapter":8,"location":"L067","tier":"boss","enemy":{"name":"人王·阿德里安","title":"第8章明面BOSS · 王权制衡","description":"100%纯血罗塞利亚王室精锐，2费王权制衡叠甲并压制敌方主力攻击力为1。","portrait":"boss_ch8_adrian","max_health":50,"hero_power":{"name":"王权制衡","cost":2,"armor":3,"special":"humility_random_enemy","desc":"获得3点护甲，并将敌方攻击力最高的随从攻击力降为1。"},"deck_recipe":{"factions":["royal"],"spell_ratio":0.28,"curve":{"1-2":0.22,"3-4":0.36,"5-6":0.24,"7+":0.18},"min_legendaries":7},"featured_cards":["ch8_adrian_king","royal_adrian_seal","leg_zilliax_deluxe","leg_odin_prime","leg_astalor_1"]},"boss_rules":[{"type":"turn_armor","value":2}]},"boss_ch8_hesar":{"id":"boss_ch8_hesar","category":"surface_boss","chapter":8,"location":"L068","tier":"boss","enemy":{"name":"魔王·赫萨尔","title":"第8章明面BOSS · 初焰试炼","description":"100%纯血乌尔萨恩魔族王庭，回合末手牌压费，2费初焰焚世随机轰炸4点烈焰伤害！","portrait":"boss_ch8_hesar","max_health":55,"hero_power":{"name":"初焰焚世","cost":2,"special":"ragnaros_4","desc":"随机对一个敌方角色造成4点火焰伤害。"},"deck_recipe":{"factions":["asmodeus"],"spell_ratio":0.3,"curve":{"1-2":0.2,"3-4":0.35,"5-6":0.25,"7+":0.2},"min_legendaries":8},"featured_cards":["ch8_demon_emperor","leg_kiljaeden_portal","asmo_hesar_decree","leg_fyrakk_blaze","leg_thaurissan_forger"]},"boss_rules":[{"type":"emperor_cost_cut"}]},"hidden_ch8_stareye":{"id":"hidden_ch8_stareye","category":"hidden_boss","chapter":8,"location":"L065","tier":"boss","enemy":{"name":"沉星炉底的苏醒之瞳","title":"真·终极隐藏BOSS · 无界古神","description":"开局赠予玩家3张0费【初焰长明烛】驱散5/5虚空之子！古神每回合末还会汲取【星穹射线】压制场面。","portrait":"hidden_ch8_stareye","max_health":65,"hero_power":{"name":"无界唤子","cost":2,"summon_card_id":"tok_void_spawn","desc":"召唤一名5/5的【无界虚空之子】。"},"give_player_cards":["tok_dawn_candle","tok_dawn_candle","tok_dawn_candle"],"deck_recipe":{"factions":["all"],"spell_ratio":0.34,"curve":{"1-2":0.2,"3-4":0.32,"5-6":0.26,"7+":0.22},"min_legendaries":10},"featured_cards":["leg_ceaseless_expanse","leg_wheel_death","leg_helya_plague","ch8_star_acolyte","ch8_star_acolyte","bond_yogg_miracle"]},"boss_rules":[{"type":"xol_beams"},{"type":"plague_lord_curse"}]},"elite_royal_vanguard":{"id":"elite_royal_vanguard","category":"elite_template","chapter":1,"tier":"elite","enemy":{"name":"王冠重装先锋队","title":"精锐模板 · 叠甲铁壁","description":"纯血人族重盾方阵。","max_health":28,"deck_recipe":{"factions":["royal"],"spell_ratio":0.22},"featured_cards":["royal_pike_line","royal_vow_aegis","royal_snow_warden"]},"boss_rules":[{"type":"turn_armor","value":1}]},"elite_asmodeus_pyromancer":{"id":"elite_asmodeus_pyromancer","category":"elite_template","chapter":4,"tier":"elite","enemy":{"name":"炎盟爆炎死士团","title":"精锐模板 · 烈焰压制","description":"纯血魔族爆炎精锐。","max_health":26,"deck_recipe":{"factions":["asmodeus"],"spell_ratio":0.34},"featured_cards":["asmo_flame_bolt","asmo_ember_blade","asmo_sky_raider"]},"boss_rules":[{"type":"turn_damage","value":1}]},"elite_tide_frostcaller":{"id":"elite_tide_frostcaller","category":"elite_template","chapter":6,"tier":"elite","enemy":{"name":"潮汐霜潮祭司团","title":"精锐模板 · 孢子控场","description":"纯血潮汐控场精锐。","max_health":30,"deck_recipe":{"factions":["tide"],"spell_ratio":0.35},"featured_cards":["tide_bluewheat_harvest","ch6_slime_splitter","ch6_tide_oracle"]},"boss_rules":[{"type":"loatheb_spores"}]},"elite_shadow_assassins":{"id":"elite_shadow_assassins","category":"elite_template","chapter":5,"tier":"elite","enemy":{"name":"暗巷双影刺客组","title":"精锐模板 · 潜行暗袭","description":"边境与夜市混血刺客。","max_health":26,"deck_recipe":{"factions":{"frontier":0.6,"asmodeus":0.4},"spell_ratio":0.28},"featured_cards":["front_nameless_phantom","ch5_twin_warden"]},"boss_rules":[{"type":"darkness_candles"}]},"elite_undead_cultists":{"id":"elite_undead_cultists","category":"elite_template","chapter":3,"tier":"elite","enemy":{"name":"百骸原亡语死灵营","title":"精锐模板 · 双倍亡语","description":"操纵战地遗骸的亡语教团。","max_health":28,"deck_recipe":{"factions":{"frontier":0.6,"royal":0.4},"chapters":[3],"spell_ratio":0.22},"featured_cards":["ch3_trench_sentry","ch3_spell_bone_call","ch3_war_bard"]},"boss_rules":[{"type":"baron_double_dr"}]},"elite_volcano_berserkers":{"id":"elite_volcano_berserkers","category":"elite_template","chapter":4,"tier":"elite","enemy":{"name":"赤渊熔炉狂战营","title":"精锐模板 · 残血狂怒","description":"越战越勇的纯血火山狂战士。","max_health":30,"deck_recipe":{"factions":["asmodeus"],"chapters":[4],"spell_ratio":0.2},"featured_cards":["asmo_contract_arbiter","asmo_inverted_windlord"]},"boss_rules":[{"type":"low_health_buff","threshold":15,"attack":2,"health":1}]},"elite_casino_highrollers":{"id":"elite_casino_highrollers","category":"elite_template","chapter":2,"tier":"elite","enemy":{"name":"圣泉豪客护卫队","title":"精锐模板 · 劫宝圣盾","description":"全大陆游侠混编的赌城保镖。","max_health":28,"deck_recipe":{"factions":["all"],"chapters":[2],"spell_ratio":0.25},"featured_cards":["ch2_vault_guard","leg_gorgonzormu_cheese"]},"boss_rules":[{"type":"togwaggle_treasure"}]},"elite_flagless_raiders":{"id":"elite_flagless_raiders","category":"elite_template","chapter":7,"tier":"elite","enemy":{"name":"无旗荒原游击队","title":"精锐模板 · 阵线齐射","description":"人魔混编荒原游击队。","max_health":28,"deck_recipe":{"factions":{"royal":0.5,"asmodeus":0.5},"spell_ratio":0.24},"featured_cards":["ch7_flagless_captain","ch7_clockwork_pawn","ch1_spell_swarm_militia"]},"boss_rules":[{"type":"chess_auto_fire"}]}};
  globalThis.LRBossPresets = BOSS_PRESETS;
  const Engine = globalThis.LRHearthEngine;
  const FX = globalThis.LRHearthFX || {};
  const SFX = FX.SFX || { isEnabled: () => false, toggle: () => false, hover(){}, pickup(){}, endTurnFlip(){}, heroPower(){}, death(){}, propCrystal(){}, propAnvil(){}, draw(){}, summon(){}, spell(){}, hit(){}, shieldBreak(){}, heal(){}, armor(){}, turn(){}, victory(){}, defeat(){} };
  const FACTION_ART = FX.FACTION_ART || {};
  const HERO_ART = FX.HERO_ART || {};
  const MVU = globalThis.LRMVU;

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('error', e => {
      root.innerHTML = '<section class="lrh-boot-box"><h3>牌局脚本异常</h3><p>' + String(e.message || '未知错误') + '</p></section>';
    });
  }

  if (!Engine) {
    root.innerHTML = '<section class="lrh-boot-box"><h3>牌局引擎未就绪</h3><p>未能加载战斗核心模块，请重新导入角色卡。</p></section>';
    return;
  }

  const FACTION_LABEL = { royal: '王冠', asmodeus: '炎盟', tide: '潮汐', frontier: '行旅', bond: '誓约' };
  const RARITY_LABEL = { common: '普通', rare: '稀有', epic: '史诗', legendary: '传说' };
  const KW_LABEL = Engine.KEYWORD_LABELS || {};
  const KW_DESC = Engine.KEYWORD_DESCS || {};
  const TRIBE_LABEL = Engine.TRIBE_LABELS || {};
  const SCHOOL_LABEL = Engine.SPELL_SCHOOL_LABELS || {};
  const BOSS_RULE_REG = Engine.BOSS_RULE_REGISTRY || {};
  const RULE_TEXT = r => {
    if (!r) return '';
    if (r.type === 'turn_damage') return '每回合造成' + (r.value || 1) + '伤';
    if (r.type === 'turn_armor') return '每回合+' + (r.value || 1) + '护甲';
    if (r.type === 'turn_summon') return '每回合召援军';
    if (r.type === 'low_health_buff') return '残血全体+' + (r.attack || 1) + '/+' + (r.health || 1);
    const def = BOSS_RULE_REG[r.type];
    return def ? `${def.name}：${def.desc}` : '首领战技';
  };

  let game = null;
  let selected = null;
  let mulliganSwaps = new Set();
  let busy = false;
  let sentContinue = false;
  let toastTimer = null;
  let newlySummonedUids = new Set();
  let newlyDrawnIdx = -1;
  let canvasFx = null;

  const AMP = String.fromCharCode(38);
  const escMap = { '&': AMP + 'amp;', '<': AMP + 'lt;', '>': AMP + 'gt;', '"': AMP + 'quot;', "'": AMP + '#39;' };
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => escMap[c]);
  const fmtCardText = v => esc(v || '').replace(/战吼|亡语|嘲讽|圣盾|突袭|冲锋|吸血|剧毒|风怒|潜行|复生|扰魔|冻结|发现|回响|抉择|超杀|法术伤害|对战开始时|回合结束时|回合开始时/g, m => '<b>' + m + '</b>');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const ASSET_VER = 'mybazubh';
  let artBaseUrl = '';
  let currentChapter = 1;
  let userAvatarUrl = '';
  const WEATHER_LIST = [
    { key: 'sunny', label: '晴光' },
    { key: 'petals', label: '落樱' },
    { key: 'fireflies', label: '萤火' },
    { key: 'rain', label: '微雨' },
    { key: 'storm', label: '雷暴' },
    { key: 'snow', label: '风雪' },
    { key: 'sandstorm', label: '沙暴' },
    { key: 'spores', label: '月菌' },
    { key: 'embers', label: '余烬' },
    { key: 'aurora', label: '极光' }
  ];
  const CHAPTER_WEATHER = ['petals', 'fireflies', 'rain', 'spores', 'embers', 'spores', 'aurora', 'aurora'];
  let currentWeather = 'petals';
  let currentBoardVariant = 0; // 0 = AAA Collector Tabletop, 1..9 = Regional Boards
  let showManual = false;
  let manualTab = 'flow';

  function manualModalHtml() {
    const tabs = [
      ['flow', '一、流程与结算顺序'],
      ['combat', '二、伤害与随从交战'],
      ['keywords', '三、关键词与易错避坑'],
      ['advanced', '四、进阶机制与操作']
    ];
    let body = '';
    if (manualTab === 'flow') {
      body = `
        <h4>1. 开局流程</h4>
        <ul>
          <li><b>抛硬币决先后手：</b>开战时随机抛硬币。<b>先手</b>起手抽 3 张牌；<b>后手</b>起手抽 4 张牌并额外获得 1 张 0 费【幸运币】（本回合临时 +1 法力水晶）。</li>
          <li><b>起手调度（换牌）：</b>点击不想留的高费牌标记替换，确认后将它们洗回牌库并重抽等量新牌。双方牌库均在开局时完全随机洗牌。</li>
        </ul>
        <h4>2. 回合循环</h4>
        <ul>
          <li><b>回合开始：</b>最大法力水晶 +1（常规上限 10 颗，部分特殊英雄牌/法术可突破至 20 颗）并补满当前法力 → 自动抽 1 张牌 → 触发所有「回合开始时」效果。</li>
          <li><b>主阶段行动（无顺序限制）：</b>只要法力足够、条件满足，你可以任意顺序打出随从/法术/武器/英雄牌、指挥随从攻击、使用英雄技能「二人合击」或装备武器攻击。</li>
          <li><b>回合结束：</b>点击右侧「结束回合」→ 触发所有「回合结束时」效果 → 轮到对手行动。当本回合已无任何可操作项时，结束回合按钮会亮起绿光提示。</li>
        </ul>
        <h4>3. 关键结算顺序</h4>
        <ul>
          <li><b>打出随从时：</b>先扣除法力 → 随从落地进场（此时已在场上，可被自身或连锁光环计数）→ 触发<b>战吼</b> → 触发「每当你召唤/使用随从」等在场连锁 → 统一进行死亡判定并触发<b>亡语</b>。</li>
          <li><b>施放法术时：</b>先计算在场<b>法术伤害 +N</b> 加成 → 结算伤害/治疗/召唤等主效果 → 触发「每当你施放法术」效果 → 统一进行死亡判定与亡语结算。</li>
          <li><b>手牌与场面上限：</b>手牌最多 <b>10 张</b>（满手再抽会爆牌销毁）；双方战场各自最多容纳 <b>7 个随从</b>（满场无法再下随从或召唤衍生体）。</li>
        </ul>`;
    } else if (manualTab === 'combat') {
      body = `
        <h4>1. 随从对撞（双向反击！）</h4>
        <ul>
          <li>当你的随从攻击敌方随从时，<b>双方会同时对彼此造成等同于各自攻击力的伤害</b>。例如：你的 3/4 撞向敌方 2/3，敌方 2/3 受到 3 点伤害阵亡，而你的 3/4 也会受到 2 点反击伤害变为 3/2。</li>
          <li><b>召唤失调：</b>刚入场的随从当回合默认无法攻击（除非带有<b>突袭</b>或<b>冲锋</b>）。下个回合开始后即可自由攻击。</li>
          <li><b>攻击敌方英雄：</b>随从直接打脸时，敌方英雄通常<b>不会反击</b>（仅当敌方在自己回合用武器主动砍你时才会反击）。</li>
        </ul>
        <h4>2. 护甲、治疗、过量治疗与疲劳</h4>
        <ul>
          <li><b>护甲优先抵伤：</b>受到伤害时优先扣除蓝色护甲，护甲扣完后才扣红色生命值；护甲没有上限。</li>
          <li><b>治疗与过量治疗：</b>普通治疗无法使生命值超过上限；若治疗量溢出，则只会补满上限，并触发带有「过量治疗」词条的额外特效。</li>
          <li><b>疲劳伤害：</b>牌库抽空后，每次需要抽牌都会改为对英雄造成递增的疲劳伤害（第 1 次 1 点、第 2 次 2 点、第 3 次 3 点……无视随从直接扣甲/扣血）。</li>
        </ul>
        <h4>3. 武器与英雄攻击</h4>
        <ul>
          <li>装备武器后，点击我方英雄头像即可选择敌方随从或敌方英雄发起攻击；每次攻击消耗 <b>1 点耐久度</b>，耐久归零武器碎裂（若武器带亡语则立即触发）。</li>
          <li>用武器砍敌方随从时，我方英雄<b>同样会承受该随从攻击力的反击伤害</b>！</li>
        </ul>
        <div class="hs-manual-tip"><b>骷髅头斩杀提示：</b>当你选定随从、武器、伤害法术或英雄技能准备指向敌方目标时，如果本次伤害足以直接击杀该目标，鼠标悬停其上会自动显示骷髅头标记！</div>`;
    } else if (manualTab === 'keywords') {
      body = `
        <div class="hs-manual-kw-grid">
          <div class="hs-manual-kw"><strong>🩸 吸血（Lifesteal）</strong>造成伤害时，为<b>己方英雄</b>恢复等量生命值（注意：不是给随从自己回血！）。携带吸血的随从，无论是普攻、反击，还是<b>战吼/特效造成的伤害</b>，全部都能触发吸血！</div>
          <div class="hs-manual-kw"><strong>✨ 扰魔 / 魔免（Elusive）</strong>无法成为<b>法术与英雄技能</b>的指向目标。<b>重要误区：</b>魔免≠免疫法术！它依然会被范围法术（AOE）、随机伤害，以及<b>随从战吼</b>选中或命中。</div>
          <div class="hs-manual-kw"><strong>🛡 嘲讽（Taunt）</strong>带有厚银盾框。敌方随从与英雄必须先消灭所有嘲讽随从，才能攻击其后的其他随从或英雄（法术与英雄技能不受嘲讽阻挡）。</div>
          <div class="hs-manual-kw"><strong>🔰 圣盾（Divine Shield）</strong>抵挡并免疫所受到的<b>第一次任意数值伤害</b>后破盾。破盾时实际伤害为 0，因此不会触发对方的剧毒即死或吸血。</div>
          <div class="hs-manual-kw"><strong>⚡ 突袭（Rush） vs 冲锋（Charge）</strong><b>突袭</b>入场当回合只能攻击敌方随从（次回合起可打脸）；<b>冲锋</b>入场当回合即可直接打随从或打敌方英雄。</div>
          <div class="hs-manual-kw"><strong>🌪 顺劈 / 横扫（Cleave）</strong>攻击敌方随从时，同时对目标左右相邻的敌方随从造成等同于自身攻击力的伤害（被波及的相邻随从不会反击）。</div>
          <div class="hs-manual-kw"><strong>☠ 剧毒（Poisonous）</strong>对任意随从造成至少 1 点实际伤害即可直接将其消灭（对英雄无效；若被圣盾挡住则不触发）。</div>
          <div class="hs-manual-kw"><strong>🌀 风怒（Windfury）</strong>每回合可以攻击 <b>2 次</b>。</div>
          <div class="hs-manual-kw"><strong>🌑 潜行（Stealth）</strong>入场后无法被敌方攻击或指向选中（仍会吃 AOE），直到该随从主动攻击或造成伤害后现身。</div>
          <div class="hs-manual-kw"><strong>♻ 复生（Reborn）</strong>首次死亡后立即以 <b>1 点生命值</b>原地复活，并失去复生效果。</div>
          <div class="hs-manual-kw"><strong>🔮 法术伤害 +N</strong>该随从在场期间，你的所有伤害/治疗法术效果数值额外 +N（多个法强随从可叠加）。</div>
          <div class="hs-manual-kw"><strong>❄ 冻结（Freeze）</strong>被冻结的角色将跳过下一次本可发起攻击的机会。</div>
          <div class="hs-manual-kw"><strong>📣 战吼 / 💀 亡语</strong><b>战吼</b>仅在从手牌主动打出时触发（直接从牌库/法术召唤不触发）；<b>亡语</b>在随从死亡或武器碎裂时触发。</div>
          <div class="hs-manual-kw"><strong>🔇 沉默 / 失去效果</strong><b>沉默</b>会清除目标所有增益、关键词与特效文本；「失去一个额外效果」则会随机剥离目标的一项关键词（如嘲讽、圣盾、吸血等）。</div>
        </div>`;
    } else {
      body = `
        <h4>1. 二人合击（英雄技能）</h4>
        <ul>
          <li>英雄头像右侧的圆形技能按钮即为「二人合击」，每回合可使用 1 次；它会随着你和绯涅的<b>关系阶段</b>自动升级（Lv.1 → Lv.5），威力与附带护甲/过牌逐步增强。</li>
          <li>打出<b>英雄牌</b>时，你的英雄会立即获得护甲并替换为该英雄牌专属的新英雄技能。</li>
        </ul>
        <h4>2. 场内状态与增益查看</h4>
        <ul>
          <li><b>数字颜色含义：</b>随从攻血显示为<b>绿色</b>表示受到过正面 Buff，显示为<b>红色</b>表示当前已受伤。</li>
          <li><b>鼠标悬停 / 长按：</b>悬停任意手牌或场上随从即可放大查看完整效果与当前身上叠加的全部 Buff 来源清单。</li>
          <li><b>左侧行动记录：</b>实时记录敌我双方每一步出牌、战吼、攻击与伤害细节，鼠标移上去可展开详情。</li>
        </ul>
        <h4>3. 棋盘互动与战后复盘</h4>
        <ul>
          <li><b>Q 版绯涅小人：</b>轻点可切换互动表情（随好感度解锁更多差分），按住可自由拖动到棋盘任意角落。</li>
          <li><b>顶部快捷栏：</b>可随时切换各地棋盘桌面、天气生态特效（落樱/风雪/微雨/余烬/极光等）、BGM 曲目与全屏视图。</li>
          <li><b>战后查看敌方构筑：</b>无论胜负，结算面板都提供「查看敌方构筑（30张）」按钮，方便你复盘对手卡组与 BOSS 机制。</li>
        </ul>`;
    }
    return `<div class="hs-manual-overlay" data-manual-backdrop>
      <section class="hs-manual-modal" role="dialog" aria-label="战斗教学手册">
        <header class="hs-manual-head">
          <h3>📖 誓火战术棋盘 · 完整教学手册</h3>
          <button type="button" class="hs-manual-close" data-close-manual title="关闭手册">✕</button>
        </header>
        <nav class="hs-manual-tabs">
          ${tabs.map(([k, lbl]) => `<button type="button" class="hs-manual-tab${manualTab === k ? ' is-active' : ''}" data-manual-tab="${k}">${lbl}</button>`).join('')}
        </nav>
        <div class="hs-manual-body">${body}</div>
      </section>
    </div>`;
  }
  function maxBoardsForChapter(ch) { return (ch >= 1 && ch <= 6) ? 9 : 8; }

  function detectUserAvatarUrl() {
    try {
      const wins = [globalThis, typeof parent !== 'undefined' ? parent : null, typeof top !== 'undefined' ? top : null].filter(Boolean);
      for (const w of wins) {
        try {
          const ctx = w.SillyTavern && typeof w.SillyTavern.getContext === 'function' ? w.SillyTavern.getContext() : null;
          if (ctx && ctx.user_avatar && !/user-default\.png$/i.test(String(ctx.user_avatar).trim())) {
            return /^https?:\/\/|^\//.test(ctx.user_avatar) ? ctx.user_avatar : ('/User Avatars/' + encodeURIComponent(ctx.user_avatar));
          }
          const img = w.document && w.document.querySelector('#user_avatar_block .avatar.selected img, .mes[is_user="true"] .avatar img');
          const src = img && img.getAttribute('src');
          if (src && !/user-default\.png/i.test(src)) return src;
        } catch (_e) {}
      }
    } catch (_e) {}
    return '';
  }

  function inferSpellArtKey(card) {
    const sp = (card && card.spell) || {};
    const op = String(sp.op || '');
    const tgt = String(sp.target || '');
    const fac = String((card && card.faction) || '');
    const kws = (card && card.keywords) || [];
    const txt = String((card && card.name) || '') + ' ' + String((card && card.text) || '');
    const isAoe = tgt === 'all_enemies' || tgt === 'all_enemy_minions' || tgt === 'all_characters' || tgt === 'all_minions';
    const sc = String((card && card.spell_school) || '');
    if (sc === 'frost') return isAoe ? 'frost_blizzard' : (op === 'armor' ? 'frost_shield' : 'frost_lance');
    if (sc === 'holy') return op === 'heal' ? 'holy_heal' : (op === 'armor' ? 'holy_aegis' : 'holy_smite');
    if (sc === 'fire' || sc === 'fel') return isAoe ? 'fire_nova' : (/剑|刃|斩/.test(txt) ? 'fire_blade' : 'fire_bolt');
    if (sc === 'shadow') return op === 'mind_control' ? 'shadow_mind' : (op === 'symphony_of_sins' ? 'shadow_symphony' : (/疫病/.test(txt) ? 'shadow_plague' : 'shadow_destroy'));
    if (sc === 'arcane') return op === 'silence' ? 'arcane_silence' : ((op === 'extra_turn' || op === 'wheel_of_death') ? 'arcane_time' : 'arcane_draw');
    if (sc === 'nature') return (op === 'gain_mana' || op === 'gain_max_mana') ? 'tide_mana' : (op === 'summon' ? 'tide_bloom' : 'tide_wave');
    if (op === 'wheel_of_death' || /终焉之轮|倒计时/.test(txt)) return 'arcane_time';
    if (op === 'symphony_of_sins' || /乐章|交响/.test(txt)) return 'shadow_symphony';
    if (op === 'extra_turn' || /时空|钟塔|回拨/.test(txt)) return 'arcane_time';
    if (op === 'silence' || /沉默|封魔|禁咒/.test(txt)) return 'arcane_silence';
    if (op === 'mind_control' || /精控|控制权/.test(txt)) return 'shadow_mind';
    if (op === 'destroy' || /消灭|虚空|灭世/.test(txt)) return 'shadow_destroy';
    if (/疫病|剧毒|腐潮/.test(txt)) return 'shadow_plague';
    if (kws.includes('freeze') || op === 'freeze_all_enemies' || /冰|霜|雪|冻/.test(txt)) return isAoe ? 'frost_blizzard' : (op === 'armor' ? 'frost_shield' : 'frost_lance');
    if (op === 'heal' || /恢复|治疗|圣泉|药/.test(txt)) return 'holy_heal';
    if (op === 'armor' || /护甲|誓盾|壁垒/.test(txt)) return 'holy_aegis';
    if (op === 'gain_mana' || op === 'gain_max_mana' || /法力水晶|跳费/.test(txt)) return 'tide_mana';
    if (op === 'swap_hands' || op === 'swap_decks' || op === 'bounce' || /交换|回手|镜/.test(txt)) return 'arcane_mirror';
    if (op === 'draw' || op === 'discover_from' || op === 'myra_refill_discount' || op === 'draw_and_discount' || op === 'draw_and_copy') return 'arcane_draw';
    if (op === 'buff' || op === 'grant_deathrattle') return 'oath_buff';
    if (op === 'summon' || op === 'cheese_summon' || op === 'summon_random_legendaries') return fac === 'tide' ? 'tide_bloom' : 'oath_rally';
    if (/赌|硬币|筹码|轮盘|命运/.test(txt)) return 'casino_fortune';
    if (op === 'damage' || op === 'random_split_damage') {
      if (isAoe) return fac === 'tide' ? 'tide_wave' : fac === 'royal' ? 'holy_smite' : (/爆发|火山|熔/.test(txt) ? 'fire_eruption' : 'fire_nova');
      if (/剑|刃|斩/.test(txt)) return 'fire_blade';
      return fac === 'tide' ? 'tide_wave' : fac === 'royal' ? 'holy_smite' : 'fire_bolt';
    }
    return fac === 'tide' ? 'tide_wave' : fac === 'royal' ? 'holy_aegis' : fac === 'asmodeus' ? 'fire_nova' : 'oath_rally';
  }

  function hashCardKey(str) {
    let h = 2166136261;
    const s = String(str || 'card');
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function genRange(prefix, count) {
    const out = [];
    for (let i = 1; i <= count; i += 1) out.push('generic/' + prefix + '_' + String(i).padStart(2, '0') + '.webp');
    return out;
  }

  const GENERIC_POOLS = {
    human: genRange('gen_human', 20),
    demon: genRange('gen_demon', 20),
    windhorn: genRange('gen_windhorn', 12),
    tidefolk: genRange('gen_tidefolk', 12),
    slime: genRange('gen_slime', 10),
    spore: genRange('gen_spore', 10),
    dragon: genRange('gen_dragon', 12),
    beast: genRange('gen_beast', 12),
    construct: genRange('gen_construct', 12),
    undead: genRange('gen_undead', 10),
    elemental: genRange('gen_elemental', 10),
    wep: genRange('gen_wep', 30),
    sp_fire: genRange('gen_sp_fire', 14).concat(['spells/fire_bolt.webp', 'spells/fire_nova.webp', 'spells/fire_blade.webp', 'spells/fire_eruption.webp']),
    sp_frost: genRange('gen_sp_frost', 10).concat(['spells/frost_lance.webp', 'spells/frost_blizzard.webp', 'spells/frost_shield.webp']),
    sp_holy: genRange('gen_sp_holy', 12).concat(['spells/holy_heal.webp', 'spells/holy_aegis.webp', 'spells/holy_smite.webp', 'spells/oath_buff.webp', 'spells/oath_rally.webp']),
    sp_shadow: genRange('gen_sp_shadow', 12).concat(['spells/shadow_mind.webp', 'spells/shadow_destroy.webp', 'spells/shadow_symphony.webp', 'spells/shadow_plague.webp']),
    sp_arcane: genRange('gen_sp_arcane', 12).concat(['spells/arcane_time.webp', 'spells/arcane_draw.webp', 'spells/arcane_silence.webp', 'spells/arcane_mirror.webp', 'spells/casino_fortune.webp']),
    sp_nature: genRange('gen_sp_nature', 10).concat(['spells/tide_wave.webp', 'spells/tide_mana.webp', 'spells/tide_bloom.webp'])
  };

  function inferFallbackArtPath(card) {
    if (!card) return 'generic/gen_human_01.webp';
    const h = hashCardKey(card.id || card.name || 'card');
    if (card.type === 'weapon') return GENERIC_POOLS.wep[h % GENERIC_POOLS.wep.length];
    if (card.type === 'spell') {
      const sc = String(card.spell_school || '');
      const spKey = inferSpellArtKey(card);
      const pool = sc === 'frost' || spKey.startsWith('frost') ? GENERIC_POOLS.sp_frost
        : sc === 'holy' || spKey.startsWith('holy') || spKey.startsWith('oath') ? GENERIC_POOLS.sp_holy
        : sc === 'shadow' || spKey.startsWith('shadow') ? GENERIC_POOLS.sp_shadow
        : sc === 'arcane' || spKey.startsWith('arcane') || spKey.startsWith('casino') ? GENERIC_POOLS.sp_arcane
        : sc === 'nature' || sc === 'physical' || spKey.startsWith('tide') ? GENERIC_POOLS.sp_nature
        : GENERIC_POOLS.sp_fire;
      return pool[h % pool.length];
    }
    const tr = String(card.tribe || '');
    if (tr && GENERIC_POOLS[tr]) return GENERIC_POOLS[tr][h % GENERIC_POOLS[tr].length];
    const n = String(card.name || '');
    if (/龙|雏龙|巨蛇/.test(n)) return GENERIC_POOLS.dragon[h % GENERIC_POOLS.dragon.length];
    if (/史莱姆/.test(n)) return GENERIC_POOLS.slime[h % GENERIC_POOLS.slime.length];
    if (/菌|孢/.test(n)) return GENERIC_POOLS.spore[h % GENERIC_POOLS.spore.length];
    if (/风角/.test(n)) return GENERIC_POOLS.windhorn[h % GENERIC_POOLS.windhorn.length];
    if (/潮|海|鱼|鲸|礁/.test(n)) return GENERIC_POOLS.tidefolk[h % GENERIC_POOLS.tidefolk.length];
    if (/骨|骸|幽|亡|墓|尸/.test(n)) return GENERIC_POOLS.undead[h % GENERIC_POOLS.undead.length];
    if (/石像|巨人|构装|魔像|发条|机械/.test(n)) return GENERIC_POOLS.construct[h % GENERIC_POOLS.construct.length];
    if (/狼|兽|狐|鸦|鹰|狮|鹿/.test(n)) return GENERIC_POOLS.beast[h % GENERIC_POOLS.beast.length];
    if (/元素|焰灵|冰灵|雷灵/.test(n)) return GENERIC_POOLS.elemental[h % GENERIC_POOLS.elemental.length];
    const fac = String(card.faction || '');
    const pool = fac === 'asmodeus'
      ? GENERIC_POOLS.demon.concat(GENERIC_POOLS.dragon, GENERIC_POOLS.elemental)
      : fac === 'tide'
        ? GENERIC_POOLS.tidefolk.concat(GENERIC_POOLS.windhorn, GENERIC_POOLS.slime, GENERIC_POOLS.spore)
        : fac === 'royal'
          ? GENERIC_POOLS.human.concat(GENERIC_POOLS.construct)
          : GENERIC_POOLS.human.concat(GENERIC_POOLS.demon, GENERIC_POOLS.windhorn, GENERIC_POOLS.tidefolk, GENERIC_POOLS.beast, GENERIC_POOLS.construct);
    return pool[h % pool.length];
  }

  function getBoardStyle() {
    const b = normArtBase();
    if (!b) return '';
    const vq = ASSET_VER && !ASSET_VER.includes('BUILD_VER') ? ('?v=' + ASSET_VER) : '';
    const boardRel = currentBoardVariant === 0
      ? 'boards/aaa_tabletop_main.webp'
      : ('boards/ch' + currentChapter + (currentBoardVariant <= 1 ? '' : ('_' + currentBoardVariant)) + '.webp');
    return ` style="background-image:radial-gradient(ellipse 74% 64% at 50% 48%,rgba(16,10,18,.04) 0%,rgba(14,8,18,.28) 76%,rgba(12,7,16,.68) 100%),url('${esc(b + boardRel + vq)}');background-size:cover;background-position:center"`;
  }

  function normArtBase() {
    if (!artBaseUrl) return '';
    return artBaseUrl.endsWith('/') ? artBaseUrl : (artBaseUrl + '/');
  }

  // Interactive Chibi Feine Board Pet state & reactions
  let petMood = 'idle';
  let petLine = '';
  let petTimer = null;
  let petCandyCount = 0;
  let petTapIdx = 0;
  let petPreloaded = false;
  let petPos = null; // { left, top } when user drags Chibi Feine!
  let coinAnimDone = false;
  const PET_LINES = {
    pat: [
      '哼、哼……别在棋局上随便揉我头发啊，礼冠都要歪了。',
      '……仅此一次。打完这局再让你多摸两下。',
      '殿下的手倒是很暖和……咳，看牌！别看我！'
    ],
    poke: [
      '喂！戳我脸干什么，你当我是史莱姆吗？！',
      '角尖不许乱碰！那可是很敏感的地方……笨蛋殿下！',
      '再戳我就把你的法力水晶全拿去换糖片哦！'
    ],
    candy: [
      '双层糖片！……咳，我就勉强收下当军粮了。',
      '唔，好甜……殿下怎么总是随身带着这种犯规的糖。',
      '连续投喂这么多次，你是打算把我收买成专属军师吗？成交！'
    ],
    cheer: [
      '红莲出鞘！这一回合就给对面一点颜色看看！',
      '放心大胆地打，背后和侧翼都有我替你盯着！',
      '这一手漂亮极了，不愧是与我同签百日誓约的殿下！'
    ],
    hurt: [
      '喂！谁准你伤到殿下的？！给我记住这笔账！',
      '可恶……殿下别硬撑，快找机会反打回去！'
    ],
    heal: [
      '呼……太好了，伤口稳住了。别再让我提心吊胆啦。',
      '恢复得不错！这样就能稳稳接住对面的反扑了。'
    ],
    win: [
      '赢啦！！今晚的双层糖片和庆功酒，我都要双份！',
      '完美收官！走吧殿下，下一站还在等我们呢！'
    ]
  };

  function getBondStageLevel() {
    const lv = Number((game && game.player && game.player.heroPower && game.player.heroPower.level) || 1);
    return Math.max(1, Math.min(5, lv));
  }

  function getUnlockedPetPoses() {
    const lv = getBondStageLevel();
    // Prioritize highest unlocked bond stage's 5 poses first, then earlier stages + base poses
    const list = [];
    for (let s = lv; s >= 1; s -= 1) {
      for (let k = 1; k <= 5; k += 1) list.push('s' + s + '_' + k);
    }
    list.push('happy', 'blush', 'angry', 'cheer', 'idle');
    return list;
  }

  function preloadPetArt() {
    if (petPreloaded || typeof Image === 'undefined') return;
    const b = normArtBase();
    if (!b) return;
    petPreloaded = true;
    const lv = getBondStageLevel();
    const toPreload = ['idle', 'happy', 'blush', 'angry', 'cheer'];
    for (let k = 1; k <= 5; k += 1) toPreload.push('s' + lv + '_' + k);
    toPreload.forEach(m => {
      const im = new Image();
      im.src = b + 'pets/feine_' + m + '.webp';
    });
  }

  function pickLine(arr) {
    return arr[Math.floor(Math.random() * arr.length)] || '';
  }

  function triggerPetReaction(mood, line, fxKind) {
    petMood = mood || 'idle';
    petLine = line || '';
    const petEl = root.querySelector('#hs-chibi-pet');
    if (petEl) {
      const img = petEl.querySelector('.hs-pet-img');
      const bubble = petEl.querySelector('.hs-pet-bubble');
      const b = normArtBase();
      if (img && b) img.src = b + 'pets/feine_' + petMood + '.webp';
      if (bubble) {
        bubble.textContent = petLine;
        bubble.classList.toggle('is-show', Boolean(petLine));
      }
      petEl.classList.remove('is-hop');
      void petEl.offsetWidth;
      petEl.classList.add('is-hop');
      const pos = centerInTable(petEl);
      if (pos && canvasFx) {
        if (fxKind === 'heal') canvasFx.burstHeal(pos.x, pos.y);
        else if (fxKind === 'buff') canvasFx.burstBuff(pos.x, pos.y);
        else if (fxKind === 'spell') canvasFx.burstSpell(pos.x, pos.y, 'crimson');
        else canvasFx.burstDraw(pos.x, pos.y);
      }
    }
    if (petTimer) clearTimeout(petTimer);
    petTimer = setTimeout(() => {
      petMood = 'idle';
      petLine = '';
      const pEl = root.querySelector('#hs-chibi-pet');
      if (pEl) {
        const img = pEl.querySelector('.hs-pet-img');
        const bubble = pEl.querySelector('.hs-pet-bubble');
        const b = normArtBase();
        if (img && b) img.src = b + 'pets/feine_idle.webp';
        if (bubble) bubble.classList.remove('is-show');
      }
    }, 3400);
  }

  const ART_CACHE = new Map();
  globalThis.__lrArtResolve = (cardId, url) => { if (cardId && url) ART_CACHE.set(cardId, url); };

  function preloadDeckArt(g) {
    const base = normArtBase();
    if (!base || typeof Image === 'undefined' || !g) return;
    const ids = new Set([...(g.player.deck || []), ...(g.player.hand || []), ...(g.enemy.deck || []), ...(g.enemy.hand || [])]);
    const vq = ASSET_VER && !ASSET_VER.includes('BUILD_VER') ? ('?v=' + ASSET_VER) : '';
    const preUrls = [
      base + 'boards/aaa_tabletop_main.webp' + vq,
      base + 'cardbacks/ch' + currentChapter + '.webp',
      base + 'heroes/feine_default.webp',
      base + 'heroes/enemy_' + (g.tier || 'normal') + '.webp',
      base + 'skills/enemy_' + (g.tier || 'normal') + '.webp',
      base + 'frames/aaa_hero_arch.webp' + vq,
      base + 'frames/aaa_dragon_crest.webp' + vq
    ];
    preUrls.forEach(u => { const im = new Image(); im.src = u; });
    ids.forEach(id => {
      const card = g.catalog && g.catalog[id];
      if (!card || ART_CACHE.has(id)) return;
      const primary = base + 'cards/' + id + '.webp' + vq;
      const fb = base + inferFallbackArtPath(card) + vq;
      const im = new Image();
      im.onload = () => { ART_CACHE.set(id, primary); };
      im.onerror = () => {
        ART_CACHE.set(id, fb);
        const im2 = new Image();
        im2.src = fb;
      };
      im.src = primary;
    });
  }

  function cardArtHtml(card, fallbackFaction) {
    const svg = FACTION_ART[(card && card.faction) || fallbackFaction] || FACTION_ART.frontier || '';
    const customArt = card && card.art ? String(card.art).trim() : '';
    const base = normArtBase();
    const vq = ASSET_VER && !ASSET_VER.includes('BUILD_VER') ? ('?v=' + ASSET_VER) : '';
    const cid = card && card.id ? String(card.id) : '';
    if (cid && ART_CACHE.has(cid)) {
      return `${svg}<img class="hs-art-img" src="${esc(ART_CACHE.get(cid))}" alt="" decoding="async" onerror="this.style.display='none'">`;
    }
    const fallbackUrl = base ? (base + inferFallbackArtPath(card) + vq) : '';
    let url = '';
    if (/^https?:\/\//i.test(customArt)) {
      url = customArt;
    } else if (base && customArt) {
      url = base + customArt + vq;
    } else if (base && cid) {
      url = base + 'cards/' + cid + '.webp' + vq;
    } else if (fallbackUrl) {
      url = fallbackUrl;
    }
    if (!url) return svg;
    const onLoad = cid ? ` onload="window.__lrArtResolve&&window.__lrArtResolve('${esc(cid)}',this.src)"` : '';
    const onErr = (fallbackUrl && url !== fallbackUrl)
      ? `if(!this.dataset.fb){this.dataset.fb='1';window.__lrArtResolve&&window.__lrArtResolve('${esc(cid)}','${esc(fallbackUrl)}');this.src='${esc(fallbackUrl)}';}else{this.style.display='none';}`
      : `this.style.display='none'`;
    return `${svg}<img class="hs-art-img" src="${esc(url)}" alt="" decoding="async"${onLoad} onerror="${onErr}">`;
  }

  function showToast(msg, isErr) {
    const node = root.querySelector('#hs-toast');
    if (!node) return;
    node.textContent = msg || '';
    node.className = 'hs-toast' + (msg ? ' is-show' : '') + (isErr ? ' is-err' : '');
    if (toastTimer) clearTimeout(toastTimer);
    if (msg) {
      toastTimer = setTimeout(() => {
        const n = root.querySelector('#hs-toast');
        if (n) n.className = 'hs-toast';
      }, 2200);
    }
  }

  function mountCanvasFx() {
    if (canvasFx && canvasFx.destroy) canvasFx.destroy();
    const cv = root.querySelector('#hs-vfx-canvas');
    canvasFx = (cv && FX.createCanvasEngine) ? FX.createCanvasEngine(cv) : null;
    if (canvasFx && canvasFx.setWeather) canvasFx.setWeather(currentWeather);
  }

  function centerInTable(el) {
    const table = root.querySelector('.hs-table');
    if (!table || !el || !el.getBoundingClientRect) return null;
    const tr = table.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    return { x: er.left - tr.left + er.width / 2, y: er.top - tr.top + er.height / 2 };
  }

  function findTargetEl(who, targetKey) {
    if (targetKey === 'hero' || targetKey === 'enemy_hero' || targetKey === 'self_hero') {
      if (targetKey === 'enemy_hero' || (targetKey === 'hero' && who === 'enemy')) return root.querySelector('[data-enemy-hero]');
      if (targetKey === 'self_hero' || (targetKey === 'hero' && who === 'player')) return root.querySelector('[data-player-hero]');
      return who === 'enemy' ? root.querySelector('[data-enemy-hero]') : root.querySelector('[data-player-hero]');
    }
    return root.querySelector('[data-unit="' + targetKey + '"]');
  }

  function spawnFloat(pos, text, cls) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer || !pos) return;
    const n = document.createElement('div');
    n.className = 'hs-float-num ' + (cls || 'is-dmg');
    n.style.left = pos.x + 'px';
    n.style.top = pos.y + 'px';
    n.textContent = text;
    layer.appendChild(n);
    setTimeout(() => n.remove(), 1180);
  }

  function snapshotBoardPositions() {
    const snap = [];
    const table = root.querySelector('.hs-table');
    if (!table || !table.getBoundingClientRect) return snap;
    const tr = table.getBoundingClientRect();
    root.querySelectorAll('[data-unit]').forEach(el => {
      const r = el.getBoundingClientRect();
      const art = el.querySelector('.hs-minion-art');
      snap.push({
        uid: el.dataset.unit,
        x: r.left - tr.left + r.width / 2,
        y: r.top - tr.top + r.height / 2,
        w: r.width,
        h: r.height,
        artHtml: art ? art.innerHTML : ''
      });
    });
    return snap;
  }

  function playDeathTransitions(beforeSnap) {
    if (!beforeSnap || !beforeSnap.length || !game) return;
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer) return;
    const alive = new Set([...game.player.board, ...game.enemy.board].map(u => u.uid));
    beforeSnap.forEach(item => {
      if (alive.has(item.uid)) return;
      const g = document.createElement('div');
      g.className = 'hs-death-ghost';
      g.style.left = item.x + 'px';
      g.style.top = item.y + 'px';
      g.style.width = item.w + 'px';
      g.style.height = item.h + 'px';
      g.innerHTML = item.artHtml;
      layer.appendChild(g);
      SFX.death();
      if (canvasFx && canvasFx.burstDestroy) canvasFx.burstDestroy(item.x, item.y);
      setTimeout(() => g.remove(), 640);
    });
  }

  async function animateDrawCard(who, count) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer) return;
    const deckEl = root.querySelector(who === 'enemy' ? '[data-enemy-deck]' : '[data-player-deck]');
    const dstEl = root.querySelector(who === 'enemy' ? '.hs-enemy-hand-fan' : '.hs-hand-fan') || root.querySelector(who === 'enemy' ? '[data-enemy-hero]' : '[data-player-hero]');
    const fromPos = centerInTable(deckEl);
    const toPos = centerInTable(dstEl);
    if (!fromPos || !toPos) return;
    const nCards = Math.max(1, Math.min(4, Number(count || 1)));
    for (let i = 0; i < nCards; i += 1) {
      SFX.draw();
      const fly = document.createElement('div');
      fly.className = 'hs-draw-fly';
      fly.style.left = fromPos.x + 'px';
      fly.style.top = fromPos.y + 'px';
      fly.style.transform = 'translate(-50%,-50%) scale(.72) rotate(14deg)';
      layer.appendChild(fly);
      void fly.offsetWidth;
      fly.style.left = (toPos.x + (i - (nCards - 1) / 2) * 18) + 'px';
      fly.style.top = toPos.y + 'px';
      fly.style.transform = who === 'enemy'
        ? 'translate(-50%,-50%) scale(.58) rotate(-8deg)'
        : 'translate(-50%,-50%) scale(1.12) rotate(-4deg)';
      setTimeout(() => {
        if (canvasFx) canvasFx.burstDraw(toPos.x, toPos.y);
        fly.style.opacity = '0';
        setTimeout(() => fly.remove(), 160);
      }, 390);
      if (nCards > 1 && i < nCards - 1) await wait(130);
    }
  }

  function spawnSlash(pos) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer || !pos) return;
    const n = document.createElement('div');
    n.className = 'hs-slash-fx';
    n.style.left = pos.x + 'px';
    n.style.top = pos.y + 'px';
    n.innerHTML = '<svg viewBox="0 0 112 112" width="112" height="112"><path d="M12 94 Q58 38 100 16" stroke="#ff4a5e" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M16 90 Q58 42 98 20" stroke="#fff5d4" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M24 72 Q62 50 92 42" stroke="#ffd06b" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".85"/></svg>';
    layer.appendChild(n);
    setTimeout(() => n.remove(), 360);
  }

  function spawnHeavyShockwave(pos) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer || !pos) return;
    const n = document.createElement('div');
    n.className = 'hs-heavy-shockwave';
    n.style.left = pos.x + 'px';
    n.style.top = pos.y + 'px';
    layer.appendChild(n);
    setTimeout(() => n.remove(), 540);
  }

  function shakeBoard(flashVignette, isHeavy) {
    const table = root.querySelector('.hs-table');
    if (!table) return;
    const cls = isHeavy ? 'is-heavy-shaking' : 'is-shaking';
    table.classList.remove('is-shaking', 'is-heavy-shaking');
    void table.offsetWidth;
    table.classList.add(cls);
    setTimeout(() => table.classList.remove(cls), isHeavy ? 480 : 300);
    if (flashVignette) {
      const vig = root.querySelector('#hs-vignette');
      if (vig) {
        vig.classList.add('is-flash');
        setTimeout(() => vig.classList.remove('is-flash'), isHeavy ? 420 : 280);
      }
    }
  }

  function showBanner(label, isLegendary) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer) return;
    const n = document.createElement('div');
    n.className = 'hs-turn-banner' + (isLegendary ? ' is-legendary' : '');
    n.textContent = label;
    layer.appendChild(n);
    setTimeout(() => n.remove(), 880);
  }

  async function animateLunge(attackerEl, targetEl, isFaceHit, atkPower) {
    if (!attackerEl || !targetEl || !attackerEl.getBoundingClientRect) return;
    const aPos = centerInTable(attackerEl);
    const tPos = centerInTable(targetEl);
    if (!aPos || !tPos) return;
    const isHeavy = Number(atkPower || 0) >= 8;
    const dx = (tPos.x - aPos.x) * 0.82;
    const dy = (tPos.y - aPos.y) * 0.82;
    attackerEl.style.zIndex = '42';
    if (isHeavy) {
      attackerEl.style.transition = 'transform .2s cubic-bezier(.22,1,.36,1), filter .2s ease';
      attackerEl.style.transform = 'scale(1.24)';
      attackerEl.style.filter = 'drop-shadow(0 0 22px rgba(255,212,86,.98)) brightness(1.25)';
      await wait(220);
    }
    attackerEl.style.transition = isHeavy ? 'transform .13s cubic-bezier(.45,0,.85,1)' : 'transform .14s cubic-bezier(.35,0,.72,1)';
    attackerEl.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${isHeavy ? 1.36 : 1.2})`;
    await wait(isHeavy ? 135 : 145);
    if (isHeavy) {
      if (SFX.heavyHit) SFX.heavyHit(); else SFX.hit(true);
      spawnSlash(tPos);
      spawnHeavyShockwave(tPos);
      if (canvasFx && canvasFx.burstHeavyImpact) canvasFx.burstHeavyImpact(tPos.x, tPos.y);
      else if (canvasFx) canvasFx.burstImpact(tPos.x, tPos.y, true);
      shakeBoard(true, true);
    } else {
      SFX.hit(isFaceHit);
      spawnSlash(tPos);
      if (canvasFx) canvasFx.burstImpact(tPos.x, tPos.y, isFaceHit);
      if (!isFaceHit && canvasFx) canvasFx.burstImpact(aPos.x, aPos.y, false);
      if (isFaceHit) shakeBoard(true, false);
    }
    targetEl.classList.add('is-hit');
    if (!isFaceHit) attackerEl.classList.add('is-hit');
    attackerEl.style.filter = '';
    attackerEl.style.transition = 'transform .18s cubic-bezier(.22,1,.36,1)';
    attackerEl.style.transform = 'translate(0,0) scale(1)';
    await wait(isHeavy ? 220 : 170);
    attackerEl.style.zIndex = '';
    attackerEl.style.transform = '';
    targetEl.classList.remove('is-hit');
    attackerEl.classList.remove('is-hit');
  }

  async function animateProjectile(fromEl, toEl, variant) {
    const layer = root.querySelector('#hs-fx-layer');
    const fromPos = centerInTable(fromEl);
    const toPos = centerInTable(toEl);
    if (!layer || !fromPos || !toPos) return;
    const bolt = document.createElement('div');
    bolt.className = 'hs-bolt-fx' + (variant === 'cyan' ? ' is-cyan' : '');
    bolt.style.left = fromPos.x + 'px';
    bolt.style.top = fromPos.y + 'px';
    layer.appendChild(bolt);
    const steps = 12;
    const trailColor = variant === 'cyan' ? '#73dcff' : '#ff8a4c';
    for (let s = 1; s <= steps; s += 1) {
      const t = s / steps;
      const cx = fromPos.x + (toPos.x - fromPos.x) * t;
      const cy = fromPos.y + (toPos.y - fromPos.y) * t - Math.sin(t * Math.PI) * 28;
      bolt.style.left = cx + 'px';
      bolt.style.top = cy + 'px';
      if (canvasFx) { canvasFx.trail(cx, cy, trailColor); canvasFx.trail(cx, cy, '#fff2cc'); }
      await wait(18);
    }
    bolt.remove();
    if (canvasFx) canvasFx.burstSpell(toPos.x, toPos.y, variant);
    const isHero = toEl && toEl.hasAttribute && (toEl.hasAttribute('data-enemy-hero') || toEl.hasAttribute('data-player-hero'));
    if (isHero) shakeBoard(true);
  }

  function flushEngineEvents(prevLen) {
    const events = (game.lastEvents || []).slice(prevLen);
    events.forEach(ev => {
      if (ev.kind === 'summon' && ev.uid) {
        const el = root.querySelector('[data-unit="' + ev.uid + '"]');
        const pos = centerInTable(el);
        const unit = [...game.player.board, ...game.enemy.board].find(u => u.uid === ev.uid);
        const isLeg = unit && unit.rarity === 'legendary';
        if (pos && canvasFx) canvasFx.burstSummon(pos.x, pos.y, isLeg);
        if (isLeg) {
          showBanner('✦ 传说降临 · ' + (unit.name || '') + ' ✦', true);
          if (ev.who === 'player') triggerPetReaction('cheer', pickLine(PET_LINES.cheer), 'buff');
        }
      } else if (ev.kind === 'damage') {
        const el = findTargetEl(ev.who, ev.target);
        const pos = centerInTable(el);
        if (el && el.classList) {
          el.classList.remove('is-hit');
          void el.offsetWidth;
          el.classList.add('is-hit');
          setTimeout(() => el.classList.remove('is-hit'), 450);
        }
        if (pos) {
          spawnFloat(pos, '-' + ev.value, 'is-dmg');
          if (canvasFx) canvasFx.burstImpact(pos.x, pos.y, ev.target === 'hero');
          if (ev.target === 'hero') {
            shakeBoard(true);
            if (ev.who === 'player') triggerPetReaction('angry', '', 'spell');
          }
        }
      } else if (ev.kind === 'heal') {
        const el = findTargetEl(ev.who, ev.target);
        const pos = centerInTable(el);
        if (pos) {
          SFX.heal();
          spawnFloat(pos, '+' + ev.value, 'is-heal');
          if (canvasFx) canvasFx.burstHeal(pos.x, pos.y);
          if (ev.who === 'player' && ev.target === 'hero') triggerPetReaction('happy', pickLine(PET_LINES.heal), 'heal');
        }
      } else if (ev.kind === 'armor') {
        const el = findTargetEl(ev.who, 'hero');
        const pos = centerInTable(el);
        if (pos) {
          SFX.armor();
          spawnFloat(pos, '+' + ev.value + '甲', 'is-armor');
          if (canvasFx) canvasFx.burstArmor(pos.x, pos.y);
        }
      } else if (ev.kind === 'shield_break') {
        const el = root.querySelector('[data-unit="' + ev.uid + '"]');
        const pos = centerInTable(el);
        SFX.shieldBreak();
        if (pos && canvasFx) canvasFx.burstShield(pos.x, pos.y);
      } else if (ev.kind === 'buff') {
        const el = findTargetEl(ev.who, ev.target);
        const pos = centerInTable(el);
        if (pos) {
          SFX.heal();
          spawnFloat(pos, `+${ev.attack || 0}/+${ev.health || 0}`, 'is-heal');
          if (canvasFx && canvasFx.burstBuff) canvasFx.burstBuff(pos.x, pos.y);
        }
      } else if (ev.kind === 'spell_damage') {
        const el = findTargetEl(ev.who, ev.target);
        const pos = centerInTable(el);
        if (pos) {
          SFX.spell();
          spawnFloat(pos, '法强+' + (ev.value || 1), 'is-armor');
          if (canvasFx && canvasFx.burstSpell) canvasFx.burstSpell(pos.x, pos.y, 'cyan');
        }
      } else if (ev.kind === 'destroy') {
        const el = findTargetEl(ev.who, ev.target) || root.querySelector('.hs-arena');
        const pos = centerInTable(el);
        SFX.death();
        shakeBoard(true);
        if (pos) {
          spawnFloat(pos, '☠ 消灭', 'is-dmg');
          if (canvasFx && canvasFx.burstDestroy) canvasFx.burstDestroy(pos.x, pos.y);
        }
      } else if (ev.kind === 'silence') {
        const el = findTargetEl(ev.who, ev.target);
        const pos = centerInTable(el);
        if (pos) {
          SFX.shieldBreak();
          spawnFloat(pos, '✦ 沉默', 'is-armor');
          if (canvasFx && canvasFx.burstSilence) canvasFx.burstSilence(pos.x, pos.y);
        }
      } else if (ev.kind === 'mind_control') {
        const el = findTargetEl(ev.who, ev.target) || root.querySelector('.hs-arena');
        const pos = centerInTable(el);
        SFX.summon(true);
        showBanner('◈ 契约精控 · ' + (ev.name || '') + ' ◈', true);
        if (pos && canvasFx && canvasFx.burstMindControl) canvasFx.burstMindControl(pos.x, pos.y);
      } else if (ev.kind === 'bounce') {
        const el = root.querySelector('.hs-arena');
        const pos = centerInTable(el);
        SFX.draw();
        if (pos) {
          spawnFloat(pos, '↺ 回手', 'is-armor');
          if (canvasFx && canvasFx.burstBounce) canvasFx.burstBounce(pos.x, pos.y);
        }
      } else if (ev.kind === 'equip') {
        const el = root.querySelector(ev.who === 'player' ? '[data-player-weapon]' : '[data-enemy-weapon]') || findTargetEl(ev.who, 'hero');
        const pos = centerInTable(el);
        SFX.propAnvil();
        if (pos) {
          spawnFloat(pos, '⚔ 装备', 'is-armor');
          if (canvasFx && canvasFx.burstBuff) canvasFx.burstBuff(pos.x, pos.y);
        }
      } else if (ev.kind === 'hero_transform') {
        const el = findTargetEl(ev.who, 'hero');
        const pos = centerInTable(el);
        SFX.summon(true);
        shakeBoard(false);
        showBanner('✦ 英雄降临 · ' + (ev.name || '') + ' ✦', true);
        if (pos && canvasFx && canvasFx.burstMiracle) canvasFx.burstMiracle(pos.x, pos.y);
        if (ev.who === 'player') triggerPetReaction('cheer', '双冠誓火全开！就让他们见识一下我们的真正实力！', 'buff');
      } else if (ev.kind === 'death') {
        SFX.death();
      }
    });
  }

  function parseLooseJson(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (_e) {}
    try {
      // Tolerant converter for AI-emitted single-quoted JSON (e.g. {'protocol':'lr-hearth-v1',...})
      let out = '', inSingle = false, inDouble = false, escNext = false;
      for (let i = 0; i < raw.length; i += 1) {
        const ch = raw[i];
        if (escNext) { out += ch; escNext = false; continue; }
        if (ch === '\\') { out += ch; escNext = true; continue; }
        if (inSingle) {
          if (ch === "'") { inSingle = false; out += '"'; }
          else if (ch === '"') out += '\\"';
          else out += ch;
        } else if (inDouble) {
          if (ch === '"') inDouble = false;
          out += ch;
        } else if (ch === "'") {
          inSingle = true; out += '"';
        } else if (ch === '"') {
          inDouble = true; out += '"';
        } else {
          out += ch;
        }
      }
      out = out.replace(/,\s*([}\]])/g, '$1');
      return JSON.parse(out);
    } catch (_e2) {
      return null;
    }
  }

  function parseBattleJsonFromText(text) {
    if (!text) return null;
    const m = String(text).match(/<HearthBattle\s*>([\s\S]*?)<\/HearthBattle\s*>/i);
    if (!m) return null;
    let raw = m[1].trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .replace(/\\_/g, '_')
      .replace(new RegExp(AMP + 'quot;', 'g'), '"')
      .replace(new RegExp(AMP + '#39;', 'g'), "'")
      .replace(new RegExp(AMP + 'amp;', 'g'), '&');
    const firstBrace = raw.indexOf('{');
    const lastBrace = raw.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) raw = raw.slice(firstBrace, lastBrace + 1);
    return parseLooseJson(raw);
  }

  function readFromCurrentMessage() {
    try {
      const getMsgs = (MVU && MVU.api && MVU.api('getChatMessages')) || (typeof getChatMessages === 'function' ? getChatMessages : null);
      const getId = (MVU && MVU.api && MVU.api('getCurrentMessageId')) || (typeof getCurrentMessageId === 'function' ? getCurrentMessageId : null);
      if (getMsgs && getId) {
        const msgId = getId();
        const res = getMsgs(msgId);
        const msg = Array.isArray(res) ? res[0] : res;
        const parsed = parseBattleJsonFromText(msg && msg.message);
        if (parsed) return parsed;
      }
      if (getMsgs) {
        const res = getMsgs(-1);
        const msg = Array.isArray(res) ? res[0] : res;
        const parsed = parseBattleJsonFromText(msg && msg.message);
        if (parsed) return parsed;
      }
    } catch (_err) {}
    return null;
  }

  function readBattleConfig() {
    const fromMsg = readFromCurrentMessage();
    if (fromMsg) return fromMsg;
    const mvuCombat = MVU ? MVU.read() : {};
    if (mvuCombat && mvuCombat.战斗请求 && mvuCombat.战斗请求.battle_id) return mvuCombat.战斗请求;
    return null;
  }

  function persist() {
    if (!game || !game.battleId || game.winner || !MVU) return;
    MVU.update(s => { s.进行中战斗 = JSON.parse(JSON.stringify(game)); });
  }

  function hasAnyPlayerAction() {
    if (!game || game.active !== 'player' || game.phase !== 'play') return false;
    if (game.pendingDiscover) return true;
    if (Engine.heroWeaponAttacksLeft && Engine.heroWeaponAttacksLeft(game.player) > 0) return true;
    if (game.player.board.some(u => u.attacksLeft > 0 && u.attack > 0 && (!u.rushOnly || game.enemy.board.some(e => !e.keywords.includes('stealth'))))) return true;
    if (game.player.heroPower && !game.player.heroPower.passive && !game.player.heroPowerUsed && game.player.mana >= (game.player.heroPower.cost || 0)) return true;
    return game.player.hand.some(id => {
      const c = game.catalog[id];
      const cost = c ? (Engine.getCardCost ? Engine.getCardCost(game, 'player', c) : c.cost) : 99;
      if (!c || cost > game.player.mana) return false;
      if (c.type === 'minion' && game.player.board.length >= 7) return false;
      if (Engine.requiresTarget(c) && Engine.getValidTargets(game, 'player', c).length === 0) return false;
      return true;
    });
  }

  function isTargetableEnemyHero() {
    if (!selected || game.active !== 'player') return false;
    if (selected.kind === 'hero_power') return true;
    if (selected.kind === 'card') {
      const c = game.catalog[game.player.hand[selected.index]];
      return c && Engine.getValidTargets(game, 'player', c).includes('enemy_hero');
    }
    if (selected.kind === 'hero_attack') {
      return !game.enemy.board.some(u => u.keywords.includes('taunt') && !u.keywords.includes('stealth'));
    }
    if (selected.kind === 'attack') {
      const atk = game.player.board.find(u => u.uid === selected.uid);
      if (!atk || atk.rushOnly) return false;
      return !game.enemy.board.some(u => u.keywords.includes('taunt') && !u.keywords.includes('stealth'));
    }
    return false;
  }

  function isTargetableUnit(unit, sideKey) {
    if (!selected || game.active !== 'player') return false;
    if (selected.kind === 'hero_power') return sideKey === 'enemy' && !unit.keywords.includes('stealth') && !unit.keywords.includes('elusive');
    if (selected.kind === 'card') {
      const c = game.catalog[game.player.hand[selected.index]];
      return c && Engine.getValidTargets(game, 'player', c).includes(unit.uid);
    }
    if (selected.kind === 'attack' || selected.kind === 'hero_attack') {
      if (sideKey !== 'enemy' || unit.keywords.includes('stealth')) return false;
      const taunts = game.enemy.board.filter(u => u.keywords.includes('taunt') && !u.keywords.includes('stealth'));
      return taunts.length ? unit.keywords.includes('taunt') : true;
    }
    return false;
  }

  function frameUrl(file) {
    const b = normArtBase();
    const vq = ASSET_VER && !ASSET_VER.includes('BUILD_VER') ? ('?v=' + ASSET_VER) : '';
    return b ? (b + 'frames/' + file + vq) : '';
  }

  const TAUNT_SHIELD_SVG = `<svg class="hs-minion-taunt-svg" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="hsTauntMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f2f6fb"/>
        <stop offset="35%" stop-color="#c9d3df"/>
        <stop offset="70%" stop-color="#6e7c8e"/>
        <stop offset="100%" stop-color="#e5c070"/>
      </linearGradient>
    </defs>
    <polygon points="50,2 95,18 91,79 50,118 9,79 5,18" fill="none" stroke="url(#hsTauntMetal)" stroke-width="6.5" stroke-linejoin="round"/>
    <polygon points="50,6 91,20 87,77 50,113 13,77 9,20" fill="none" stroke="#2c1d12" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="50,8 89,22 85,76 50,111 15,76 11,22" fill="none" stroke="rgba(255,232,168,.8)" stroke-width="1.2" stroke-linejoin="round"/>
  </svg>`;

  function minionHtml(u, sideKey) {
    const canAtk = sideKey === 'player' && game.active === 'player' && u.attacksLeft > 0 && u.attack > 0 && (!u.rushOnly || game.enemy.board.some(e => !e.keywords.includes('stealth')));
    const isSel = selected && selected.kind === 'attack' && selected.uid === u.uid;
    const isTgt = isTargetableUnit(u, sideKey);
    const hasTaunt = u.keywords.includes('taunt');
    const hasShield = u.keywords.includes('divine_shield');
    const cls = [
      'hs-minion', 'r-' + (u.rarity || 'common'),
      hasTaunt ? 'is-taunt' : '',
      hasShield ? 'is-shield' : '',
      u.keywords.includes('stealth') ? 'is-stealth' : '',
      u.keywords.includes('windfury') ? 'is-windfury' : '',
      u.keywords.includes('reborn') ? 'is-reborn' : '',
      u.keywords.includes('elusive') ? 'is-elusive' : '',
      u.frozen ? 'is-frozen' : '',
      canAtk ? 'is-ready' : '',
      isSel ? 'is-selected' : '',
      isTgt ? 'is-targetable' : '',
      newlySummonedUids.has(u.uid) ? 'is-just-summoned' : ''
    ].filter(Boolean).join(' ');
    const kwText = u.keywords.filter(k => k !== 'taunt').map(k => KW_LABEL[k] || k).join('·');
    const baseAtk = u.baseAttack != null ? u.baseAttack : (game.catalog[u.cardId] && game.catalog[u.cardId].attack != null ? game.catalog[u.cardId].attack : u.attack);
    const baseHp = u.baseHealth != null ? u.baseHealth : (game.catalog[u.cardId] && game.catalog[u.cardId].health != null ? game.catalog[u.cardId].health : u.maxHealth);
    const atkCls = u.attack > baseAtk ? ' is-buffed' : '';
    const hpCls = u.health < u.maxHealth ? ' is-damaged' : (u.maxHealth > baseHp ? ' is-buffed' : '');
    const art = cardArtHtml(game.catalog[u.cardId] || { id: u.cardId, faction: u.faction, art: u.art }, u.faction);
    const badges = [];
    if (u.keywords.includes('poisonous')) badges.push('<span class="hs-kw-dot k-poison">毒</span>');
    if (u.keywords.includes('lifesteal')) badges.push('<span class="hs-kw-dot k-life">吸</span>');
    if (u.deathrattle) badges.push('<span class="hs-kw-dot k-dr">亡</span>');
    if (u.spellDamage > 0 || u.keywords.includes('spell_damage')) badges.push(`<span class="hs-kw-dot k-sp">法${u.spellDamage > 1 ? u.spellDamage : ''}</span>`);
    if (u.on_spell_cast || u.on_turn_end || u.on_turn_start || u.on_minion_summon || u.on_damage_taken) badges.push('<span class="hs-kw-dot k-special">触</span>');
    if (u.keywords.includes('reborn')) badges.push('<span class="hs-kw-dot k-reborn">复</span>');
    if (u.keywords.includes('cleave')) badges.push('<span class="hs-kw-dot k-special">扫</span>');
    if (u.keywords.includes('frenzy')) badges.push('<span class="hs-kw-dot k-special">怒</span>');
    if (u.keywords.includes('thorns')) badges.push('<span class="hs-kw-dot k-special">刺</span>');
    if (u.keywords.includes('overkill')) badges.push('<span class="hs-kw-dot k-special">超</span>');
    if (u.keywords.includes('freeze') || u.frozen) badges.push('<span class="hs-kw-dot k-reborn">冰</span>');
    const dragonUrl = u.rarity === 'legendary' ? frameUrl('aaa_dragon_crest.webp') : '';
    return `<button type="button" class="${cls}" data-unit="${esc(u.uid)}" data-side="${sideKey}">
      ${hasTaunt ? TAUNT_SHIELD_SVG : ''}
      ${dragonUrl ? `<img class="hs-minion-dragon-img" src="${esc(dragonUrl)}" alt="" decoding="async">` : ''}
      ${hasShield ? '<span class="hs-shield-dome"></span>' : ''}
      <div class="hs-minion-art">${art}</div>
      <div class="hs-minion-body">
        <span class="hs-minion-name">${esc(u.name)}</span>
      </div>
      ${badges.length ? `<div class="hs-badge-row">${badges.slice(0, 3).join('')}</div>` : ''}
      <span class="hs-gem-atk${atkCls}">${u.attack}</span>
      <span class="hs-gem-hp${hpCls}">${u.health}</span>
    </button>`;
  }

  function handCardHtml(id, index, total) {
    const c = game.catalog[id];
    if (!c) return '';
    const liveCost = Engine.getCardCost ? Engine.getCardCost(game, 'player', c) : c.cost;
    const playable = game.active === 'player' && game.player.mana >= liveCost
      && (c.type === 'spell' || game.player.board.length < 7)
      && (!Engine.requiresTarget(c) || Engine.getValidTargets(game, 'player', c).length > 0);
    const isSel = selected && selected.kind === 'card' && selected.index === index;
    const mid = (total - 1) / 2;
    const offset = index - mid;
    const angle = Math.max(-14, Math.min(14, offset * (total > 7 ? 2.2 : 3.2)));
    const drop = Math.min(16, Math.abs(offset) * Math.abs(offset) * 1.1);
    const overlap = total >= 9 ? -22 : total >= 7 ? -16 : -10;
    const cls = [
      'hs-card', 'r-' + (c.rarity || 'common'), 't-' + (c.type || 'minion'),
      playable ? 'is-playable' : '',
      isSel ? 'is-selected' : '',
      index === newlyDrawnIdx ? 'is-just-drawn' : ''
    ].filter(Boolean).join(' ');
    const art = cardArtHtml(c, c.faction);
    const stats = c.type === 'minion'
      ? `<span class="hs-gem-atk">${c.attack}</span><span class="hs-gem-hp">${c.health}</span>`
      : c.type === 'weapon'
        ? `<span class="hs-card-foot">${FACTION_LABEL[c.faction] || '武器'} · 武器</span><span class="hs-gem-atk">${c.attack}</span><span class="hs-gem-hp" style="background:radial-gradient(circle at 35% 30%,#cbd5e1,#475569 78%)">${c.durability}</span>`
        : c.type === 'hero'
          ? `<span class="hs-card-foot">英雄牌 · +${c.armor || 5}甲</span>`
          : `<span class="hs-card-foot">${FACTION_LABEL[c.faction] || '法术'} · 法术</span>`;
    const tagText = c.type === 'minion'
      ? (TRIBE_LABEL[c.tribe] || FACTION_LABEL[c.faction] || '随从')
      : c.type === 'spell'
        ? (SCHOOL_LABEL[c.spell_school] ? SCHOOL_LABEL[c.spell_school] + '法术' : (FACTION_LABEL[c.faction] || '法术'))
        : c.type === 'weapon' ? '武器' : `英雄 +${c.armor || 5}甲`;
    const dragonUrl = c.rarity === 'legendary' ? frameUrl('aaa_dragon_crest.webp') : '';
    const cardEffectTxt = (c.text || '').trim();
    return `<button type="button" class="${cls}" data-card="${index}" style="margin:0 ${overlap}px;transform:rotate(${angle.toFixed(1)}deg) translateY(${drop.toFixed(1)}px);z-index:${10 + index}" ${playable ? '' : 'disabled'}>
      ${dragonUrl ? `<img class="hs-dragon-crest-img" src="${esc(dragonUrl)}" alt="" decoding="async">` : ''}
      <span class="hs-card-cost" style="${liveCost < c.cost ? 'color:#86efac' : liveCost > c.cost ? 'color:#fca5a5' : ''}">${liveCost}</span>
      <div class="hs-card-art-bg">${art}</div>
      <div class="hs-card-overlay">
        <div class="hs-card-ribbon"><span class="hs-card-name">${esc(c.name)}</span></div>
        <div class="hs-rarity-gem r-${esc(c.rarity || 'common')}"></div>
        ${cardEffectTxt ? `<div class="hs-card-plaque"><span class="hs-card-text">${fmtCardText(cardEffectTxt)}</span></div>` : ''}
        <span class="hs-card-foot">${esc(tagText)}</span>
      </div>
      ${c.type === 'minion' ? stats : c.type === 'weapon' ? `<span class="hs-gem-atk">${c.attack}</span><span class="hs-gem-hp" style="background:radial-gradient(circle at 35% 30%,#cbd5e1,#475569 78%)">${c.durability}</span>` : ''}
    </button>`;
  }

  function renderMulligan() {
    const isFirst = (game.firstPlayer || 'player') === 'player';
    if (!coinAnimDone) {
      root.innerHTML = `<main class="hs-table"${getBoardStyle()}>
        <canvas id="hs-vfx-canvas" class="hs-vfx-canvas"></canvas>
        <section class="hs-overlay">
          <div style="font-size:.7rem;letter-spacing:.18em;color:var(--gold)">同命誓火 · 投掷先手硬币</div>
          <div class="hs-coin-disc">${isFirst ? '先' : '后'}</div>
          <h2>${isFirst ? '✦ 你获得了先手！' : '☾ 你为后手！'}</h2>
          <p>${isFirst ? '先手起手抽取 3 张手牌，率先展开攻势。' : '后手起手抽取 4 张手牌，并在开战时额外获得 0 费【双冠幸运币】。'}</p>
          <button type="button" class="hs-cta" data-coin-next>进入起手换牌</button>
        </section>
      </main>`;
      mountCanvasFx();
      SFX.propCrystal();
      const proceed = () => { if (coinAnimDone) return; coinAnimDone = true; render(); };
      const btn = root.querySelector('[data-coin-next]');
      if (btn) btn.onclick = proceed;
      setTimeout(proceed, 1650);
      return;
    }
    const cardsHtml = game.player.hand.map((id, idx) => {
      const c = game.catalog[id] || { name: id, cost: 0, text: '', faction: 'frontier', rarity: 'common' };
      const sw = mulliganSwaps.has(idx);
      const art = cardArtHtml(c, c.faction);
      return `<button type="button" class="hs-mull-card ${sw ? 'is-swap' : ''}" data-mull="${idx}">
        <span class="hs-card-cost">${c.cost}</span>
        <div class="hs-card-art-win" style="margin-bottom:6px">${art}</div>
        <div><strong style="font-size:.84rem;color:#ffe7b8;display:block;margin-bottom:3px">${esc(c.name)}</strong><small style="color:#d6c5bc;font-size:.68rem;line-height:1.32;display:block">${esc(c.text || (c.type === 'minion' ? `${c.attack}攻/${c.health}血` : ''))}</small></div>
        <div>${c.type === 'minion' ? `<small style="color:#ffd885;font-size:.68rem">${c.attack}攻 / ${c.health}血</small>` : '<small style="color:#7dd3fc;font-size:.68rem">法术</small>'}${sw ? '<div><span class="hs-swap-tag">将重抽替换</span></div>' : ''}</div>
      </button>`;
    }).join('');
    root.innerHTML = `<main class="hs-table"${getBoardStyle()}>
      <canvas id="hs-vfx-canvas" class="hs-vfx-canvas"></canvas>
      <div class="hs-top-util">
        <span class="hs-pill">对阵 · ${esc(game.enemy.name)}（${game.enemy.maxHealth}血）· ${isFirst ? '你先手（3张）' : '你后手（4张+幸运币）'}</span>
        <div class="hs-top-actions">
          <button type="button" class="hs-mini-btn" data-open-manual title="查看战斗规则、关键词、结算顺序与交互详解">📖 手册</button>
          <button type="button" class="hs-mini-btn" data-sfx>${SFX.isEnabled() ? '音效 开' : '音效 关'}</button>
          <button type="button" class="hs-mini-btn" data-full>全屏</button>
        </div>
      </div>
      <section class="hs-overlay">
        <div style="font-size:.68rem;letter-spacing:.18em;color:var(--gold)">同命誓火 · 起手调度（${isFirst ? '先手' : '后手 + 幸运币'}）</div>
        <h2>选择需要替换的起手手牌</h2>
        <p>对手：${esc(game.enemy.name)}（${esc(game.enemyDesc || '正阻拦百日巡礼前路')}）。点击任意手牌标记换牌，随后立即开战。</p>
        <div class="hs-mull-grid">${cardsHtml}</div>
        <button type="button" class="hs-cta" data-mull-confirm>${mulliganSwaps.size ? `替换 ${mulliganSwaps.size} 张并开战` : '保留手牌 · 立即开战'}</button>
      </section>
    </main>`;
    mountCanvasFx();
    root.querySelector('[data-full]').onclick = toggleFullscreen;
    root.querySelector('[data-sfx]').onclick = () => { SFX.toggle(); render(); };
    root.querySelectorAll('[data-mull]').forEach(btn => {
      btn.onclick = () => {
        SFX.pickup();
        const idx = Number(btn.dataset.mull);
        if (mulliganSwaps.has(idx)) mulliganSwaps.delete(idx); else mulliganSwaps.add(idx);
        render();
      };
    });
    root.querySelector('[data-mull-confirm]').onclick = async () => {
      SFX.turn(isFirst);
      Engine.confirmMulligan(game, Array.from(mulliganSwaps));
      mulliganSwaps.clear();
      newlyDrawnIdx = game.player.hand.length - 1;
      persist();
      render();
      if (game.active === 'enemy') {
        showBanner('对手先手 · 战斗开始', false);
        newlyDrawnIdx = -1;
        busy = true;
        try { await runAnimatedEnemyTurn(); } finally { busy = false; }
      } else {
        showBanner('你的回合 · 战斗开始', false);
        animateDrawCard('player', 1);
        newlyDrawnIdx = -1;
      }
    };
  }

  function render() {
    if (!game) return;
    if (game.winner) { renderResult(); return; }
    if (game.phase === 'mulligan') { renderMulligan(); return; }

    const hp = game.player.heroPower;
    const ep = game.enemy.heroPower;
    const canPower = game.active === 'player' && !hp.passive && !game.player.heroPowerUsed && game.player.mana >= (hp.cost || 0) && !game.pendingDiscover;
    const powerArmed = selected && selected.kind === 'hero_power';
    const canHeroAtk = game.active === 'player' && !game.pendingDiscover && Engine.heroWeaponAttacksLeft && Engine.heroWeaponAttacksLeft(game.player) > 0;
    const heroAtkArmed = selected && selected.kind === 'hero_attack';
    const noMoreMoves = game.active === 'player' && !hasAnyPlayerAction();

    const manaCap = Math.min(20, game.player.maxManaCap || 10);
    const crystalCount = manaCap > 10 ? Math.min(20, Math.max(10, game.player.maxMana)) : 10;
    const crystals = Array.from({ length: crystalCount }, (_, i) => {
      const cls = i < game.player.mana ? 'hs-crystal is-full' : (i < game.player.maxMana ? 'hs-crystal' : 'hs-crystal is-locked');
      return `<i class="${cls}"${crystalCount > 10 ? ' style="width:7px;height:13px"' : ''}></i>`;
    }).join('');

    const weaponHtml = (wep, isPlayer) => {
      if (!wep) return '';
      const cls = `hs-weapon-slot${isPlayer && canHeroAtk ? ' is-ready' : ''}${isPlayer && heroAtkArmed ? ' is-armed' : ''}`;
      return `<button type="button" class="${cls}" ${isPlayer ? 'data-player-weapon' : 'data-enemy-weapon'} ${isPlayer && canHeroAtk ? '' : 'disabled'}>
        <span class="hs-weapon-name">${esc(wep.name)}</span>
        <span class="hs-wep-atk">${wep.attack}</span>
        <span class="hs-wep-dur">${wep.durability}</span>
      </button>`;
    };

    const discoverHtml = game.pendingDiscover ? `<div class="hs-discover-backdrop">
      <section class="hs-overlay" style="max-width:600px">
        <div style="font-size:.68rem;letter-spacing:.18em;color:var(--gold)">契约洞察 · 三选一发现</div>
        <h2>从${esc(game.pendingDiscover.label || '牌堆')}中选择一张复制</h2>
        <div class="hs-mull-grid">
          ${game.pendingDiscover.options.map((cid, idx) => {
            const dc = game.catalog[cid] || { name: cid, cost: 0, text: '', faction: 'frontier', rarity: 'common', type: 'minion' };
            return `<button type="button" class="hs-discover-card" data-discover="${idx}">
              <span class="hs-card-cost">${dc.cost}</span>
              <div class="hs-card-art-win" style="margin-bottom:6px">${cardArtHtml(dc, dc.faction)}</div>
              <div><strong style="font-size:.82rem;color:#ffe7b8;display:block;margin-bottom:3px">${esc(dc.name)}</strong><small style="color:#d6c5bc;font-size:.66rem;line-height:1.3;display:block">${esc(dc.text || '')}</small></div>
              <small style="color:#ffd885;font-size:.66rem">${dc.type === 'minion' ? `${dc.attack}攻/${dc.health}血` : dc.type === 'weapon' ? `武器 ${dc.attack}/${dc.durability}` : dc.type === 'hero' ? `英雄牌 +${dc.armor}甲` : '法术'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>
    </div>` : '';

    const baseArt = normArtBase();
    const cardBackStyle = baseArt ? ` style="background-image:url('${esc(baseArt + 'cardbacks/ch' + currentChapter + '.webp')}');background-size:cover;background-position:center"` : '';
    const enemyCardBacks = Array.from({ length: Math.min(8, game.enemy.hand.length) }, () => `<i class="hs-card-back"${cardBackStyle}></i>`).join('');
    const playerPortraitImg = userAvatarUrl
      ? `<img class="hs-art-img" src="${esc(userAvatarUrl)}" alt="" onerror="if(!this.dataset.fb&&'${esc(baseArt)}'){this.dataset.fb='1';this.src='${esc(baseArt + 'heroes/feine_default.webp')}';}else{this.style.display='none';}">`
      : (baseArt ? `<img class="hs-art-img" src="${esc(baseArt + 'heroes/feine_default.webp')}" alt="" onerror="this.style.display='none'">` : '');
    const enemyFallbackImg = baseArt ? (baseArt + 'heroes/enemy_' + (game.tier || 'normal') + '.webp') : '';
    const enemyPortraitSrc = baseArt && game.enemyPortrait ? (baseArt + 'heroes/' + game.enemyPortrait + '.webp') : enemyFallbackImg;
    const enemyPortraitImg = enemyPortraitSrc
      ? `<img class="hs-art-img" src="${esc(enemyPortraitSrc)}" alt="" onerror="${enemyFallbackImg && enemyPortraitSrc !== enemyFallbackImg ? `if(!this.dataset.fb){this.dataset.fb='1';this.src='${esc(enemyFallbackImg)}';}else{this.style.display='none';}` : `this.style.display='none'`}">`
      : '';
    const playerSkillKey = hp.name && hp.name.includes('潮汐') ? 'guff_power' : hp.name && hp.name.includes('红莲') ? 'feine_queen_power' : ('bond_lv' + Math.max(1, Math.min(5, Number(hp.level || 1))));
    const playerSkillStyle = baseArt ? ` style="background-image:url('${esc(baseArt + 'skills/' + playerSkillKey + '.webp')}');background-size:cover;background-position:center"` : '';
    const enemySkillStyle = baseArt ? ` style="background-image:url('${esc(baseArt + 'skills/enemy_' + (game.tier || 'normal') + '.webp')}');background-size:cover;background-position:center"` : '';
    const histList = (game.history && game.history.length)
      ? game.history.slice(-9)
      : game.log.slice(-7).map(line => ({
          turn: game.turn,
          side: (line.includes(game.enemy.name) || line.startsWith('首领')) ? 'enemy' : 'player',
          icon: line.includes('打出') ? '牌' : line.includes('发动') ? '誓' : line.includes('交锋') || line.includes('直击') ? '剑' : '记',
          title: line.slice(0, 18),
          detail: line
        }));
    const histItems = histList.map((item, idx) => `<button type="button" class="hs-hist-tile ${item.side === 'enemy' ? 'is-enemy' : ''}" data-hist-idx="${idx}" title="${esc((item.side === 'enemy' ? '[敌方] ' : '[我方] ') + (item.detail || item.title))}">${esc(item.icon || '记')}</button>`).join('');

    const bossRuleSummary = game.bossRules.length ? game.bossRules.map(RULE_TEXT).join(' · ') : (game.tier === 'boss' ? '灾厄首领' : game.tier === 'elite' ? '精锐强敌' : '寻常敌手');

    root.innerHTML = `<main class="hs-table"${getBoardStyle()}>
      <button type="button" class="hs-prop-btn is-tl" data-prop="crystal" title="轻触魔潮晶簇"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="12,2 19,9 15,22 9,22 5,9" fill="rgba(130,208,255,.35)" stroke="#9ae0ff" stroke-width="1.6"/></svg></button>
      <button type="button" class="hs-prop-btn is-bl" data-prop="anvil" title="敲响黎痕双铆炉"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 10H20L17 15H7L4 10ZM8 15H16L18 19H6L8 15Z" fill="rgba(247,213,134,.35)" stroke="#f7d586" stroke-width="1.5"/></svg></button>
      <div class="hs-crack"></div>
      <div id="hs-vignette" class="hs-vignette"></div>
      <svg id="hs-aim-svg" class="hs-aim-svg"></svg>
      <canvas id="hs-vfx-canvas" class="hs-vfx-canvas"></canvas>
      <div id="hs-fx-layer" class="hs-fx-layer"></div>
      <aside id="hs-hover-card" class="hs-hover-card" aria-hidden="true"></aside>
      <div id="hs-toast" class="hs-toast"></div>
      ${discoverHtml}

      <div class="hs-top-util">
        <span class="hs-pill">第 ${game.turn} 回合 · ${game.active === 'player' ? '你的回合' : '对手回合'} · 敌手牌 ${game.enemy.hand.length} · 敌法力 ${game.enemy.mana}/${game.enemy.maxMana}</span>
        <div class="hs-top-actions">
          <button type="button" class="hs-mini-btn" data-board-var>${currentBoardVariant === 0 ? '棋盘·典藏' : ('棋盘·' + currentBoardVariant + '/' + maxBoardsForChapter(currentChapter))}</button>
          <button type="button" class="hs-mini-btn" data-weather>生态·${esc((WEATHER_LIST.find(w => w.key === currentWeather) || WEATHER_LIST[0]).label)}</button>
          <button type="button" class="hs-mini-btn" data-bgm-next title="点击切换12首酒馆BGM">♫ ${esc(SFX.isBgmEnabled && SFX.isBgmEnabled() ? (SFX.currentBgmName ? SFX.currentBgmName() : '酒馆乐') : '音乐 关')}</button>
          <button type="button" class="hs-mini-btn" data-bgm-toggle title="开关背景音乐">${SFX.isBgmEnabled && SFX.isBgmEnabled() ? '乐 开' : '乐 关'}</button>
          <button type="button" class="hs-mini-btn" data-open-manual title="查看战斗规则、关键词、结算顺序与交互详解">📖 手册</button>
          <button type="button" class="hs-mini-btn" data-sfx>${SFX.isEnabled() ? '音效 开' : '音效 关'}</button>
          <button type="button" class="hs-mini-btn" data-full>全屏</button>
        </div>
      </div>

      <aside class="hs-history" aria-label="战史记录">${histItems || '<div class="hs-hist-tile" data-tip="战斗开始">始</div>'}</aside>

      <aside class="hs-right-dock">
        <div class="hs-deck-stack ${game.enemy.deck.length ? '' : 'is-empty'}" data-enemy-deck${cardBackStyle} title="敌方剩余牌库">
          <b>${game.enemy.deck.length}</b><small>敌牌库</small>
        </div>
        <button type="button" class="hs-end-btn ${noMoreMoves ? 'is-done-green' : ''}" data-end ${game.active !== 'player' || game.pendingDiscover ? 'disabled' : ''}>${game.active === 'player' ? '结束回合' : '对手回合'}</button>
        <div class="hs-deck-stack ${game.player.deck.length ? '' : 'is-empty'}" data-player-deck${cardBackStyle} title="我方剩余牌库${game.player.fatigue ? '（疲劳' + game.player.fatigue + '）' : ''}">
          <b>${game.player.deck.length}</b><small>我牌库</small>
        </div>
      </aside>

      <div id="hs-chibi-pet" class="hs-chibi-pet" aria-label="Q版绯涅"${petPos ? ` style="left:${petPos.left}px;top:${petPos.top}px;right:auto;bottom:auto"` : ''}>
        <button type="button" class="hs-pet-stage" data-pet-tap title="轻点切换表情，拖动可移动位置">
          ${baseArt ? `<img class="hs-pet-img" src="${esc(baseArt + 'pets/feine_' + petMood + '.webp')}" alt="Q版绯涅">` : ''}
        </button>
      </div>
      <button type="button" class="hs-manual-btn" data-open-manual title="查看战斗规则、关键词、结算顺序与交互详解">📖 教学手册</button>

      <header class="hs-hero-zone is-top">
        <div class="hs-enemy-hand-fan" title="敌方手牌 ${game.enemy.hand.length} 张">${enemyCardBacks}<span class="hs-enemy-hand-cnt">手牌 ${game.enemy.hand.length}</span></div>
        ${game.enemy.weapon ? weaponHtml(game.enemy.weapon, false) : `<div class="hs-side-medal is-boss" data-medal-boss><b>${game.tier === 'boss' ? '灾厄' : game.tier === 'elite' ? '精锐' : '常规'}</b><span>${esc(bossRuleSummary.slice(0, 8))}</span></div>`}
        <button type="button" class="hs-portrait-btn ${isTargetableEnemyHero() ? 'is-targetable' : ''}" data-enemy-hero>
          ${frameUrl('aaa_hero_arch.webp') ? `<img class="hs-hero-frame-img" src="${esc(frameUrl('aaa_hero_arch.webp'))}" alt="" onerror="this.style.display='none'">` : ''}
          <div class="hs-portrait-art">${HERO_ART.enemy || ''}${enemyPortraitImg}</div>
          <span class="hs-portrait-name">${esc(game.enemy.name)}</span>
          ${game.enemy.armor > 0 ? `<span class="hs-armor-shield">${game.enemy.armor}</span>` : ''}
          <span class="hs-hp-drop">${game.enemy.health}</span>
        </button>
        <button type="button" class="hs-power-coin" data-enemy-power${enemySkillStyle} disabled>
          <span class="hs-power-cost">${ep.cost || 2}</span>
          <span class="hs-power-label">${esc(ep.name)}</span>
        </button>
      </header>

      <section class="hs-arena">
        <div class="hs-lane" aria-label="敌方随从区">
          ${game.enemy.board.length ? game.enemy.board.map(u => minionHtml(u, 'enemy')).join('') : '<span class="hs-lane-empty">敌方战场空置</span>'}
        </div>
        <div class="hs-lane" aria-label="我方随从区">
          ${game.player.board.length ? game.player.board.map(u => minionHtml(u, 'player')).join('') : '<span class="hs-lane-empty">点击下方绿色手牌派遣随从</span>'}
        </div>
      </section>

      <footer class="hs-hero-zone is-bottom">
        ${game.player.weapon ? weaponHtml(game.player.weapon, true) : `<div class="hs-side-medal" data-medal-bond><b>Lv.${hp.level || 1}</b><span>二人合击</span></div>`}
        <div class="hs-portrait-btn is-player" data-player-hero>
          ${frameUrl('aaa_hero_arch.webp') ? `<img class="hs-hero-frame-img" src="${esc(frameUrl('aaa_hero_arch.webp'))}" alt="" onerror="this.style.display='none'">` : ''}
          <div class="hs-portrait-art">${HERO_ART.player || ''}${playerPortraitImg}</div>
          <span class="hs-portrait-name">${esc(game.player.heroCardName || game.player.name)}</span>
          ${game.player.armor > 0 ? `<span class="hs-armor-shield">${game.player.armor}</span>` : ''}
          <span class="hs-hp-drop">${game.player.health}</span>
        </div>
        <button type="button" class="hs-power-coin ${canPower ? 'is-ready' : ''} ${powerArmed ? 'is-armed' : ''}" data-hero-power${playerSkillStyle} ${canPower ? '' : 'disabled'}>
          <span class="hs-power-cost">${hp.passive ? '被动' : (hp.cost || 0)}</span>
          <span class="hs-power-label">${esc(hp.name.replace('誓火·', ''))}</span>
        </button>
      </footer>

      <section class="hs-bottom-rim">
        <div class="hs-hand-fan" aria-label="我方手牌">
          ${game.player.hand.map((id, i) => handCardHtml(id, i, game.player.hand.length)).join('')}
        </div>
        <div class="hs-mana-dock">
          <div class="hs-mana-num">${game.player.mana} / ${game.player.maxMana}${manaCap > 10 ? ` (上限${manaCap})` : ''} 法力</div>
          <div class="hs-crystals">${crystals}</div>
        </div>
      </section>
      ${showManual ? manualModalHtml() : ''}
    </main>`;

    newlySummonedUids.clear();
    preloadPetArt();
    mountCanvasFx();
    bindEvents();
    persist();
  }

  let aimLethal = false;

  function isSelectedActionLethal(targetKey) {
    if (!selected || !game || game.active !== 'player') return false;
    const isHero = targetKey === 'hero' || targetKey === 'enemy_hero';
    const unit = !isHero ? game.enemy.board.find(u => u.uid === targetKey) : null;
    if (!isHero && !unit) return false;
    const hasShield = unit && unit.keywords.includes('divine_shield');
    if (selected.kind === 'attack') {
      const atk = game.player.board.find(u => u.uid === selected.uid);
      if (!atk) return false;
      if (isHero) return atk.attack >= (game.enemy.health + game.enemy.armor);
      if (hasShield) return false;
      return atk.keywords.includes('poisonous') || atk.attack >= unit.health;
    }
    if (selected.kind === 'hero_attack') {
      const wep = game.player.weapon;
      if (!wep) return false;
      if (isHero) return wep.attack >= (game.enemy.health + game.enemy.armor);
      if (hasShield) return false;
      return (wep.keywords || []).includes('poisonous') || wep.attack >= unit.health;
    }
    if (selected.kind === 'hero_power') {
      const dmg = game.player.heroPower ? (game.player.heroPower.damage || 0) : 0;
      if (!dmg) return false;
      if (isHero) return dmg >= (game.enemy.health + game.enemy.armor);
      return !hasShield && dmg >= unit.health;
    }
    if (selected.kind === 'card') {
      const c = game.catalog[game.player.hand[selected.index]];
      if (!c) return false;
      const eff = c.type === 'spell' ? c.spell : c.battlecry;
      if (!eff) return false;
      if (eff.op === 'destroy' || eff.op === 'destroy_taunt') return !isHero && Boolean(unit);
      if (eff.op === 'damage') {
        const sp = (c.type === 'spell' && Engine.spellPower) ? Engine.spellPower(game, 'player') : 0;
        const dmg = (eff.value || 0) + sp;
        if (isHero) return dmg >= (game.enemy.health + game.enemy.armor);
        return !hasShield && dmg >= unit.health;
      }
    }
    return false;
  }

  function updateAimArrow(ev) {
    const svg = root.querySelector('#hs-aim-svg');
    const table = root.querySelector('.hs-table');
    if (!svg || !table) return;
    if (!selected || game.active !== 'player') { svg.innerHTML = ''; aimLethal = false; return; }
    let srcEl = null;
    if (selected.kind === 'attack') srcEl = root.querySelector('[data-unit="' + selected.uid + '"]');
    else if (selected.kind === 'hero_attack') srcEl = root.querySelector('[data-player-weapon]') || root.querySelector('[data-player-hero]');
    else if (selected.kind === 'hero_power') srcEl = root.querySelector('[data-hero-power]');
    else if (selected.kind === 'card') srcEl = root.querySelector('[data-card="' + selected.index + '"]');
    const from = centerInTable(srcEl);
    if (!from) return;
    const tr = table.getBoundingClientRect();
    const tx = ev.clientX - tr.left;
    const ty = ev.clientY - tr.top;
    const mx = (from.x + tx) / 2;
    const my = Math.min(from.y, ty) - 42;
    const tip = aimLethal
      ? `<circle cx="${tx}" cy="${ty}" r="18" fill="rgba(26,4,10,.88)" stroke="#ff3b4f" stroke-width="2.6"/><path d="M ${tx} ${ty-10} c -5.5 0 -9.5 3.8 -9.5 8.8 0 3.2 1.6 5.6 3.8 6.8 v 3.4 a 2 2 0 0 0 2 2 h 7.4 a 2 2 0 0 0 2 -2 v -3.4 c 2.2 -1.2 3.8 -3.6 3.8 -6.8 c 0 -5 -4 -8.8 -9.5 -8.8 z" fill="#fff1f2"/><circle cx="${tx-3.8}" cy="${ty-0.5}" r="2.2" fill="#be123c"/><circle cx="${tx+3.8}" cy="${ty-0.5}" r="2.2" fill="#be123c"/>`
      : `<circle cx="${tx}" cy="${ty}" r="14" fill="none" stroke="#ffe484" stroke-width="2.5"/><circle cx="${tx}" cy="${ty}" r="4" fill="#ff4c5e"/>`;
    svg.innerHTML = `<path d="M ${from.x} ${from.y} Q ${mx} ${my} ${tx} ${ty}" fill="none" stroke="rgba(255,66,86,.95)" stroke-width="5" stroke-dasharray="11 7" stroke-linecap="round"/>${tip}`;
  }

  async function executePlayerCard(index, targetKey) {
    if (busy) return;
    busy = true;
    const cardId = game.player.hand[index];
    const c = game.catalog[cardId];
    const beforeUids = new Set(game.player.board.map(u => u.uid));
    const beforeHand = game.player.hand.length;
    const beforeSnap = snapshotBoardPositions();
    const prevEvLen = (game.lastEvents || []).length;
    try {
      if (c && c.type === 'spell') {
        SFX.spell();
        const srcEl = root.querySelector('[data-card="' + index + '"]') || root.querySelector('[data-player-hero]');
        const dstEl = targetKey ? findTargetEl('enemy', targetKey) : (c.spell && c.spell.op === 'damage' ? root.querySelector('[data-enemy-hero]') : root.querySelector('[data-player-hero]'));
        await animateProjectile(srcEl, dstEl, c.faction === 'tide' ? 'cyan' : 'crimson');
      } else if (c && c.type === 'weapon') {
        if (SFX.weaponEquip) SFX.weaponEquip(); else SFX.armor();
      } else if (c) {
        SFX.summon(c.rarity === 'legendary');
      }
      Engine.playCard(game, 'player', index, targetKey);
      selected = null;
      game.player.board.forEach(u => { if (!beforeUids.has(u.uid)) newlySummonedUids.add(u.uid); });
      const drewCount = game.player.hand.length - (beforeHand - 1);
      if (drewCount > 0) newlyDrawnIdx = game.player.hand.length - 1;
      render();
      if (c && c.type === 'weapon') {
        const wEl = root.querySelector('[data-player-weapon]');
        if (wEl) {
          wEl.classList.add('is-just-equipped');
          const wp = centerInTable(wEl);
          if (wp && canvasFx) canvasFx.burstSummon(wp.x, wp.y, c.rarity === 'legendary');
          if (wp) spawnSlash(wp);
        }
      }
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      if (drewCount > 0) animateDrawCard('player', drewCount);
      newlyDrawnIdx = -1;
    } catch (err) {
      showToast(err.message, true);
    } finally {
      busy = false;
    }
  }

  async function executePlayerHeroPower(targetKey) {
    if (busy) return;
    busy = true;
    const beforeHand = game.player.hand.length;
    const beforeSnap = snapshotBoardPositions();
    const prevEvLen = (game.lastEvents || []).length;
    try {
      SFX.heroPower();
      const srcEl = root.querySelector('[data-hero-power]');
      if (srcEl) {
        srcEl.classList.add('is-casting');
        const pPos = centerInTable(srcEl);
        if (pPos && canvasFx) canvasFx.burstSpell(pPos.x, pPos.y, 'crimson');
        await wait(240);
      }
      const dstEl = findTargetEl('enemy', targetKey);
      await animateProjectile(srcEl, dstEl, 'crimson');
      Engine.useHeroPower(game, 'player', targetKey);
      selected = null;
      const drewCount = game.player.hand.length - beforeHand;
      if (drewCount > 0) newlyDrawnIdx = game.player.hand.length - 1;
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      if (drewCount > 0) animateDrawCard('player', drewCount);
      newlyDrawnIdx = -1;
    } catch (err) {
      showToast(err.message, true);
    } finally {
      busy = false;
    }
  }

  async function executePlayerAttack(attackerUid, targetKey) {
    if (busy) return;
    busy = true;
    const beforeSnap = snapshotBoardPositions();
    const prevEvLen = (game.lastEvents || []).length;
    try {
      const atkUnit = game.player.board.find(u => u.uid === attackerUid);
      const atkEl = root.querySelector('[data-unit="' + attackerUid + '"]');
      const defEl = targetKey === 'hero' ? root.querySelector('[data-enemy-hero]') : root.querySelector('[data-unit="' + targetKey + '"]');
      await animateLunge(atkEl, defEl, targetKey === 'hero', atkUnit ? atkUnit.attack : 1);
      Engine.attack(game, 'player', attackerUid, targetKey);
      selected = null;
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
    } catch (err) {
      showToast(err.message, true);
    } finally {
      busy = false;
    }
  }

  async function executePlayerHeroAttack(targetKey) {
    if (busy) return;
    busy = true;
    const beforeSnap = snapshotBoardPositions();
    const prevEvLen = (game.lastEvents || []).length;
    try {
      const atkEl = root.querySelector('[data-player-hero]');
      const defEl = targetKey === 'hero' ? root.querySelector('[data-enemy-hero]') : root.querySelector('[data-unit="' + targetKey + '"]');
      await animateLunge(atkEl, defEl, targetKey === 'hero', game.player.weapon ? game.player.weapon.attack : 1);
      Engine.heroAttack(game, 'player', targetKey);
      selected = null;
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
    } catch (err) {
      showToast(err.message, true);
    } finally {
      busy = false;
    }
  }

  function showEnemyCardReveal(card, actionTag) {
    const layer = root.querySelector('#hs-fx-layer');
    if (!layer || !card) return;
    layer.querySelectorAll('.hs-enemy-reveal').forEach(n => n.remove());
    const box = document.createElement('div');
    const isLeg = card.rarity === 'legendary';
    box.className = 'hs-enemy-reveal' + (isLeg ? ' is-legendary' : '');
    const atkVal = (card.type === 'minion' || card.type === 'weapon') ? card.attack : null;
    const hpVal = card.type === 'minion' ? card.health : (card.type === 'weapon' ? card.durability : null);
    const typeLabel = card.type === 'spell' ? '法术' : card.type === 'weapon' ? '武器' : card.type === 'hero' ? '英雄牌' : '随从';
    box.innerHTML = `<div class="hs-er-tag">${esc(actionTag || '敌方打出卡牌')}</div>
      <div class="hs-er-card">
        <span class="hs-hc-corner-cost">${card.cost != null ? card.cost : 0}</span>
        <div class="hs-er-bg">${cardArtHtml(card, card.faction || 'frontier')}</div>
        <div class="hs-er-body">
          <div class="hs-er-name">${esc(card.name)}</div>
          <div class="hs-rarity-gem r-${esc(card.rarity || 'common')}"></div>
          <div class="hs-er-txt">${fmtCardText(card.text || (card.type === 'minion' ? `${card.attack}/${card.health} 随从` : ''))}</div>
          <span class="hs-card-foot" style="margin-top:4px">${esc(RARITY_LABEL[card.rarity || 'common'] || '普通')} · ${typeLabel}</span>
        </div>
        ${atkVal != null ? `<span class="hs-hc-corner-atk">${atkVal}</span>` : ''}
        ${hpVal != null ? `<span class="hs-hc-corner-hp"${card.type === 'weapon' ? ' style="background:radial-gradient(circle at 35% 30%,#cbd5e1,#475569 74%)"' : ''}>${hpVal}</span>` : ''}
      </div>`;
    layer.appendChild(box);
    setTimeout(() => box.remove(), 2700);
  }

  function describeEnemyTarget(target) {
    if (!target) return '';
    if (target === 'enemy_hero') return ' → 指向 我方英雄';
    if (target === 'self_hero') return ' → 指向 敌方英雄';
    const pUnit = game.player.board.find(u => u.uid === target);
    if (pUnit) return ' → 指向 我方「' + pUnit.name + '」';
    const eUnit = game.enemy.board.find(u => u.uid === target);
    if (eUnit) return ' → 指向 敌方「' + eUnit.name + '」';
    return '';
  }

  async function runAnimatedEnemyTurn() {
    if (game.winner || game.active !== 'enemy') return;
    SFX.turn(false);
    showBanner('对手回合', false);
    animateDrawCard('enemy', 1);
    await wait(780);

    let guard = 18;
    while (guard-- > 0 && !game.winner) {
      const playable = [];
      game.enemy.hand.forEach((id, index) => {
        const c = game.catalog[id];
        const cost = c ? (Engine.getCardCost ? Engine.getCardCost(game, 'enemy', c) : c.cost) : 99;
        if (!c || cost > game.enemy.mana) return;
        if (c.type === 'minion' && game.enemy.board.length >= 7) return;
        if (Engine.requiresTarget(c) && Engine.getValidTargets(game, 'enemy', c).length === 0) return;
        const sc = Engine.scoreEnemyCard ? Engine.scoreEnemyCard(game, c) : cost;
        if (sc >= 0) playable.push({ index, card: c, score: sc });
      });
      if (!playable.length) break;
      playable.sort((a, b) => b.score - a.score);
      const pick = playable[0];
      const target = Engine.requiresTarget(pick.card)
        ? (Engine.pickAiTarget ? Engine.pickAiTarget(game, 'enemy', pick.card) : Engine.getValidTargets(game, 'enemy', pick.card)[0])
        : undefined;
      const beforeUids = new Set(game.enemy.board.map(u => u.uid));
      const beforeSnap = snapshotBoardPositions();
      const prevEvLen = (game.lastEvents || []).length;
      showEnemyCardReveal(pick.card, '敌方打出' + describeEnemyTarget(target));
      await wait(1100);
      if (pick.card.type === 'spell') {
        SFX.spell();
        const isSelfSpell = pick.card.spell && ['heal', 'armor', 'draw', 'buff', 'gain_mana', 'gain_max_mana'].includes(pick.card.spell.op);
        const dst = target === 'enemy_hero'
          ? root.querySelector('[data-player-hero]')
          : target === 'self_hero'
            ? root.querySelector('[data-enemy-hero]')
            : target
              ? root.querySelector('[data-unit="' + target + '"]')
              : root.querySelector(isSelfSpell ? '[data-enemy-hero]' : '[data-player-hero]');
        await animateProjectile(root.querySelector('[data-enemy-hero]'), dst, pick.card.faction === 'tide' ? 'cyan' : 'crimson');
      } else if (pick.card.type === 'weapon') {
        if (SFX.weaponEquip) SFX.weaponEquip(); else SFX.armor();
      } else {
        SFX.summon(pick.card.rarity === 'legendary');
      }
      try { Engine.playCard(game, 'enemy', pick.index, target); } catch (_err) { break; }
      game.enemy.board.forEach(u => { if (!beforeUids.has(u.uid)) newlySummonedUids.add(u.uid); });
      render();
      if (pick.card.type === 'weapon') {
        const ewEl = root.querySelector('[data-enemy-weapon]');
        if (ewEl) {
          ewEl.classList.add('is-just-equipped');
          const ewp = centerInTable(ewEl);
          if (ewp && canvasFx) canvasFx.burstSummon(ewp.x, ewp.y, pick.card.rarity === 'legendary');
          if (ewp) spawnSlash(ewp);
        }
      }
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      await wait(950);
    }

    const attackers = game.enemy.board.slice().sort((a, b) => a.attack - b.attack);
    for (const unit of attackers) {
      if (game.winner) break;
      let atkLoops = 2;
      while (atkLoops-- > 0 && !game.winner) {
        const live = game.enemy.board.find(u => u.uid === unit.uid);
        if (!live || live.attacksLeft <= 0 || live.attack <= 0) break;
        const target = Engine.pickEnemyAttackTarget ? Engine.pickEnemyAttackTarget(game, live) : 'hero';
        if (!target) break;
        const beforeSnap = snapshotBoardPositions();
        const prevEvLen = (game.lastEvents || []).length;
        const atkEl = root.querySelector('[data-unit="' + live.uid + '"]');
        const defEl = target === 'hero' ? root.querySelector('[data-player-hero]') : root.querySelector('[data-unit="' + target + '"]');
        if (atkEl) {
          atkEl.classList.add('is-enemy-windup');
          await wait(300);
          atkEl.classList.remove('is-enemy-windup');
        }
        await animateLunge(atkEl, defEl, target === 'hero', live.attack);
        try { Engine.attack(game, 'enemy', live.uid, target); } catch (_err) { break; }
        render();
        playDeathTransitions(beforeSnap);
        flushEngineEvents(prevEvLen);
        await wait(540);
      }
    }

    if (!game.winner && game.enemy.heroPower && !game.enemy.heroPower.passive && !game.enemy.heroPowerUsed && game.enemy.mana >= (game.enemy.heroPower.cost || 0)) {
      const beforeSnap = snapshotBoardPositions();
      const prevEvLen = (game.lastEvents || []).length;
      const hpDmg = game.enemy.heroPower.damage || 0;
      const snipe = hpDmg > 0
        ? game.player.board.filter(u => !u.keywords.includes('stealth') && !u.keywords.includes('elusive') && !u.keywords.includes('divine_shield') && u.health <= hpDmg).sort((a, b) => b.attack - a.attack)[0]
        : null;
      const hpTgt = snipe ? snipe.uid : 'enemy_hero';
      SFX.heroPower();
      showToast(`敌方发动【${game.enemy.heroPower.name}】${snipe ? ' → ' + snipe.name : ''}`, false);
      const epEl = root.querySelector('[data-enemy-power]');
      if (epEl) {
        epEl.classList.add('is-casting');
        const epPos = centerInTable(epEl);
        if (epPos && canvasFx) canvasFx.burstSpell(epPos.x, epPos.y, 'crimson');
      }
      await wait(420);
      await animateProjectile(root.querySelector('[data-enemy-power]'), snipe ? root.querySelector('[data-unit="' + snipe.uid + '"]') : root.querySelector('[data-player-hero]'), 'crimson');
      try { Engine.useHeroPower(game, 'enemy', hpTgt); } catch (_err) {}
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      await wait(520);
    }

    let enemyWepGuard = 2;
    while (enemyWepGuard-- > 0 && !game.winner && Engine.heroWeaponAttacksLeft && Engine.heroWeaponAttacksLeft(game.enemy) > 0) {
      const taunts = game.player.board.filter(x => x.keywords.includes('taunt') && !x.keywords.includes('stealth'));
      const tgt = taunts.length ? taunts[0].uid : 'hero';
      const beforeSnap = snapshotBoardPositions();
      const prevEvLen = (game.lastEvents || []).length;
      const defEl = tgt === 'hero' ? root.querySelector('[data-player-hero]') : root.querySelector('[data-unit="' + tgt + '"]');
      await wait(280);
      await animateLunge(root.querySelector('[data-enemy-hero]'), defEl, tgt === 'hero');
      try { Engine.heroAttack(game, 'enemy', tgt); } catch (_err) { break; }
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      await wait(500);
    }

    if (!game.winner && game.active === 'enemy') {
      const beforeSnap = snapshotBoardPositions();
      const prevEvLen = (game.lastEvents || []).length;
      Engine.endTurn(game, 'enemy');
      if (!game.winner && game.active === 'enemy') {
        render();
        playDeathTransitions(beforeSnap);
        flushEngineEvents(prevEvLen);
        await wait(560);
        await runAnimatedEnemyTurn();
        return;
      }
      newlyDrawnIdx = game.player.hand.length - 1;
      SFX.turn(true);
      render();
      playDeathTransitions(beforeSnap);
      flushEngineEvents(prevEvLen);
      showBanner('你的回合 · ' + game.player.maxMana + ' 法力', false);
      animateDrawCard('player', 1);
      newlyDrawnIdx = -1;
    }
  }

  function showInspector(anchorEl, html, isCardMode) {
    const box = root.querySelector('#hs-hover-card');
    const table = root.querySelector('.hs-table');
    if (!box || !table || !anchorEl || !anchorEl.getBoundingClientRect) return;
    box.classList.toggle('is-card-mode', Boolean(isCardMode));
    box.innerHTML = html;
    box.classList.add('is-open');
    const tr = table.getBoundingClientRect();
    const ar = anchorEl.getBoundingClientRect();
    const bw = box.offsetWidth || 236;
    const bh = box.offsetHeight || 160;
    let left = ar.right - tr.left + 10;
    if (left + bw > tr.width - 8) left = ar.left - tr.left - bw - 10;
    if (left < 8) left = Math.max(8, Math.min(tr.width - bw - 8, ar.left - tr.left + ar.width / 2 - bw / 2));
    let top = ar.top - tr.top + ar.height / 2 - bh / 2;
    top = Math.max(34, Math.min(tr.height - bh - 12, top));
    box.style.maxHeight = isCardMode ? 'none' : (Math.max(160, tr.height - 24) + 'px');
    box.style.overflow = isCardMode ? 'visible' : 'auto';
    box.style.left = left.toFixed(0) + 'px';
    box.style.top = top.toFixed(0) + 'px';
  }

  function hideInspector() {
    const box = root.querySelector('#hs-hover-card');
    if (box) box.classList.remove('is-open');
  }

  function buildCardInspectHtml(card, liveUnit) {
    if (!card && !liveUnit) return '';
    const name = (liveUnit && liveUnit.name) || card.name;
    const faction = (liveUnit && liveUnit.faction) || (card && card.faction) || 'frontier';
    const rarity = (liveUnit && liveUnit.rarity) || (card && card.rarity) || 'common';
    const kws = liveUnit ? liveUnit.keywords : (card.keywords || []);
    const art = cardArtHtml(card || { id: liveUnit && liveUnit.cardId, faction, art: liveUnit && liveUnit.art }, faction);
    const meta = liveUnit
      ? `${liveUnit.attack}攻 / ${liveUnit.health}${liveUnit.health < liveUnit.maxHealth ? '（满' + liveUnit.maxHealth + '）' : ''}血`
      : (card.type === 'minion' ? `${card.cost}费 · ${card.attack}/${card.health}` : `${card.cost}费 · 法术`);
    const costVal = card ? (Engine.getCardCost ? Engine.getCardCost(game, 'player', card) : card.cost) : 0;
    const atkVal = liveUnit ? liveUnit.attack : (card && (card.type === 'minion' || card.type === 'weapon') ? card.attack : null);
    const hpVal = liveUnit ? liveUnit.health : (card && card.type === 'minion' ? card.health : (card && card.type === 'weapon' ? card.durability : null));
    const desc = ((card && card.text) || '').trim();
    const kwRows = kws.map(k => `<div class="hs-hc-kw"><b>【${esc(KW_LABEL[k] || k)}】</b>${esc(KW_DESC[k] || '特殊战术关键词。')}</div>`);
    if (liveUnit && liveUnit.spellDamage > 1) kwRows.push(`<div class="hs-hc-kw"><b>【当前法强 +${liveUnit.spellDamage}】</b>在场时你所有法术的伤害/治疗/护甲均额外 +${liveUnit.spellDamage}。</div>`);
    if (liveUnit && liveUnit.frozen) kwRows.push('<div class="hs-hc-kw"><b>【已冻结】</b>下回合无法发起攻击。</div>');
    if (liveUnit && liveUnit.rushOnly) kwRows.push('<div class="hs-hc-kw"><b>【突袭首回合】</b>本回合仅限攻击敌方随从。</div>');
    const baseAtk = liveUnit ? (liveUnit.baseAttack != null ? liveUnit.baseAttack : (card && card.attack != null ? card.attack : liveUnit.attack)) : null;
    const baseHp = liveUnit ? (liveUnit.baseHealth != null ? liveUnit.baseHealth : (card && card.health != null ? card.health : liveUnit.maxHealth)) : null;
    const atkBuffed = liveUnit && baseAtk != null && liveUnit.attack > baseAtk;
    const hpBuffed = liveUnit && baseHp != null && liveUnit.maxHealth > baseHp && liveUnit.health >= liveUnit.maxHealth;
    const buffRows = [];
    if (liveUnit) {
      const list = Array.isArray(liveUnit.buffs) ? liveUnit.buffs : [];
      list.forEach(b => {
        const parts = [];
        if (b.atk || b.hp) parts.push(`${b.atk >= 0 ? '+' : ''}${b.atk || 0}/${b.hp >= 0 ? '+' : ''}${b.hp || 0}`);
        if (b.kws && b.kws.length) parts.push(b.kws.map(k => KW_LABEL[k] || k).join('、'));
        if (parts.length) buffRows.push(`<div class="hs-hc-buff"><b>▲ ${esc(b.source || '增益')}</b>${esc(parts.join(' · '))}</div>`);
      });
      if (!list.length && (atkBuffed || (baseHp != null && liveUnit.maxHealth > baseHp))) {
        const da = liveUnit.attack - (baseAtk || 0);
        const dh = liveUnit.maxHealth - (baseHp || 0);
        buffRows.push(`<div class="hs-hc-buff"><b>▲ 身材强化</b>+${Math.max(0, da)}/+${Math.max(0, dh)}（基础 ${baseAtk}/${baseHp}）</div>`);
      }
    }
    const hcDragon = rarity === 'legendary' ? frameUrl('aaa_dragon_crest.webp') : '';
    return `<div class="hs-hc-full r-${esc(rarity)}">
      ${hcDragon ? `<img class="hs-dragon-crest-img" style="width:146px;height:72px;top:-28px;left:50%;transform:translateX(-50%)" src="${esc(hcDragon)}" alt="">` : ''}
      <span class="hs-hc-corner-cost">${costVal}</span>
      <div class="hs-hc-full-bg">${art}</div>
      <div class="hs-hc-full-body">
        <div class="hs-hc-ribbon">
          <div style="font-weight:800;font-size:.9rem;color:#fffaf0;text-shadow:0 1px 3px #000">${esc(name)}</div>
        </div>
        <div class="hs-rarity-gem r-${esc(rarity)}"></div>
        ${desc ? `<div class="hs-hc-plaque"><div class="hs-hc-plaque-txt">${fmtCardText(desc)}</div></div>` : ''}
        <span class="hs-card-foot" style="margin-top:4px">${esc(RARITY_LABEL[rarity] || '普通')} · ${esc(FACTION_LABEL[faction] || '行旅')}</span>
      </div>
      ${atkVal != null ? `<span class="hs-hc-corner-atk${atkBuffed ? ' is-buffed' : ''}">${atkVal}</span>` : ''}
      ${hpVal != null ? `<span class="hs-hc-corner-hp${hpBuffed ? ' is-buffed' : ''}"${card && card.type === 'weapon' ? ' style="background:radial-gradient(circle at 35% 30%,#cbd5e1,#475569 74%)"' : ''}>${hpVal}</span>` : ''}
    </div>
    ${buffRows.length ? `<div class="hs-hc-buffs">${buffRows.join('')}</div>` : ''}
    ${kwRows.length ? `<div class="hs-hc-kws" style="margin-top:6px">${kwRows.join('')}</div>` : ''}`;
  }

  function bindEvents() {
    const table = root.querySelector('.hs-table');
    if (table) {
      table.onmousemove = updateAimArrow;
      table.onmouseleave = hideInspector;
      table.onpointerdown = () => { if (SFX && SFX.ensureBgm) SFX.ensureBgm(); };
      table.oncontextmenu = e => { if (selected) { e.preventDefault(); selected = null; render(); } };
    }

    const fullBtn = root.querySelector('[data-full]');
    if (fullBtn) fullBtn.onclick = toggleFullscreen;

    const bgmNextBtn = root.querySelector('[data-bgm-next]');
    const bgmTogBtn = root.querySelector('[data-bgm-toggle]');
    if (bgmNextBtn) {
      bgmNextBtn.onclick = e => {
        e.stopPropagation();
        if (SFX && SFX.nextBgm) {
          const name = SFX.nextBgm();
          bgmNextBtn.textContent = '♫ ' + name;
          if (bgmTogBtn) bgmTogBtn.textContent = '乐 开';
        }
      };
    }
    if (bgmTogBtn) {
      bgmTogBtn.onclick = e => {
        e.stopPropagation();
        if (SFX && SFX.toggleBgm) {
          const on = SFX.toggleBgm();
          bgmTogBtn.textContent = on ? '乐 开' : '乐 关';
          if (bgmNextBtn) bgmNextBtn.textContent = '♫ ' + (on && SFX.currentBgmName ? SFX.currentBgmName() : '音乐 关');
        }
      };
    }

    const sfxBtn = root.querySelector('[data-sfx]');
    if (sfxBtn) sfxBtn.onclick = () => { SFX.toggle(); sfxBtn.textContent = SFX.isEnabled() ? '音效 开' : '音效 关'; };

    const boardVarBtn = root.querySelector('[data-board-var]');
    if (boardVarBtn) {
      boardVarBtn.onclick = () => {
        const mx = maxBoardsForChapter(currentChapter);
        currentBoardVariant = (currentBoardVariant + 1) % (mx + 1);
        render();
      };
    }

    const weatherBtn = root.querySelector('[data-weather]');
    if (weatherBtn) {
      weatherBtn.onclick = () => {
        const curIdx = WEATHER_LIST.findIndex(w => w.key === currentWeather);
        const next = WEATHER_LIST[(curIdx + 1) % WEATHER_LIST.length];
        currentWeather = next.key;
        weatherBtn.textContent = '生态·' + next.label;
        if (canvasFx && canvasFx.setWeather) canvasFx.setWeather(currentWeather);
      };
    }

    // Left detailed history rail inspector
    const histList = (game.history && game.history.length)
      ? game.history.slice(-9)
      : game.log.slice(-7).map(line => ({ turn: game.turn, side: line.includes(game.enemy.name) ? 'enemy' : 'player', title: line.slice(0, 18), detail: line }));
    root.querySelectorAll('[data-hist-idx]').forEach(btn => {
      const openHist = () => {
        const item = histList[Number(btn.dataset.histIdx)];
        if (!item) return;
        const card = item.cardId ? game.catalog[item.cardId] : null;
        const isEnemy = item.side === 'enemy';
        const sideBadge = `<span class="hs-hc-side ${isEnemy ? 'is-enemy' : 'is-player'}">${isEnemy ? '敌方行动' : '我方行动'}</span>`;
        const cardStats = card
          ? (card.type === 'minion'
              ? `${card.cost}费 · ${card.attack}/${card.health} 随从`
              : card.type === 'weapon'
                ? `${card.cost}费 · ${card.attack}/${card.durability} 武器`
                : card.type === 'hero'
                  ? `${card.cost}费 · 英雄牌 (+${card.armor || 5}甲)`
                  : `${card.cost}费 · 法术`)
          : '';
        const cardBox = card
          ? `<div class="hs-hc-cardbox">
              <div class="hs-hc-cardbox-head"><span>${esc(card.name)}</span><span>${esc(cardStats)}</span></div>
              <div class="hs-hc-cardbox-txt">${esc(card.text || '基础作战牌。')}</div>
            </div>`
          : '';
        const html = `<div class="hs-hc-head"><span class="hs-hc-title">${sideBadge}${esc(item.title)}</span><span class="hs-hc-meta">第${item.turn || game.turn}回合</span></div>
          ${card ? `<div class="hs-hc-art">${cardArtHtml(card, card.faction)}</div>` : ''}
          <div class="hs-hc-desc">${esc(item.detail || item.title)}</div>
          ${cardBox}`;
        showInspector(btn, html);
      };
      btn.onmouseenter = openHist;
      btn.onclick = openHist;
      btn.onmouseleave = hideInspector;
    });

    // Side medals & Enemy Hero Power hover inspectors
    const bossMedal = root.querySelector('[data-medal-boss]');
    if (bossMedal) {
      bossMedal.onmouseenter = () => {
        const rules = game.bossRules.length ? game.bossRules.map(RULE_TEXT).join('；') : '无额外首领被动。';
        showInspector(bossMedal, `<div class="hs-hc-head"><span class="hs-hc-title">${esc(game.enemy.name)}</span><span class="hs-hc-meta">${esc(game.tier === 'boss' ? '灾厄首领' : game.tier === 'elite' ? '精锐强敌' : '寻常敌手')}</span></div><div class="hs-hc-desc">${esc(game.enemyDesc || '阻拦百日巡礼的强敌。')}</div><div class="hs-hc-kws"><div class="hs-hc-kw"><b>【首领战技】</b>${esc(rules)}</div></div>`);
      };
      bossMedal.onmouseleave = hideInspector;
    }
    const bondMedal = root.querySelector('[data-medal-bond]');
    if (bondMedal) {
      bondMedal.onmouseenter = () => {
        const hp = game.player.heroPower;
        showInspector(bondMedal, `<div class="hs-hc-head"><span class="hs-hc-title">双冠 · 二人合击</span><span class="hs-hc-meta">默契 Lv.${hp.level || 1}</span></div><div class="hs-hc-desc">与绯涅的关系阶段每突破一阶，两人在战场上的【二人合击】配合都会随之蜕变增强。</div><div class="hs-hc-kws"><div class="hs-hc-kw"><b>【当前合击】</b>${esc(hp.name)}：${esc(hp.desc)}</div></div>`);
      };
      bondMedal.onmouseleave = hideInspector;
    }
    const enemyPowerBtn = root.querySelector('[data-enemy-power]');
    if (enemyPowerBtn) {
      enemyPowerBtn.onmouseenter = () => {
        const ep = game.enemy.heroPower;
        showInspector(enemyPowerBtn, `<div class="hs-hc-head"><span class="hs-hc-title">敌方英雄技能 · ${esc(ep.name)}</span><span class="hs-hc-meta">${ep.cost || 2}费</span></div><div class="hs-hc-desc">${esc(ep.desc)}</div>`);
      };
      enemyPowerBtn.onmouseleave = hideInspector;
    }

    root.querySelectorAll('[data-prop]').forEach(btn => {
      btn.onclick = () => {
        const pos = centerInTable(btn);
        if (btn.dataset.prop === 'crystal') {
          SFX.propCrystal();
          if (pos && canvasFx) canvasFx.burstSpell(pos.x, pos.y, 'cyan');
        } else {
          SFX.propAnvil();
          if (pos && canvasFx) canvasFx.burstSummon(pos.x, pos.y, false);
        }
      };
    });

    // Combat Manual button & modal handlers (both top bar & floating button)
    root.querySelectorAll('[data-open-manual]').forEach(btn => {
      btn.onclick = e => { if (e && e.stopPropagation) e.stopPropagation(); showManual = true; render(); };
    });
    const closeManualBtn = root.querySelector('[data-close-manual]');
    if (closeManualBtn) closeManualBtn.onclick = () => { showManual = false; render(); };
    const manualBackdrop = root.querySelector('[data-manual-backdrop]');
    if (manualBackdrop) manualBackdrop.onclick = e => { if (e.target === manualBackdrop) { showManual = false; render(); } };
    root.querySelectorAll('[data-manual-tab]').forEach(btn => {
      btn.onclick = () => { manualTab = btn.dataset.manualTab || 'flow'; render(); };
    });

    // Interactive Draggable Chibi Feine Board Pet: drag anywhere on table OR tap to cycle bond-stage poses!
    const petEl = root.querySelector('#hs-chibi-pet');
    if (petEl && table) {
      let dragging = false, moved = false, startX = 0, startY = 0, baseLeft = 0, baseTop = 0;
      petEl.onpointerdown = e => {
        if (e.button && e.button !== 0) return;
        const tr = table.getBoundingClientRect();
        const pr = petEl.getBoundingClientRect();
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        baseLeft = pr.left - tr.left;
        baseTop = pr.top - tr.top;
        petEl.classList.add('is-dragging');
        if (petEl.setPointerCapture) { try { petEl.setPointerCapture(e.pointerId); } catch (_e) {} }
      };
      petEl.onpointermove = e => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 6) moved = true;
        if (!moved) return;
        const tr = table.getBoundingClientRect();
        const w = petEl.offsetWidth || 136;
        const h = petEl.offsetHeight || 136;
        const nx = Math.max(4, Math.min(tr.width - w - 4, baseLeft + dx));
        const ny = Math.max(36, Math.min(tr.height - h - 4, baseTop + dy));
        petPos = { left: Math.round(nx), top: Math.round(ny) };
        petEl.style.left = petPos.left + 'px';
        petEl.style.top = petPos.top + 'px';
        petEl.style.right = 'auto';
        petEl.style.bottom = 'auto';
      };
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        petEl.classList.remove('is-dragging');
        if (!moved) {
          const poses = getUnlockedPetPoses();
          const pose = poses[petTapIdx % poses.length] || 'idle';
          petTapIdx += 1;
          const fxPool = ['heal', 'buff', 'draw', 'spell'];
          const sfxPool = ['propCrystal', 'heal', 'armor', 'pickup'];
          const sfxKey = sfxPool[petTapIdx % sfxPool.length];
          if (SFX[sfxKey]) SFX[sfxKey]();
          triggerPetReaction(pose, '', fxPool[petTapIdx % fxPool.length]);
        }
      };
      petEl.onpointerup = endDrag;
      petEl.onpointercancel = endDrag;
    }

    // Discover 3-choice buttons
    root.querySelectorAll('[data-discover]').forEach(btn => {
      btn.onclick = () => {
        if (busy) return;
        SFX.draw();
        Engine.chooseDiscover(game, Number(btn.dataset.discover));
        newlyDrawnIdx = game.player.hand.length - 1;
        render();
        newlyDrawnIdx = -1;
      };
    });

    // Player equipped weapon click to swing
    const wepBtn = root.querySelector('[data-player-weapon]');
    if (wepBtn) {
      wepBtn.onmouseenter = () => {
        const w = game.player.weapon;
        if (w) showInspector(wepBtn, buildCardInspectHtml(game.catalog[w.cardId] || w, null), true);
      };
      wepBtn.onmouseleave = hideInspector;
      wepBtn.onclick = () => {
        if (busy) return;
        hideInspector();
        SFX.pickup();
        if (selected && selected.kind === 'hero_attack') { selected = null; render(); return; }
        selected = { kind: 'hero_attack' };
        render();
      };
    }

    const powerBtn = root.querySelector('[data-hero-power]');
    if (powerBtn) {
      powerBtn.onmouseenter = () => {
        if (selected) { hideInspector(); return; }
        const hp = game.player.heroPower;
        showInspector(powerBtn, `<div class="hs-hc-head"><span class="hs-hc-title">${esc(hp.name)}</span><span class="hs-hc-meta">${hp.cost || 2}费 · 每回合1次</span></div><div class="hs-hc-desc">${esc(hp.desc)}</div><div class="hs-hc-kws"><div class="hs-hc-kw"><b>【释放方式】</b>点击技能币蓄力后，再点击任意敌方随从或敌方英雄（可无视嘲讽）。</div></div>`);
      };
      powerBtn.onmouseleave = hideInspector;
      powerBtn.onclick = () => {
        if (busy) return;
        const hp = game.player.heroPower;
        if (!hp || hp.passive) return;
        hideInspector();
        SFX.pickup();
        if (!hp.damage) { executePlayerHeroPower('enemy_hero'); return; }
        if (selected && selected.kind === 'hero_power') { selected = null; render(); return; }
        selected = { kind: 'hero_power' };
        render();
      };
    }

    root.querySelectorAll('[data-card]').forEach(btn => {
      btn.onmouseenter = () => {
        if (selected) { hideInspector(); return; }
        const c = game.catalog[game.player.hand[Number(btn.dataset.card)]];
        if (c) showInspector(btn, buildCardInspectHtml(c, null), true);
      };
      btn.onmouseleave = hideInspector;
      btn.onclick = () => {
        if (busy) return;
        hideInspector();
        SFX.pickup();
        const index = Number(btn.dataset.card);
        const c = game.catalog[game.player.hand[index]];
        if (!c) return;
        if (selected && selected.kind === 'card' && selected.index === index) {
          selected = null; render(); return;
        }
        if (Engine.requiresTarget(c)) {
          const valid = Engine.getValidTargets(game, 'player', c);
          if (!valid.length && c.type === 'spell') { showToast('当前没有合法目标', true); return; }
          if (valid.length) {
            selected = { kind: 'card', index };
            render();
            return;
          }
        }
        executePlayerCard(index);
      };
    });

    root.querySelectorAll('[data-unit]').forEach(btn => {
      btn.onmouseenter = () => {
        const uid = btn.dataset.unit;
        const sideKey = btn.dataset.side;
        if (selected) {
          hideInspector();
          const unit = game.enemy.board.find(u => u.uid === uid);
          const lethal = sideKey === 'enemy' && unit && isTargetableUnit(unit, 'enemy') && isSelectedActionLethal(uid);
          aimLethal = lethal;
          btn.classList.toggle('is-lethal-cursor', Boolean(lethal));
          return;
        }
        const unit = [...game.player.board, ...game.enemy.board].find(u => u.uid === uid);
        if (unit) showInspector(btn, buildCardInspectHtml(game.catalog[unit.cardId], unit), true);
      };
      btn.onmouseleave = () => {
        aimLethal = false;
        btn.classList.remove('is-lethal-cursor');
        hideInspector();
      };
      btn.onclick = () => {
        if (busy) return;
        hideInspector();
        const uid = btn.dataset.unit;
        const sideKey = btn.dataset.side;
        if (selected && selected.kind === 'hero_power' && sideKey === 'enemy') {
          const targetUnit = game.enemy.board.find(u => u.uid === uid);
          if (!targetUnit || !isTargetableUnit(targetUnit, 'enemy')) {
            showToast(targetUnit && targetUnit.keywords.includes('elusive') ? '无法以扰魔随从为英雄技能目标' : '该随从当前无法被英雄技能指定', true);
            return;
          }
          executePlayerHeroPower(uid); return;
        }
        if (selected && selected.kind === 'card') {
          const c = game.catalog[game.player.hand[selected.index]];
          if (c && Engine.getValidTargets(game, 'player', c).includes(uid)) {
            executePlayerCard(selected.index, uid); return;
          }
        }
        if (sideKey === 'player') {
          if (selected && selected.kind === 'attack' && selected.uid === uid) {
            selected = null; render(); return;
          }
          const unit = game.player.board.find(u => u.uid === uid);
          if (!unit || unit.attacksLeft <= 0 || unit.attack <= 0) {
            showToast(unit && unit.frozen ? '该随从已被冻结，下回合方可行动' : '该随从本回合无法攻击', true); return;
          }
          SFX.pickup();
          selected = { kind: 'attack', uid };
          render();
        } else if (selected && selected.kind === 'attack') {
          executePlayerAttack(selected.uid, uid);
        } else if (selected && selected.kind === 'hero_attack') {
          executePlayerHeroAttack(uid);
        }
      };
    });

    const enemyHero = root.querySelector('[data-enemy-hero]');
    if (enemyHero) {
      enemyHero.onmouseenter = () => {
        hideInspector();
        const lethal = selected && isTargetableEnemyHero() && isSelectedActionLethal('enemy_hero');
        aimLethal = lethal;
        enemyHero.classList.toggle('is-lethal-cursor', Boolean(lethal));
      };
      enemyHero.onmouseleave = () => {
        aimLethal = false;
        enemyHero.classList.remove('is-lethal-cursor');
      };
      enemyHero.onclick = () => {
        if (!selected || busy) return;
        if (selected.kind === 'hero_power') executePlayerHeroPower('enemy_hero');
        else if (selected.kind === 'attack') executePlayerAttack(selected.uid, 'hero');
        else if (selected.kind === 'hero_attack') executePlayerHeroAttack('hero');
        else if (selected.kind === 'card') {
          const c = game.catalog[game.player.hand[selected.index]];
          if (c && Engine.getValidTargets(game, 'player', c).includes('enemy_hero')) {
            executePlayerCard(selected.index, 'enemy_hero');
          }
        }
      };
    }

    const endBtn = root.querySelector('[data-end]');
    if (endBtn) {
      endBtn.onclick = async () => {
        if (busy || game.active !== 'player') return;
        busy = true;
        selected = null;
        SFX.endTurnFlip();
        try {
          const prevEvLen = (game.lastEvents || []).length;
          Engine.endTurn(game, 'player');
          render();
          flushEngineEvents(prevEvLen);
          await runAnimatedEnemyTurn();
        } catch (err) {
          showToast(err.message, true);
        } finally {
          busy = false;
        }
      };
    }
  }

  async function renderResult() {
    const r = Engine.result(game);
    r.battle_log = game.log.slice(-24);
    r.summary = `${r.winner === 'player' ? '我方胜利' : r.winner === 'draw' ? '双方同归于尽' : '我方战败'}；共${r.turns}回合；我方余${r.player_health}血/${r.player_armor}甲，${r.enemy_name}余${r.enemy_health}血。`;
    const payloadText = '[CARD_BATTLE_RESULT] ' + JSON.stringify(r);

    if (r.winner === 'player') SFX.victory(); else SFX.defeat();

    if (MVU) {
      await MVU.update(s => {
        const prev = s.最近战果 && s.最近战果.battle_id;
        s.最近战果 = r;
        s.进行中战斗 = {};
        s.统计 = s.统计 || { 胜利: 0, 失败: 0 };
        if (prev !== r.battle_id) {
          if (r.winner === 'player') s.统计.胜利 = Number(s.统计.胜利 || 0) + 1;
          else if (r.winner === 'enemy') s.统计.失败 = Number(s.统计.失败 || 0) + 1;
        }
      });
    }

    const enemyIds = Array.isArray(game.enemyDeckIds) && game.enemyDeckIds.length
      ? game.enemyDeckIds
      : [...(game.enemy.deck || []), ...(game.enemy.hand || []), ...(game.enemy.graveyard || []), ...(game.enemy.board || []).map(u => u.cardId)].filter(id => id && id !== 'tok_the_coin');
    const deckCounts = {};
    enemyIds.forEach(id => { deckCounts[id] = (deckCounts[id] || 0) + 1; });
    const deckEntries = Object.entries(deckCounts)
      .map(([id, cnt]) => ({ id, cnt, card: game.catalog[id] || { id, name: id, cost: 0, rarity: 'common', text: '' } }))
      .sort((a, b) => (a.card.cost - b.card.cost) || a.card.name.localeCompare(b.card.name, 'zh-CN'));
    const legTotal = enemyIds.filter(id => game.catalog[id] && game.catalog[id].rarity === 'legendary').length;
    const enemyDeckHtml = `<div id="lrh-enemy-deck-box" class="hs-enemy-deck-box" style="display:none">
      <div class="hs-enemy-deck-head">
        <span>${esc(game.enemy.name)} · 完整 30 张构筑（传说 ${legTotal} 张）</span>
        <span>悬停/点击卡牌查看详情</span>
      </div>
      <div class="hs-enemy-deck-grid">
        ${deckEntries.map(({ id, cnt, card }) => `<div class="hs-ed-row r-${esc(card.rarity || 'common')}" data-ed-card="${esc(id)}" title="${esc(card.name + '（' + card.cost + '费）' + (card.text ? '：' + card.text : ''))}">
          <span class="hs-ed-cost">${card.cost}</span>
          <span class="hs-ed-name">${esc(card.name)}</span>
          ${cnt > 1 ? `<span class="hs-ed-cnt">×${cnt}</span>` : ''}
        </div>`).join('')}
      </div>
    </div>`;

    root.innerHTML = `<main class="hs-table"${getBoardStyle()}>
      <canvas id="hs-vfx-canvas" class="hs-vfx-canvas"></canvas>
      <aside id="hs-hover-card" class="hs-hover-card" aria-hidden="true"></aside>
      <section class="hs-overlay">
        <div style="font-size:.7rem;letter-spacing:.2em;color:var(--gold)">同命誓火 · 牌局终结</div>
        <h2>${r.winner === 'player' ? '胜 利' : r.winner === 'draw' ? '平 局' : '战 败'}</h2>
        <p>${esc(r.summary)}</p>
        <div class="hs-log-box">${r.battle_log.map(l => '<div>· ' + esc(l) + '</div>').join('')}</div>
        ${enemyDeckHtml}
        <div class="hs-result-actions">
          <button type="button" class="hs-cta-ghost" id="lrh-toggle-enemy-deck">查看敌方构筑（${enemyIds.length}张）</button>
          <button type="button" class="hs-cta" id="lrh-continue" ${sentContinue ? 'disabled' : ''}>${sentContinue ? '已回传战果，等待剧情推进…' : '回传战果并生成实战剧情'}</button>
        </div>
      </section>
    </main>`;
    mountCanvasFx();
    if (canvasFx && r.winner === 'player') {
      canvasFx.burstSummon(320, 180, true);
    }

    const deckToggleBtn = root.querySelector('#lrh-toggle-enemy-deck');
    const deckBox = root.querySelector('#lrh-enemy-deck-box');
    if (deckToggleBtn && deckBox) {
      deckToggleBtn.onclick = () => {
        const open = deckBox.style.display === 'none';
        deckBox.style.display = open ? 'block' : 'none';
        deckToggleBtn.textContent = open ? '收起敌方构筑' : `查看敌方构筑（${enemyIds.length}张）`;
      };
      deckBox.querySelectorAll('[data-ed-card]').forEach(row => {
        const show = () => {
          const c = game.catalog[row.dataset.edCard];
          if (c) showInspector(row, buildCardInspectHtml(c, null), true);
        };
        row.onmouseenter = show;
        row.onclick = show;
        row.onmouseleave = hideInspector;
      });
    }

    const btn = root.querySelector('#lrh-continue');
    if (btn && !sentContinue) {
      btn.onclick = async () => {
        if (sentContinue) return;
        sentContinue = true;
        btn.disabled = true;
        btn.textContent = '正在回传战果…';
        try {
          const ok = MVU ? await MVU.sendBattleContinuation(payloadText) : false;
          if (!ok) {
            sentContinue = false;
            btn.disabled = false;
            btn.textContent = '回传战果并生成实战剧情';
            if (navigator.clipboard) await navigator.clipboard.writeText(payloadText).catch(() => {});
          } else {
            btn.textContent = '已回传战果，剧情生成中…';
          }
        } catch (_err) {
          sentContinue = false;
          btn.disabled = false;
          btn.textContent = '回传战果并生成实战剧情';
        }
      };
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (root.requestFullscreen) await root.requestFullscreen();
      else root.classList.toggle('lrh-full-fallback');
      setTimeout(() => { if (canvasFx && canvasFx.resize) canvasFx.resize(); }, 80);
    } catch (_err) {
      root.classList.toggle('lrh-full-fallback');
    }
  }

  async function boot() {
    let battle = readBattleConfig();
    for (let i = 0; i < 20 && !battle; i += 1) {
      await wait(120);
      battle = readBattleConfig();
    }
    if (!battle) {
      root.innerHTML = '<section class="lrh-boot-box"><h3>未读取到战斗配置</h3><p>请确认本楼层包含合法的 HearthBattle JSON，或刷新当前消息。</p></section>';
      return;
    }
    const fullStat = MVU ? MVU.readFull() : {};
    const combat = (fullStat && fullStat.战斗系统) || {};
    artBaseUrl = String(combat.图床前缀 || globalThis.LR_CARD_ART_BASE || 'https://testingcf.jsdelivr.net/gh/yatexy/aldevia-hearth-assets@main/').trim();
    currentChapter = Math.max(1, Math.min(8, Number((fullStat && fullStat.旅程 && fullStat.旅程.篇章) || 1)));
    if (SFX && SFX.initBase) SFX.initBase(normArtBase(), ASSET_VER && !ASSET_VER.includes('BUILD_VER') ? ASSET_VER : '', currentChapter);
    currentWeather = CHAPTER_WEATHER[currentChapter - 1] || 'sunny';
    currentBoardVariant = 0;
    userAvatarUrl = detectUserAvatarUrl();
    const bondStage = (fullStat && fullStat.关系 && fullStat.关系.关系阶段) || '敌对未婚夫妻';
    const deckId = combat.当前套牌ID || '默认套牌';
    let savedDeck = (combat.已保存套牌 && Array.isArray(combat.已保存套牌[deckId])) ? combat.已保存套牌[deckId].slice() : null;
    try {
      const wins = [globalThis, typeof parent !== 'undefined' ? parent : null, typeof top !== 'undefined' ? top : null].filter(Boolean);
      // 1. Always prefer the user's latest saved 30-card deck from deckbuilder (survives cross-floor edits!)
      let localDeck = null;
      for (const w of wins) {
        try {
          const rawSaved = w.localStorage && w.localStorage.getItem('lr_saved_decks_v1');
          if (!rawSaved) continue;
          const map = JSON.parse(rawSaved);
          if (map && Array.isArray(map[deckId]) && map[deckId].length === 30) {
            localDeck = map[deckId].slice();
            break;
          }
        } catch (_e) {}
      }
      if (localDeck) {
        savedDeck = localDeck;
        if (MVU) {
          MVU.update(s => {
            s.已保存套牌 = s.已保存套牌 || {};
            s.已保存套牌[deckId] = localDeck.slice();
            s.当前套牌ID = deckId;
          }).then(() => MVU.flush()).catch(() => {});
        }
      } else {
        // 2. Fallback: merge OpeningHome 28+2 starter picks if deck is still 28 cards
        let rawPick = null;
        for (const w of wins) {
          try { if (w.localStorage) { rawPick = w.localStorage.getItem('lr_init_starter_picks_v1'); if (rawPick) break; } } catch (_e) {}
        }
        if (rawPick && deckId === '默认套牌' && Array.isArray(savedDeck) && savedDeck.length <= 28) {
          const pk = JSON.parse(rawPick);
          if (pk && pk.prince && pk.feine) {
            const cleaned = savedDeck.filter(id => !String(id).startsWith('init_prince_') && !String(id).startsWith('init_feine_'));
            while (cleaned.length > 28) cleaned.pop();
            cleaned.push(pk.prince, pk.feine);
            savedDeck = cleaned;
            if (MVU) {
              MVU.update(s => {
                s.卡牌收藏 = s.卡牌收藏 || {};
                s.卡牌收藏[pk.prince] = Math.max(1, Number(s.卡牌收藏[pk.prince] || 0));
                s.卡牌收藏[pk.feine] = Math.max(1, Number(s.卡牌收藏[pk.feine] || 0));
                s.已保存套牌 = s.已保存套牌 || {};
                s.已保存套牌.默认套牌 = cleaned.slice();
                s.初始流派已选 = { prince: pk.prince, feine: pk.feine };
              }).then(() => MVU.flush()).catch(() => {});
            }
          }
        }
      }
    } catch (_e) {}
    const customCards = Object.values((combat && combat.自制卡牌库) || {}).filter(c => c && c.id);
    const mergedCards = customCards.length ? [...CARDS, ...customCards.filter(cc => !CARDS.some(x => x.id === cc.id))] : CARDS;
    const playerDeck = (Array.isArray(savedDeck) && savedDeck.length === 30) ? savedDeck : Engine.defaultStarterDeck(mergedCards);

    if (combat.进行中战斗 && combat.进行中战斗.battleId === battle.battle_id && !combat.进行中战斗.winner) {
      game = Engine.rehydrateGame(combat.进行中战斗);
    } else {
      // Force 100% script-side true cryptographic random dice for enemy deck & RNG (never AI-rolled!)
      const cleanBattle = JSON.parse(JSON.stringify(battle));
      if (cleanBattle.enemy && Array.isArray(cleanBattle.enemy.deck_ids)) delete cleanBattle.enemy.deck_ids;
      cleanBattle.enemy = cleanBattle.enemy || {};
      if (!cleanBattle.boss_preset && !cleanBattle.preset_id) {
        cleanBattle.enemy.deck_recipe = Object.assign({ chapter: currentChapter }, cleanBattle.enemy.deck_recipe || {});
      }
      let trueSeed = String(battle.battle_id || 'lr') + '::' + (typeof Date !== 'undefined' ? Date.now() : 0) + '::' + Math.random().toString(36).slice(2);
      try {
        if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
          const buf = new Uint32Array(4);
          crypto.getRandomValues(buf);
          trueSeed = String(battle.battle_id || 'lr') + '::' + Array.from(buf).map(n => n.toString(16)).join('-');
        }
      } catch (_e) {}
      game = Engine.createGame({
        cards: mergedCards,
        bossPresets: BOSS_PRESETS,
        battle: cleanBattle,
        seed: trueSeed,
        playerDeck,
        playerName: '王子与绯涅',
        bondStage,
        enableMulligan: true,
        lenient: true
      });
      if (MVU) MVU.update(s => { s.战斗请求 = cleanBattle; });
    }
    preloadDeckArt(game);
    render();
  }

  boot();
})();