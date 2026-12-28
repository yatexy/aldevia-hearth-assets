/* Aldevia Hearth Cloud App Bundle (lr-status-css) v=my70v2bf */
(function(){
  if (typeof document !== 'undefined' && !document.getElementById("lr-status-css")) {
    const st = document.createElement('style');
    st.id = "lr-status-css";
    st.textContent = ":root{color-scheme:dark}\n.lr-desk{\n  --ink:#2b1d15;--ink-soft:#5e4637;--ink-faint:#856a57;\n  --crimson:#8f2136;--crimson-hi:#b82d47;--gold:#9e6d20;--gold-hi:#dfb56b;\n  --parchment-a:#f6edd9;--parchment-b:#eadbc0;--parchment-edge:#d5c19e;\n  --leather-a:#3b181f;--leather-b:#1f0c11;--brass:#d5a858;\n  box-sizing:border-box;width:100%;max-width:860px;margin:.6rem auto;padding:18px 14px 14px;\n  border-radius:14px;\n  background:radial-gradient(ellipse at 50% 45%,rgba(34,20,16,.55),rgba(14,8,8,.92)),#1a100d;\n  background-size:cover;background-position:center;\n  box-shadow:0 18px 44px rgba(0,0,0,.62),inset 0 0 0 1px rgba(213,168,88,.25);\n  font-family:\"Noto Serif SC\",\"Source Han Serif SC\",\"Songti SC\",Georgia,serif;color:var(--ink);\n}\n.lr-desk *{box-sizing:border-box}\n.lr-book-stage{position:relative;perspective:1800px}\n\n/* Top Silk Ribbon Bookmarks */\n.lr-ribbons{display:flex;justify-content:center;gap:5px;padding:0 18px;margin-bottom:-6px;position:relative;z-index:12;flex-wrap:wrap}\n.lr-ribbon{\n  appearance:none;border:none;cursor:pointer;position:relative;\n  display:inline-flex;align-items:center;gap:4px;\n  padding:6px 12px 10px;border-radius:7px 7px 0 0;\n  font:inherit;font-size:.73rem;font-weight:700;letter-spacing:.05em;color:#f8ebd2;\n  background:linear-gradient(180deg,#52242e,#36141c);\n  border:1px solid rgba(223,181,107,.42);border-bottom:none;\n  box-shadow:0 -2px 8px rgba(0,0,0,.38);\n  transform:translateY(4px);transition:transform .18s cubic-bezier(.22,1,.36,1),filter .18s ease,box-shadow .18s ease;\n}\n.lr-ribbon i{font-style:normal;font-size:.82rem}\n.lr-ribbon.rb-1{background:linear-gradient(180deg,#8b2236,#5b1322)}\n.lr-ribbon.rb-2{background:linear-gradient(180deg,#7c541f,#4e3310)}\n.lr-ribbon.rb-3{background:linear-gradient(180deg,#25466d,#152a45)}\n.lr-ribbon.rb-4{background:linear-gradient(180deg,#245946,#14382b)}\n.lr-ribbon.rb-5{background:linear-gradient(180deg,#593b6b,#341f42)}\n.lr-ribbon.rb-6{background:linear-gradient(180deg,#6e4324,#442713)}\n.lr-ribbon:hover{transform:translateY(0);filter:brightness(1.14)}\n.lr-ribbon[aria-selected=\"true\"]{\n  transform:translateY(-2px);z-index:15;color:#fff7e2;\n  border-color:#f6d48a;box-shadow:0 -4px 14px rgba(223,181,107,.35),0 4px 10px rgba(0,0,0,.45);\n}\n\n/* Leather Hardcover */\n.lr-book-cover{\n  position:relative;padding:10px 11px 8px;border-radius:11px;\n  background:linear-gradient(135deg,var(--leather-a) 0%,var(--leather-b) 50%,#2b1017 100%);\n  border:1.5px solid rgba(213,168,88,.58);\n  box-shadow:0 20px 42px rgba(0,0,0,.72),inset 0 0 0 2px rgba(213,168,88,.18);\n}\n.lr-clasp{position:absolute;width:18px;height:18px;border:2.5px solid var(--brass);pointer-events:none;z-index:10;opacity:.85}\n.lr-clasp.tl{top:4px;left:4px;border-right:none;border-bottom:none;border-radius:5px 0 0 0}\n.lr-clasp.tr{top:4px;right:4px;border-left:none;border-bottom:none;border-radius:0 5px 0 0}\n.lr-clasp.bl{bottom:4px;left:4px;border-right:none;border-top:none;border-radius:0 0 0 5px}\n.lr-clasp.br{bottom:4px;right:4px;border-left:none;border-top:none;border-radius:0 0 5px 0}\n\n/* Stacked Paper Block */\n.lr-paper-stack{\n  position:relative;border-radius:6px;overflow:hidden;\n  background:linear-gradient(90deg,#d8c4a0 0%,#f5ecda 2.5%,#f6eedc 47%,#dcc8a4 50%,#f6eedc 53%,#f4ead6 97.5%,#d4be98 100%);\n  box-shadow:inset 0 0 0 1px rgba(120,86,42,.38),0 4px 0 #cbb58e,0 7px 0 #b39b74,0 10px 18px rgba(0,0,0,.55);\n  min-height:515px;\n}\n.lr-spine-shadow{\n  position:absolute;top:0;bottom:0;left:50%;width:34px;transform:translateX(-50%);pointer-events:none;z-index:5;\n  background:linear-gradient(90deg,transparent 0%,rgba(66,42,20,.14) 36%,rgba(42,24,10,.34) 50%,rgba(66,42,20,.14) 64%,transparent 100%);\n}\n.lr-spread{display:grid;grid-template-columns:1fr 1fr;min-height:515px;position:relative;transform-style:preserve-3d}\n.lr-spread[hidden]{display:none!important}\n.lr-spread.lr-flip-next{animation:lrFlipNext .36s cubic-bezier(.22,1,.36,1)}\n.lr-spread.lr-flip-prev{animation:lrFlipPrev .36s cubic-bezier(.22,1,.36,1)}\n@keyframes lrFlipNext{0%{opacity:.35;transform:rotateY(-10deg) scale(.985)}100%{opacity:1;transform:none}}\n@keyframes lrFlipPrev{0%{opacity:.35;transform:rotateY(10deg) scale(.985)}100%{opacity:1;transform:none}}\n\n.lr-spread-full{display:block}\n.lr-page{position:relative;padding:16px 20px 32px;display:flex;flex-direction:column;min-width:0}\n.lr-page-left{padding-right:24px}\n.lr-page-right{padding-left:24px}\n.lr-page-full{position:relative;padding:10px 12px 28px}\n.lr-scroll-body{flex:1;max-height:445px;overflow:auto;padding-right:4px}\n.lr-scroll-body::-webkit-scrollbar{width:5px}\n.lr-scroll-body::-webkit-scrollbar-thumb{background:rgba(138,93,28,.35);border-radius:99px}\n\n.lr-folio{\n  position:absolute;left:18px;right:18px;bottom:8px;display:flex;justify-content:space-between;align-items:center;\n  font-size:.64rem;color:var(--ink-faint);border-top:1px solid rgba(138,93,28,.22);padding-top:4px;\n}\n.lr-folio em{font-style:normal;letter-spacing:.08em}\n.lr-folio-full{left:14px;right:14px;bottom:5px}\n\n.lr-pg-head{\n  display:flex;justify-content:space-between;align-items:baseline;gap:8px;\n  margin:0 0 9px;padding-bottom:5px;border-bottom:1.5px double rgba(138,93,28,.42);\n  font-size:.86rem;color:var(--crimson);letter-spacing:.08em;font-weight:800;\n}\n.lr-pg-head small{font-size:.66rem;color:var(--gold);font-weight:600;letter-spacing:.04em}\n\n/* Page 1: Emblem + Title + Dial + Primary 2x2 */\n.lr-emblem-crest{width:100%;height:78px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;overflow:hidden}\n.lr-emblem-crest img{max-height:78px;max-width:100%;object-fit:contain;mix-blend-mode:multiply;opacity:.94}\n.lr-title-block{text-align:center;margin-bottom:10px}\n.lr-kicker{display:block;font-size:.64rem;color:var(--gold);letter-spacing:.18em;font-weight:700}\n.lr-title-block h2{margin:3px 0 0;font-size:1.38rem;color:var(--ink);letter-spacing:.14em;font-weight:900}\n\n.lr-dial-row{\n  display:flex;align-items:center;gap:12px;padding:8px 12px;margin-bottom:10px;\n  border-radius:9px;background:rgba(138,93,28,.09);border:1px solid rgba(138,93,28,.28);\n}\n.lr-dial{position:relative;width:58px;height:58px;flex:none}\n.lr-dial-num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}\n.lr-dial-num b{font-size:1.05rem;color:var(--crimson);font-weight:900}\n.lr-dial-num small{font-size:.58rem;color:var(--ink-soft)}\n.lr-dial-meta{display:flex;flex-direction:column;gap:2px;min-width:0}\n.lr-seal{\n  display:inline-block;align-self:flex-start;padding:2px 9px;border-radius:4px;\n  background:var(--crimson);color:#fff6e5;font-size:.68rem;font-weight:700;letter-spacing:.08em;\n}\n.lr-dial-meta em{font-style:normal;font-size:.76rem;color:var(--ink);font-weight:700}\n.lr-dial-meta small{font-size:.66rem;color:var(--ink-soft)}\n\n.lr-primary{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.lr-cell{\n  padding:8px 10px;border-radius:7px;background:rgba(255,250,238,.66);\n  border:1px solid rgba(138,93,28,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.7);\n}\n.lr-cell small{display:block;font-size:.64rem;color:var(--ink-faint);letter-spacing:.08em}\n.lr-cell strong{display:block;margin:2px 0;font-size:.94rem;color:var(--ink);font-weight:800}\n.lr-cell em{display:block;font-style:normal;font-size:.66rem;color:var(--gold);font-weight:600}\n.lr-track{height:6px;margin-top:5px;border-radius:999px;background:rgba(138,93,28,.2);overflow:hidden}\n.lr-track i{display:block;height:100%;width:0;border-radius:999px;background:linear-gradient(90deg,var(--crimson),#d69b36);transition:width .35s ease}\n\n/* Page 2: Feine Portrait + Ledger + TOC */\n.lr-oath-banner{\n  display:flex;align-items:center;gap:11px;padding:9px 11px;margin-bottom:12px;\n  border-radius:9px;background:linear-gradient(95deg,rgba(143,33,54,.1),rgba(255,250,238,.65));\n  border:1px solid rgba(143,33,54,.32);border-left:3.5px solid var(--crimson);\n}\n.lr-feine-badge{width:54px;height:54px;flex:none;border-radius:50%;overflow:hidden;border:2px solid var(--gold);box-shadow:0 3px 10px rgba(43,29,21,.28)}\n.lr-feine-badge img{width:100%;height:100%;object-fit:cover;display:block}\n.lr-oath-copy p{margin:0;font-size:.78rem;color:var(--ink);line-height:1.5;font-style:italic}\n\n.lr-ledger{display:flex;flex-direction:column;gap:6px;margin-bottom:13px}\n.lr-ledger-row{\n  display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;\n  border-radius:6px;background:rgba(255,250,238,.6);border:1px solid rgba(138,93,28,.24);font-size:.74rem;\n}\n.lr-ledger-row span{color:var(--ink-soft);flex:none}\n.lr-ledger-row b{color:var(--ink);text-align:right;font-weight:700}\n.lr-threat-hot{color:#b05a10!important}.lr-threat-danger{color:#b31d36!important}\n\n.lr-toc{display:flex;flex-direction:column;gap:5px}\n.lr-toc button{\n  appearance:none;text-align:left;cursor:pointer;font:inherit;\n  display:flex;justify-content:space-between;align-items:center;gap:8px;\n  padding:7px 10px;border-radius:6px;background:rgba(255,250,238,.58);\n  border:1px solid rgba(138,93,28,.26);transition:background .14s ease,border-color .14s ease,transform .14s ease;\n}\n.lr-toc button:hover{background:#fff8ea;border-color:var(--crimson);transform:translateX(3px)}\n.lr-toc button b{font-size:.76rem;color:var(--ink)}\n.lr-toc button small{font-size:.64rem;color:var(--ink-faint)}\n\n/* Page 3 & 4: Party & Chronicle */\n.lr-party-grid{display:flex;flex-direction:column;gap:9px}\n.lr-member{\n  padding:10px 12px;border-radius:8px;background:rgba(255,250,238,.74);\n  border:1px solid rgba(138,93,28,.28);border-left:4px solid var(--gold);\n  box-shadow:0 2px 6px rgba(43,29,21,.06);\n}\n.lr-member.m-user{border-left-color:#b88224}\n.lr-member.m-feine{border-left-color:#a8243c}\n.lr-member.m-cecilia{border-left-color:#3a6a9c}\n.lr-member.m-mirsha{border-left-color:#2f7d57}\n.lr-member strong{display:block;font-size:.82rem;color:var(--ink);margin-bottom:3px}\n.lr-member span{display:block;font-size:.73rem;color:var(--ink-soft);line-height:1.45}\n\n.lr-chapter{margin:0 0 11px}\n.lr-chapter h3{margin:0 0 5px;font-size:.76rem;color:var(--crimson);letter-spacing:.06em;border-bottom:1px dashed rgba(138,93,28,.35);padding-bottom:3px}\n.lr-sites{display:grid;grid-template-columns:1fr 1fr;gap:5px}\n.lr-site{padding:5px 7px;border-radius:5px;border-left:3px solid rgba(138,93,28,.38);background:rgba(255,250,238,.66);font-size:.71rem;color:var(--ink)}\n.lr-site.is-done{border-left-color:#2e7d52;background:rgba(226,245,232,.72)}\n.lr-site.is-current{border-left-color:var(--crimson);background:rgba(255,232,212,.92);font-weight:700;box-shadow:0 0 0 1px rgba(143,33,54,.35)}\n.lr-site em{display:block;font-style:normal;font-size:.61rem;color:var(--ink-faint);margin-top:2px}\n\n.lr-verse-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}\n.lr-verse-card{padding:8px 10px;border-radius:7px;border:1px solid rgba(138,93,28,.32);background:rgba(255,250,238,.74)}\n.lr-verse-place{display:block;font-size:.64rem;color:var(--ink-faint)}\n.lr-verse{display:block;margin-top:2px;font-size:1rem;color:var(--crimson);letter-spacing:.16em;font-weight:800}\n.lr-verse-note,.lr-empty{margin:0 0 8px;font-size:.74rem;color:var(--ink-soft);line-height:1.6}\n\n/* Page 5 & 6: Deckbuilder Split Across Left & Right Pages */\n.lr-search-bar{display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-bottom:6px}\n.lr-search-input{flex:1;min-width:130px;padding:5px 8px;border-radius:6px;border:1px solid rgba(138,93,28,.45);background:#fffaf0;color:var(--ink);font:inherit;font-size:.72rem}\n.lr-search-meta{font-size:.64rem;color:var(--ink-soft);white-space:nowrap}\n.lr-filter-row{display:flex;gap:3px;flex-wrap:wrap;margin-bottom:5px}\n.lr-filter-btn{appearance:none;border:1px solid rgba(138,93,28,.36);background:rgba(255,250,238,.72);color:var(--ink-soft);font:inherit;font-size:.64rem;padding:2px 6px;border-radius:4px;cursor:pointer}\n.lr-filter-btn.is-active{border-color:var(--crimson);background:var(--crimson);color:#fff6e8;font-weight:700}\n.lr-mini-btn{appearance:none;border:1px solid rgba(138,93,28,.45);background:#fff8eb;color:var(--ink);font:inherit;font-size:.68rem;padding:4px 8px;border-radius:5px;cursor:pointer;font-weight:600}\n.lr-mini-btn:hover:not([disabled]){border-color:var(--crimson);background:#fff}\n.lr-mini-btn.is-primary{background:linear-gradient(180deg,#a6263e,#7a1629);color:#fff6e5;border-color:#681222}\n.lr-mini-btn[disabled]{opacity:.42;cursor:not-allowed}\n.lr-deck-msg{margin:4px 0 6px;font-size:.7rem;color:var(--crimson);font-weight:700}\n\n.lr-hs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:6px;margin-top:6px}\n.lr-hs-card{\n  position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:178px;padding:0;\n  border-radius:9px;overflow:hidden;border:2px solid #8a6c42;background:#161018;color:#fff;\n  text-align:center;cursor:pointer;opacity:.68;filter:saturate(.76);\n  box-shadow:0 3px 8px rgba(43,29,21,.32);transition:transform .14s ease,opacity .14s ease,filter .14s ease;\n}\n.lr-hs-card:hover{transform:translateY(-2px);opacity:.98;filter:none;border-color:#e8ba54}\n.lr-hs-card.r-rare{border-color:#4b9fd4}.lr-hs-card.r-epic{border-color:#a86fd9}.lr-hs-card.r-legendary{border-color:#d8b04c}\n.lr-hs-card.is-in-deck{opacity:1;filter:none;border-color:#f6c84c;box-shadow:0 0 0 2px rgba(212,148,28,.75),0 6px 14px rgba(43,29,21,.45)}\n.lr-hs-art{position:absolute;inset:0;z-index:1;overflow:hidden;background:#1f1622}\n.lr-hs-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 15%}\n.lr-hs-body{position:relative;z-index:2;padding:3px 4px 5px;display:flex;flex-direction:column;align-items:center}\n.lr-hs-cost{position:absolute;top:4px;left:4px;z-index:3;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:.72rem;color:#fff;background:radial-gradient(circle at 35% 30%,#78ccff,#207be0 72%,#0f3d7a);border:1.5px solid #d8eeff}\n.lr-hs-own{position:absolute;top:4px;right:4px;z-index:3;font-size:.58rem;font-weight:700;padding:1px 5px;border-radius:999px;background:rgba(16,10,20,.88);color:#ffe4a8;border:1px solid rgba(223,181,107,.55)}\n.lr-hs-cname{width:100%;padding:2px 5px;border-radius:999px;font-size:.66rem;font-weight:800;color:#fffaf0;background:rgba(30,18,16,.94);border:1px solid #e6be70;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lr-hs-ctext{width:98%;margin-top:2px;padding:3px 4px;border-radius:5px;font-size:.59rem;color:#fff7ea;line-height:1.25;background:rgba(16,11,18,.82);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}\n.lr-hs-foot{width:96%;display:flex;justify-content:space-between;margin-top:3px;padding:1px 5px;border-radius:999px;font-size:.58rem;font-weight:800;color:#ffebc2;background:rgba(28,17,15,.9)}\n\n.lr-deck-count{font-size:.82rem;color:var(--crimson);font-weight:800}\n.lr-deck-btns{display:flex;gap:5px;flex-wrap:wrap;margin:6px 0}\n.lr-hs-badges{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}\n.lr-hs-badge{font-size:.62rem;padding:2px 7px;border-radius:999px;background:rgba(158,109,32,.16);border:1px solid var(--gold);color:#6e4308;font-weight:700}\n.lr-curve{display:flex;align-items:flex-end;gap:4px;height:44px;margin:6px 0;padding:4px 6px;border-radius:6px;background:rgba(138,93,28,.1);border:1px solid rgba(138,93,28,.26)}\n.lr-curve-col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:.58rem;color:var(--ink-soft)}\n.lr-curve-fill{width:100%;max-width:22px;background:linear-gradient(180deg,#2d7ea8,#194f70);border-radius:2px 2px 0 0;min-height:2px}\n.lr-hs-strips{display:flex;flex-direction:column;gap:4px;margin-top:6px}\n.lr-hs-strip{display:flex;align-items:center;gap:6px;padding:4px 8px;border-radius:6px;border:1px solid rgba(138,93,28,.34);background:rgba(255,250,238,.82);color:var(--ink);font-size:.71rem;cursor:pointer;text-align:left}\n.lr-hs-strip:hover{border-color:var(--crimson);background:#ffe9e9}\n.lr-hs-strip-cost{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:.66rem;background:#1e6fd9;color:#fff;flex:none}\n.lr-hs-strip-name{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}\n.lr-hs-strip-cnt{font-size:.66rem;font-weight:800;color:var(--crimson);flex:none}\n\n/* Page 11 & 12: Backpack Inventory & Clues */\n.lr-bag-grid{display:flex;flex-direction:column;gap:7px;margin-top:6px}\n.lr-bag-item{\n  padding:8px 10px;border-radius:7px;background:rgba(255,250,238,.78);\n  border:1px solid rgba(138,93,28,.32);border-left:3.5px solid var(--gold);\n}\n.lr-bag-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px}\n.lr-bag-top strong{font-size:.8rem;color:var(--ink)}\n.lr-bag-tags{display:flex;align-items:center;gap:5px;flex:none}\n.lr-bag-cat{font-size:.6rem;padding:1px 6px;border-radius:999px;background:rgba(138,93,28,.16);color:#6e4910;font-weight:700}\n.lr-bag-qty{font-size:.68rem;padding:1px 7px;border-radius:999px;background:var(--crimson);color:#fff6e5;font-weight:800;font-variant-numeric:tabular-nums}\n.lr-bag-desc{margin:0;font-size:.7rem;color:var(--ink-soft);line-height:1.48}\n\n.lr-clue-list{display:flex;flex-direction:column;gap:7px;margin-bottom:12px}\n.lr-clue-card{padding:7px 10px;border-radius:6px;background:rgba(255,250,238,.72);border:1px solid rgba(138,93,28,.28);border-left:3px solid var(--crimson);font-size:.72rem;color:var(--ink);line-height:1.48}\n.lr-clue-card small{display:block;font-size:.6rem;color:var(--gold);font-weight:700;margin-bottom:2px}\n\n/* Full-Spread 3D Map */\n.lr-map3d-wrap{position:relative;width:100%;height:486px;border-radius:8px;overflow:hidden;border:1.5px solid rgba(138,93,28,.55);background:radial-gradient(circle at 50% 45%,#10253a 0%,#08121f 100%);user-select:none}\n.lr-map3d-wrap.is-tall{height:76vh;min-height:540px}\n.lr-map3d-canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}\n.lr-map3d-canvas:active{cursor:grabbing}\n.lr-map3d-bar{position:absolute;top:8px;left:8px;right:8px;z-index:35;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;pointer-events:none}\n.lr-map3d-btns{display:flex;gap:5px;flex-wrap:wrap;pointer-events:auto}\n.lr-map3d-btn{appearance:none;cursor:pointer;font:inherit;font-size:.68rem;font-weight:700;padding:4px 9px;border-radius:7px;border:1px solid rgba(223,181,107,.55);background:rgba(18,13,24,.86);color:#ffebc0;backdrop-filter:blur(4px)}\n.lr-map3d-btn:hover{border-color:#ffe89e;background:rgba(76,32,48,.92)}\n.lr-map3d-btn.is-hi{background:linear-gradient(180deg,rgba(168,42,64,.92),rgba(98,20,36,.92));border-color:#ffe082;color:#fff6d6}\n.lr-map3d-status{pointer-events:auto;font-size:.66rem;padding:4px 9px;border-radius:7px;background:rgba(14,10,20,.82);border:1px solid rgba(223,181,107,.35);color:#e8d8c8}\n.lr-map3d-info{position:absolute;left:10px;bottom:10px;z-index:35;max-width:300px;padding:8px 11px;border-radius:9px;background:rgba(16,11,22,.92);border:1px solid rgba(223,181,107,.55);box-shadow:0 8px 24px rgba(0,0,0,.68);font-size:.72rem;line-height:1.5;color:#f3e8dc}\n.lr-map3d-info strong{display:block;color:#ffe6a0;font-size:.82rem;margin-bottom:2px}\n.lr-map3d-info small{display:block;color:#c7b4b8;font-size:.66rem}\n.lr-map3d-boot{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(10,16,28,.88);color:#ffebc0;font-size:.82rem;text-align:center;padding:16px}\n.lr-map3d-hint{position:absolute;right:10px;bottom:10px;z-index:34;font-size:.62rem;padding:3px 8px;border-radius:6px;background:rgba(12,10,18,.72);color:#cbb8bc;border:1px solid rgba(223,181,107,.24);pointer-events:none}\n\n/* Bottom Page-Turn Bar */\n.lr-turn-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;padding:2px 4px}\n.lr-turn-btn{\n  appearance:none;cursor:pointer;font:inherit;font-size:.72rem;font-weight:700;letter-spacing:.06em;\n  padding:5px 13px;border-radius:6px;color:#fae6be;\n  background:linear-gradient(180deg,rgba(120,40,56,.85),rgba(66,18,28,.9));\n  border:1px solid rgba(223,181,107,.5);transition:filter .14s ease,transform .14s ease;\n}\n.lr-turn-btn:hover:not([disabled]){filter:brightness(1.18);transform:translateY(-1px)}\n.lr-turn-btn[disabled]{opacity:.36;cursor:not-allowed}\n.lr-page-ind{font-size:.72rem;color:#e6cfa4;letter-spacing:.08em}\n\n.lr-error{border:1px solid #9c4655;background:#321c22;color:#ffd8de;padding:.7rem;font:12px/1.5 sans-serif;margin-top:.5rem;border-radius:6px}\n/* High-Contrast Dark-Ink Shield against SillyTavern Dark-Theme Global Text Overrides */\n.lr-desk .lr-page{color:#23150d!important}\n.lr-desk .lr-page h2,.lr-desk .lr-page strong,.lr-desk .lr-page b{color:#23150d!important}\n.lr-desk .lr-page p,.lr-desk .lr-page span,.lr-desk .lr-page div,.lr-desk .lr-page article{color:#2d1d14!important}\n.lr-desk .lr-page small,.lr-desk .lr-page em,.lr-desk .lr-folio,.lr-desk .lr-folio span,.lr-desk .lr-folio em{color:#664d3b!important}\n.lr-desk .lr-pg-head,.lr-desk .lr-pg-head span,.lr-desk .lr-chapter h3,.lr-desk .lr-verse,.lr-desk .lr-deck-count,.lr-desk .lr-deck-msg,.lr-desk .lr-dial-num b{color:#861d31!important}\n.lr-desk .lr-kicker,.lr-desk .lr-pg-head small,.lr-desk .lr-cell em,.lr-desk .lr-clue-card small{color:#8a5b12!important}\n.lr-desk .lr-seal,.lr-desk .lr-bag-qty,.lr-desk .lr-filter-btn.is-active,.lr-desk .lr-mini-btn.is-primary{color:#fff7e6!important}\n.lr-desk .lr-filter-btn,.lr-desk .lr-mini-btn,.lr-desk .lr-toc button,.lr-desk .lr-hs-strip{color:#2b1d15!important}\n.lr-desk .lr-hs-strip-cost{color:#ffffff!important}\n.lr-desk .lr-hs-strip-cnt{color:#861d31!important}\n.lr-desk .lr-hs-card,.lr-desk .lr-hs-card *{color:#fff7ea!important}\n.lr-desk .lr-hs-own{color:#ffe4a8!important}\n.lr-desk .lr-hs-foot{color:#ffebc2!important}\n.lr-desk .lr-threat-hot{color:#b05a10!important}\n.lr-desk .lr-threat-danger{color:#b31d36!important}\n.lr-desk .lr-ribbon,.lr-desk .lr-ribbon span,.lr-desk .lr-turn-btn,.lr-desk .lr-page-ind{color:#fae8c6!important}\n.lr-desk .lr-map3d-wrap,.lr-desk .lr-map3d-wrap *{color:#f3e8dc!important}\n.lr-desk .lr-map3d-btn,.lr-desk .lr-map3d-info strong,.lr-desk .lr-map3d-boot{color:#ffe8a8!important}\n@media(max-width:680px){\n  .lr-desk{padding:10px 6px}\n  .lr-spread{grid-template-columns:1fr}\n  .lr-spine-shadow{display:none}\n  .lr-page-left,.lr-page-right{padding:14px 14px 30px}\n  .lr-page-left{border-bottom:1.5px dashed rgba(138,93,28,.35)}\n  .lr-scroll-body{max-height:360px}\n}";
    (document.head || document.documentElement || document.body).appendChild(st);
  }
  const hostRoot = typeof document !== 'undefined' ? document.getElementById("lr-root") : null; if (hostRoot && !hostRoot.dataset.lrHydrated) { hostRoot.dataset.lrHydrated = '1'; hostRoot.innerHTML = "<div class=\"lr-book-stage\" id=\"lr-book-stage\">\n    <!-- Top Silk Ribbon Bookmarks -->\n    <nav class=\"lr-ribbons\" role=\"tablist\" aria-label=\"巡礼手札书签\">\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-1\" aria-selected=\"true\" data-page=\"0\"><i>📜</i><span>卷首纪要</span></button>\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-2\" aria-selected=\"false\" data-page=\"1\"><i>🪶</i><span>旅伴诗篇</span></button>\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-3\" aria-selected=\"false\" data-page=\"2\"><i>🃏</i><span>誓约牌库</span></button>\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-4\" aria-selected=\"false\" data-page=\"3\"><i>🧭</i><span>七十二站</span></button>\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-5\" aria-selected=\"false\" data-page=\"4\"><i>🗺</i><span>大陆沙盘</span></button>\n      <button type=\"button\" role=\"tab\" class=\"lr-ribbon rb-6\" aria-selected=\"false\" data-page=\"5\"><i>🎒</i><span>行囊线索</span></button>\n    </nav>\n\n    <!-- Leather Hardcover & Brass Corners -->\n    <div class=\"lr-book-cover\">\n      <span class=\"lr-clasp tl\" aria-hidden=\"true\"></span>\n      <span class=\"lr-clasp tr\" aria-hidden=\"true\"></span>\n      <span class=\"lr-clasp bl\" aria-hidden=\"true\"></span>\n      <span class=\"lr-clasp br\" aria-hidden=\"true\"></span>\n\n      <div class=\"lr-paper-stack\" id=\"lr-paper-stack\">\n        <div class=\"lr-spine-shadow\" aria-hidden=\"true\"></div>\n\n        <!-- ==================== SPREAD 0: 卷首纪要 ==================== -->\n        <section class=\"lr-spread is-active\" data-spread=\"0\" aria-label=\"卷首纪要\">\n          <div class=\"lr-page lr-page-left\">\n            <header class=\"lr-title-block\">\n              <span class=\"lr-kicker\">百日誓火巡礼 · 阿尔德维亚双冠纪</span>\n              <h2>爱的新生之日</h2>\n            </header>\n\n            <div class=\"lr-dial-row\">\n              <div class=\"lr-dial\" title=\"百日婚钟倒计时\">\n                <svg width=\"58\" height=\"58\" viewBox=\"0 0 52 52\" aria-hidden=\"true\">\n                  <circle cx=\"26\" cy=\"26\" r=\"21\" fill=\"none\" stroke=\"rgba(138,93,28,.22)\" stroke-width=\"3.2\"/>\n                  <circle id=\"lr-dial-arc\" cx=\"26\" cy=\"26\" r=\"21\" fill=\"none\" stroke=\"url(#lr-grad)\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-dasharray=\"131.95\" stroke-dashoffset=\"130\" transform=\"rotate(-90 26 26)\"/>\n                  <defs><linearGradient id=\"lr-grad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#9e2438\"/><stop offset=\"100%\" stop-color=\"#c99335\"/></linearGradient></defs>\n                </svg>\n                <span class=\"lr-dial-num\"><b id=\"lr-day-num\">1</b><small>日</small></span>\n              </div>\n              <div class=\"lr-dial-meta\">\n                <span id=\"lr-pressure\" class=\"lr-seal\">星盘苏醒中</span>\n                <em id=\"lr-countdown\">百日之约尚余 99 日</em>\n                <small id=\"lr-time-slot\">晨光微熹</small>\n              </div>\n            </div>\n\n            <div class=\"lr-primary\">\n              <div class=\"lr-cell\">\n                <small>当下驻足</small>\n                <strong id=\"lr-location\">—</strong>\n                <em id=\"lr-chapter-tag\">第一篇 · 现代</em>\n              </div>\n              <div class=\"lr-cell\">\n                <small>下一程</small>\n                <strong id=\"lr-next\">—</strong>\n                <em id=\"lr-leisure\">行程从容</em>\n              </div>\n              <div class=\"lr-cell\">\n                <small>行旅诗碑</small>\n                <strong id=\"lr-progress\">0/72</strong>\n                <div class=\"lr-track\" aria-hidden=\"true\"><i id=\"lr-progressbar\"></i></div>\n              </div>\n              <div class=\"lr-cell\">\n                <small>誓火战绩</small>\n                <strong id=\"lr-combat-stat\">0胜 0败</strong>\n                <em id=\"lr-power-rank\">誓火共鸣 Lv.1</em>\n              </div>\n            </div>\n            <footer class=\"lr-folio\"><span>P.01</span><em>卷首 · 巡礼纪要</em></footer>\n          </div>\n\n          <div class=\"lr-page lr-page-right\">\n            <h3 class=\"lr-pg-head\"><span>天下局势 · 当前风声</span><small id=\"lr-stage-pill\">敌对未婚夫妻</small></h3>\n            <div class=\"lr-ledger\">\n              <div class=\"lr-ledger-row\"><span>世局走向</span><b id=\"lr-peace\">—</b></div>\n              <div class=\"lr-ledger-row\"><span>当前风声</span><b id=\"lr-event\">—</b></div>\n              <div class=\"lr-ledger-row\"><span>战意威胁</span><b id=\"lr-threat\">—</b></div>\n            </div>\n\n            <h3 class=\"lr-pg-head\"><span>手札目录 · 快捷翻阅</span><small>点击直达</small></h3>\n            <div class=\"lr-toc\">\n              <button type=\"button\" data-jump=\"1\"><b>Ⅱ · 旅伴与诗篇</b><small>四人小队状态 · 酒馆铭文</small></button>\n              <button type=\"button\" data-jump=\"2\"><b>Ⅲ · 誓约牌库</b><small>左页收藏筛选 · 右页30张构筑</small></button>\n              <button type=\"button\" data-jump=\"3\"><b>Ⅳ · 七十二站</b><small>八大篇章全路线总览</small></button>\n              <button type=\"button\" data-jump=\"4\"><b>Ⅴ · 大陆沙盘</b><small>跨页 3D 实时大陆沙盘</small></button>\n              <button type=\"button\" data-jump=\"5\"><b>Ⅵ · 行囊与线索</b><small>随身物品背包 · 开放线索</small></button>\n            </div>\n            <footer class=\"lr-folio\"><em>卷首 · 局势与目录</em><span>P.02</span></footer>\n          </div>\n        </section>\n\n        <!-- ==================== SPREAD 1: 旅伴与诗篇 ==================== -->\n        <section class=\"lr-spread\" data-spread=\"1\" hidden aria-label=\"旅伴与酒馆诗篇\">\n          <div class=\"lr-page lr-page-left\">\n            <h3 class=\"lr-pg-head\"><span>同行旅伴 · 四人近况</span><small>使团名录</small></h3>\n            <div id=\"lr-party\" class=\"lr-party-grid\" aria-label=\"四人小队状态\"></div>\n            <footer class=\"lr-folio\"><span>P.03</span><em>旅伴近况</em></footer>\n          </div>\n          <div class=\"lr-page lr-page-right\">\n            <h3 class=\"lr-pg-head\"><span>酒馆诗篇 · 沿途铭文</span><small>吟游实录</small></h3>\n            <div id=\"lr-chronicle\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><em>酒馆诗篇</em><span>P.04</span></footer>\n          </div>\n        </section>\n\n        <!-- ==================== SPREAD 2: 誓约牌库（左收藏右卡组） ==================== -->\n        <section class=\"lr-spread\" data-spread=\"2\" hidden aria-label=\"誓约牌库与构筑\">\n          <div class=\"lr-page lr-page-left\">\n            <h3 class=\"lr-pg-head\"><span>誓约收藏册 · 检索与筛选</span><small id=\"lr-deck-coll-stat\">已收集秘牌</small></h3>\n            <div id=\"lr-deck-left\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><span>P.05</span><em>秘牌收藏册</em></footer>\n          </div>\n          <div class=\"lr-page lr-page-right\">\n            <h3 class=\"lr-pg-head\"><span>当前出战卡组</span><small id=\"lr-deck-side-stat\">30/30</small></h3>\n            <div id=\"lr-deck-right\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><em>套牌构筑</em><span>P.06</span></footer>\n          </div>\n        </section>\n\n        <!-- ==================== SPREAD 3: 七十二站 ==================== -->\n        <section class=\"lr-spread\" data-spread=\"3\" hidden aria-label=\"七十二站路线\">\n          <div class=\"lr-page lr-page-left\">\n            <h3 class=\"lr-pg-head\"><span>西境与魔境初行 · 第一至四篇</span><small>L001–L036</small></h3>\n            <div id=\"lr-route-left\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><span>P.07</span><em>七十二站 · 上</em></footer>\n          </div>\n          <div class=\"lr-page lr-page-right\">\n            <h3 class=\"lr-pg-head\"><span>魔王疆土至终点 · 第五至八篇</span><small>L037–L072</small></h3>\n            <div id=\"lr-route-right\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><em>七十二站 · 下</em><span>P.08</span></footer>\n          </div>\n        </section>\n\n        <!-- ==================== SPREAD 4: 跨两页 3D 大陆沙盘 ==================== -->\n        <section class=\"lr-spread lr-spread-full\" data-spread=\"4\" hidden aria-label=\"阿尔德维亚3D大陆沙盘\">\n          <div class=\"lr-page-full\">\n            <div id=\"lr-map3d\"></div>\n            <footer class=\"lr-folio lr-folio-full\"><span>P.09</span><em>阿尔德维亚全境 3D 实时沙盘 · 72 站真空间标牌</em><span>P.10</span></footer>\n          </div>\n        </section>\n\n        <!-- ==================== SPREAD 5: 行囊背包与开放线索 ==================== -->\n        <section class=\"lr-spread\" data-spread=\"5\" hidden aria-label=\"行囊背包与开放线索\">\n          <div class=\"lr-page lr-page-left\">\n            <h3 class=\"lr-pg-head\"><span>随身行囊 · 实体物品清单</span><small>不含战斗卡牌</small></h3>\n            <div id=\"lr-bag\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><span>P.11</span><em>行囊背包</em></footer>\n          </div>\n          <div class=\"lr-page lr-page-right\">\n            <h3 class=\"lr-pg-head\"><span>开放线索与行路条件</span><small>旅途备忘</small></h3>\n            <div id=\"lr-clues\" class=\"lr-scroll-body\"></div>\n            <footer class=\"lr-folio\"><em>线索与补给</em><span>P.12</span></footer>\n          </div>\n        </section>\n      </div>\n\n      <!-- Bottom Page Turn Bar -->\n      <div class=\"lr-turn-bar\">\n        <button type=\"button\" id=\"lr-prev-page\" class=\"lr-turn-btn\">◀ 上一跨页</button>\n        <span id=\"lr-page-indicator\" class=\"lr-page-ind\">第 1 / 6 跨页 · 卷首纪要</span>\n        <button type=\"button\" id=\"lr-next-page\" class=\"lr-turn-btn\">下一跨页 ▶</button>\n      </div>\n    </div>\n  </div>\n  <p id=\"lr-error\" class=\"lr-error\" hidden></p>"; }
})();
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

(async function(){
  const LOCATIONS=[{"id":"L001","name":"黎痕城","chapter":1},{"id":"L002","name":"王冠大道","chapter":1},{"id":"L003","name":"麦穗钟村","chapter":1},{"id":"L004","name":"镜湖离宫","chapter":1},{"id":"L005","name":"铁鸦驿","chapter":1},{"id":"L006","name":"白蔷薇印城","chapter":1},{"id":"L007","name":"蓝麦谷","chapter":1},{"id":"L008","name":"暮角飞地","chapter":1},{"id":"L009","name":"双旗桥","chapter":1},{"id":"L010","name":"赫利昂圣都","chapter":2},{"id":"L011","name":"铜钟自由港","chapter":2},{"id":"L012","name":"格兰雪堡","chapter":2},{"id":"L013","name":"灰羽修道院","chapter":2},{"id":"L014","name":"鹫巢骑士领","chapter":2},{"id":"L015","name":"琥珀学院城","chapter":2},{"id":"L016","name":"圣泉赌城","chapter":2},{"id":"L017","name":"暮角商馆","chapter":2},{"id":"L018","name":"无姓市集","chapter":2},{"id":"L019","name":"百骸原","chapter":3},{"id":"L020","name":"断旗军镇","chapter":3},{"id":"L021","name":"赤牙俘营遗址","chapter":3},{"id":"L022","name":"哭墙谷","chapter":3},{"id":"L023","name":"梅尔维亚泉镇","chapter":3},{"id":"L024","name":"炮花坡","chapter":3},{"id":"L025","name":"骨铃牧场","chapter":3},{"id":"L026","name":"换骨渡口","chapter":3},{"id":"L027","name":"无主墓园","chapter":3},{"id":"L028","name":"焚誓火山城","chapter":4},{"id":"L029","name":"倒悬翼都","chapter":4},{"id":"L030","name":"月菌地下海","chapter":4},{"id":"L031","name":"萨尔迦游庭","chapter":4},{"id":"L032","name":"镜鳞沼宫","chapter":4},{"id":"L033","name":"食梦驿","chapter":4},{"id":"L034","name":"维尔纳旧街","chapter":4},{"id":"L035","name":"圣枪租界","chapter":4},{"id":"L036","name":"千锁关","chapter":4},{"id":"L037","name":"乌尔萨恩王都","chapter":5},{"id":"L038","name":"阿斯摩德契约庭","chapter":5},{"id":"L039","name":"血月竞技城","chapter":5},{"id":"L040","name":"黑纱夜港","chapter":5},{"id":"L041","name":"百相市","chapter":5},{"id":"L042","name":"无声图书塔","chapter":5},{"id":"L043","name":"龙骨酒乡","chapter":5},{"id":"L044","name":"奥蕾汀灯坊","chapter":5},{"id":"L045","name":"双生子嗣院","chapter":5},{"id":"L046","name":"潮移森林","chapter":6},{"id":"L047","name":"涅柔斯背城","chapter":6},{"id":"L048","name":"退潮古都","chapter":6},{"id":"L049","name":"维斯佩拉村","chapter":6},{"id":"L050","name":"云鲸商路","chapter":6},{"id":"L051","name":"白影葡萄谷","chapter":6},{"id":"L052","name":"史莱姆温泉乡","chapter":6},{"id":"L053","name":"月轮联合学园","chapter":6},{"id":"L054","name":"影换城","chapter":6},{"id":"L055","name":"维拉希尔沉都","chapter":7},{"id":"L056","name":"潮汐冠冕启动场","chapter":7},{"id":"L057","name":"删史修道院前身","chapter":7},{"id":"L058","name":"灰契议事宫","chapter":7},{"id":"L059","name":"共同墓园·最后祭日","chapter":7},{"id":"L060","name":"英雄广场","chapter":7},{"id":"L061","name":"无姓孤儿院","chapter":7},{"id":"L062","name":"守望钟塔","chapter":7},{"id":"L063","name":"无旗七日","chapter":7},{"id":"L064","name":"裂潮天堑","chapter":8},{"id":"L065","name":"沉星炉城","chapter":8},{"id":"L066","name":"灰冠公国","chapter":8},{"id":"L067","name":"圣印议会城","chapter":8},{"id":"L068","name":"梦火盆地","chapter":8},{"id":"L069","name":"归旗港","chapter":8},{"id":"L070","name":"埃德兰长阶","chapter":8},{"id":"L071","name":"初焰圣窟","chapter":8},{"id":"L072","name":"新生门","chapter":8}];
  const CARDS = [{"id":"royal_scout","name":"王冠斥候","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“白石官道上的每一块路碑，都曾记过归乡者的脚步。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"royal_shieldbearer","name":"黎痕持盾卫","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":3,"keywords":["taunt"],"text":"嘲讽。","flavor":"“桥还没合拢之前，我们的盾就是桥栏。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"royal_field_medic","name":"白帐战地医官","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"heal","target":"self_hero","value":3},"text":"战吼：为己方英雄恢复3点生命。","flavor":"“绷带不分西岸灰砖还是东岸黑曜。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"royal_pike_line","name":"王畿长枪列兵","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["taunt"],"text":"嘲讽。","flavor":"“停战钟响了，但军姿不会一夜生锈。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"royal_vow_aegis","name":"王室誓盾术","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":5,"draw":1},"text":"获得5点护甲，并抽一张牌。","flavor":"“礼甲之下，仍是百战余生的铁骨。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"holy"},{"id":"royal_rose_press","name":"白蔷薇书记官","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1},"deathrattle":{"op":"armor","target":"self_hero","value":2},"text":"战吼：抽一张牌。亡语：获得2点护甲。","flavor":"“被禁刊的水印下，藏着不肯被抹掉的名字。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"royal_snow_warden","name":"格兰雪堡铁卫","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“风雪和流言，都休想越过北境胸墙。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"royal_griffin_lancer","name":"鹫巢突骑","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["charge","divine_shield"],"text":"冲锋，圣盾。","flavor":"“骑士的荣誉不在宴席，而在第一轮冲锋。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"royal_helion_blessing","name":"赫利昂圣印加持","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":3,"keywords":[],"spell":{"op":"buff","target":"choose","attack":2,"health":3},"text":"使一个随从获得+2/+3。","flavor":"“纵使圣都议论纷纷，金印依旧沉重。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"holy"},{"id":"royal_broken_banner_gunner","name":"断旗火铳手","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":4,"attack":4,"health":3,"keywords":[],"battlecry":{"op":"damage","target":"choose","value":2},"text":"战吼：造成2点伤害。","flavor":"“第六十八年之后，古老城墙学会了敬畏硝烟。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"royal_cannonflower_salvo","name":"炮花坡齐射","faction":"royal","class":"royal","rarity":"rare","chapter":3,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"对所有敌方随从造成2点伤害。","flavor":"“旧日的弹坑里，如今开满了带铁锈香的金属花。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"oath"},{"id":"royal_amber_tactician","name":"琥珀学院军略师","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"法术伤害+1。战吼：抽一张牌。","flavor":"“真正的沙盘，从来不在讲堂的玻璃柜里。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"royal_grey_crown_paladin","name":"灰冠督军骑士","faction":"royal","class":"royal","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“王冠若不能庇护平民，便只是一圈冰冷的铁。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"royal_returning_fleet","name":"归旗港重甲卫队","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["taunt"],"battlecry":{"op":"armor","target":"self_hero","value":4},"text":"嘲讽。战吼：获得4点护甲。","flavor":"“百年漂泊的旧旗，终于等到了靠岸的钟声。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"asmo_ember_blade","name":"赤黑礼剑侍","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":2,"keywords":[],"text":"","flavor":"“公主殿下退后半步时，便是我们上前之时。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"asmo_warning_slash","name":"三寸寒锋","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"damage","target":"choose","value":2},"text":"造成2点伤害。","flavor":"“这一剑只划界限——再越雷池半步，便不止三寸了。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"fel"},{"id":"asmo_duskhorn_envoy","name":"暮角飞地密使","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"潜行。亡语：抽一张牌。","flavor":"“低照度的街巷里，暮角族记得每一扇后门的暗号。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"asmo_flame_bolt","name":"统御炎血","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":["lifesteal"],"spell":{"op":"damage","target":"any_minion","value":3},"text":"吸血。对一个随从造成3点伤害。","flavor":"“阿斯摩德的火焰不是毁灭狂热，而是绝对的秩序与统御。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"asmo_sky_raider","name":"倒悬翼都风猎手","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["rush"],"text":"突袭。","flavor":"“习惯了倒挂在云崖下的人，从不觉得地面有多安全。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_volcano_forger","name":"焚誓火山铸甲师","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"战吼：使所有其他友方随从获得+1攻击力。","flavor":"“能在熔岩边敲打誓铁的手，握剑也一样稳。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_dream_eater","name":"食梦驿巡夜灵","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["lifesteal"],"text":"吸血。","flavor":"“睡前互报真名吧，免得噩梦替你记住别的归途。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"spore"},{"id":"asmo_contract_arbiter","name":"阿斯摩德契约裁决官","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":3,"attack":3,"health":5,"keywords":["taunt"],"battlecry":{"op":"damage","target":"enemy_hero","value":2},"text":"嘲讽。战吼：对敌方英雄造成2点伤害。","flavor":"“虚伪的誓言在契约庭上连半息都撑不过。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_bloodmoon_gladiator","name":"血月竞技城斗士","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["rush","windfury"],"text":"突袭，风怒。","flavor":"“胜者的披风足够裹住两名并肩幸存的搭档。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_dragonbone_toast","name":"龙骨酒乡年酿","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":7},"text":"为己方英雄恢复7点生命。","flavor":"“共饮第一杯是真规矩——至于交杯，那是弥珥莎现编的。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"holy"},{"id":"asmo_blackveil_corsair","name":"黑纱夜港劫掠者","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":3,"attack":4,"health":2,"keywords":["stealth"],"text":"潜行。","flavor":"“夜港的灯火只照亮付过买路钱的船帆。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_silent_librarian","name":"无声塔守卷灵","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":4,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"法术伤害+1。战吼：抽两张牌。","flavor":"“不能用声音朗读的禁卷，会直接在血脉里发烫。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_crimson_judgment","name":"王庭红莲业火","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":5,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":3},"text":"对所有敌人造成3点伤害。","flavor":"“乌尔萨恩从不祈求怜悯，只以烈焰丈量资格。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fire"},{"id":"asmo_primordial_warden","name":"初焰圣窟古卫","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"minion","cost":6,"attack":6,"health":5,"keywords":["rush","lifesteal"],"text":"突袭，吸血。","flavor":"“被宗教涂抹成欲望污名的血脉，最初不过是一团守夜的火。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"demon"},{"id":"tide_glow_spore","name":"月菌荧光孢灵","faction":"tide","class":"tide","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["spell_damage"],"text":"法术伤害+1。","flavor":"“在地下海乘舟，两个人的呼吸节律必须一致。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"tide_bluewheat_harvest","name":"蓝麦谷丰饶术","faction":"tide","class":"tide","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"获得一个法力水晶并补充它。","flavor":"“耐高魔的新麦种，长在偏见不敢踏足的田垄上。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"nature"},{"id":"tide_slime_bouncer","name":"温泉乡凝露史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":3,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“它能稳稳托起两杯热果酒，也能弹开一记重锤。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"tide_forest_shifter","name":"潮移森林守望者","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["reborn"],"text":"复生。","flavor":"“林线随魔潮涨落，守林人的誓言却从未搬迁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_white_shadow_hound","name":"白影葡萄谷灵兽","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["rush","reborn"],"text":"突袭，复生。","flavor":"“它替夜采的酿酒人领路，从不管山谷今年归哪国管辖。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"tide_moonwheel_scholar","name":"月轮学园共修生","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"战吼：抽一张牌。","flavor":"“同一张课桌上，角魔与人类一样会为期末论文发愁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_seven_lamp_scribe","name":"七灯抄写院遗灵","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["reborn"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"复生。亡语：抽一张牌。","flavor":"“史书被撕去的那一页，墨迹还在灰烬下呼吸。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"tide_grey_pact_surge","name":"灰契潮汐涌流","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"draw":1},"text":"造成4点伤害，并抽一张牌。","flavor":"“维拉希尔不问血统，只问你是否愿为共同之城守约。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"tide_nereus_shellguard","name":"涅柔斯背城巨甲卫","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":3,"health":7,"keywords":["taunt"],"text":"嘲讽。","flavor":"“整座城市驮在巨龟背上迁徙，每一步都是山岳。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_clocktower_automaton","name":"守望钟塔构装体","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt","reborn"],"text":"嘲讽，复生。","flavor":"“无旗七日的最后一夜，钟塔仍在替撤离的孤儿报时。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"tide_starfurnace_core","name":"沉星炉余烬脉动","faction":"tide","class":"tide","rarity":"epic","chapter":8,"type":"spell","cost":6,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":4},"text":"对所有敌方随从造成4点伤害。","flavor":"“导流还是封炉，每一种抉择都要有人亲手按落闸门。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"nature"},{"id":"tide_skywhale_leviathan","name":"云鲸商路领航巨兽","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"嘲讽。战吼：为己方英雄恢复4点生命。","flavor":"“双人观景鞍悬在云海之上，连风声都安静下来。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"front_rivet_artisan","name":"裂谷双铆桥匠","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":2},"text":"战吼：获得2点护甲。","flavor":"“桥必须比国王活得更久。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"front_ironcrow_courier","name":"铁鸦驿快骑","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["charge"],"text":"冲锋。","flavor":"“封脉钉断了官驿，断不了认路的夜鸦。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"front_nameless_cutthroat","name":"无姓市集影刃","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":2,"attack":1,"health":2,"keywords":["stealth","poisonous"],"text":"潜行，剧毒。","flavor":"“在这里没人问你的国籍，只看你出得起几枚铜钟币。”","archetype":"ch2_market_rogue","pool":"universal","tribe":"windhorn"},{"id":"front_copperbell_quartermaster","name":"铜钟自由港军需商","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"gain_mana","target":"self_hero","value":1},"text":"战吼：本回合获得1个临时法力水晶。","flavor":"“所谓自由港，就是两边开战时照样能把盐卖出去。”","archetype":"ch2_holy_cleric","pool":"universal","tribe":"construct"},{"id":"front_holy_spring_gambler","name":"圣泉赌城荷官","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"damage","target":"random_enemy","value":2},"text":"战吼：随机对一个敌人造成2点伤害。","flavor":"“情侣共用一枚筹码下注？这局我押那位银发小姐赢。”","archetype":"ch2_holy_cleric","pool":"universal","tribe":"human"},{"id":"front_melvia_herbalist","name":"梅尔维亚泉镇药师","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":2,"health":4,"keywords":[],"battlecry":{"op":"heal","target":"self_hero","value":3},"text":"战吼：为己方英雄恢复3点生命。","flavor":"“以泉水洗去旅尘是古礼——谁说非得未婚夫妻亲手洗的？”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"front_bonebell_herder","name":"骨铃牧场驭兽人","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":1},"text":"战吼：召唤一名2/1并具有突袭的巡路斥候。","flavor":"“风吹骨铃响三声，荒原上的驼兽便知道该绕路了。”","archetype":"ch3_bone_herder","pool":"universal","tribe":"undead"},{"id":"front_mirrorswamp_stalker","name":"镜鳞沼宫猎手","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":1,"health":4,"keywords":["taunt","poisonous"],"text":"嘲讽，剧毒。","flavor":"“浅沼如镜，踩碎倒影的人往往连水花都来不及看清。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_salga_outrider","name":"萨尔迦游庭骑手","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":5,"health":4,"keywords":["rush"],"text":"突袭。","flavor":"“整座帐庭都在巨兽背上摇晃，站不稳可没法拔剑。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_thousand_lock_warden","name":"千锁关守门铁卫","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"text":"嘲讽。","flavor":"“过关的双结系在一处，是规矩，也是担保。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_hundred_face_illusionist","name":"百相市幻形师","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["divine_shield","stealth"],"text":"圣盾，潜行。","flavor":"“在百相市买一张假脸很容易，难的是记住自己原本是谁。”","archetype":"ch5_asmo_noble","pool":"universal","tribe":"human"},{"id":"front_auletin_lampwright","name":"奥蕾汀灯坊匠师","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":2,"health":2},"text":"战吼：使一个友方随从获得+2/+2。","flavor":"“一盏好焰灯，能在魔潮退去的黑夜里照亮三条街。”","archetype":"ch5_tower_librarian","pool":"universal","tribe":"human"},{"id":"front_shadowswap_duelist","name":"影换城双影剑客","faction":"frontier","class":"frontier","rarity":"rare","chapter":6,"type":"minion","cost":5,"attack":3,"health":5,"keywords":["windfury","stealth"],"text":"风怒，潜行。","flavor":"“交换半刻影子只需站定——并不用像某位护卫说的那样鼻尖贴鼻尖。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"front_ash_veteran","name":"百骸原守墓老兵","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt"],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"嘲讽。亡语：为己方英雄恢复3点生命。","flavor":"“活下来的人替死去的人看路，仅此而已。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"undead"},{"id":"front_rift_vanguard","name":"裂潮天堑开路先锋","faction":"frontier","class":"frontier","rarity":"rare","chapter":8,"type":"minion","cost":6,"attack":6,"health":6,"keywords":["rush"],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"突袭。战吼：获得3点护甲。","flavor":"“天堑不是国界，而是需要两边一起架桥的深渊。”","archetype":"ch8_royal_paladin","pool":"universal","tribe":"human"},{"id":"front_edran_colossus","name":"埃德兰长阶石肤巨卫","faction":"frontier","class":"frontier","rarity":"epic","chapter":8,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“登顶长阶的半途，总有只够两个人并肩坐下看灯火的石台。”","archetype":"ch8_rift_leviathan","pool":"universal","tribe":"human"},{"id":"bond_bridge_rivet","name":"黎痕双生铆钉","faction":"bond","class":"bond","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":5},"text":"获得5点护甲。","flavor":"“黎痕人不戴婚戒，只共握一枚尚未打入桥梁的铁铆钉。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"holy"},{"id":"bond_twin_flame","name":"同命誓火","faction":"bond","class":"bond","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":["lifesteal"],"spell":{"op":"damage","target":"choose","value":3},"text":"吸血。造成3点伤害。","flavor":"“腕间同命一脉相通——弄伤了你，本公主的手腕也会疼。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"fire"},{"id":"bond_public_act","name":"无瑕的恋人演出","faction":"bond","class":"bond","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":1,"health":1},"text":"使所有友方随从获得+1/+1。","flavor":"“镜头前笑得越甜，藏在袖口下的剑拍越准。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"oath"},{"id":"bond_mirsha_brew","name":"弥珥莎·风角急援","faction":"bond","class":"bond","rarity":"epic","chapter":3,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["rush"],"text":"突袭。攻击时，抽一张牌。","flavor":"“打架归打架，待会儿庆功酒可别忘了留我一杯！”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"windhorn","on_attack":{"op":"draw","value":1}},{"id":"bond_feine_rapier","name":"绯涅·红莲礼剑","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush","divine_shield"],"battlecry":{"op":"strip_keyword","target":"any_minion"},"text":"突袭，圣盾。战吼：选择一个随从，使其随机失去一个额外效果。","flavor":"“跟紧我的剑拍，罗塞利亚的殿下——后背只留给你半寸。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"bond_cecilia_banner","name":"塞西莉亚·不退战旗","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":1},"text":"嘲讽。战吼：使所有其他友方随从获得+2/+1。","flavor":"“只要我还站着，混乱就休想越过殿下的防线一步。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"bond_hundred_dawn","name":"百日新生之誓","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":6,"armor":6,"draw":2},"text":"为己方英雄恢复6点生命，获得6点护甲，并抽两张牌。","flavor":"“和平不是忘记伤痕，而是记得一切后仍握紧彼此的手。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"bond_velashir_crown","name":"维拉希尔潮汐残响","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"minion","cost":7,"attack":5,"health":7,"keywords":["taunt","spell_damage"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"嘲讽，法术伤害+1。战吼：对所有敌方随从造成2点伤害。","flavor":"“被删去的共同之国，在七日终夜将未竟之火交予来者。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"tidefolk"},{"id":"front_roadside_golem","name":"路边巨石像","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":10,"attack":8,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“王冠大道旁风化百年的普通护路石像——块头大得吓人，却只是寻常旧构装。”","archetype":"ch1_golem_road","pool":"universal","tribe":"construct"},{"id":"royal_toman_bridge","name":"托曼·双铆","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"text":"嘲讽。亡语：获得4点护甲并抽一张牌。","flavor":"“两个儿子死在裂谷两岸的老桥匠：‘桥必须比国王活得更久。’”","archetype":"ch1_human_knight","pool":"regional","deathrattle":{"op":"armor","target":"self_hero","value":4,"draw":1},"tribe":"human"},{"id":"royal_evelyn_press","name":"伊芙琳·战地记者","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"battlecry":{"op":"draw","target":"self_hero","value":2,"self_damage":2},"text":"潜行。战吼：抽两张牌，对己方英雄造成2点伤害。","flavor":"“为了独家真相把自己送进炮火，她从不觉得这笔买卖亏本。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"asmo_garoya_horn","name":"迦罗娅·断角","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"type":"minion","cost":3,"attack":4,"health":4,"keywords":["taunt","frenzy"],"text":"嘲讽，暴怒。","flavor":"“左角折在终战最后一夜，但看见踩踏中的孩子，她仍会第一个挡上去。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"tide_lida_bluewheat","name":"莉妲的耐魔麦种","faction":"tide","class":"tide","rarity":"legendary","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"亡语：获得一个法力水晶并补充它。","flavor":"“麦穗钟村在蓝苔与火把之间抢救下来的第一捧耐高魔麦种。”","archetype":"ch1_human_knight","pool":"regional","tribe":"demon"},{"id":"front_dual_candy","name":"黎痕冷热双层糖","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":["freeze"],"spell":{"op":"damage","target":"choose","value":1,"draw":1},"text":"冻结。造成1点伤害，并抽一张牌。","flavor":"“上层薄荷霜、下层魔境火蜜——摊主说必须未婚夫妻一块儿咬下。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"frost"},{"id":"asmo_mirrorlake_boat","name":"镜湖双人舟","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"choose","attack":2,"health":2,"draw":1},"text":"使一个友方随从获得+2/+2，并抽一张牌。","flavor":"“两人步调不一致就会原地打转——湖面倒影看得一清二楚。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"arcane"},{"id":"front_nameless_phantom","name":"无姓市集传说怪盗","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":2,"attack":4,"health":1,"keywords":["charge"],"on_attack":{"op":"damage","target":"self_hero","value":2},"text":"冲锋。攻击时：对己方英雄造成2点伤害。","flavor":"“没人知道他的真名，只知道他偷过两位国王的印章，也总顺手割伤雇主的钱袋。”","archetype":"ch2_market_rogue","pool":"regional","tribe":"windhorn"},{"id":"front_snow_giant","name":"格兰雪原冰巨兽","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":8,"attack":7,"health":9,"keywords":["freeze"],"text":"冻结。","flavor":"“北境暴雪里常见的巨型毛兽，靠蓄热石也未必能驱赶。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"royal_helion_inquisitor","name":"赫利昂圣庭执事","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["elusive","lifesteal"],"text":"魔免，吸血。","flavor":"“圣都高墙之内，神迹与政治审查从来同出一门。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"demon"},{"id":"front_casino_all_in","name":"圣泉赌城孤注一掷","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","value":2,"gain_mana":1},"text":"抽两张牌，在本回合获得1点法力值。","flavor":"“两位王族共用一枚筹码押上桌时，连荷官的手都抖了半拍。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"royal_greyfeather_vow","name":"灰羽修院静默祷词","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"heal","target":"choose","value":4},"text":"为一个目标恢复4点生命。","flavor":"“修院收留两族逃兵，从不问他们曾向哪面旗帜宣誓。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"front_heatstone_share","name":"雪堡共抱蓄热石","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":6},"text":"获得6点护甲。","flavor":"“规矩只说轮流抱石取暖，弥珥莎偏要添一句‘分开抱会被雪灵笑话’。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"frost"},{"id":"royal_amber_archmage","name":"琥珀学院大贤者","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["spell_damage","elusive"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"法强+2，魔免。战吼：对所有敌方随从造成2点伤害。","flavor":"“她把整座学院的法阵刻进了一枚琥珀怀表里。”","archetype":"ch2_amber_mage","pool":"regional","spell_damage":2,"tribe":"demon"},{"id":"royal_broken_banner_cleaver","name":"断旗军镇斩阵老兵","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["cleave"],"text":"横扫。","flavor":"“百年战争教会他的最后一件事：战壕里从没有一对一的决斗。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"front_wailing_wall_echo","name":"哭墙谷回声守望","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"minion","cost":2,"attack":1,"health":4,"keywords":["taunt","thorns"],"text":"嘲讽，反伤。","flavor":"“刻满两族亡者姓名的石谷，风吹过时像千万人同时叹息。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"human"},{"id":"royal_cannonflower_sapper","name":"炮花坡排爆工兵","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":3,"health":2,"keywords":[],"deathrattle":{"op":"damage","target":"all_enemy_minions","value":1},"text":"亡语：对所有敌方随从造成1点伤害。","flavor":"“塞西莉亚的旧宅地基，如今建起了边境最忙的排爆站。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"front_bone_ferryman","name":"换骨渡口摆渡人","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"type":"minion","cost":3,"attack":5,"health":4,"keywords":["reborn","lifesteal"],"deathrattle":{"op":"draw","target":"enemy_hero","value":1},"text":"复生，吸血。亡语：你的对手抽一张牌。","flavor":"“生者付铜币，死者付名字——他摆渡了两岸百年的归魂。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"undead"},{"id":"asmo_redfang_survivor","name":"赤牙俘营幸存者","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["frenzy"],"text":"暴怒。","flavor":"“从铁栅栏里活下来的人，最懂得如何把伤疤变成铠甲。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"demon"},{"id":"front_nameless_grave_lamp","name":"无主墓园引魂焰","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":6},"text":"为己方英雄恢复6点生命。","flavor":"“人族熄灯，魔族点焰——唯有在这座墓园，人们学会了彼此不打扰。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"fire"},{"id":"royal_cecilia_drill","name":"塞西莉亚的铁壁号令","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"spell","cost":4,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":1,"health":2,"armor":3},"text":"使所有友方随从获得+1/+2，己方英雄获得3点护甲。","flavor":"“停止复仇不等于背叛死者——活下去的阵线才配守住他们的名字。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"holy"},{"id":"asmo_ash_colossus","name":"焚誓火山岩巨人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":9,"attack":9,"health":9,"keywords":[],"text":"","flavor":"“在焚誓火山口，这种块头只是替锻坊搬运矿渣的苦力。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"asmo_feine_blade_dance","name":"红莲三寸剑舞","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"spell","cost":1,"keywords":["lifesteal"],"spell":{"op":"damage","target":"choose","value":3},"text":"吸血。造成3点伤害。","flavor":"“外人面前温顺挽臂，刀锋出鞘时却足以斩断整条伏击线。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"fire"},{"id":"asmo_inverted_windlord","name":"倒悬翼都风翼领主","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["charge","windfury"],"on_attack":{"op":"fatigue_self","target":"self_hero","value":1},"text":"冲锋，风怒。攻击时：对己方英雄造成一次疲劳伤害。","flavor":"“贴着倒悬云崖俯冲的传奇翼将，快到连气流都会割伤乘风者。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"tide_mushroom_leviathan","name":"月菌地下海浮鲸","faction":"tide","class":"tide","rarity":"epic","chapter":4,"type":"minion","cost":6,"attack":4,"health":7,"keywords":["elusive","taunt"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"魔免，嘲讽。战吼：为己方英雄恢复4点生命。","flavor":"“唯有呼吸节律一致的旅伴，才能在荧光菌海里不被暗流吞没。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"asmo_dream_inn_vow","name":"食梦驿互名之夜","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":2,"enemy_heal":2},"text":"抽两张牌，为敌方英雄恢复2点生命。","flavor":"“睡前互报真名以防迷失——绯涅听出她夸大了后半句，却没有拆穿。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"arcane"},{"id":"front_verna_emberfolk","name":"维尔纳旧街烬民铁匠","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":1,"health":2},"text":"战吼：使一个友方随从获得+1/+2。","flavor":"“世代定居魔境的人族后裔，打出的铁器既耐火也认人。”","archetype":"ch4_volcano_forger","pool":"universal","tribe":"human"},{"id":"front_lockgate_oathknot","name":"千锁关双结通行印","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":8},"text":"获得8点护甲。","flavor":"“弥珥莎故意把担保双结系得短到两人必须肩贴肩过关。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"holy"},{"id":"asmo_hesar_decree","name":"魔王赫萨尔的铁敕","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":3,"self_damage":3},"text":"对所有敌方随从造成3点伤害，对己方英雄造成3点伤害。","flavor":"“为了魔族存续，他愿焚烧一切棋子——包括自己与唯一的女儿。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"asmo_arena_overkiller","name":"血月竞技城断斧霸主","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":6,"health":4,"keywords":["rush","overkill"],"text":"突袭，超杀。","flavor":"“竞技城欢呼的不是血腥，而是敢于赌上一切破局的勇气。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_dragonbone_brawler","name":"龙骨酒乡老兵酒豪","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["frenzy"],"text":"暴怒。","flavor":"“当年两族逃兵一起搭起的酿酒棚，如今酿出大陆最烈的年酒。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"dragon"},{"id":"front_blackveil_smuggler","name":"黑纱夜港走私船长","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["stealth"],"on_attack":{"op":"draw","target":"self_hero","value":1},"text":"潜行。攻击时：抽一张牌。","flavor":"“停战协定签字前，他的货船早就替两岸运了十年药材。”","archetype":"ch5_night_corsair","pool":"universal","tribe":"windhorn"},{"id":"asmo_twin_nursery_ward","name":"双生子嗣院护幼结界","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":3,"attack":1,"health":6,"keywords":["taunt","divine_shield","elusive"],"text":"嘲讽，圣盾，魔免。","flavor":"“绝不公开院址，也绝不把任何孩子的未来当作王室宣传筹码。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"asmo_contract_backlash","name":"阿斯摩德契约反噬","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"self_damage":2},"text":"造成4点伤害，对己方英雄造成2点伤害。","flavor":"“违约者的谎言会在血脉里化作滚烫的铁刺。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"asmo_royal_guard_captain","name":"乌尔萨恩黑金禁卫","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["taunt"],"text":"嘲讽。","flavor":"“拱卫王都黑曜阶梯的常备重装卫士。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"front_slime_emperor","name":"温泉乡史莱姆王","faction":"frontier","class":"frontier","rarity":"legendary","chapter":6,"type":"minion","cost":2,"attack":3,"health":4,"keywords":["taunt","divine_shield","reborn"],"battlecry":{"op":"heal","target":"enemy_hero","value":3},"text":"嘲讽，圣盾，复生。战吼：为敌方英雄恢复3点生命。","flavor":"“圆滚滚地泡在硫磺池心，只要不抢它的果酒托盘，它比谁都好说话。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"bond_tideforest_oath","name":"潮移森林不退之誓","faction":"bond","class":"bond","rarity":"legendary","chapter":6,"type":"spell","cost":3,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"armor":3},"text":"使所有友方随从获得+2/+2，己方英雄获得3点护甲。","flavor":"“那夜树洞随魔潮缩紧，她第一次没有在退开时拔剑。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"holy"},{"id":"asmo_mirsha_homeland","name":"白影谷风角酿酒师","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["rush"],"battlecry":{"op":"heal","target":"self_hero","value":4},"text":"突袭。战吼：为己方英雄恢复4点生命。","flavor":"“温德芙家的风术吹过藤架，也吹散了弥珥莎藏了多年的乡愁。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"windhorn"},{"id":"tide_frost_ebb","name":"退潮古都寒汐术","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":3,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"冻结。对所有敌方随从造成2点伤害。","flavor":"“魔潮退去后的古都石阶，夜里会凝出蓝得发冷的霜。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"frost"},{"id":"front_shadow_twin","name":"影换城双影舞者","faction":"frontier","class":"frontier","rarity":"epic","chapter":6,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["stealth","windfury","poisonous"],"text":"潜行，风怒，剧毒。","flavor":"“影裔主持人微笑着提醒：双影仪式并不要求未婚夫妻鼻尖贴鼻尖。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"tide_vespera_elder","name":"维斯佩拉守夜长老","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["reborn"],"text":"复生。","flavor":"“迁徙路上，活得最久的人负责记住每一口井的位置。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"tide_cloudwhale_saddle","name":"云鲸双人观景鞍","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"choose","attack":1,"health":3,"grant_keywords":["taunt"]},"text":"使一个友方随从获得+1/+3并具有嘲讽。","flavor":"“云海之上万籁俱寂，只有护航位的两名护卫假装没回头看。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"nature"},{"id":"tide_vilashir_echo","name":"维拉希尔残响","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":0,"keywords":[],"spell":{"op":"gain_mana","target":"self_hero","value":2,"self_damage":2},"text":"本回合获得2个临时法力水晶，对己方英雄造成2点伤害。","flavor":"“借用一段被史书焚毁的魔力，总要由今生承担灼痛。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"nature"},{"id":"tide_flagless_bell","name":"无旗七日守望钟","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":4,"attack":2,"health":7,"keywords":["taunt","reborn","thorns"],"deathrattle":{"op":"heal","target":"self_hero","value":4},"text":"嘲讽，复生，反伤。亡语：为己方英雄恢复4点生命。","flavor":"“城破最后一夜，钟塔一直响到最后一批孤儿穿过暗道。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"construct"},{"id":"tide_orphan_lantern","name":"无姓孤儿院引路灯","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["divine_shield"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"圣盾。亡语：抽一张牌。","flavor":"“在这里，人族与角魔的孩子共用同一盏防风油灯。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"human"},{"id":"tide_ash_catastrophe","name":"白烬潮汐爆裂","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemies","value":3},"text":"冻结。对所有敌人造成3点伤害。","flavor":"“潮汐冠冕失控的那一刻，白烬吞没了半座沉都。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"frost"},{"id":"tide_greypact_senator","name":"灰契议事宫书记长","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"法强+1。战吼：获得3点护甲。","flavor":"“他把共同国的公民名册封进铅盒，赌百年后总有人会挖出来。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"human"},{"id":"tide_hero_square_sentinel","name":"英雄广场旧日卫士","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":5,"attack":5,"health":5,"keywords":["cleave"],"text":"横扫。","flavor":"“无旗联军压境时，他们没有一面旗帜可举，只守着身后的街巷。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"bond_seven_day_promise","name":"七日终夜的约定","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":5,"draw":2},"text":"为己方英雄恢复5点生命，并抽两张牌。","flavor":"“救不回整座共同国，也要把活下来的人与真相带回百年后的黎明。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"holy"},{"id":"tide_rift_turtle","name":"裂潮深渊石龟","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":8,"attack":6,"health":9,"keywords":["taunt"],"text":"嘲讽。","flavor":"“栖息在魔潮断层边的巨型岩背龟，壳厚如城门。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"bond_sovereign_feine","name":"绯涅·双冠共主","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":6,"attack":6,"health":6,"keywords":["rush","divine_shield","lifesteal","cleave"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"text":"突袭，圣盾，吸血，横扫。战吼：对所有敌方随从造成2点伤害。","flavor":"“我佩王冠与长剑，而这一次，我选择的未来里必须有你。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"demon"},{"id":"royal_adrian_seal","name":"人王阿德里安的国玺","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"armor","target":"self_hero","value":8,"draw":2},"text":"获得8点护甲，并抽两张牌。","flavor":"“温和克制的棋手终于发现，自己亲手放出的王子已不再是棋子。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"asmo_dreamfire_phoenix","name":"梦火盆地浴焰灵鸟","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"minion","cost":4,"attack":4,"health":3,"keywords":["rush","reborn","lifesteal"],"text":"突袭，复生，吸血。","flavor":"“在梦火燃起的盆地里，记忆既能灼伤人，也能照亮归途。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"royal_parliament_verdict","name":"圣印议会终审令","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":5},"text":"造成5点伤害。","flavor":"“议会吵了三百年，最终决定胜负的仍是沿途七十二站的真实民心。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"front_edran_step_rest","name":"埃德兰长阶灯火台","faction":"frontier","class":"frontier","rarity":"rare","chapter":8,"type":"spell","cost":1,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":4},"text":"为己方英雄恢复4点生命。","flavor":"“长阶半途只够两人坐下的石台，脚下是人魔两岸连成一片的万家灯火。”","archetype":"ch8_spell_dawn","pool":"universal","spell_school":"fire"},{"id":"bond_newborn_gate","name":"新生门·百日终章","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":7,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":4,"draw":2},"text":"对所有敌人造成4点伤害，并抽两张牌。","flavor":"“第一百日黎明升起，黎痕城的双生桥终于在万民欢呼中合拢。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"arcane"},{"id":"hero_guff_tidecrown","name":"潮汐共主·无尽冠冕","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"hero","cost":5,"armor":5,"max_mana_cap":20,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":1},"hero_power":{"level":6,"name":"潮汐滋养","cost":2,"gain_max_mana":1,"draw":1,"desc":"获得一个法力水晶并抽一张牌（上限20费）。"},"text":"英雄牌：+5甲，法力上限突破至20！战吼：+1最大法力。技能(2费)：+1最大法力并抽1张牌。","flavor":"“古国潮汐冠冕苏醒之刻，十枚水晶的凡俗枷锁轰然碎裂。”","archetype":"ch7_flagless_hero","pool":"regional"},{"id":"hero_feine_crimson_queen","name":"绯涅·红莲契约女王","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"hero","cost":6,"armor":6,"keywords":["lifesteal"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":2},"hero_power":{"level":6,"name":"红莲裁断","cost":2,"damage":3,"kill_draw":1,"desc":"造成3点伤害；若消灭随从则抽一张牌。"},"text":"英雄牌：+6甲。战吼：吸血，对所有敌方随从造成2点伤害。技能(2费)：打3，击杀抽1。","flavor":"“若世人只认铁与火的誓约，那便由我亲自戴上双冠。”","archetype":"ch8_royal_paladin","pool":"regional"},{"id":"wep_feine_rapier","name":"红莲三寸礼剑","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"weapon","cost":3,"attack":3,"durability":2,"keywords":["lifesteal"],"text":"吸血。","flavor":"“绯涅从不离身的仪仗细剑，剑脊暗藏阿斯摩德王庭血纹。”","archetype":"ch1_weapon_blade","pool":"regional"},{"id":"wep_kingsbane_oath","name":"同命誓火短刃","faction":"bond","class":"bond","rarity":"epic","chapter":2,"type":"weapon","cost":2,"attack":2,"durability":3,"keywords":[],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"亡语：抽一张牌。","flavor":"“刃口虽短，却在百日巡礼的每一次险局里都未曾折断。”","archetype":"ch2_weapon_frost","pool":"universal"},{"id":"wep_doomhammer_tide","name":"裂潮毁灭重锤","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"weapon","cost":5,"attack":2,"durability":8,"keywords":["windfury"],"text":"风怒。","flavor":"“沉星炉锻造的潮汐战锤，连挥两次便能震裂码头石堤。”","archetype":"ch6_weapon_tide","pool":"regional"},{"id":"wep_frostmourne_glan","name":"格兰霜之哀伤","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"weapon","cost":6,"attack":4,"durability":3,"keywords":["freeze"],"deathrattle":{"op":"summon","target":"self_hero","card_id":"royal_shieldbearer","value":2},"text":"冻结。亡语：召唤两名2/3嘲讽盾卫。","flavor":"“雪堡古窖深处封存的冰锋，挥落时连北境风雪都为之凝滞。”","archetype":"ch2_weapon_frost","pool":"regional"},{"id":"wep_gorehowl_frontier","name":"断旗血吼巨斧","faction":"frontier","class":"frontier","rarity":"epic","chapter":3,"type":"weapon","cost":7,"attack":7,"durability":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":3},"text":"战吼：获得3点护甲。","flavor":"“百骸原老兵遗留的斩将巨斧，两斧便足以劈开重甲阵线。”","archetype":"ch3_weapon_axe","pool":"universal"},{"id":"wep_aluneth_amber","name":"琥珀法杖·艾露尼斯","faction":"royal","class":"royal","rarity":"legendary","chapter":5,"type":"weapon","cost":5,"attack":0,"durability":3,"keywords":[],"on_turn_end":{"op":"draw","target":"self_hero","value":3},"text":"回合结束时：抽三张牌！","flavor":"“无声图书塔顶层禁藏的秘法权杖，渴求无穷无尽的知识与魔力。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"royal_arcane_conductor","name":"琥珀塔法潮织者","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":4,"attack":2,"health":4,"spell_damage":1,"keywords":["spell_damage"],"on_spell_cast":{"op":"buff_spell_damage","target":"self","value":1,"attack":1,"health":1},"text":"法强+1。在场时你每释放一次法术，该随从法强+1且获得+1/+1！","flavor":"“她站在法阵中央，每多一道咒文，整座学院的魔潮便随之沸腾。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"tide_star_dragon","name":"沉星古龙·阿斯特拉","faction":"tide","class":"tide","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":4,"health":12,"spell_damage":5,"keywords":["spell_damage"],"text":"法强+5！","flavor":"“星尘在其翼膜间流淌，哪怕一缕微火，经它折射也会化作焚城星瀑。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"asmo_volcano_ragnaros","name":"焚誓炎魔之王","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"on_turn_end":{"op":"damage","target":"random_enemy","value":8},"text":"回合结束时：随机对一个敌人造成8点伤害！","flavor":"“让火焰净化一切——哪怕是百年盟约里最顽固的冰霜！”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"asmo_flamewaker_dancer","name":"红莲火舞者","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_spell_cast":{"op":"damage","target":"random_enemy","value":2},"text":"在场时你每释放一次法术，随机对一个敌人造成2点伤害。","flavor":"“火山城庆典的舞者，衣袖翻飞间火星四溅。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"royal_auctioneer_scribe","name":"铜钟港拍卖书记官","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"minion","cost":6,"attack":4,"health":4,"keywords":[],"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"在场时你每释放一次法术，抽一张牌！","flavor":"“我这里有全自由港最快的笔杆与最划算的交易。”","archetype":"ch2_amber_mage","pool":"universal","tribe":"construct"},{"id":"front_acolyte_bell","name":"哭墙苦修者","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":1,"health":3,"keywords":[],"on_damage_taken":{"op":"draw","target":"self_hero","value":1},"text":"每当该随从受到伤害，抽一张牌。","flavor":"“让痛楚化作启示——他在石谷里记下了三千个名字。”","archetype":"ch3_veteran_soldier","pool":"universal","tribe":"human"},{"id":"front_knife_juggler","name":"裂谷飞刀艺人","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"minion","cost":2,"attack":3,"health":2,"keywords":[],"on_minion_summon":{"op":"damage","target":"random_enemy","value":1},"text":"每当你召唤一个其他随从，随机对一个敌人造成1点伤害。","flavor":"“把苹果放你头上——别紧张，我今天还没失手过。”","archetype":"ch1_human_knight","pool":"universal","tribe":"human"},{"id":"front_doomsayer","name":"白烬预言者","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":2,"attack":0,"health":7,"keywords":[],"on_turn_start":{"op":"destroy","target":"all_minions"},"text":"你的回合开始时：消灭所有随从！","flavor":"“末日降临了！……这一次，他居然说中了！”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"bond_king_swapdeck","name":"百相市翻箱戏法师","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":8,"attack":5,"health":5,"keywords":[],"battlecry":{"op":"swap_decks","target":"self_hero"},"text":"战吼：与对手交换整副牌库！","flavor":"“台下观众才刚眨眼，两只手提箱里的底牌早已悄悄易主。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"human"},{"id":"asmo_hand_thief_baron","name":"无姓市集拂袖雅盗","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":2,"type":"minion","cost":6,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"swap_hands","target":"self_hero"},"text":"战吼：与对手交换全部手牌！","flavor":"“他欠身致意，袖口拂过桌沿，顺手把你藏了半局的心思一并带走。”","archetype":"ch2_market_rogue","pool":"regional","tribe":"windhorn"},{"id":"asmo_silverware_golem","name":"熔炉弃魂魔像","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["taunt"],"on_discard":{"op":"summon","target":"self_hero"},"text":"嘲讽。当此牌被弃掉时，自动召唤上场！","flavor":"“丢进焚誓炉渣堆的废铁，总会在最意外的时刻自己爬起来。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"construct"},{"id":"bond_yogg_miracle","name":"七十二站命运轮盘","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":10,"attack":7,"health":5,"keywords":[],"battlecry":{"op":"chaos_cast","target":"self_hero","value":5},"text":"战吼：连续随机触发5次百日奇观（轰炸/清场/回血/叠甲/抽牌/全体强化）！","flavor":"“百日巡礼从不按剧本走——向命运低头，或者直接转动它！”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"spell_mind_control","name":"阿斯摩德契约精控","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":8,"keywords":[],"spell":{"op":"mind_control","target":"choose"},"text":"获得一个敌方随从的控制权！","flavor":"“在契约庭，只要签下真名，最忠心的护卫也会立刻调转枪头。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"shadow"},{"id":"spell_twisting_nether","name":"沉都白烬归零","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":8,"keywords":[],"spell":{"op":"destroy","target":"all_minions"},"text":"消灭所有随从！","flavor":"“被删去的古国只留下一句箴言：在白烬面前，众生平等。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"shadow"},{"id":"spell_assassinate","name":"暗巷断喉","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"spell","cost":4,"keywords":[],"spell":{"op":"destroy","target":"choose"},"text":"消灭一个敌方随从。","flavor":"“黑纱夜港的规矩很简单：不管多厚的甲，咽喉总有一道缝。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"shadow"},{"id":"spell_silence_ward","name":"灰羽静默律","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"silence","target":"choose","draw":1},"text":"沉默一个随从，并抽一张牌。","flavor":"“灰羽修院的钟声一响，所有咒纹与执念都归于寂静。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"arcane"},{"id":"spell_sap_wind","name":"风角闷棍","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"bounce","target":"choose"},"text":"将一个敌方随从移回对手手牌。","flavor":"“弥珥莎吹起一阵恰到好处的旋风，把冲在最前的莽夫吹回原地。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"spell_grant_reborn_dr","name":"换骨渡口魂契","faction":"bond","class":"bond","rarity":"rare","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"grant_deathrattle","target":"choose","attack":2,"health":2,"grant_keywords":["reborn"],"grant_effect":{"op":"draw","target":"self_hero","value":1}},"text":"使一个友方随从获得+2/+2、复生，并赋予“亡语：抽一张牌”。","flavor":"“摆渡人亲手系上的红绳，能替你把半条命和一段记忆一起拽回来。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"arcane"},{"id":"spell_discover_self_deck","name":"无声塔溯源检索","faction":"royal","class":"royal","rarity":"rare","chapter":5,"type":"spell","cost":1,"keywords":[],"spell":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"从你的牌库中发现一张牌的复制！","flavor":"“书架高达百尺，但真正要找的那一卷总会自己亮起金边。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"arcane"},{"id":"spell_discover_enemy_deck","name":"影换城窥库窃影","faction":"frontier","class":"frontier","rarity":"rare","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"从对手的牌库中发现一张牌的复制！","flavor":"“影裔的拿手好戏：趁你低头整队，悄悄把你的杀手锏临摹一份。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"shadow"},{"id":"spell_discover_enemy_hand","name":"食梦驿读心窃牌","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"从对手的手牌中发现一张牌的复制！","flavor":"“食梦驿的灯火专照人心底最舍不得打出的那张牌。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"arcane"},{"id":"spell_soulfire_discard","name":"焚誓灵魂之火","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"damage","target":"choose","value":4,"discard":1},"text":"造成4点伤害，随机弃掉一张手牌。","flavor":"“1费烧穿铁甲的代价，是把手里另一张牌也献给熔炉。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch1_wheat_chick","name":"麦穗村小黄鸡","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":0,"attack":1,"health":1,"keywords":[],"text":"","flavor":"“哪怕只值0费，贴上Buff也能啄穿巨龙的铠甲。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"ch1_bridge_rat","name":"裂谷桥底灰鼠","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["stealth"],"text":"潜行。","flavor":"“黎痕城双生桥铆钉缝里最常住的房客。”","archetype":"ch1_frontier_beast","pool":"universal","tribe":"beast"},{"id":"ch1_bell_boy","name":"麦穗钟村报时童","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":1},"text":"战吼：获得1点护甲。","flavor":"“每天清晨敲响三声铜钟，提醒两岸今日尚且和平。”","archetype":"ch1_human_villager","pool":"regional","tribe":"construct"},{"id":"ch1_mirror_swan","name":"镜湖白羽天鹅","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":1},"text":"回合结束时：为己方英雄恢复1点生命。","flavor":"“离宫水面倒映出两座不同旗帜的塔尖。”","archetype":"ch1_frontier_beast","pool":"regional","tribe":"beast"},{"id":"ch1_dusk_scout","name":"暮角飞地角魔斥候","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“在人族王土的飞地里，他们走路比猫还轻。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_rivet_apprentice","name":"双铆桥学徒","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"buff","target":"choose","attack":1,"health":1},"text":"战吼：使一个友方随从获得+1/+1。","flavor":"“师傅说，敲紧一颗铆钉能保桥十年不塌。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"human"},{"id":"ch1_crow_messenger","name":"铁鸦驿信使","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":2,"health":1,"keywords":["charge"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"冲锋。亡语：抽一张牌。","flavor":"“无论风雪还是暗箭，铁鸦驿的急件从不误期。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"beast"},{"id":"ch1_crown_squire","name":"王冠大道见习侍从","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":1,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“铠甲大了一号，可他站在大道中央一步不退。”","archetype":"ch1_human_knight","pool":"regional","tribe":"human"},{"id":"ch1_bluewheat_miller","name":"蓝麦谷磨坊主","faction":"tide","class":"tide","rarity":"common","chapter":1,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":2},"text":"回合结束时：获得2点护甲。","flavor":"“蓝麦粉烤出的面包带着一丝淡淡的魔潮清香。”","archetype":"ch1_human_villager","pool":"regional","tribe":"human"},{"id":"ch1_rose_printer","name":"白蔷薇活字排印匠","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"你每施放一个法术，抽一张牌。","flavor":"“印城的新闻比骑兵跑得还快。”","archetype":"ch1_human_artisan","pool":"regional","tribe":"human"},{"id":"ch1_bridge_foreman","name":"裂谷总工头·老巴顿","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"minion","cost":4,"attack":3,"health":3,"keywords":["taunt"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch1_rivet_apprentice","value":1},"text":"嘲讽。战吼：召唤一名2/2双铆桥学徒。","flavor":"“人魔两边的工钱他都照发，只要干活不偷懒。”","archetype":"ch1_human_artisan","pool":"universal","tribe":"human"},{"id":"ch1_dusk_duelist","name":"暮角红角剑手","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":4,"health":2,"keywords":["divine_shield"],"text":"圣盾。","flavor":"“决斗前先摘下礼帽，是暮角贵族最后的体面。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_mirror_dancer","name":"镜湖水影舞姬","faction":"royal","class":"royal","rarity":"epic","chapter":1,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["elusive"],"on_spell_cast":{"op":"buff","target":"self","attack":1,"health":2},"text":"魔免。你每施放一个法术，该随从获得+1/+2。","flavor":"“她的舞步踩在湖面上，连涟漪都追不上。”","archetype":"ch1_human_knight","pool":"regional","tribe":"windhorn"},{"id":"ch1_twin_bridge_titan","name":"双旗桥古石巨人","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":8,"attack":7,"health":8,"keywords":["taunt"],"text":"嘲讽。朴实厚重的桥梁护卫巨像。","flavor":"“百年前用来压稳桥墩的石像，如今依然矗立。”","archetype":"ch1_golem_road","pool":"universal","tribe":"construct"},{"id":"ch1_heine_saboteur","name":"赫恩·灰誓爆破参谋","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"damage","target":"all_characters","value":2},"on_turn_end":{"op":"damage","target":"random_enemy","value":2},"text":"战吼：对所有随从（含自身）与双方英雄造成2点伤害。回合结束：随机对敌方打2。","flavor":"“两位国王签完字就能体面回宫，那这三百个断手断脚的老工兵，谁给他们发抚恤？”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_feine_first_blade","name":"绯涅·初夜拔剑","faction":"bond","class":"bond","rarity":"legendary","chapter":1,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["rush","divine_shield"],"on_attack":{"op":"armor","target":"self_hero","value":2},"text":"突袭，圣盾。攻击时：获得2点护甲。","flavor":"“第一夜的私室里，她的剑尖离你咽喉只差三寸。”","archetype":"ch1_demon_envoy","pool":"regional","tribe":"demon"},{"id":"ch1_spell_lantern_pact","name":"黎痕桥头提灯","faction":"bond","class":"bond","rarity":"common","chapter":1,"type":"spell","cost":1,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":1},"text":"抽一张牌。","flavor":"“百日之约从桥头第一盏不灭的风灯开始。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"arcane"},{"id":"ch1_spell_swarm_militia","name":"双旗桥誓卫齐集","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"spell","cost":4,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"royal_shieldbearer","value":3},"text":"召唤三名2/3嘲讽盾卫！","flavor":"“号角一响，桥头两岸的守卫立刻列成铁壁。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"holy"},{"id":"ch1_spell_twin_mirror","name":"镜湖双生映象","faction":"royal","class":"royal","rarity":"rare","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"discover_from","source":"self_hand","target":"self_hero"},"text":"从你的手牌中发现一张牌并复制一张！","flavor":"“湖面不仅照出你的脸，也照出你藏在袖中的底牌。”","archetype":"ch1_spell_oath","pool":"regional","spell_school":"arcane"},{"id":"ch1_spell_powder_keg","name":"桥下爆炎引信","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":1,"draw":1},"text":"对所有敌方随从造成1点伤害，并抽一张牌。","flavor":"“一点火星，就足够掀翻整条暗渠的伏兵。”","archetype":"ch1_spell_oath","pool":"universal","spell_school":"fire"},{"id":"ch1_wep_guard_halberd","name":"黎痕守城长戟","faction":"royal","class":"royal","rarity":"common","chapter":1,"type":"weapon","cost":2,"attack":2,"durability":2,"keywords":[],"text":"","flavor":"“王冠大道卫兵人手一杆的标准制式长戟。”","archetype":"ch1_weapon_blade","pool":"universal"},{"id":"ch1_wep_rivet_wrench","name":"双铆重型扳手","faction":"frontier","class":"frontier","rarity":"rare","chapter":1,"type":"weapon","cost":3,"attack":2,"durability":3,"keywords":[],"on_attack":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"攻击时：使所有友方随从获得+1攻击力。","flavor":"“既能拧紧桥梁铆钉，也能敲醒不开眼的刺客。”","archetype":"ch1_weapon_blade","pool":"universal"},{"id":"ch2_port_seagull","name":"铜钟港抢食海鸥","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“码头上最嚣张的强盗，专抢水手手里的炸鱼块。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"construct"},{"id":"ch2_temple_acolyte","name":"赫利昂净火侍童","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"battlecry":{"op":"heal","target":"choose","value":2},"text":"战吼：为一个目标恢复2点生命。","flavor":"“圣殿台阶每晚都要用温水擦拭三遍。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_snow_hare","name":"格兰雪原白绒兔","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":1,"attack":1,"health":1,"keywords":["divine_shield","stealth"],"text":"圣盾，潜行。","flavor":"“雪地里几乎看不见它，直到它撞进你的靴筒。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"ch2_amber_apprentice","name":"琥珀学院新生","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["spell_damage"],"text":"法强+1。","flavor":"“刚拿到法杖第一周，就把宿舍窗帘点着了两次。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"human"},{"id":"ch2_gamble_bouncer","name":"圣泉赌城保镖","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt"],"text":"嘲讽。","flavor":"“出老千可以，但别被他看见。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"human"},{"id":"ch2_greyfeather_nun","name":"灰羽修院守默修女","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"silence","target":"choose"},"text":"战吼：沉默一个随从。","flavor":"“在修院里，高声喧哗的后果是立刻失去声音。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_griffin_chick","name":"鹫巢幼狮鹫","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["rush"],"text":"突袭。","flavor":"“翅膀还没长硬，爪子已经足够抓破皮甲。”","archetype":"ch2_ice_beast","pool":"regional","tribe":"beast"},{"id":"ch2_copperbell_broker","name":"铜钟港情报贩子","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"战吼：从对手牌库中发现一张牌的复制。","flavor":"“只要价钱公道，连对方的底牌清单都能买到。”","archetype":"ch2_port_merchant","pool":"universal","tribe":"construct"},{"id":"ch2_snow_forger","name":"格兰雪堡热石匠","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":3},"text":"回合结束时：获得3点护甲。","flavor":"“一块烧红的蓄热石，比三层毛皮还顶用。”","archetype":"ch2_snow_warden","pool":"universal","tribe":"human"},{"id":"ch2_amber_golem","name":"琥珀法阵构装像","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"minion","cost":5,"attack":4,"health":6,"keywords":["spell_damage","taunt"],"spell_damage":2,"text":"法强+2，嘲讽。","flavor":"“胸口嵌着三枚高纯度琥珀晶核的学院守卫。”","archetype":"ch2_amber_mage","pool":"regional","tribe":"construct"},{"id":"ch2_nameless_pickpocket","name":"无姓市集扒手","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["stealth"],"on_attack":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"潜行。攻击时：从对手手牌中发现一张牌的复制！","flavor":"“他擦肩而过时，你的钱袋还在，可你的秘密已经没了。”","archetype":"ch2_market_rogue","pool":"universal","tribe":"windhorn"},{"id":"ch2_glan_ice_yeti","name":"格兰冰崖雪人","faction":"frontier","class":"frontier","rarity":"common","chapter":2,"type":"minion","cost":7,"attack":6,"health":8,"keywords":["freeze"],"text":"冻结。厚实的雪原巨兽。","flavor":"“被它拍上一巴掌，浑身骨头都要冻僵半天。”","archetype":"ch2_ice_beast","pool":"universal","tribe":"beast"},{"id":"ch2_holy_inquisitor","name":"赫利昂金甲审判官","faction":"royal","class":"royal","rarity":"epic","chapter":2,"type":"minion","cost":6,"attack":5,"health":5,"keywords":["divine_shield"],"battlecry":{"op":"destroy","target":"random_enemy_minion"},"text":"圣盾。战吼：随机消灭一个敌方随从。","flavor":"“金甲映出圣都钟楼的光，宣判不容辩驳。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_casino_tycoon","name":"圣泉赌城大庄家·罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"roland_three_coins","target":"self_hero","value":3},"text":"战吼：抛三次命运硬币——①敌全随从+2攻/冻结敌全随从；②跳2实心水晶/下回合过载2；③敌抽2牌/己抽2牌！","flavor":"“骰子落桌前，谁也不知道今晚谁赢走整座泉城。”","archetype":"ch2_port_merchant","pool":"regional","tribe":"human"},{"id":"ch2_mirsha_snow_scout","name":"弥珥莎·风雪前锋","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["rush","windfury"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"突袭，风怒。战吼：抽一张牌。","flavor":"“在格兰雪堡外围，她的风角术比暴风雪还快一步。”","archetype":"ch2_snow_warden","pool":"regional","tribe":"windhorn"},{"id":"ch2_helion_high_priest","name":"赫利昂大祭司·奥古斯特","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":7,"attack":5,"health":7,"keywords":["taunt"],"battlecry":{"op":"gain_random_bonus_keyword","target":"self","value":1},"on_turn_end":{"op":"buff","target":"all_friendly_minions","attack":1,"health":1},"text":"嘲讽。战吼：随机获得一个额外效果。回合结束：全体友方随从+1/+1。","flavor":"“他掌管圣都钟声四十年，如今第一次为和谈敲响祝祷。”","archetype":"ch2_holy_cleric","pool":"regional","tribe":"human"},{"id":"ch2_spell_snow_freeze","name":"格兰暴风雪","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"冻结。对所有敌方随从造成2点伤害。","flavor":"“一夜风雪封山，连追兵的马蹄都冻在冰层里。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"frost"},{"id":"ch2_spell_holy_nova","name":"赫利昂圣光新星","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemy_minions","value":2,"heal_self":2},"text":"对所有敌方随从造成2点伤害，并为己方英雄恢复2点生命。","flavor":"“圣泉广场的晨光照亮每一个受伤的旅人。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"ch2_spell_casino_allin","name":"圣泉孤注一掷","faction":"frontier","class":"frontier","rarity":"epic","chapter":2,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":3,"discard":1},"text":"抽三张牌，随机弃掉一张手牌。","flavor":"“赢家通吃，输家留下大衣。”","archetype":"ch2_spell_holy","pool":"universal","spell_school":"holy"},{"id":"ch2_spell_amber_surge","name":"琥珀魔潮增幅","faction":"royal","class":"royal","rarity":"rare","chapter":2,"type":"spell","cost":1,"keywords":[],"spell":{"op":"buff_spell_damage","target":"choose","value":2},"text":"使一个友方随从获得法强+2！","flavor":"“把整块高纯琥珀镶进法杖顶端的狂妄之举。”","archetype":"ch2_spell_holy","pool":"regional","spell_school":"nature"},{"id":"ch2_wep_ice_spear","name":"格兰寒霜长枪","faction":"royal","class":"royal","rarity":"common","chapter":2,"type":"weapon","cost":3,"attack":2,"durability":3,"keywords":["freeze"],"text":"冻结。","flavor":"“枪尖凝结着永不融化的雪堡寒霜。”","archetype":"ch2_weapon_frost","pool":"regional"},{"id":"ch2_wep_pirate_cutlass","name":"自由港弯刀","faction":"frontier","class":"frontier","rarity":"rare","chapter":2,"type":"weapon","cost":4,"attack":3,"durability":3,"keywords":["lifesteal"],"text":"吸血。","flavor":"“铜钟港老船长传下来的镀银弯刀。”","archetype":"ch2_weapon_frost","pool":"universal"},{"id":"ch3_bone_lamb","name":"骨铃牧场铃羊","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":0,"attack":0,"health":2,"keywords":["taunt"],"deathrattle":{"op":"heal","target":"self_hero","value":2},"text":"嘲讽。亡语：为己方英雄恢复2点生命。","flavor":"“颈间挂着风干兽骨铃，走起路来叮当作响。”","archetype":"ch3_bone_herder","pool":"universal","tribe":"undead"},{"id":"ch3_trench_medic","name":"梅尔维亚学徒药师","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"亡语：为己方英雄恢复3点生命。","flavor":"“她背着比自己还高的草药篓穿行在旧战壕里。”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"ch3_ash_crow","name":"百骸原食腐鸦","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":1,"attack":2,"health":1,"keywords":[],"on_minion_summon":{"op":"buff","target":"self","attack":1,"health":0},"text":"每当你召唤其他随从，该随从获得+1攻击力。","flavor":"“哪里有战旗倒下，哪里就有黑压压的鸦群。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_redfang_brawler","name":"赤牙营角斗囚徒","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["frenzy"],"text":"暴怒。","flavor":"“镣铐磨破了手腕，也磨出了钢铁般的狠劲。”","archetype":"ch3_demon_prisoner","pool":"regional","tribe":"demon"},{"id":"ch3_wall_mourner","name":"哭墙守碑人","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"on_damage_taken":{"op":"armor","target":"self_hero","value":2},"text":"嘲讽。每当该随从受到伤害，获得2点护甲。","flavor":"“他擦拭着两族亡者的碑文，从不问谁先开的火。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_cannon_loader","name":"炮花坡装填手","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"on_turn_end":{"op":"damage","target":"random_enemy","value":1},"text":"回合结束时：随机对一个敌人造成1点伤害。","flavor":"“火药味渗进了每块砖缝，连野花都开得像火光。”","archetype":"ch3_siege_cannon","pool":"regional","tribe":"human"},{"id":"ch3_grave_lanterner","name":"无主墓园守灯人","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["reborn"],"deathrattle":{"op":"armor","target":"self_hero","value":3},"text":"复生。亡语：获得3点护甲。","flavor":"“只要灯油未尽，迷路的魂魄就不会跌入裂谷。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_broken_vanguard","name":"断旗铁壁盾阵","faction":"royal","class":"royal","rarity":"rare","chapter":3,"type":"minion","cost":4,"attack":2,"health":7,"keywords":["taunt","thorns"],"text":"嘲讽，反伤。","flavor":"“撞上这面盾墙的人，总会先震裂自己的虎口。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"ch3_ferry_wraith","name":"换骨渡口残魂","faction":"tide","class":"tide","rarity":"rare","chapter":3,"type":"minion","cost":4,"attack":4,"health":2,"keywords":["rush","reborn","lifesteal"],"text":"突袭，复生，吸血。","flavor":"“摆渡人的船桨划过雾气，唤起旧日不肯安息的英灵。”","archetype":"ch3_undead_wraith","pool":"regional","tribe":"undead"},{"id":"ch3_siege_mortar","name":"炮花坡重型臼炮","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"minion","cost":5,"attack":2,"health":6,"keywords":[],"on_turn_end":{"op":"damage","target":"all_enemy_minions","value":2},"text":"回合结束时：对所有敌方随从造成2点伤害！","flavor":"“轰鸣声响彻山谷，把整片敌阵化作焦土。”","archetype":"ch3_siege_cannon","pool":"regional","tribe":"human"},{"id":"ch3_bone_behemoth","name":"百骸原巨骨巨兽","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"minion","cost":9,"attack":8,"health":10,"keywords":["taunt"],"text":"嘲讽。由百年战骨堆叠而成的庞然巨物。","flavor":"“它没有名字，只是战争留在大地上的伤疤。”","archetype":"ch3_undead_wraith","pool":"universal","tribe":"undead"},{"id":"ch3_redfang_berserker","name":"赤牙狂战士·格鲁","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":3,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["cleave"],"on_damage_taken":{"op":"buff","target":"self","attack":2,"health":0},"text":"横扫。每当该随从受到伤害，获得+2攻击力！","flavor":"“越是鲜血淋漓，他的双斧挥得越快！”","archetype":"ch3_demon_prisoner","pool":"regional","tribe":"demon"},{"id":"ch3_cecilia_young","name":"塞西莉亚·旧垒誓卫","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"type":"minion","cost":5,"attack":3,"health":6,"keywords":["taunt","divine_shield","cleave"],"battlecry":{"op":"armor","target":"self_hero","value":5},"text":"嘲讽，圣盾，横扫。战吼：获得5点护甲。","flavor":"“她的旧宅埋在炮花坡下，而她选择用长枪护住活人。”","archetype":"ch3_veteran_soldier","pool":"regional","tribe":"human"},{"id":"ch3_melvia_matron","name":"梅尔维亚泉镇大药师","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":4},"text":"回合结束时：为己方英雄恢复4点生命。","flavor":"“泉水洗净硝烟，让双方的伤兵在同一屋檐下醒来。”","archetype":"ch3_war_medic","pool":"universal","tribe":"human"},{"id":"ch3_war_bard","name":"百骸原安魂歌者","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"grant_deathrattle","target":"all_friendly_minions","attack":1,"health":1,"grant_effect":{"op":"draw","target":"self_hero","value":1}},"text":"战吼：使所有友方随从+1/+1，并获得“亡语：抽一张牌”！","flavor":"“记住他们的名字，他们便从未真正消逝。”","archetype":"ch3_war_medic","pool":"regional","tribe":"undead"},{"id":"ch3_spell_brawl_ruins","name":"断旗乱斗","faction":"royal","class":"royal","rarity":"epic","chapter":3,"type":"spell","cost":5,"keywords":[],"spell":{"op":"destroy","target":"all_enemy_minions","self_damage":3},"text":"消灭所有敌方随从！对己方英雄造成3点伤害。","flavor":"“孤注一掷的焦土战术，伤敌一千亦自损三百。”","archetype":"ch3_spell_requiem","pool":"regional","spell_school":"shadow"},{"id":"ch3_spell_execute_blow","name":"战壕斩杀","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"spell","cost":3,"keywords":[],"spell":{"op":"destroy","target":"choose","self_damage":1},"text":"消灭一个敌方随从，对己方英雄造成1点伤害。","flavor":"“老兵的刀法不讲花哨，只求一击毙命。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"shadow"},{"id":"ch3_spell_bone_call","name":"骨铃唤群","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"spell","cost":3,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch3_bone_lamb","value":3},"text":"召唤三只0/2嘲讽铃羊（亡语回2血）。","flavor":"“摇动骨铃，整群羊群便护在旅人马车前。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"ch3_spell_war_cry","name":"不退战吼","faction":"royal","class":"royal","rarity":"common","chapter":3,"type":"spell","cost":2,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":1},"text":"使所有友方随从获得+2/+1。","flavor":"“只要战旗未倒，阵线就绝不后退半步。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"oath"},{"id":"ch3_spell_grave_dig","name":"无主墓园拾遗","faction":"frontier","class":"frontier","rarity":"rare","chapter":3,"type":"spell","cost":1,"keywords":[],"spell":{"op":"discover_from","source":"self_deck","target":"self_hero","armor":2},"text":"获得2点护甲，并从你的牌库中发现一张牌的复制。","flavor":"“从旧战甲里翻出一枚尚未褪色的誓约徽章。”","archetype":"ch3_spell_requiem","pool":"universal","spell_school":"holy"},{"id":"ch3_wep_trench_shovel","name":"工兵破甲铲","faction":"frontier","class":"frontier","rarity":"common","chapter":3,"type":"weapon","cost":1,"attack":1,"durability":3,"keywords":[],"text":"","flavor":"“挖得了战壕，也拍得晕偷袭的斥候。”","archetype":"ch3_weapon_axe","pool":"universal"},{"id":"ch3_wep_deathbite_axe","name":"百骸死亡之咬","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":3,"type":"weapon","cost":4,"attack":4,"durability":2,"keywords":[],"deathrattle":{"op":"damage","target":"all_enemy_minions","value":2},"text":"亡语：对所有敌方随从造成2点伤害！","flavor":"“最后一斧斩碎时，积蓄的战意化作旋风席卷全场。”","archetype":"ch3_weapon_axe","pool":"regional"},{"id":"ch4_ash_imp","name":"焚誓火山灰烬小鬼","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":3,"health":2,"keywords":[],"battlecry":{"op":"damage","target":"self_hero","value":3},"text":"战吼：对己方英雄造成3点伤害。","flavor":"“1费3/2的快乐，代价只是被烫掉三点血皮。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_spore_puff","name":"月菌荧光泡","faction":"tide","class":"tide","rarity":"common","chapter":4,"type":"minion","cost":0,"attack":0,"health":1,"keywords":[],"deathrattle":{"op":"heal","target":"self_hero","value":3},"text":"亡语：为己方英雄恢复3点生命。","flavor":"“轻轻戳破就会散出治愈伤口的蓝绿孢粉。”","archetype":"ch4_spore_creature","pool":"regional","tribe":"spore"},{"id":"ch4_wing_courier","name":"倒悬翼都急翼信使","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["charge"],"text":"冲锋。","flavor":"“倒挂在云崖屋檐下的翼魔，俯冲快若闪电。”","archetype":"ch4_wing_demon","pool":"regional","tribe":"demon"},{"id":"ch4_swamp_lurker","name":"镜鳞沼宫潜伏者","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":3,"attack":3,"health":2,"keywords":["stealth","poisonous"],"text":"潜行，剧毒。","flavor":"“沼泽水面像镜子一样平静，直到毒牙刺破倒影。”","archetype":"ch4_swamp_hunter","pool":"universal","tribe":"human"},{"id":"ch4_dream_siren","name":"食梦驿低语侍女","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["lifesteal"],"battlecry":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"吸血。战吼：从对手手牌中发现一张牌的复制。","flavor":"“在食梦驿睡一觉，你的美梦和底牌都会被她悄悄读去。”","archetype":"ch4_dream_spirit","pool":"regional","tribe":"spore"},{"id":"ch4_dark_glare","name":"焚誓黑眼熔炉侍","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"minion","cost":3,"attack":3,"health":4,"keywords":[],"on_hero_damage":{"op":"gain_mana","target":"self_hero","value":1},"text":"每当己方英雄在你的回合受到伤害，恢复1个法力水晶！","flavor":"“痛楚越烈，熔炉转得越快——自伤术的狂欢引擎！”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_salga_rider","name":"萨尔迦游庭风骑","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":4,"attack":4,"health":3,"keywords":["rush","overkill"],"text":"突袭，超杀。","flavor":"“游庭骑士从不在同一个营地过两夜。”","archetype":"ch4_swamp_hunter","pool":"universal","tribe":"human"},{"id":"ch4_lock_golem","name":"千锁关铁闸魔像","faction":"frontier","class":"frontier","rarity":"common","chapter":4,"type":"minion","cost":6,"attack":5,"health":7,"keywords":["taunt","elusive"],"text":"嘲讽，魔免。","flavor":"“一千道铁锁锁不住归心，却能拦住所有法术。”","archetype":"ch4_lava_golem","pool":"universal","tribe":"construct"},{"id":"ch4_lava_hound","name":"焚誓双头熔岩犬","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":4,"attack":5,"health":4,"keywords":[],"battlecry":{"op":"discard","target":"self_hand","value":1},"text":"战吼：随机弃掉一张手牌。","flavor":"“喂它一张手牌，它就能替你撕碎半条防线。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"ch4_malchezaar_imp","name":"火山契约小鬼","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_hero_damage":{"op":"draw","target":"self_hero","value":1},"text":"每当己方英雄在你的回合自伤，抽一张牌！","flavor":"“每流一滴血，它就递上一张新契约。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_obsidian_colossus","name":"黑曜石熔岩巨人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"minion","cost":10,"attack":9,"health":10,"keywords":[],"text":"","flavor":"“哪怕没有花哨的特效，九点攻击力砸下来谁也扛不住。”","archetype":"ch4_lava_golem","pool":"regional","tribe":"construct"},{"id":"ch4_dream_lord","name":"食梦驿主人·魅影","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["stealth"],"text":"潜行。回合开始时：从对手牌库中发现一张牌的复制！","flavor":"“她笑着为你添茶，顺手把你整副牌库的秘密都记了下来。”","archetype":"ch4_dream_spirit","pool":"regional","on_turn_start":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"tribe":"spore"},{"id":"ch4_volcano_king","name":"焚誓大锻主·巴尔克","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"grant_keywords":["divine_shield"]},"text":"嘲讽。战吼：使所有其他友方随从+2/+2并获得圣盾！","flavor":"“他锻造出的不只是甲胄，还有魔境百年的骄傲。”","archetype":"ch4_volcano_forger","pool":"regional","tribe":"demon"},{"id":"ch4_feine_volcano_vow","name":"绯涅·食梦互名","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["lifesteal","rush"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"吸血，突袭。战吼：抽一张牌。","flavor":"“那夜在食梦驿，她第一次把真正的名字交到你掌心。”","archetype":"ch4_dream_spirit","pool":"regional","tribe":"spore"},{"id":"ch4_spell_hellfire","name":"焚誓地狱烈焰","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":3,"self_damage":3},"text":"对所有敌人造成3点伤害，对己方英雄造成3点伤害。","flavor":"“火山口的烈焰从不分辨敌我。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch4_spell_dark_pact","name":"火山血契","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"spell":{"op":"gain_mana","target":"self_hero","value":2,"self_damage":2},"text":"本回合获得2个临时法力水晶，自伤2点。","flavor":"“透支未来的魔力，只为这一回合绝杀。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"fire"},{"id":"ch4_spell_cataclysm","name":"焚誓天灾","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"type":"spell","cost":4,"keywords":[],"spell":{"op":"destroy","target":"all_minions","discard":2},"text":"消灭所有随从！随机弃掉两张手牌。","flavor":"“4费掀翻整张棋盘的疯狂代价——刚好触发弃魂魔像！”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"shadow"},{"id":"ch4_spell_spore_bloom","name":"月菌海绽放","faction":"tide","class":"tide","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch4_spore_puff","value":4},"text":"召唤四个0/1月菌荧光泡（每个亡语回3血）。","flavor":"“整片地下海亮起柔光，疲惫的旅人瞬间精神一振。”","archetype":"ch4_spell_hellfire","pool":"regional","spell_school":"holy"},{"id":"ch4_spell_lock_seal","name":"千锁封魔印","faction":"frontier","class":"frontier","rarity":"rare","chapter":4,"type":"spell","cost":3,"keywords":[],"spell":{"op":"silence","target":"all_enemy_minions","draw":1},"text":"沉默所有敌方随从！并抽一张牌。","flavor":"“千锁关落下铁闸，一切亡语与光环尽数哑火。”","archetype":"ch4_spell_hellfire","pool":"universal","spell_school":"arcane"},{"id":"ch4_wep_lava_whip","name":"焚誓熔岩鞭","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":4,"type":"weapon","cost":3,"attack":4,"durability":2,"keywords":[],"on_attack":{"op":"damage","target":"self_hero","value":1},"text":"攻击时：对己方英雄造成1点伤害。","flavor":"“握柄滚烫，却能把敌人抽得连盾牌都裂开。”","archetype":"ch4_weapon_demon","pool":"regional"},{"id":"hero_volcano_warlord","name":"焚誓炎尊·熔炉化身","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"hero","cost":8,"armor":5,"keywords":[],"battlecry":{"op":"volcano_mark_all","target":"all_characters","value":1},"hero_power":{"level":6,"name":"熔岩轰击","cost":1,"damage":1,"apply_burn":2,"desc":"对一个敌方目标造成1点伤害，使其在下一个敌方回合开始时再受2点灼烧伤害。"},"text":"英雄牌：+5甲。战吼：对所有角色造成1点伤害（我方下回合初恢复2血，敌方下回合初再受2伤）。技能(1费)：打1并附加2点延迟灼烧。","flavor":"“火山之心的古老炎灵回应了你的誓约。”","archetype":"ch4_volcano_forger","pool":"regional"},{"id":"ch5_tavern_drunk","name":"龙骨酒乡醉汉","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":1,"attack":2,"health":1,"keywords":[],"battlecry":{"op":"heal","target":"enemy_hero","value":1},"text":"战吼：为敌方英雄恢复1点生命。","flavor":"“喝完这杯龙骨酒，咱们再打！”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"dragon"},{"id":"ch5_lamp_moth","name":"奥蕾汀灯蛾","faction":"frontier","class":"frontier","rarity":"common","chapter":5,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["spell_damage"],"text":"0费 1/1，法强+1！","flavor":"“绕着灯坊琉璃盏打转的小蛾，翅膀洒满秘法鳞粉。”","archetype":"ch5_lamp_craftsman","pool":"universal","tribe":"human"},{"id":"ch5_night_cutpurse","name":"黑纱夜港小贼","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":1,"attack":2,"health":2,"keywords":["stealth"],"text":"潜行。","flavor":"“夜港的雾气是所有小贼最好的披风。”","archetype":"ch5_night_corsair","pool":"regional","tribe":"windhorn"},{"id":"ch5_contract_clerk","name":"契约庭抄录员","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":1,"self_damage":1},"text":"战吼：抽一张牌，自伤1点。","flavor":"“每一笔契约都要用一滴指尖血落印。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_arena_rookie","name":"血月竞技场新秀","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["overkill"],"text":"超杀。","flavor":"“观众席的欢呼声是他唯一的盔甲。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"demon"},{"id":"ch5_hundred_mask","name":"百相市千面戏子","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_hand","target":"self_hero"},"text":"战吼：从对手手牌中发现一张牌的复制。","flavor":"“戴上你的面具，连你母亲都认不出谁是真的。”","archetype":"ch5_masked_illusionist","pool":"universal","tribe":"human"},{"id":"ch5_silent_owl","name":"无声塔猫头鹰","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"silence","target":"choose"},"text":"战吼：沉默一个随从。","flavor":"“图书馆内严禁喧哗——包括你的亡语。”","archetype":"ch5_tower_librarian","pool":"regional","tribe":"beast"},{"id":"ch5_blood_champion","name":"血月连胜角斗士","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush","lifesteal"],"on_attack":{"op":"buff","target":"self","attack":1,"health":1},"text":"突袭，吸血。每次攻击后获得+1/+1！","flavor":"“血月之下，越战越强的不败斗士。”","archetype":"ch5_blood_gladiator","pool":"regional","tribe":"demon"},{"id":"ch5_twin_warden","name":"双生子嗣院护卫","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"minion","cost":4,"attack":3,"health":5,"keywords":["taunt"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch5_night_cutpurse","value":1},"text":"嘲讽。战吼：召唤一名2/2潜行小贼。","flavor":"“人魔混血的孩子们在这里第一次拥有了安稳的夜晚。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_corsair_admiral","name":"黑纱舰队提督","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"minion","cost":5,"attack":5,"health":4,"keywords":["charge"],"battlecry":{"op":"discard","target":"enemy_hand","value":1},"text":"冲锋。战吼：随机弃掉对手一张手牌！","flavor":"“黑帆靠岸时，最值钱的货物已经被搬空了。”","archetype":"ch5_night_corsair","pool":"regional","tribe":"windhorn"},{"id":"ch5_ursan_goliath","name":"乌尔萨恩黑曜巨卫","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"minion","cost":9,"attack":8,"health":9,"keywords":["taunt"],"text":"嘲讽。王都宫门前的巨型魔像卫士。","flavor":"“重逾千钧的黑曜石雕像，只听王庭号令。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"construct"},{"id":"ch5_librarian_arch","name":"无声塔大馆长·墨语","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":3,"health":6,"keywords":["spell_damage"],"spell_damage":2,"on_spell_cast":{"op":"draw","target":"self_hero","value":1},"text":"法强+2。你每施放一个法术，抽一张牌！","flavor":"“她翻动禁书的速度，比魔潮涨落还快。”","archetype":"ch5_tower_librarian","pool":"regional","tribe":"demon"},{"id":"ch5_asmo_archduke","name":"阿斯摩德大公·雷诺阿","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt","lifesteal"],"battlecry":{"op":"mind_control","target":"random_enemy_minion"},"text":"嘲讽，吸血。战吼：随机夺取一个敌方随从的控制权！","flavor":"“契约庭最高席位的执掌者，一纸文书便能改写立场。”","archetype":"ch5_asmo_noble","pool":"regional","tribe":"demon"},{"id":"ch5_auletin_master","name":"奥蕾汀琉璃灯神匠","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"on_turn_end":{"op":"buff_spell_damage","target":"self","value":1,"armor":2},"text":"回合结束时：自身法强+1，并获得2点护甲！","flavor":"“每多点亮一盏琉璃灯，整条夜街的魔力便亮一分。”","archetype":"ch5_lamp_craftsman","pool":"regional","tribe":"human"},{"id":"ch5_spell_dirty_trick","name":"百相窃密","faction":"frontier","class":"frontier","rarity":"rare","chapter":5,"type":"spell","cost":3,"keywords":[],"spell":{"op":"discard","target":"enemy_hand","value":1,"draw":1},"text":"随机弃掉对手一张手牌，你抽一张牌！","flavor":"“破坏对手手牌的脏牧快乐，谁用谁知道。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"shadow"},{"id":"ch5_spell_blood_pact_draw","name":"乌尔萨恩血契秘卷","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":5,"type":"spell","cost":2,"keywords":[],"spell":{"op":"draw","target":"self_hero","value":3,"self_damage":3},"text":"抽三张牌，对己方英雄造成3点伤害。","flavor":"“用鲜血换取手牌优势，是阿斯摩德最经典的交易。”","archetype":"ch5_spell_contract","pool":"universal","spell_school":"arcane"},{"id":"ch5_spell_vanish_night","name":"黑纱大消失","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":6,"keywords":[],"spell":{"op":"bounce","target":"all_minions"},"text":"将场上所有随从移回各自拥有者的手牌！","flavor":"“黑纱漫过码头，整场混战瞬间烟消云散（爆牌警告！）。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_spell_dragonbone_feast","name":"龙骨酒乡豪饮","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":4,"keywords":[],"spell":{"op":"buff","target":"choose","attack":4,"health":4,"grant_keywords":["lifesteal"]},"text":"使一个友方随从获得+4/+4与吸血！","flavor":"“一杯陈年龙骨酿下肚，连断剑都敢硬劈巨龙。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_spell_crimson_nova","name":"血月沸腾","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"spell","cost":3,"keywords":["lifesteal"],"spell":{"op":"damage","target":"all_enemy_minions","value":2},"text":"吸血。对所有敌方随从造成2点伤害。","flavor":"“竞技场沙地染成绯红，欢呼声震耳欲聋。”","archetype":"ch5_spell_contract","pool":"regional","spell_school":"fel"},{"id":"ch5_wep_assassin_dagger","name":"黑纱淬毒匕首","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":5,"type":"weapon","cost":3,"attack":1,"durability":3,"keywords":["poisonous"],"text":"剧毒。","flavor":"“刀刃极细，沾着一滴足以放倒巨像的夜港蛇毒。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"ch5_wep_contract_quill","name":"阿斯摩德血契鹅毛笔","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"weapon","cost":4,"attack":2,"durability":3,"keywords":[],"on_attack":{"op":"draw","target":"self_hero","value":1},"text":"攻击时：抽一张牌！","flavor":"“既能签下百年和约，也能顺手划破敌人的咽喉。”","archetype":"ch5_weapon_staff","pool":"regional"},{"id":"ch6_mini_slime","name":"温泉小水珠史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["reborn"],"text":"0费 1/1，复生。","flavor":"“扑通一声掉进硫磺池，冒出两颗圆滚滚的泡泡。”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"ch6_tide_sprite","name":"潮移林荧光灵","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["elusive"],"battlecry":{"op":"gain_mana","target":"self_hero","value":1},"text":"魔免。战吼：本回合恢复1个法力水晶（相当于0费站场！）。","flavor":"“随着潮汐涨落而迁徙的林间光灵。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_grape_picker","name":"白影谷采葡少女","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"minion","cost":1,"attack":1,"health":3,"keywords":[],"on_turn_end":{"op":"heal","target":"self_hero","value":2},"text":"回合结束时：为己方英雄恢复2点生命。","flavor":"“弥珥莎家乡的清晨，满山谷都是甜葡萄的香气。”","archetype":"ch6_grape_vintner","pool":"regional","tribe":"windhorn"},{"id":"ch6_shell_crab","name":"涅柔斯寄居甲蟹","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":5,"keywords":["taunt"],"text":"嘲讽。","flavor":"“背着半截古船船壳横着走的顽固甲壳兽。”","archetype":"ch6_shell_guard","pool":"regional","tribe":"tidefolk"},{"id":"ch6_shadow_apprentice","name":"影换城影子学徒","faction":"frontier","class":"frontier","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":3,"health":1,"keywords":["stealth","reborn"],"text":"潜行，复生。","flavor":"“砍中他的影子没用，真正的刀在另一侧。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"ch6_moon_student","name":"月轮学园共修生","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["spell_damage"],"battlecry":{"op":"heal","target":"self_hero","value":2},"text":"法强+1。战吼：恢复2点生命。","flavor":"“人族与魔族的学生坐在同一张课桌前演算潮汐公式。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_slime_splitter","name":"温泉分裂大史莱姆","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":4,"attack":3,"health":4,"keywords":["taunt"],"deathrattle":{"op":"summon","target":"self_hero","card_id":"ch6_mini_slime","value":2},"text":"嘲讽。亡语：召唤两只1/1复生小史莱姆！","flavor":"“打散一只，池子里立刻蹦出两只更粘人的！”","archetype":"ch6_slime_spirit","pool":"regional","tribe":"slime"},{"id":"ch6_skywhale_calf","name":"云鲸商路幼鲸","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"minion","cost":4,"attack":3,"health":6,"keywords":["taunt"],"battlecry":{"op":"draw","target":"self_hero","value":1},"text":"嘲讽。战吼：抽一张牌。","flavor":"“跟在商船尾迹后面吐云泡的温顺巨兽。”","archetype":"ch6_sky_whale","pool":"regional","tribe":"tidefolk"},{"id":"ch6_nereus_titan","name":"涅柔斯背城巨龟","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":10,"attack":7,"health":12,"keywords":["taunt","elusive"],"text":"10费 7/12 嘲讽，魔免。背负整座城池的远古巨龟。","flavor":"“整座背城都建在它的龟甲之上，风浪难撼分毫。”","archetype":"ch6_shell_guard","pool":"regional","tribe":"demon"},{"id":"ch6_shadow_master","name":"影换城换影大师","faction":"frontier","class":"frontier","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":4,"health":4,"keywords":["stealth"],"battlecry":{"op":"bounce","target":"choose"},"text":"潜行。战吼：将一个敌方随从移回对手手牌。","flavor":"“双影仪式开始前，他先请不速之客退场。”","archetype":"ch6_shadow_duelist","pool":"universal","tribe":"windhorn"},{"id":"ch6_tide_oracle","name":"潮移森林大祭灵","faction":"tide","class":"tide","rarity":"epic","chapter":6,"type":"minion","cost":5,"attack":3,"health":6,"keywords":[],"on_spell_cast":{"op":"heal","target":"self_hero","value":3},"text":"你每施放一个法术，为己方英雄恢复3点生命。","flavor":"“森林随魔潮移动，只要水流不断，生机便永不枯竭。”","archetype":"ch6_tide_elf","pool":"regional","tribe":"tidefolk"},{"id":"ch6_cloudwhale_matriarch","name":"云鲸母舰·天穹航母","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":8,"attack":6,"health":10,"keywords":["taunt"],"on_turn_end":{"op":"summon","target":"self_hero","card_id":"ch6_tide_sprite","value":2},"text":"嘲讽。回合结束时：召唤两只1/2魔免荧光灵！","flavor":"“横跨云海的巨鲸母兽，背上载着整支商队与百盏航灯。”","archetype":"ch6_sky_whale","pool":"regional","tribe":"tidefolk"},{"id":"ch6_vespera_prophet","name":"维斯佩拉迁徙先知","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":2,"empty":true},"text":"战吼：获得两个空的法力水晶。亡语：为敌方英雄恢复3点生命。","flavor":"“超模双跳费的古老智慧，代价是先予对手一线喘息。”","archetype":"ch6_tide_elf","pool":"regional","deathrattle":{"op":"heal","target":"enemy_hero","value":3},"tribe":"tidefolk"},{"id":"ch6_feine_hotspring","name":"绯涅·温泉果酒微醺","faction":"bond","class":"bond","rarity":"legendary","chapter":6,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["elusive"],"on_turn_end":{"op":"heal","target":"self_hero","value":2,"draw":1},"text":"魔免。回合结束时：抽一张牌并为己方英雄恢复2点生命。","flavor":"“白雾缭绕里，她耳尖泛红，嘴硬说只是池水太烫。”","archetype":"ch6_grape_vintner","pool":"regional","tribe":"demon"},{"id":"ch6_spell_wild_growth","name":"潮汐野性成长","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":1},"text":"永久获得一个法力水晶并补满它。","flavor":"“魔潮滋养大地，法力如春水般涌出。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"nature"},{"id":"ch6_spell_nourish","name":"云鲸滋养","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":5,"keywords":[],"spell":{"op":"gain_max_mana","target":"self_hero","value":2,"draw":2},"text":"永久获得2个法力水晶并补满，且抽两张牌！","flavor":"“云海丰饶，既有跳费又有补牌。”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"arcane"},{"id":"ch6_spell_slime_wave","name":"温泉史莱姆海啸","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"spell","cost":4,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch6_mini_slime","value":5},"text":"召唤五只1/1复生小史莱姆铺满战场！","flavor":"“谁把果酒倒进主池了？！整池史莱姆全涌出来了！”","archetype":"ch6_spell_tide","pool":"regional","spell_school":"nature"},{"id":"ch6_spell_tidal_heal","name":"白影葡萄佳酿","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"spell","cost":2,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":7},"text":"为己方英雄恢复7点生命。","flavor":"“甜得像夏夜风一样，一口下去疲惫全消。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"holy"},{"id":"ch6_spell_shadow_step","name":"影换回溯","faction":"frontier","class":"frontier","rarity":"common","chapter":6,"type":"spell","cost":0,"keywords":[],"spell":{"op":"bounce","target":"choose"},"text":"0费：将一个随从移回其拥有者手牌。","flavor":"“0费戏法，救自己或恶心对面随你选。”","archetype":"ch6_spell_tide","pool":"universal","spell_school":"shadow"},{"id":"ch6_wep_coral_trident","name":"涅柔斯珊瑚三叉戟","faction":"tide","class":"tide","rarity":"rare","chapter":6,"type":"weapon","cost":4,"attack":3,"durability":3,"keywords":[],"battlecry":{"op":"armor","target":"self_hero","value":4},"text":"战吼：获得4点护甲。","flavor":"“用深海红珊瑚与魔钢熔铸的背城守卫长戟。”","archetype":"ch6_weapon_tide","pool":"regional"},{"id":"hero_tide_empress","name":"潮移织梦者·海潮化身","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"hero","cost":7,"armor":0,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch6_slime_splitter","value":2},"hero_power":{"level":6,"name":"潮汐唤灵","cost":2,"summon_card_id":"tok_tide_slime","desc":"召唤一只3费1/1的复生嘲讽小史莱姆。"},"text":"英雄牌：无护甲。战吼：召唤两只3/4嘲讽分裂史莱姆。技能(2费)：召唤一只3费1/1复生嘲讽史莱姆。","flavor":"“潮汐森林认可了你们的羁绊，将海潮之力尽数托付。”","archetype":"ch6_tide_elf","pool":"regional"},{"id":"ch7_clock_gear","name":"钟塔小发条齿轮","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["divine_shield"],"text":"0费 1/1，圣盾。","flavor":"“维拉希尔钟塔落下的小小铜齿轮，至今仍在滴答转动。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"ch7_orphan_kid","name":"无姓孤儿院信童","faction":"frontier","class":"frontier","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":1,"health":2,"keywords":[],"deathrattle":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"亡语：从你的牌库中发现一张牌的复制。","flavor":"“孩子把藏在墙缝里的旧地图交给了你们。”","archetype":"ch7_orphan_lantern","pool":"universal","tribe":"human"},{"id":"ch7_ash_memory","name":"白烬残影","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":1,"attack":2,"health":1,"keywords":["reborn"],"text":"复生。","flavor":"“历史可以被烧毁，却总有余烬在风里重新亮起。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"windhorn"},{"id":"ch7_clock_sentry","name":"守望钟塔发条兵","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“百年过去了，它依然在守着早已不存在的城门。”","archetype":"ch7_clockwork_guard","pool":"regional","tribe":"construct"},{"id":"ch7_scribe_ghost","name":"七灯抄写院书灵","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":3,"attack":2,"health":3,"keywords":["spell_damage"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"法强+1。亡语：抽一张牌。","flavor":"“哪怕只剩一缕幽光，也要把最后一页史书抄完。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_greypact_envoy","name":"灰契议事宫外交官","faction":"royal","class":"royal","rarity":"rare","chapter":7,"type":"minion","cost":3,"attack":3,"health":4,"keywords":[],"battlecry":{"op":"discover_from","source":"enemy_deck","target":"self_hero"},"text":"战吼：从对手牌库中发现一张牌的复制。","flavor":"“共同国当年最擅长的，就是在谈判桌上洞悉全场。”","archetype":"ch7_greypact_senator","pool":"regional","tribe":"human"},{"id":"ch7_flagless_captain","name":"无旗七日队长","faction":"bond","class":"bond","rarity":"rare","chapter":7,"type":"minion","cost":4,"attack":4,"health":4,"keywords":["rush"],"on_minion_summon":{"op":"buff","target":"all_friendly_minions","attack":1,"health":0},"text":"突袭。每当你召唤随从，友方随从获得+1攻击力。","flavor":"“没有旗帜，就把同伴的后背当成旗帜。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"human"},{"id":"ch7_clockwork_giant","name":"维拉希尔巨型发条像","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"minion","cost":10,"attack":8,"health":10,"keywords":["divine_shield","taunt"],"text":"10费 8/10 嘲讽，圣盾。古国最后的机械堡垒。","flavor":"“齿轮轰鸣，百年前的钟声在沉都深处再次回荡。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"construct"},{"id":"ch7_time_weaver","name":"潮汐冠冕时序师","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":5,"attack":3,"health":5,"keywords":["spell_damage"],"on_spell_cast":{"op":"gain_mana","target":"self_hero","value":1},"text":"法强+1。你每施放一个法术，恢复1个法力水晶！","flavor":"“在时间回流的一瞬间，她能一口气甩出整手牌。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_ash_reaper","name":"白烬收割者","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"minion","cost":6,"attack":5,"health":5,"keywords":["cleave","freeze"],"text":"横扫，冻结（一刀冻住敌方三个随从！）。","flavor":"“刀锋所过之处，连记忆都被冻成惨白的灰。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"human"},{"id":"ch7_seven_lamp_keeper","name":"七灯大抄写官·莱拉","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":5,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":2},"on_spell_cast":{"op":"buff_spell_damage","target":"self","value":1},"text":"战吼：抽2张牌。你每施放一个法术，该随从法强+1！","flavor":"“七盏长明灯不熄，维拉希尔的真相便永远不死。”","archetype":"ch7_ancient_scribe","pool":"regional","tribe":"tidefolk"},{"id":"ch7_flagless_marshal","name":"无旗七日大元帅","faction":"bond","class":"bond","rarity":"legendary","chapter":7,"type":"minion","cost":7,"attack":6,"health":7,"keywords":["taunt","reborn"],"battlecry":{"op":"summon","target":"self_hero","card_id":"ch7_clock_sentry","value":2},"text":"嘲讽，复生。战吼：召唤两名2/3嘲讽圣盾发条兵！","flavor":"“他守住了孤儿院暗道整整七夜，直到最后一人离开。”","archetype":"ch7_flagless_hero","pool":"regional","tribe":"construct"},{"id":"ch7_crown_automaton_king","name":"维拉希尔星钟巨神","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":9,"attack":8,"health":8,"keywords":["divine_shield","elusive"],"on_turn_end":{"op":"damage","target":"all_enemy_minions","value":3,"armor":4},"text":"圣盾，魔免。回合结束：敌方随从全打3，己方+4甲！","flavor":"“古国最高杰作，沉睡在湖底等待真正的双冠继承者。”","archetype":"ch7_ash_colossus","pool":"regional","tribe":"construct"},{"id":"ch7_spell_erase_history","name":"删史修院禁咒","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"spell","cost":5,"keywords":[],"spell":{"op":"silence","target":"all_enemy_minions","draw":2},"text":"沉默所有敌方随从，并抽两张牌！","flavor":"“他们删掉了整座国家的名字，却删不掉民间的歌谣。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"ch7_spell_clock_rewind","name":"钟塔回拨","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"heal","target":"self_hero","value":8},"text":"为己方英雄恢复8点生命。","flavor":"“如果时间能倒回七天，你会不会握紧她的手？”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"holy"},{"id":"ch7_spell_grey_decree","name":"灰契议会终律","faction":"royal","class":"royal","rarity":"epic","chapter":7,"type":"spell","cost":6,"keywords":[],"spell":{"op":"mind_control","target":"choose","self_damage":2},"text":"6费精控！获得一个敌方随从的控制权，对己方英雄造成2点伤害。","flavor":"“以古国公民法之名，征召你为和平而战！”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"shadow"},{"id":"ch7_spell_seven_lamps","name":"七灯齐明","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":3,"keywords":[],"spell":{"op":"draw","value":2,"heal_self":2},"text":"抽两张牌，并为己方英雄恢复2点生命。","flavor":"“七盏灯同时亮起，沉都的雾气散开了。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"arcane"},{"id":"ch7_spell_gear_swarm","name":"发条总动员","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"spell","cost":2,"keywords":[],"spell":{"op":"summon","target":"self_hero","card_id":"ch7_clock_gear","value":3},"text":"召唤三个1/1圣盾小齿轮！","flavor":"“别小看三个1/1圣盾，它们能烦死对面一整回合。”","archetype":"ch7_spell_whiteash","pool":"universal","spell_school":"holy"},{"id":"ch7_spell_ash_judgment","name":"白烬流星","faction":"tide","class":"tide","rarity":"rare","chapter":7,"type":"spell","cost":5,"keywords":["freeze"],"spell":{"op":"damage","target":"choose","value":7},"text":"冻结。造成7点伤害！","flavor":"“一道炽白星火坠落，瞬间粉碎最坚固的防线。”","archetype":"ch7_spell_whiteash","pool":"regional","spell_school":"frost"},{"id":"ch7_wep_clock_hand","name":"守望钟塔长指针","faction":"tide","class":"tide","rarity":"epic","chapter":7,"type":"weapon","cost":5,"attack":4,"durability":3,"keywords":[],"on_turn_end":{"op":"armor","target":"self_hero","value":3},"text":"回合结束时：获得3点护甲。","flavor":"“拆自沉都大钟塔的精铜长针，挥动时伴随清脆钟鸣。”","archetype":"ch7_weapon_relic","pool":"regional"},{"id":"ch7_wep_seven_lamp_scepter","name":"七灯古国权杖","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"weapon","cost":3,"attack":1,"durability":4,"keywords":[],"on_attack":{"op":"discover_from","source":"self_deck","target":"self_hero"},"text":"攻击时：从你的牌库中发现一张牌的复制！","flavor":"“每挥动一次，便从古国书库中唤出一页失传秘术。”","archetype":"ch7_weapon_relic","pool":"regional"},{"id":"ch8_dawn_spark","name":"初焰微光","faction":"bond","class":"bond","rarity":"common","chapter":8,"type":"minion","cost":0,"attack":1,"health":1,"keywords":["charge"],"text":"0费 1/1，冲锋！","flavor":"“第100日拂晓的第一缕火苗，微弱却不可阻挡。”","archetype":"ch8_dreamfire_phoenix","pool":"regional","tribe":"spore"},{"id":"ch8_step_pilgrim","name":"埃德兰长阶朝圣者","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":1,"attack":1,"health":3,"keywords":["taunt"],"battlecry":{"op":"heal","target":"self_hero","value":2},"text":"嘲讽。战吼：恢复2点生命。","flavor":"“沿着长阶点亮灯火的人，有穿着人族斗篷的，也有露着魔角的。”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"human"},{"id":"ch8_star_wisp","name":"沉星炉星屑灵","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":1,"attack":1,"health":2,"keywords":["spell_damage"],"deathrattle":{"op":"gain_mana","target":"self_hero","value":1},"text":"法强+1。亡语：本回合获得1个临时法力水晶。","flavor":"“沉星炉溢出的星火，化作灵动的光点。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"ch8_port_marine","name":"归旗港水兵","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":2,"attack":3,"health":2,"keywords":["rush"],"text":"突袭。","flavor":"“远航归来的水兵们第一眼就看见了并肩而立的双冠旗。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_dream_moth","name":"梦火彩翼灵","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":8,"type":"minion","cost":2,"attack":2,"health":3,"keywords":["lifesteal"],"text":"吸血。","flavor":"“飞过梦火盆地时，翅膀映出你们一路走过的七十二站。”","archetype":"ch8_dreamfire_phoenix","pool":"regional","tribe":"spore"},{"id":"ch8_council_knight","name":"圣印议会卫士","faction":"royal","class":"royal","rarity":"common","chapter":8,"type":"minion","cost":3,"attack":3,"health":4,"keywords":["taunt","divine_shield"],"text":"嘲讽，圣盾。","flavor":"“议会高墙之下，真正守卫和平的是手握誓约的人。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_primordial_flame","name":"初焰圣窟炎灵","faction":"asmodeus","class":"asmodeus","rarity":"rare","chapter":8,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["spell_damage"],"spell_damage":2,"text":"法强+2。","flavor":"“人魔两族同源的最初之火，至今仍在圣窟跳动。”","archetype":"ch8_primordial_warden","pool":"regional","tribe":"demon"},{"id":"ch8_starfurnace_golem","name":"沉星炉星钢巨像","faction":"tide","class":"tide","rarity":"common","chapter":8,"type":"minion","cost":8,"attack":8,"health":8,"keywords":["taunt"],"text":"8费 8/8 嘲讽。沉星炉铸造的巨型星钢卫士。","flavor":"“在百日终点的长阶前，它是最后一道考验。”","archetype":"ch8_rift_leviathan","pool":"regional","tribe":"human"},{"id":"ch8_rift_hydra","name":"裂潮天堑三头魔兽","faction":"frontier","class":"frontier","rarity":"epic","chapter":8,"type":"minion","cost":6,"attack":5,"health":7,"keywords":["cleave","windfury"],"on_attack":{"op":"damage","target":"self_hero","value":2},"text":"横扫，风怒！攻击时：对己方英雄造成2点伤害。","flavor":"“撕裂天堑的狂暴巨兽，连斩两下足以清穿整张桌面！”","archetype":"ch8_rift_leviathan","pool":"universal","tribe":"beast"},{"id":"ch8_twin_banner_bearer","name":"新生门双冠旗手","faction":"bond","class":"bond","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["taunt"],"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"grant_keywords":["taunt"]},"text":"嘲讽。战吼：使所有其他友方随从+2/+2并获得嘲讽！","flavor":"“金冠与红莲并排升起的那一刻，欢呼声响彻阿尔德维亚。”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"human"},{"id":"ch8_adrian_king","name":"人王阿德里安","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"minion","cost":8,"attack":6,"health":8,"keywords":["taunt","divine_shield"],"battlecry":{"op":"armor","target":"self_hero","value":10},"text":"嘲讽，圣盾。战吼：获得10点护甲。","flavor":"“深沉克制的君主终于放下棋盘，认可了你走出的新路。”","archetype":"ch8_royal_paladin","pool":"regional","tribe":"human"},{"id":"ch8_demon_emperor","name":"魔皇·阿斯摩德之影","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":8,"health":8,"keywords":["lifesteal"],"battlecry":{"op":"damage","target":"all_enemies","value":3},"on_turn_end":{"op":"damage","target":"enemy_hero","value":3},"text":"吸血。战吼：对所有敌人打3！回合结束：对敌方英雄打3。","flavor":"“他凝视着自己最骄傲的女儿，第一次没有再提战争。”","archetype":"ch8_primordial_warden","pool":"regional","tribe":"windhorn"},{"id":"ch8_feine_newborn_bride","name":"绯涅·新生门誓约新娘","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":6,"attack":5,"health":6,"keywords":["divine_shield","lifesteal","windfury"],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"圣盾，吸血，风怒。战吼：抽两张牌！","flavor":"“第一百日黎明，她摘下礼剑，笑着向你伸出手：‘这一次，我选你。’”","archetype":"ch8_twin_crown_guard","pool":"regional","tribe":"demon"},{"id":"ch8_primordial_dragon","name":"初焰圣窟双生古龙","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"minion","cost":10,"attack":10,"health":10,"keywords":["taunt","elusive","lifesteal"],"battlecry":{"op":"damage","target":"all_enemy_minions","value":4},"text":"嘲讽，魔免，吸血。战吼：对所有敌方随从造成4点伤害！","flavor":"“一翼炽金、一翼绯红，见证两族重归同源的太古龙神。”","archetype":"ch8_star_dragon","pool":"regional","tribe":"dragon"},{"id":"ch8_spell_dawn_miracle","name":"百日巡礼终极奇观","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"spell","cost":7,"keywords":[],"spell":{"op":"chaos_cast","target":"self_hero","value":6},"text":"连续触发6次百日巡礼命运奇观！","flavor":"“七十二站的风土与民心在这一刻化作不可思议的奇迹！”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"oath"},{"id":"ch8_spell_pyroblast_sun","name":"沉星炎爆术","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":8,"type":"spell","cost":10,"keywords":[],"spell":{"op":"damage","target":"choose","value":10},"text":"造成10点巨额伤害！","flavor":"“十费炎爆砸脸——经典永不过时！”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"fire"},{"id":"ch8_spell_twin_blessing","name":"双冠神圣赐福","faction":"bond","class":"bond","rarity":"rare","chapter":8,"type":"spell","cost":4,"keywords":[],"spell":{"op":"grant_deathrattle","target":"choose","attack":3,"health":3,"grant_keywords":["divine_shield","taunt"],"grant_effect":{"op":"heal","target":"self_hero","value":5}},"text":"使一个友方随从+3/+3、圣盾、嘲讽，并赋予“亡语：回5血”！","flavor":"“王冠与红莲的双重加护，令最普通的卫兵也化身传说。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"ch8_spell_swap_fate","name":"梦火逆转乾坤","faction":"bond","class":"bond","rarity":"epic","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"swap_hands","target":"self_hero","draw":1},"text":"与对手交换全部手牌，然后你抽一张牌！","flavor":"“在梦火盆地，一切筹码都可以一夜逆转。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"fire"},{"id":"ch8_spell_newborn_march","name":"新生门凯旋行军","faction":"royal","class":"royal","rarity":"rare","chapter":8,"type":"spell","cost":5,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":3,"health":3,"armor":4},"text":"使所有友方随从获得+3/+3，己方获得4点护甲！","flavor":"“万民夹道欢呼，百日长征终抵新生之门。”","archetype":"ch8_spell_dawn","pool":"regional","spell_school":"holy"},{"id":"ch8_wep_ashbringer_twin","name":"双冠灰烬使者","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"weapon","cost":5,"attack":5,"durability":3,"keywords":["lifesteal"],"deathrattle":{"op":"armor","target":"self_hero","value":6},"text":"吸血！亡语：获得6点护甲。","flavor":"“以初焰与圣印共铸的传说之剑，剑鸣如黎明钟声。”","archetype":"ch8_weapon_crown","pool":"regional"},{"id":"hero_twin_sovereigns","name":"双冠同命·百日共主","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"type":"hero","cost":10,"armor":10,"keywords":[],"max_mana_cap":20,"battlecry":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2,"draw":2},"hero_power":{"level":7,"name":"双冠终誓","cost":2,"damage":3,"armor":3,"heal":2,"draw":1,"gain_mana":1,"desc":"打3、+3甲、回2血、抽1张牌并回复1点法力值！"},"text":"英雄牌：+10甲，上限20费！战吼：全友军+2/+2并抽2。技能(2费)：打3/+3甲/回2血/抽1并回复1点法力！","flavor":"“第一百日，你们不再是被命运摆布的质子与公主，而是新纪元的缔造者。”","archetype":"ch8_twin_crown_guard","pool":"regional"},{"id":"tok_leeroy_whelp","name":"裂谷雏龙","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"text":"","flavor":"“冲得太猛，把巢里的两只小龙都惊醒了。”","archetype":"ch1_frontier_beast","tribe":"dragon"},{"id":"tok_boom_bot","name":"赫恩爆炎机器人","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":1,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"deathrattle":{"op":"damage","target":"random_enemy","value":5},"text":"亡语：随机对一个敌人造成5点伤害！","flavor":"“警告：轻拿轻放，随时可能把对面大怪炸上天。”","archetype":"ch3_siege_cannon","tribe":"construct"},{"id":"tok_antonidas_fireball","name":"红莲火球术","faction":"royal","class":"royal","rarity":"rare","chapter":2,"pool":"universal","type":"spell","cost":4,"keywords":[],"spell":{"op":"damage","target":"choose","value":6},"token":true,"text":"衍生法术：造成6点伤害！","flavor":"“你需要我的帮助——再来一发火球！”","archetype":"ch4_spell_hellfire","spell_school":"fire"},{"id":"tok_jaraxxus_infernal","name":"焚誓地狱火","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":4,"pool":"regional","type":"minion","cost":6,"attack":6,"health":6,"keywords":[],"token":true,"text":"","flavor":"“地狱火从天而降！”","archetype":"ch4_lava_golem","tribe":"construct"},{"id":"tok_jaraxxus_claw","name":"魔皇血怒巨爪","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"weapon","cost":3,"attack":3,"durability":8,"keywords":[],"token":true,"text":"衍生武器 3/8！","flavor":"“你面对的是燃烧魔境的真正君主！”","archetype":"ch4_weapon_demon"},{"id":"tok_jaina_elemental","name":"格兰寒霜水元素","faction":"royal","class":"royal","rarity":"rare","chapter":2,"pool":"regional","type":"minion","cost":4,"attack":3,"health":6,"keywords":["freeze","lifesteal"],"token":true,"text":"冻结，吸血。","flavor":"“每一击都冻彻骨髓，并将敌人的体温化作生机。”","archetype":"ch2_ice_beast","tribe":"elemental"},{"id":"tok_dream_sap","name":"梦境·风角归返","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":0,"keywords":[],"spell":{"op":"bounce","target":"choose"},"token":true,"text":"梦境衍生（0费）：将一个敌方随从移回对手手牌！","flavor":"“梦醒时分，拦路者已不知所踪。”","archetype":"ch6_spell_tide","spell_school":"nature"},{"id":"tok_dream_awakens","name":"梦境·初焰苏醒","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":2,"keywords":[],"spell":{"op":"damage","target":"all_enemies","value":5},"token":true,"text":"梦境衍生（2费）：对所有敌人造成5点伤害！","flavor":"“绿龙翻了个身，整片战场化作梦境火海。”","archetype":"ch8_spell_dawn","spell_school":"fire"},{"id":"tok_dream_drake","name":"梦境·欢笑幼龙","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"minion","cost":4,"attack":7,"health":6,"keywords":["elusive"],"token":true,"text":"扰魔。","flavor":"“它只在梦里现身，法术根本摸不到它的鳞片。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"tok_dream_nightmare","name":"梦境·绯红噩梦","faction":"tide","class":"tide","rarity":"epic","chapter":4,"pool":"regional","type":"spell","cost":0,"keywords":[],"spell":{"op":"buff","target":"choose","attack":5,"health":5},"token":true,"text":"梦境衍生（0费）：使一个友方随从获得+5/+5！","flavor":"“0费+5/+5的梦境爆发，专为绝杀而生。”","archetype":"ch5_spell_contract","spell_school":"nature"},{"id":"leg_baku_moon","name":"血月悬都，乌尔萨恩","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"minion","cost":9,"attack":7,"health":8,"keywords":[],"start_of_game":"baku_odd","text":"对战开始时：如果你的套牌中只有奇数费牌，永久升级你的英雄技能（+1伤/+2甲）！","flavor":"“赤月升过魔都尖塔之夜，凡立誓独行者，火势自初战便已烧透长空。”","archetype":"ch5_blood_gladiator","tribe":"demon"},{"id":"leg_genn_grey","name":"雪原独狼·格雷伯爵","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":6,"attack":6,"health":5,"keywords":[],"start_of_game":"genn_even","text":"对战开始时：如果你的套牌中只有偶数费牌，你的英雄技能费用永久变为1费！","flavor":"“风雪磨平了他的锋芒，却让每一次出手都轻快得像呼吸一样自然。”","archetype":"ch2_snow_warden","tribe":"beast"},{"id":"leg_reno_roland","name":"满堂喝彩的圣泉罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":6,"attack":4,"health":6,"keywords":[],"battlecry":{"op":"reno_full_heal","target":"self_hero"},"text":"战吼（宇宙）：如果你的牌库里没有相同的牌，为你的英雄恢复所有生命值！","flavor":"“只要桌上的筹码不重样，圣泉赌城最潇洒的豪客就永远能笑着翻盘。”","archetype":"ch2_port_merchant","tribe":"human"},{"id":"leg_brann_barton","name":"两锤定铆·老巴顿","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":3,"attack":2,"health":4,"keywords":[],"aura":"double_battlecry","text":"在场光环：你的所有战吼效果触发两次！","flavor":"“双生桥干了一辈子的老工头：凡事敲上两遍铆钉，才算对得起过桥的人。”","archetype":"ch1_human_artisan","tribe":"human"},{"id":"leg_baron_ferry","name":"忘川双桨·换骨老渡夫","faction":"frontier","class":"frontier","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":4,"attack":1,"health":7,"keywords":[],"aura":"double_deathrattle","text":"在场光环：你的所有亡语效果触发两次！","flavor":"“渡口雾浓，他总要往返划上两趟，好让每一段未竟的遗愿都被听见。”","archetype":"ch3_undead_wraith","tribe":"undead"},{"id":"leg_thaurissan_forger","name":"炉心铸星·加罗亚","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":6,"attack":5,"health":4,"keywords":[],"on_turn_end":{"op":"thaurissan_discount","target":"self_hero"},"text":"回合结束时：你手牌中所有卡牌的法力值消耗永久减少(1)点！","flavor":"“火山锻坊炉火不熄，他把沉重魔晶淬炼得轻若鸿毛，令手中百术皆可齐发。”","archetype":"ch4_volcano_forger","tribe":"demon"},{"id":"leg_antonidas_amber","name":"琥珀高塔的燃火导师","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"minion","cost":7,"attack":5,"health":7,"keywords":[],"on_spell_cast":{"op":"add_card","target":"self_hero","card_id":"tok_antonidas_fireball","value":1},"text":"你每施放一个法术，将一张4费打6【红莲火球术】置入你的手牌！","flavor":"“塔顶灯火长明，只要门徒念出第一道咒文，他便随手添上一团炽烈红莲。”","archetype":"ch2_amber_mage","tribe":"demon"},{"id":"leg_vargoth_scribe","name":"连夜加印的伊芙琳","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"pool":"regional","type":"minion","cost":4,"attack":2,"health":6,"keywords":[],"on_turn_end":{"op":"vargoth_recast","target":"self_hero"},"text":"回合结束时：再次自动施放你本回合最后施放过的一个法术！","flavor":"“白蔷薇印城的首席记者从不嫌头条太响——好文章，自然要连夜再印一版。”","archetype":"ch1_human_artisan","tribe":"human"},{"id":"leg_cho_lida","name":"麦浪传歌·莉妲","faction":"tide","class":"tide","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":2,"attack":0,"health":4,"keywords":[],"aura":"cho_mirror_spell","text":"在场光环：每当任意玩家施放法术，将其复制置入另一方手牌！","flavor":"“蓝麦谷的姑娘最爱记词，无论谁在风里唱起新调，她都会笑着唱还给你。”","archetype":"ch1_human_villager","tribe":"human"},{"id":"leg_kaelthas_sun","name":"圣坛三曜·赫利昂圣子","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"minion","cost":5,"attack":4,"health":7,"keywords":[],"aura":"kaelthas_third_spell","text":"在场光环：每回合你施放的每第三个法术法力值消耗变为(0)点！","flavor":"“三道晨曦在圣坛次第点亮，第三声祷词落下时，整座穹顶皆为之呼应。”","archetype":"ch2_holy_cleric","tribe":"human"},{"id":"leg_leeroy_mirsha","name":"不管不顾的弥珥莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":4,"attack":6,"health":2,"keywords":["charge"],"battlecry":{"op":"summon_for_enemy","target":"enemy_hero","card_id":"tok_leeroy_whelp","value":2},"text":"冲锋。战吼：为对手召唤两条1/1裂谷雏龙！","flavor":"“还商量什么阵型！风角一吹先冲进去再说——哪怕惊醒了整窝雏龙！”","archetype":"ch2_snow_warden","tribe":"dragon"},{"id":"leg_shudderwock_shadow","name":"影换城的千面回响","faction":"frontier","class":"frontier","rarity":"legendary","chapter":6,"pool":"regional","type":"minion","cost":9,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"shudderwock_replay","target":"self_hero"},"text":"战吼：重复你在本局对战中使用过的所有其他战吼效果（最多8次）！","flavor":"“万面镜廊骤然震颤，今夜发生过的所有奇闻异事在同一瞬齐齐重演。”","archetype":"ch6_shadow_duelist","tribe":"windhorn"},{"id":"leg_nzoth_grave","name":"百骸原的古战场低语","faction":"tide","class":"tide","rarity":"legendary","chapter":3,"pool":"regional","type":"minion","cost":10,"attack":5,"health":7,"keywords":[],"battlecry":{"op":"nzoth_resurrect","target":"self_hero"},"text":"战吼：复活你在本局对战中死亡的所有亡语随从（直至铺满战场）！","flavor":"“夜风拂过百年荒冢，曾倒在旗帜下的旧日英魂再度听见集结的号角。”","archetype":"ch3_undead_wraith","tribe":"undead"},{"id":"leg_edwin_toman","name":"力挽桥头的老队长托曼","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"pool":"regional","type":"minion","cost":3,"attack":2,"health":2,"keywords":[],"battlecry":{"op":"edwin_combo","target":"self"},"text":"连击：本回合你每使用过一张其他牌，便获得+2/+2！","flavor":"“身后同袍越是齐心，这位守了黎痕城半辈子的老队长便越是寸步不让。”","archetype":"ch1_human_knight","tribe":"human"},{"id":"leg_patches_corsair","name":"鸣炮抢滩的黑纱独眼","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"pool":"universal","type":"minion","cost":1,"attack":1,"health":1,"keywords":["charge"],"aura":"patches_pull","text":"冲锋。当你打出行旅或炎盟随从时，自动从你的牌库或手牌免费空降上场！","flavor":"“黑纱夜港的炮声才刚响起，那个戴眼罩的小家伙就已经踩着硝烟跳上甲板。”","archetype":"ch5_night_corsair","tribe":"windhorn"},{"id":"leg_myra_unstable","name":"孤注一掷的头条底稿","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"spell","cost":7,"keywords":[],"spell":{"op":"myra_refill_discount","target":"self_hero","value":1},"text":"抽满你的手牌，并使牌库中剩余的所有牌法力值消耗永久减少(1)点！","flavor":"“伊芙琳把整座报社压箱底的秘密全摊在阳光下——赢，或者连同底稿一起烧尽。”","archetype":"ch2_spell_holy","spell_school":"arcane"},{"id":"leg_denathrius_asmo","name":"契约庭终审·阿斯摩德","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"minion","cost":10,"attack":10,"health":10,"keywords":["lifesteal"],"battlecry":{"op":"denathrius_burst","target":"all_enemies"},"text":"吸血。战吼：造成5点伤害（本局每阵亡1名友方随从额外+1），随机分配给所有敌人！","flavor":"“王庭大殿钟声落定，所有流过的血与签下的债，此刻尽数归于裁断。”","archetype":"ch5_asmo_noble","tribe":"demon"},{"id":"leg_boom_heine","name":"怀抱双雷的赫恩","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_boom_bot","value":2},"text":"战吼：召唤两个1/1【赫恩爆炎机器人】（亡语随机对敌人打5）！","flavor":"“他从不怪笑，只冷静地抛起两枚铜壳雷——‘谈和平前，先接住百年战争的旧账。’”","archetype":"ch1_demon_envoy","tribe":"construct"},{"id":"leg_sylvanas_feine","name":"红莲冷眸·绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"deathrattle":{"op":"mind_control","target":"random_enemy_minion"},"text":"亡语：随机获得一个敌方随从的控制权！","flavor":"“她微抬下颌，绯红眼底不见半分怯意——就算退场，也要带走你最倚重的棋子。”","archetype":"ch3_veteran_soldier","tribe":"demon"},{"id":"leg_loatheb_spore","name":"月菌海的静谧孢王","faction":"tide","class":"tide","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"battlecry":{"op":"spell_cost_mod","target":"enemy_hero","attack":5,"value":5},"text":"战吼：下个回合敌方所有法术的法力值消耗增加(5)点！","flavor":"“幽蓝菌伞缓缓合拢，整座地下海的魔潮仿佛瞬间凝滞，万法俱哑。”","archetype":"ch4_spore_creature","tribe":"spore"},{"id":"leg_theotar_duke","name":"端杯浅笑的百相伯爵","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"pool":"universal","type":"minion","cost":5,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"theotar_swap","target":"self_hero"},"text":"战吼：先额外偷取对手一张手牌，再从敌方与我方手牌中发现并互换一张牌！","flavor":"“礼貌地举起红茶杯，他笑着提议：不如我们交换各自口袋里最有趣的那张牌？”","archetype":"ch5_masked_illusionist","tribe":"demon"},{"id":"leg_mutanus_slime","name":"馋嘴的深渊大史莱姆","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"pool":"regional","type":"minion","cost":7,"attack":4,"health":4,"keywords":[],"battlecry":{"op":"eat_enemy_minion","target":"self_hero"},"text":"战吼：吃掉对手手牌中的一张随从牌，并获得其全部攻击力与生命值！","flavor":"“泡腻了温泉的大块头张开圆嘴，把你藏在袖里舍不得拿出的王牌当成点心吞了下去。”","archetype":"ch6_slime_spirit","tribe":"slime"},{"id":"leg_thalnos_scribe","name":"七灯院的残墨书灵","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"pool":"universal","type":"minion","cost":2,"attack":1,"health":1,"keywords":["spell_damage"],"deathrattle":{"op":"draw","target":"self_hero","value":1},"text":"法强+1。亡语：抽一张牌。","flavor":"“七盏油灯下的一缕残魂，哪怕散尽最后一点微光，也要把下一页递到你手里。”","archetype":"ch7_ancient_scribe","tribe":"tidefolk"},{"id":"leg_alex_dawn","name":"初焰红龙，生命之翼","faction":"bond","class":"bond","rarity":"legendary","chapter":8,"pool":"regional","type":"minion","cost":9,"attack":8,"health":8,"keywords":[],"battlecry":{"op":"set_hero_hp","target":"choose"},"text":"战吼：将任意一名英雄的剩余生命值直接变为15！","flavor":"“双翼掠过黎明云海，炽热龙息既能焚去强敌半数生机，也能把垂危者拉回人间。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"leg_black_knight","name":"断旗古道的无名黑骑","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"pool":"universal","type":"minion","cost":4,"attack":4,"health":5,"keywords":[],"battlecry":{"op":"destroy_taunt","target":"choose"},"text":"战吼：直接消灭一个具有【嘲讽】的敌方随从！","flavor":"“铁甲无徽，长枪笔直——凡挡在古道中央的厚盾巨像，皆在其一枪之下碎裂。”","archetype":"ch3_veteran_soldier","tribe":"human"},{"id":"leg_deathwing_ash","name":"白烬蔽日，灭世黑龙","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":7,"pool":"regional","type":"minion","cost":10,"attack":12,"health":12,"keywords":[],"battlecry":{"op":"deathwing_wipe","target":"self_hero"},"text":"战吼：消灭场上所有其他随从，并弃掉你所有的手牌！","flavor":"“遮天黑翼落下，万物尽归白烬——棋盘之上，唯余巨龙与命运独存。”","archetype":"ch7_ash_colossus","tribe":"dragon"},{"id":"leg_tirion_cecilia","name":"独守炮花坡的塞西莉亚","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"pool":"regional","type":"minion","cost":8,"attack":6,"health":6,"keywords":["taunt","divine_shield"],"deathrattle":{"op":"equip_weapon_id","target":"self_hero","card_id":"ch8_wep_ashbringer_twin"},"text":"嘲讽，圣盾。亡语：为你装备一把5/3吸血【双冠灰烬使者】！","flavor":"“炮火早已停息，她仍立于旧垒之前；即便身陨，手中的双冠长剑也会交到你掌心。”","archetype":"ch3_veteran_soldier","tribe":"human"},{"id":"leg_cthun_cultist","name":"沉星古神信徒","faction":"tide","class":"tide","rarity":"common","chapter":8,"pool":"universal","type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"cthun_buff","target":"self_hero","value":2},"text":"战吼：无论它在何处，使你的【沉星炉底的苏醒之瞳】获得+2/+2！","flavor":"“沉星炉低鸣不止，远古星神正在苏醒。”","archetype":"ch8_primordial_warden","tribe":"human"},{"id":"leg_cthun_god","name":"沉星炉底的苏醒之瞳","faction":"tide","class":"tide","rarity":"legendary","chapter":8,"pool":"regional","type":"minion","cost":10,"attack":6,"health":6,"keywords":[],"battlecry":{"op":"cthun_burst","target":"all_enemies"},"text":"战吼：按其养成后的攻击力，向所有敌人随机发射等量虚空弹幕！","flavor":"“沉星炉深处传来低沉脉动，漫天星火顺着古老凝视倾泻而下。”","archetype":"ch8_star_dragon","tribe":"dragon"},{"id":"leg_millhouse_mage","name":"吹牛闯祸的学徒米尔","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"universal","type":"minion","cost":2,"attack":4,"health":4,"keywords":["rush"],"battlecry":{"op":"spell_cost_mod","target":"enemy_hero","attack":-20,"value":0},"text":"突袭。战吼：下个回合敌方所有法术的法力值消耗变为(0)点！","flavor":"“‘看我这一手无敌魔阵！’——下一秒，他不小心把整间教室的魔力阀门全拧开了。”","archetype":"ch2_amber_mage","tribe":"human"},{"id":"leg_nat_angler","name":"镜湖垂竿的老帕格","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"pool":"universal","type":"minion","cost":2,"attack":0,"health":4,"keywords":[],"on_turn_start":{"op":"chance_draw","target":"self_hero"},"text":"你的回合开始时：有50%几率抽一张牌！","flavor":"“岸上人魔争得不可开交，老帕格只管守着镜湖浮漂：‘嘘，快要咬钩了。’”","archetype":"ch1_human_villager","tribe":"human"},{"id":"leg_waygate_vilashir","name":"维拉希尔的回溯之门","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"pool":"regional","type":"spell","cost":5,"keywords":[],"spell":{"op":"extra_turn","target":"self_hero"},"text":"【第7篇穿越时空专属传说】本回合结束后，你立即获得一个额外的回合！","flavor":"“沉都钟声倒转，被历史抹去的七日悄然重开——命运给了你再走一步的余地。”","archetype":"ch7_spell_whiteash","spell_school":"arcane"},{"id":"leg_ysera_dream","name":"枕云织梦的翡翠古龙","faction":"tide","class":"tide","rarity":"legendary","chapter":4,"pool":"regional","type":"minion","cost":9,"attack":4,"health":12,"keywords":[],"on_turn_end":{"op":"ysera_dream","target":"self_hero"},"text":"回合结束时：将一张专属超模【梦境牌】置入你的手牌！","flavor":"“食梦驿的夜风轻拂云端，古龙每一次呼吸，都会在旅人枕畔留下一片翠绿梦境。”","archetype":"ch4_dream_spirit","tribe":"dragon"},{"id":"leg_wep_skull","name":"焚誓古颅祭器","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"weapon","cost":5,"attack":0,"durability":3,"keywords":[],"on_turn_start":{"op":"summon_from_hand","target":"self_hero","faction":"asmodeus","value":1},"text":"你的回合开始时：从你的手牌中免费召唤一个炎盟随从上场！","flavor":"“熔岩深处供奉的古老魔器，每逢晨曦便自虚空中唤来沉睡的强援。”","archetype":"ch4_weapon_demon"},{"id":"leg_wep_valanyr","name":"圣印代传战锤","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"pool":"regional","type":"weapon","cost":6,"attack":4,"durability":2,"keywords":[],"deathrattle":{"op":"grant_deathrattle","target":"random_friendly_minion","attack":2,"health":1,"grant_effect":{"op":"equip_weapon_id","target":"self_hero","card_id":"leg_wep_valanyr"}},"text":"亡语：使随机一个友方随从+2/+1并赋予“亡语：重新装备此战锤”！","flavor":"“锤柄刻满历代守卫的姓氏——只要信念不断，它便会一双接一双手地传下去。”","archetype":"ch8_weapon_crown"},{"id":"hero_jaraxxus_demon","name":"焚誓魔君，烈焰亲临","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"pool":"regional","type":"hero","cost":8,"armor":5,"keywords":[],"equip_weapon":"tok_jaraxxus_claw","hero_power":{"level":7,"name":"地狱火降临","cost":2,"summon_card_id":"tok_jaraxxus_infernal","desc":"召唤一个6/6的焚誓地狱火！"},"text":"英雄牌：+5甲，装备3/8血怒巨爪！技能(2费)：召唤6/6地狱火！","flavor":"“火山王庭的号角震彻裂谷，真火化作披风与利爪，焚尽一切虚伪盟约。”","archetype":"ch4_volcano_forger"},{"id":"hero_jaina_frost","name":"北境霜后，永冬降临","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"hero","cost":7,"armor":5,"keywords":[],"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_jaina_elemental","value":2},"hero_power":{"level":7,"name":"冰冷血脉","cost":2,"damage":1,"lifesteal":true,"freeze":true,"kill_summon_id":"tok_jaina_elemental","desc":"造成1点吸血冻结伤害；若消灭随从则召唤3/6水元素！"},"text":"英雄牌：+5甲，战吼召唤两个3/6冻结吸血水元素。技能(2费)：打1吸血冻结，击杀再召水元素！","flavor":"“格兰雪原的风雪在她指尖凝成冰冠，连最滚烫的战意也在寒雾中缓缓冻结。”","archetype":"ch2_snow_warden"},{"id":"hero_anduin_reaper","name":"月下拔剑的绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":5,"pool":"regional","type":"hero","cost":8,"armor":5,"keywords":[],"refresh_hero_power":true,"battlecry":{"op":"summon","target":"self_hero","card_id":"tok_moonblade_sword","value":1},"hero_power":{"level":7,"name":"红莲连射","cost":2,"refresh_cost_to":1,"damage":2,"desc":"造成2点伤害；你每打出一张牌便刷新此技能！本回合内刷新一次后变为1费（回合结束恢复2费）。"},"text":"英雄牌：+5甲。战吼：召唤5费4/5突袭【月下红莲剑灵】（击杀随从立刻回手且本回合0费）。技能(2费)：打2，出牌刷新且刷新后本回合降为1费。","flavor":"“银发在夜风里扬起，长剑出鞘如连珠落雨——这一次，她不再留手。”","archetype":"ch5_asmo_noble"},{"id":"hero_guldan_blood","name":"血月王座·阿斯摩德魔皇","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"pool":"regional","type":"hero","cost":10,"armor":5,"keywords":[],"battlecry":{"op":"guldan_resurrect","target":"self_hero"},"hero_power":{"level":7,"name":"虹吸红莲","cost":1,"damage":3,"lifesteal":true,"desc":"造成3点伤害（吸血）！"},"text":"英雄牌：+5甲，战吼复活本局阵亡的所有炎盟魔族随从！技能(1费)：吸血打3！","flavor":"“乌尔萨恩的血月为他加冕，尘封百年的炎盟旧部再度响应王庭召唤。”","archetype":"ch5_asmo_noble"},{"id":"hero_reno_roland_lone","name":"独行圣泉的浪客罗兰","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"pool":"universal","type":"hero","cost":8,"armor":5,"keywords":[],"battlecry":{"op":"destroy","target":"all_enemy_minions"},"hero_power":{"level":7,"name":"决斗左轮","cost":2,"damage":2,"armor":2,"desc":"造成2点伤害，并获得2点护甲。"},"text":"英雄牌：+5甲，战吼清空所有敌方随从！技能(2费)：打2、+2甲。","flavor":"“摘下礼帽吹散枪口余烟，他笑着清开整条长街：‘今晚的舞台，归我了。’”","archetype":"ch2_port_merchant"},{"id":"hero_rexxar_mirsha","name":"踏雪寻踪的弥珥莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":6,"pool":"regional","type":"hero","cost":6,"armor":5,"keywords":[],"hero_power":{"level":7,"name":"风角唤兽","cost":1,"summon_card_id":"tok_mirsha_hound","desc":"召唤一个2费1/1的【踏雪猎伴】（回合结束时获得+1/+1）。"},"text":"英雄牌：+5甲。技能(1费)：召唤一个2费1/1的踏雪猎伴（回合结束时+1/+1）。","flavor":"“北风卷起她的翠绿披风，角弓满月，荒野中的每一头灵兽都在回应她的呼哨。”","archetype":"ch6_grape_vintner"},{"id":"hero_dawngrasp_amber","name":"执掌三曜的琥珀大导师","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"pool":"regional","type":"hero","cost":7,"armor":5,"keywords":[],"battlecry":{"op":"discount_hand_spells","target":"self_hero","value":1},"hero_power":{"level":7,"name":"奥术迸发","cost":0,"passive":true,"on_spell_cast_damage":1,"desc":"被动法术迸发（不会移除）：你每施放一个法术，随机对一个敌人造成1点伤害。"},"text":"英雄牌：+5甲。战吼：为你手牌中的所有法术牌法力值消耗永久减少(1)点。被动技能：施放法术时随机对敌人造成1点伤害。","flavor":"“霜雪、烈焰与奥术在她掌心归于一线，琥珀学院百年的底蕴此刻倾囊而出。”","archetype":"ch2_amber_mage"},{"id":"hero_tamsin_feine","name":"暗夜签契的绯涅","faction":"bond","class":"bond","rarity":"legendary","chapter":4,"pool":"regional","type":"hero","cost":6,"armor":5,"keywords":[],"battlecry":{"op":"damage","target":"all_enemy_minions","value":3},"hero_power":{"level":7,"name":"暗火契印","cost":2,"draw":1,"summon_card_id":"ch5_night_cutpurse","desc":"抽一张牌，并召唤一名2/2潜行暗影卫！"},"text":"英雄牌：+5甲，战吼对所有敌方随从造成3点伤害！技能(2费)：抽1并召2/2潜行卫！","flavor":"“无人知晓的深夜里，她以指尖红莲落印，将整场险局的筹码尽数握在掌中。”","archetype":"ch4_dream_spirit"},{"id":"tok_mirsha_hound","name":"踏雪猎伴","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":6,"type":"minion","cost":2,"attack":1,"health":1,"keywords":[],"on_turn_end":{"op":"buff","target":"self","attack":1,"health":1},"text":"回合结束时：获得+1/+1。","flavor":"“只要雪还没停，风角猎犬就永远在长大。”","archetype":"ch6_demon_beast","pool":"regional","token":true,"tribe":"beast"},{"id":"tok_tide_slime","name":"复生嘲讽小史莱姆","faction":"tide","class":"tide","rarity":"common","chapter":6,"type":"minion","cost":3,"attack":1,"health":1,"keywords":["reborn","taunt"],"text":"嘲讽，复生。","flavor":"“别看它软乎乎的，挡起路来比城墙还倔。”","archetype":"ch6_tide_slime","pool":"regional","token":true,"tribe":"slime"},{"id":"tok_moonblade_sword","name":"月下红莲剑灵","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":4,"health":5,"keywords":["rush"],"on_kill_bounce_free":true,"text":"突袭。该随从每消灭一个随从，立刻回到手牌中并在本回合内费用变为(0)点（回合结束恢复原费）。","flavor":"“一剑落，一剑归鞘，月光尚未移开半寸。”","archetype":"ch5_demon_noble","pool":"regional","token":true,"tribe":"demon"},{"id":"tok_astalor_2","name":"誓火守卫·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"token":true,"pool":"regional","archetype":"ch1_human_knight","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_astalor_3","value":1,"armor":5},"text":"战吼：获得5点护甲，并将8费【终焰裁决·阿斯塔洛】置入手牌。","flavor":"“第二段誓言，用来替身后的人挡住冷箭。”","tribe":"human"},{"id":"tok_astalor_3","name":"终焰裁决·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"token":true,"pool":"regional","archetype":"ch1_human_knight","battlecry":{"op":"random_split_damage","target":"all_enemies","value":14},"text":"战吼：随机对所有敌人造成总计14点伤害！","flavor":"“第三段誓言，只留给不肯停战的人。”","tribe":"human"},{"id":"tok_plague_curse","name":"永夜疫病","faction":"tide","class":"tide","rarity":"common","chapter":7,"type":"spell","cost":1,"keywords":[],"token":true,"cast_when_drawn":true,"pool":"regional","archetype":"ch7_sunken_leviathan","spell":{"op":"damage","target":"self_hero","value":2},"text":"抽到时施放：对己方英雄造成2点伤害（并再抽一张牌）。","flavor":"“潮水退去之后，留在旧城墙缝里的寒意。”","spell_school":"shadow"},{"id":"tok_eruption_cast","name":"烈焰爆发","faction":"asmodeus","class":"asmodeus","rarity":"common","chapter":4,"type":"spell","cost":1,"keywords":[],"token":true,"cast_when_drawn":true,"pool":"regional","archetype":"ch4_magma_wyrm","spell":{"op":"damage","target":"all_enemies","value":1},"text":"抽到时施放：对所有敌人造成1点伤害（并再抽一张牌）。","flavor":"“赤渊地脉每次心跳，都会溅出一星火花。”","spell_school":"fire"},{"id":"tok_golden_chest","name":"圣泉黄金宝箱","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":0,"health":8,"keywords":[],"token":true,"pool":"universal","archetype":"ch2_casino_dealer","deathrattle":{"op":"marin_treasure","target":"enemy_hero","value":1},"text":"亡语：使你的对手获得一张传说级【圣泉珍宝】！","flavor":"“马林发誓锁芯没动过手脚——至于谁砸开它，他不管。”","tribe":"human"},{"id":"tok_marin_crown","name":"奇迹王冠","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch7_relic_crown","spell":{"op":"summon_random_legendaries","target":"self_hero","value":2},"text":"随机召唤两名传说随从！","flavor":"“戴上它的人，总能召来两段意想不到的传奇。”","spell_school":"oath"},{"id":"tok_marin_wand","name":"奇妙魔杖","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch2_amber_owl","spell":{"op":"draw_and_discount","target":"self_hero","value":3},"text":"抽三张牌，并使其法力值消耗永久减少(3)点！","flavor":"“大堂经理压箱底的私藏，专治手气发黑。”","spell_school":"arcane"},{"id":"tok_marin_goblet","name":"黄金酒杯","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch5_vampire_lady","spell":{"op":"draw_and_copy","target":"self_hero","value":1},"text":"抽一张牌，并将三张它的复制置入你的手牌！","flavor":"“一杯满上，三杯同醉。”","spell_school":"arcane"},{"id":"tok_sin_pride","name":"傲慢乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"draw_and_discount","target":"self_hero","value":1},"text":"抽一张牌，并使其法力值消耗永久减少(3)点。","flavor":"“乌尔萨恩宫廷圆舞曲的第一小节。”","spell_school":"shadow"},{"id":"tok_sin_wrath","name":"狂怒乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"damage","target":"all_characters","value":4},"text":"对所有角色造成4点伤害。","flavor":"“铜管齐鸣时，连吊灯都在震颤。”","spell_school":"shadow"},{"id":"tok_sin_greed","name":"贪婪乐章","faction":"asmodeus","class":"asmodeus","rarity":"epic","chapter":5,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2},"text":"使所有友方随从获得+2/+2。","flavor":"“每一个音符都在向听众索要掌声。”","spell_school":"shadow"},{"id":"tok_ouroboros_serpent","name":"赤渊熔岩巨蛇","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"token":true,"pool":"regional","archetype":"ch4_magma_wyrm","text":"","flavor":"“女伯爵在血月下豢养的地下巨兽。”","tribe":"dragon"},{"id":"tok_audio_bot","name":"机械伴奏","faction":"frontier","class":"frontier","rarity":"common","chapter":1,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_tavern_bard","text":"","flavor":"“叮叮当当，节奏永远比乐手本人还准。”","tribe":"construct"},{"id":"tok_delicious_cheese","name":"焦糖美味奶酪","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"spell","cost":2,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_tavern_bard","spell":{"op":"cheese_summon","target":"self_hero","value":3},"text":"随机召唤三名法力值消耗为(2)点的随从！","flavor":"“香气飘过三条街，连巡逻卫兵都忍不住凑过来。”","spell_school":"nature"},{"id":"leg_astalor_1","name":"初焰誓卫·阿斯塔洛","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"pool":"universal","archetype":"ch1_human_knight","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_astalor_2","value":1},"text":"战吼：将5费【誓火守卫·阿斯塔洛】置入你的手牌（可逐阶进化至终焰裁决）！","flavor":"“一段誓言分三次兑现，每一段都比前一段更灼热。”","tribe":"human"},{"id":"leg_helya_plague","name":"腐潮疫使·维尔娜","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"pool":"regional","archetype":"ch7_time_mage","battlecry":{"op":"shuffle_into_deck","target":"enemy_deck","card_id":"tok_plague_curse","value":3},"text":"战吼：向敌方牌库洗入3张【永夜疫病】；本局此后疫病抽到后自动重新洗回敌方牌库！","flavor":"“沉没古城最擅长保存的东西，从来不是黄金，而是余毒。”","tribe":"human"},{"id":"leg_incindius_ember","name":"熔心爆燃·伊辛","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"pool":"regional","archetype":"ch4_magma_wyrm","battlecry":{"op":"shuffle_into_deck","target":"self_deck","card_id":"tok_eruption_cast","value":5},"text":"战吼：向你的牌库洗入5张【烈焰爆发】（抽到时对所有敌人打1）。此随从在场时，爆发伤害额外+1！","flavor":"“只要地脉还没熄火，每一次抽牌都是一场火山喷发。”","tribe":"dragon"},{"id":"leg_zilliax_deluxe","name":"白石圣装·奇利亚斯","faction":"royal","class":"royal","rarity":"legendary","chapter":8,"type":"minion","cost":9,"attack":5,"health":5,"keywords":["taunt","divine_shield","lifesteal","rush","reborn","elusive"],"pool":"regional","archetype":"ch8_furnace_titan","text":"嘲讽，圣盾，吸血，突袭，复生，魔免。","flavor":"“团结、精确、完美——白石工坊最引以为傲的礼装机兵。”","tribe":"construct"},{"id":"leg_sonya_shadow","name":"银雾折影·薇尔","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":4,"attack":3,"health":3,"keywords":[],"aura":"sonya_copy_1cost","pool":"regional","archetype":"ch6_shadow_assassin","text":"在场光环：你每打出一张法力值消耗为(1)点的牌，将一张0费复制置入你的手牌！","flavor":"“雾里走过一人，落地却有两道影子。”","tribe":"windhorn"},{"id":"leg_marin_manager","name":"圣泉大堂经理·马林","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":7,"attack":6,"health":6,"keywords":[],"pool":"regional","archetype":"ch2_casino_dealer","battlecry":{"op":"summon_for_enemy","target":"enemy_hero","card_id":"tok_golden_chest","value":1},"text":"战吼：为对手召唤一个0/8的【圣泉黄金宝箱】（击破它即可获得传说级珍宝）！","flavor":"“贵宾请慢用，砸开箱子就算本店今日头彩！”","tribe":"human"},{"id":"leg_ceaseless_expanse","name":"星穹无界·裂隙终焉","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":15,"attack":15,"health":15,"keywords":[],"dynamic_cost":"ceaseless","pool":"regional","archetype":"ch7_spell_rewind","battlecry":{"op":"destroy","target":"all_minions","value":1},"text":"本局双方每抽牌、出牌或有随从阵亡，费用减少(1)点。战吼：消灭场上所有随从！","flavor":"“在百年战火燃尽的裂隙深处，群星静静等待一切归零。”","tribe":"human"},{"id":"leg_kiljaeden_portal","name":"红莲无尽之门·赫萨尔","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":7,"attack":7,"health":7,"keywords":[],"pool":"regional","archetype":"ch5_spell_eclipse","battlecry":{"op":"open_endless_portal","target":"self_hero","value":2},"text":"战吼：将你的牌库替换为无尽炎盟传送门！每回合结束时，传送门里的炎盟随从永久获得+2/+2！","flavor":"“只要王座仍燃着初焰，乌尔萨恩的军团就永无尽头。”","tribe":"demon"},{"id":"leg_odin_prime","name":"铁壁统帅·奥丁","faction":"royal","class":"royal","rarity":"legendary","chapter":3,"type":"minion","cost":8,"attack":8,"health":8,"keywords":[],"pool":"regional","archetype":"ch8_royal_commander","battlecry":{"op":"odin_aura","target":"self_hero","value":1},"text":"战吼：本局对战中，每当你获得护甲，你的英雄在本回合获得等量攻击力！","flavor":"“最坚固的盾墙，从来不是为了挨打而铸造的。”","tribe":"human"},{"id":"leg_sif_weaver","name":"星纹织法者·西芙","faction":"royal","class":"royal","rarity":"legendary","chapter":2,"type":"minion","cost":6,"attack":4,"health":10,"keywords":["spell_damage"],"spell_damage":2,"pool":"regional","archetype":"ch2_amber_owl","battlecry":{"op":"sif_spell_power","target":"self","value":1},"text":"法强+2。战吼：本局你每施放过一种阵营的法术，此随从额外获得法强+1！","flavor":"“把不同派系的魔纹织进同一幅披风，只需一根稳如磐石的针。”","tribe":"human"},{"id":"leg_wheel_death","name":"百日倒计时·终焉之轮","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":8,"type":"spell","cost":8,"keywords":[],"pool":"regional","archetype":"ch7_bell_tower","spell":{"op":"wheel_of_death","target":"self_hero","value":5},"text":"摧毁你的牌库。5个回合后，直接消灭敌方英雄！","flavor":"“当第100日的钟声落下，所有借口都将失去意义。”","spell_school":"shadow"},{"id":"leg_symphony_sins","name":"乌尔萨恩七乐章","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"spell","cost":5,"keywords":[],"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"symphony_of_sins","target":"self_hero","value":1},"text":"随机奏响一首强力乐章（傲慢/狂怒/贪婪），并将剩余乐章洗入你的牌库！","flavor":"“王庭乐师从不重复同一段旋律——除非听众还活着。”","spell_school":"shadow"},{"id":"leg_dorian_puppet","name":"人偶戏班主·多里安","faction":"frontier","class":"frontier","rarity":"legendary","chapter":5,"type":"minion","cost":5,"attack":2,"health":6,"keywords":[],"aura":"dorian_copy_draw","pool":"universal","archetype":"ch5_relic_mask","text":"在场光环：你每抽到一张随从牌，将一张1费复制置入你的手牌！","flavor":"“丝线轻轻一抖，台下观众就成了台上戏子。”","tribe":"human"},{"id":"leg_bob_bartender","name":"铆钉酒馆老板·鲍勃","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":6,"attack":4,"health":5,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"freeze_all_enemies","target":"all_enemy_minions","value":1},"text":"战吼：冻结所有敌方随从（“伙计们，打烊时间到了，都冷静点！”）。","flavor":"“别在我的吧台前掀桌子——先喝完这杯再说。”","tribe":"human"},{"id":"leg_sheriff_barrel","name":"千锁关典狱长·巴雷尔","faction":"royal","class":"royal","rarity":"legendary","chapter":4,"type":"minion","cost":4,"attack":4,"health":4,"keywords":[],"pool":"regional","archetype":"ch4_iron_jailer","battlecry":{"op":"barrel_execute","target":"enemy_hero","value":1},"text":"战吼：如果己方英雄生命值小于或等于20，直接消灭敌方攻击力最高的随从！","flavor":"“进了千锁关的铁桶，再凶的悍匪也得老实蹲着。”","tribe":"human"},{"id":"leg_reska_pitboss","name":"矿坑督军·雷斯卡","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":3,"type":"minion","cost":12,"attack":6,"health":3,"keywords":["rush"],"dynamic_cost":"dead_minions","pool":"regional","archetype":"ch3_ghost_cavalry","deathrattle":{"op":"mind_control","target":"random_enemy_minion","value":1},"text":"突袭。本局每有1名随从阵亡，费用减少(1)点。亡语：随机获得一个敌方随从的控制权！","flavor":"“谁说战死就能下班？签了契约就得接着挖。”","tribe":"undead"},{"id":"leg_fye_sunset","name":"落日熔金龙·菲伊","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":9,"attack":4,"health":12,"keywords":["taunt","rush","lifesteal"],"dynamic_cost":"summoned_minions","pool":"regional","archetype":"ch1_canyon_wyvern","text":"嘲讽，突袭，吸血。本局你每召唤过1名随从，此牌费用减少(1)点！","flavor":"“每当海面被夕阳烧成金红，云鲸群便知道它醒了。”","tribe":"dragon"},{"id":"leg_eliza_goreblade","name":"赤刃教官·伊丽莎","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":3,"type":"minion","cost":4,"attack":4,"health":3,"keywords":[],"pool":"regional","archetype":"ch3_banner_maiden","deathrattle":{"op":"eliza_aura","target":"self_hero","value":1},"text":"亡语：本局对战中，你此后召唤的所有随从永久获得+1/+0！","flavor":"“挥剑的角度差一寸，胜负就差十里。”","tribe":"demon"},{"id":"leg_afkay_bridge","name":"午睡守桥官·阿凯","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":5,"attack":4,"health":6,"keywords":[],"pool":"universal","archetype":"ch1_bridge_foreman","on_turn_end":{"op":"buff_unattacked","target":"all_friendly_minions","attack":2,"health":2},"text":"回合结束时：使所有本回合未攻击的其他友方随从获得+2/+2！","flavor":"“歇够了再动手，力气才够把对面掀翻。”","tribe":"human"},{"id":"leg_vona_countess","name":"血誓女伯爵·沃娜","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":5,"type":"minion","cost":6,"attack":6,"health":5,"keywords":["rush"],"pool":"regional","archetype":"ch5_vampire_lady","deathrattle":{"op":"summon","target":"self_hero","card_id":"tok_ouroboros_serpent","value":1},"text":"突袭。亡语：召唤一只8/8的【赤渊熔岩巨蛇】！","flavor":"“她退场的那一刻，才是宴会真正失控的开始。”","tribe":"dragon"},{"id":"leg_pozzik_audio","name":"双铆乐师·普兹克","faction":"frontier","class":"frontier","rarity":"legendary","chapter":1,"type":"minion","cost":4,"attack":5,"health":4,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"pozzik_give","target":"enemy_hero","value":2},"deathrattle":{"op":"pozzik_pull","target":"self_hero","value":2},"text":"战吼：将两张3费3/3【机械伴奏】塞入对手手牌；亡语：召唤所有仍在对手手牌中的【机械伴奏】上场！","flavor":"“节奏我已经替你起好了，跟不上拍子就别怪机器自己上台！”","tribe":"construct"},{"id":"leg_fyrakk_blaze","name":"赤渊烬龙·菲莱克","faction":"asmodeus","class":"asmodeus","rarity":"legendary","chapter":4,"type":"minion","cost":9,"attack":7,"health":7,"keywords":[],"pool":"regional","archetype":"ch4_magma_wyrm","battlecry":{"op":"random_split_damage","target":"all_enemies","value":12},"text":"战吼：喷吐炽烈龙息，随机向所有敌人倾泻12点火焰伤害！","flavor":"“它飞过火山裂谷时，连黑曜石都软得像蜡。”","tribe":"dragon"},{"id":"leg_gorgonzormu_cheese","name":"焦糖奶酪匠·巴尔","faction":"frontier","class":"frontier","rarity":"legendary","chapter":2,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch1_tavern_bard","battlecry":{"op":"add_card","target":"self_hero","card_id":"tok_delicious_cheese","value":1},"text":"战吼：将一张2费【焦糖美味奶酪】置入你的手牌（召唤三名2费随从）！","flavor":"“没有什么谈判是一块刚出炉的拉丝奶酪解决不了的。”","tribe":"human"},{"id":"leg_shaffar_star","name":"星界传火者·沙法尔","faction":"tide","class":"tide","rarity":"legendary","chapter":7,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch7_time_mage","battlecry":{"op":"hand_buff_minion","target":"self_hero","value":3},"text":"战吼：使你打出的下一名随从获得+3/+3！","flavor":"“薪火相传，一盏星灯足以点亮整支队列。”","tribe":"human"},{"id":"leg_voljin_fisher","name":"冰泉钓客·沃金","faction":"tide","class":"tide","rarity":"legendary","chapter":6,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","archetype":"ch6_hot_spring_fox","battlecry":{"op":"swap_minion_stats","target":"self_hero","value":1},"text":"战吼：使你场上攻击力最低的随从与敌方攻击力最高的随从互换攻血身材！","flavor":"“急什么？等大鱼自己咬钩，换过来就是了。”","tribe":"human"},{"id":"ch1_bomb_sapper","name":"桥墩爆破学徒","faction":"asmodeus","class":"asmodeus","tribe":"demon","rarity":"rare","chapter":1,"type":"minion","cost":2,"attack":2,"health":2,"keywords":[],"pool":"regional","archetype":"ch1_spell_firebomb","deathrattle":{"op":"damage","target":"all_characters","value":1},"text":"亡语：对所有角色造成1点伤害。","flavor":"“赫恩教给学徒的第一课：点完引信跑慢了，大家一起上天。”"},{"id":"ch1_fuse_runner","name":"灰誓引信手","faction":"frontier","class":"frontier","tribe":"human","rarity":"rare","chapter":1,"type":"minion","cost":3,"attack":3,"health":3,"keywords":[],"pool":"regional","archetype":"ch1_spell_firebomb","battlecry":{"op":"summon","target":"self_hero","card_id":"tok_bridge_barrel","value":1},"text":"战吼：召唤一个0/2嘲讽【混源爆炎桶】（亡语对所有角色打2）。","flavor":"“推桶进桥洞的活计给三倍工钱——前提是活着领。”"},{"id":"ch1_lake_carp","name":"镜湖金鳞锦鲤","faction":"tide","class":"tide","tribe":"beast","rarity":"rare","chapter":1,"type":"minion","cost":4,"attack":4,"health":5,"keywords":["taunt"],"pool":"regional","archetype":"ch1_mirror_spirit","text":"嘲讽。","flavor":"“老帕格钓了十年空钩，就为了等它自己游上来晒太阳。”"},{"id":"ch1_lake_turtle","name":"镜湖老岩龟","faction":"tide","class":"tide","tribe":"beast","rarity":"epic","chapter":1,"type":"minion","cost":5,"attack":3,"health":7,"keywords":["taunt","divine_shield"],"pool":"regional","archetype":"ch6_giant_crab","text":"嘲讽，圣盾。","flavor":"“背甲上长满青苔，连离宫建起来之前它就在湖底打盹。”"},{"id":"ch2_vault_guard","name":"圣泉金库保镖","faction":"frontier","class":"frontier","tribe":"construct","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":5,"keywords":["taunt"],"pool":"regional","archetype":"univ_golem","triggers":[{"subject":"friendly_minion","event":"damaged","effect":{"op":"buff","target":"self","attack":1,"health":0}}],"text":"嘲讽。每当一名友方随从受到伤害，获得+1攻击力。","flavor":"“在罗兰的赌场里，砸箱子之前先掂量掂量保镖的铁拳。”"},{"id":"ch3_trench_sentry","name":"百骸战壕哨兵","faction":"frontier","class":"frontier","tribe":"undead","rarity":"rare","chapter":3,"type":"minion","cost":3,"attack":2,"health":4,"keywords":["taunt","reborn"],"pool":"regional","archetype":"ch3_ghost_cavalry","text":"嘲讽，复生。","flavor":"“没人吹撤退号，他就一直站着。”"},{"id":"ch4_lock_chain","name":"千锁缚魂链","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":4,"type":"spell","cost":3,"keywords":[],"pool":"regional","archetype":"ch4_iron_jailer","spell":{"op":"silence_and_freeze","target":"choose","value":1,"draw":1},"text":"沉默并冻结一个敌方随从，抽一张牌。","flavor":"“千锁关的铁链不问出身，锁上便动弹不得。”"},{"id":"ch4_dream_moth","name":"食梦星云粉蛾","faction":"tide","class":"tide","tribe":"spore","rarity":"rare","chapter":4,"type":"minion","cost":2,"attack":2,"health":3,"keywords":[],"pool":"regional","archetype":"ch4_glow_jellyfish","deathrattle":{"op":"ysera_dream","target":"self_hero","value":1},"text":"亡语：将一张随机梦境牌置入你的手牌。","flavor":"“翅膀扇落一点星尘，便够旅人做一整夜旧梦。”"},{"id":"ch5_silence_bell","name":"无声塔铜铃","faction":"royal","class":"royal","spell_school":"arcane","rarity":"rare","chapter":5,"type":"spell","cost":2,"keywords":[],"pool":"universal","archetype":"ch7_bell_tower","spell":{"op":"silence","target":"all_enemy_minions","value":1},"text":"沉默所有敌方随从。","flavor":"“墨语馆长轻轻一摇，整座塔里连咒语都得闭嘴。”"},{"id":"ch6_wine_slime","name":"醉酒果冻史莱姆","faction":"tide","class":"tide","tribe":"slime","rarity":"rare","chapter":6,"type":"minion","cost":3,"attack":3,"health":3,"keywords":["reborn"],"pool":"regional","archetype":"ch6_slime_spirit","on_attack":{"op":"freeze_all_enemies","target":"all_enemy_minions","value":1},"text":"复生。攻击时：冻结敌方随从。","flavor":"“喝了半坛冰薄荷果酒，走起路来晃晃悠悠却冷得吓人。”"},{"id":"ch7_clockwork_pawn","name":"维拉希尔发条卫","faction":"tide","class":"tide","tribe":"construct","rarity":"common","chapter":7,"type":"minion","cost":2,"attack":2,"health":2,"keywords":["taunt"],"pool":"regional","archetype":"ch7_clock_spider","text":"嘲讽。","flavor":"“齿轮转了一百年，依然守在暗道门口。”"},{"id":"ch8_star_acolyte","name":"沉星炉守望信徒","faction":"asmodeus","class":"asmodeus","tribe":"elemental","rarity":"epic","chapter":8,"type":"minion","cost":4,"attack":3,"health":5,"keywords":[],"pool":"regional","archetype":"ch8_furnace_titan","triggers":[{"subject":"friendly_hero","event":"damaged","effect":{"op":"damage","target":"enemy_hero","value":2}}],"text":"每当己方英雄受到伤害，对敌方英雄造成2点伤害。","flavor":"“星火有灵，加诸己身之痛必将如数奉还。”"},{"id":"tok_bridge_barrel","name":"混源爆炎桶","faction":"frontier","class":"frontier","tribe":"construct","rarity":"common","chapter":1,"type":"minion","cost":2,"attack":0,"health":2,"keywords":["taunt"],"token":true,"pool":"regional","archetype":"ch1_spell_firebomb","deathrattle":{"op":"damage","target":"all_characters","value":2},"text":"嘲讽。亡语：对所有角色造成2点伤害。","flavor":"“人族铁壳配魔族爆炎芯——碰一下双方都别想好过。”"},{"id":"tok_trapped_soul","name":"被禁锢的冰魂","faction":"royal","class":"royal","tribe":"undead","rarity":"rare","chapter":2,"type":"minion","cost":3,"attack":2,"health":6,"keywords":[],"token":true,"pool":"regional","archetype":"ch2_frost_witch","text":"在场时，敌方英雄获得免疫。","flavor":"“先斩断冻结它们的寒霜锁链，才能伤到霜后本体。”"},{"id":"tok_void_spawn","name":"无界虚空之子","faction":"asmodeus","class":"asmodeus","tribe":"elemental","rarity":"epic","chapter":8,"type":"minion","cost":5,"attack":5,"health":5,"keywords":[],"token":true,"pool":"regional","archetype":"ch8_rift_leviathan","text":"可被【初焰长明烛】直接消灭。","flavor":"“从沉星炉裂缝渗出的暗影巨像。”"},{"id":"tok_dawn_candle","name":"初焰长明烛","faction":"royal","class":"royal","spell_school":"holy","rarity":"legendary","chapter":8,"type":"spell","cost":0,"keywords":[],"token":true,"pool":"universal","archetype":"ch1_relic_lantern","spell":{"op":"destroy_void_spawns","target":"all_minions","value":1},"text":"消灭场上所有【无界虚空之子】！","flavor":"“三盏长明烛，只在最暗的一刻点亮。”"},{"id":"tok_ray_frost","name":"星穹冰霜射线","faction":"tide","class":"tide","spell_school":"frost","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":["freeze"],"token":true,"pool":"regional","archetype":"ch2_spell_blizzard","spell":{"op":"damage","target":"all_enemy_minions","value":1},"text":"对所有敌方随从造成1点伤害并冻结它们。","flavor":"“苏醒之瞳投下的第一束凝视。”"},{"id":"tok_ray_death","name":"星穹毁灭射线","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_spell_eclipse","spell":{"op":"destroy","target":"random_enemy_minion","value":1},"text":"随机消灭一名敌方随从。","flavor":"“目光落处，化作白烬。”"},{"id":"tok_ray_chaos","name":"星穹混乱射线","faction":"asmodeus","class":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":8,"type":"spell","cost":3,"keywords":[],"token":true,"pool":"regional","archetype":"ch5_relic_mask","spell":{"op":"mind_control","target":"random_enemy_minion","value":1},"text":"随机获得一名敌方随从的控制权。","flavor":"“意志稍有动摇，便倒戈相向。”"},{"id":"tok_mirror_wisp","name":"梦境镜影","faction":"tide","class":"tide","tribe":"spore","rarity":"common","chapter":4,"type":"minion","cost":1,"attack":1,"health":1,"keywords":[],"token":true,"pool":"regional","archetype":"ch4_spell_dreamfog","text":"","flavor":"“镜面里走出的半个自己。”"},{"id":"tok_the_coin","name":"双冠幸运币","faction":"bond","rarity":"common","type":"spell","spell_school":"arcane","cost":0,"token":true,"pool":"universal","chapter":1,"text":"仅在本回合中，获得一个法力水晶。","flavor":"后手者执币，以半步之机反夺先手。","spell":{"op":"gain_mana","target":"self_hero","value":1}},{"id":"starter_prince_oath","name":"初誓执剑 · 晨曦王子","faction":"royal","rarity":"legendary","type":"minion","tribe":"human","cost":4,"attack":3,"health":4,"keywords":["rush"],"pool":"universal","chapter":1,"text":"突袭。战吼：抽一张牌，并使你的英雄获得2点护甲。","flavor":"百日誓约的第一日，他尚未习惯身侧那道红莲剑影，却已学会先一步挡在风雪之前。","battlecry":{"op":"armor","target":"self_hero","value":2,"draw":1}},{"id":"starter_feine_spark","name":"红莲初绽 · 绯涅","faction":"bond","rarity":"legendary","type":"minion","tribe":"demon","cost":3,"attack":3,"health":3,"keywords":[],"pool":"universal","chapter":1,"text":"战吼：对一个敌方随从造成2点伤害，并抽一张牌。","flavor":"别误会，我只是讨厌有人挡在马车前耽误吃晚饭。","battlecry":{"op":"damage","target":"enemy_minion","value":2,"draw":1}},{"id":"starter_cecilia_vanguard","name":"塞西莉亚 · 守誓先驱","faction":"royal","rarity":"epic","type":"minion","tribe":"human","cost":4,"attack":3,"health":5,"keywords":["taunt","divine_shield"],"pool":"universal","chapter":1,"text":"嘲讽，圣盾。","flavor":"白蔷薇盾阵从不后退半步——哪怕身后站着的是魔族公主。"},{"id":"starter_mirsha_scout","name":"弥珥莎 · 寻风斥候","faction":"frontier","rarity":"epic","type":"minion","tribe":"windhorn","cost":2,"attack":2,"health":2,"keywords":[],"pool":"universal","chapter":1,"text":"战吼：抽一张牌。","flavor":"前头三里路有埋伏，顺带一提，街角那家糖铺刚出炉！","battlecry":{"op":"draw","target":"self_hero","value":1}},{"id":"starter_star_chart","name":"双冠星图推演","faction":"bond","rarity":"common","type":"spell","spell_school":"arcane","cost":3,"pool":"universal","chapter":1,"text":"抽两张牌。","flavor":"灯下展开百日路线图，每一笔圈点都多一分胜算。","spell":{"op":"draw","target":"self_hero","value":2}},{"id":"starter_swift_riposte","name":"礼剑轻点","faction":"royal","rarity":"common","type":"spell","spell_school":"physical","cost":2,"pool":"universal","chapter":1,"text":"对一个角色造成2点伤害。抽一张牌。","flavor":"王室剑术的起手式：点到为止，顺手探明虚实。","spell":{"op":"damage","target":"any_character","value":2,"draw":1}},{"id":"ch1_arch_militia_captain","name":"黎痕民兵队长","type":"minion","faction":"royal","tribe":"human","rarity":"rare","chapter":1,"cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":2},"text":"战吼：召唤两名【王冠斥候】。","flavor":"“一个人守不住断桥，三个人就能把桥头钉成铁板。”"},{"id":"ch1_arch_rally_horn","name":"双冠集结号角","type":"spell","faction":"royal","spell_school":"oath","rarity":"epic","chapter":1,"cost":4,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":2,"health":2},"text":"使所有友方随从获得+2/+2。","flavor":"“号角吹响时，连乡间斥候也会挺起王室禁军的脊梁。”"},{"id":"ch2_arch_lucky_broker","name":"圣泉骰子掮客","type":"minion","faction":"frontier","tribe":"human","rarity":"rare","chapter":2,"cost":3,"attack":3,"health":3,"keywords":[],"battlecry":{"op":"discover_from","target":"self_hero","value":1},"text":"战吼：从你的牌库中发现一张牌的复制。","flavor":"“牌桌上的好运从不靠祈祷，靠的是多留一张底牌。”"},{"id":"ch2_arch_frost_speaker","name":"格兰雪原霜语者","type":"minion","faction":"royal","tribe":"human","rarity":"epic","chapter":2,"cost":5,"attack":4,"health":5,"keywords":["freeze"],"battlecry":{"op":"freeze_all_enemies","target":"all_enemy_minions","draw":1},"text":"冻结。战吼：冻结所有敌方随从，抽一张牌。","flavor":"“只要风雪够大，再急的追兵也得在港外等到天亮。”"},{"id":"ch3_arch_grave_herald","name":"百骸唤魂号手","type":"minion","faction":"frontier","tribe":"undead","rarity":"epic","chapter":3,"cost":4,"attack":3,"health":4,"keywords":["reborn"],"deathrattle":{"op":"buff","target":"all_friendly_minions","attack":1,"health":2},"text":"复生。亡语：使所有友方随从获得+1/+2。","flavor":"“哪怕只剩最后一口气，残旗也绝不落地。”"},{"id":"ch3_arch_veteran_oath","name":"断旗老兵的遗嘱","type":"spell","faction":"royal","spell_school":"oath","rarity":"rare","chapter":3,"cost":2,"keywords":[],"spell":{"op":"grant_deathrattle","target":"friendly_minion","grant_effect":{"op":"draw","target":"self_hero","value":2}},"text":"使一个友方随从获得“亡语：抽两张牌”。","flavor":"“把我的勋章带回去，替我看看百日后的和平。”"},{"id":"ch4_arch_ember_zealot","name":"焚誓烈焰狂徒","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"rare","chapter":4,"cost":2,"attack":4,"health":3,"keywords":["rush"],"battlecry":{"op":"damage","target":"self_hero","value":3},"text":"突袭。战吼：对己方英雄造成3点伤害。","flavor":"“火山口最不缺的，就是拿命换先手的疯子。”"},{"id":"ch4_arch_bloodfire_cleaver","name":"赤渊焚骨斩手","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"epic","chapter":4,"cost":4,"attack":5,"health":3,"keywords":["rush","overkill"],"triggers":[{"subject":"friendly_hero","event":"damaged","effect":{"op":"buff","target":"self","attack":2,"health":1}}],"text":"突袭，超杀。每当我方英雄受到伤害，获得+2/+1。","flavor":"“流血越多，他的刀锋就烧得越亮。”"},{"id":"ch5_arch_velvet_duelist","name":"乌尔萨恩暗纱剑客","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"rare","chapter":5,"cost":3,"attack":3,"health":3,"keywords":["lifesteal"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"buff","target":"self","attack":1,"health":1}}],"text":"吸血。每当你施放一个法术，获得+1/+1。","flavor":"“黑夜诸城的礼剑，总是和暗影咒文一起出鞘。”"},{"id":"ch5_arch_blood_pact_siphon","name":"赤月血契虹吸","type":"spell","faction":"asmodeus","spell_school":"shadow","rarity":"epic","chapter":5,"cost":4,"keywords":["lifesteal"],"spell":{"op":"damage","target":"enemy_minion","value":5,"draw":1},"text":"吸血。对一个敌方随从造成5点伤害，抽一张牌。","flavor":"“在乌尔萨恩，违约者的魔力永远归债主所有。”"},{"id":"ch6_arch_coral_sprout","name":"珊瑚潮汐育晶师","type":"minion","faction":"tide","tribe":"tidefolk","rarity":"rare","chapter":6,"cost":3,"attack":2,"health":4,"keywords":[],"battlecry":{"op":"gain_max_mana","target":"self_hero","value":1,"empty":true},"text":"战吼：获得一个空的法力水晶。","flavor":"“潮水涨得越快，深海巨兽苏醒得就越早。”"},{"id":"ch6_arch_tide_chorus","name":"雾礁潮灵合唱","type":"spell","faction":"tide","spell_school":"nature","rarity":"epic","chapter":6,"cost":5,"keywords":[],"spell":{"op":"summon","card_id":"ch1_wheat_chick","value":3,"armor":5},"text":"召唤三名随从并获得5点护甲。","flavor":"“海雾升起时，整片礁群都会替旅人挡下风浪。”"},{"id":"ch7_arch_star_scribe","name":"守望钟塔星纹书吏","type":"minion","faction":"tide","tribe":"elemental","rarity":"epic","chapter":7,"cost":3,"attack":2,"health":4,"spell_damage":1,"keywords":["spell_damage"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"buff_spell_damage","target":"self","value":1}}],"text":"法术伤害+1。每当你施放一个法术，该随从获得法术伤害+1。","flavor":"“被抹去的王国把整座星穹图书馆折进了这一枚钟摆里。”"},{"id":"ch7_arch_chrono_surge","name":"钟摆回溯脉冲","type":"spell","faction":"tide","spell_school":"arcane","rarity":"rare","chapter":7,"cost":2,"keywords":[],"spell":{"op":"damage","target":"any_character","value":2,"draw":1},"text":"对一个角色造成2点伤害，抽一张牌。","flavor":"“时间回拨半秒，足够让奥术飞弹穿透一切防线。”"},{"id":"ch8_arch_twincrown_colossus","name":"双冠圣殿誓火巨像","type":"minion","faction":"bond","tribe":"construct","rarity":"epic","chapter":8,"cost":8,"attack":7,"health":9,"keywords":["taunt","divine_shield"],"battlecry":{"op":"armor","target":"self_hero","value":6},"text":"嘲讽，圣盾。战吼：获得6点护甲。","flavor":"“以百日同行为基，以双冠誓火为铠。”"},{"id":"ch8_arch_hundredth_vow","name":"百日终章 · 同命齐鸣","type":"spell","faction":"bond","spell_school":"oath","rarity":"legendary","chapter":8,"cost":7,"keywords":[],"spell":{"op":"buff","target":"all_friendly_minions","attack":3,"health":3,"armor":5,"draw":2},"text":"使所有友方随从获得+3/+3，获得5点护甲并抽两张牌。","flavor":"“百日走完的那一刻，所有并肩而行的人都会回应你们的名字。”"},{"id":"init_prince_swarm","name":"晨曦执旗 · 集结号手","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"royal_scout","value":2},"text":"战吼：召唤两名1/1突袭【王冠斥候】。","flavor":"“只要王旗还在前线立着，散落的边境哨兵就会立刻拢成战阵。”","archetype":"低费铺场"},{"id":"init_prince_spell","name":"王室秘典 · 轻锋咏唱","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"spell_damage":1,"keywords":["spell_damage"],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"draw","target":"self_hero","value":1}}],"text":"法术伤害+1。每当你施放一个法术，抽一张牌。","flavor":"“剑招与术式从来不分家，每一剑递出都是下一道咒文的起手。”","archetype":"低费法术"},{"id":"init_prince_draw","name":"边境星图 · 破晓参谋","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"draw","target":"self_hero","value":2},"text":"战吼：抽两张牌。","flavor":"“行军百日，决定生死的往往不是兵力，而是比对手早半刻看清地图。”","archetype":"低费快速过牌"},{"id":"init_prince_burn","name":"白蔷薇破阵 · 断锋突刺","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":3,"attack":4,"health":2,"keywords":["charge"],"battlecry":{"op":"damage","target":"enemy_hero","value":2},"text":"冲锋。战吼：对敌方英雄造成2点伤害。","flavor":"“既然谈判桌上讨不到公道，那就把剑尖直接递到对面咽喉前。”","archetype":"低费直伤抢血"},{"id":"init_prince_late","name":"罗塞利亚王储 · 圣铠承冠","type":"minion","faction":"royal","tribe":"human","rarity":"legendary","chapter":1,"cost":7,"attack":5,"health":5,"keywords":["taunt"],"battlecry":{"op":"prince_rally_cecilia"},"text":"嘲讽。战吼：召唤一个1/1并具有嘲讽的【塞西莉亚】，然后使己方所有随从获得+1/+1和一个随机未拥有的额外效果。","flavor":"“王冠不是戴来炫耀的，是用来替身后所有人顶住风暴的。”","archetype":"高费后期大核"},{"id":"init_feine_swarm","name":"赤渊号令 · 焰锋列阵","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":3,"attack":2,"health":3,"keywords":[],"battlecry":{"op":"summon","card_id":"asmo_ember_blade","value":2},"text":"战吼：召唤两名1/2【赤黑礼剑侍】。","flavor":"“乌尔萨恩嫡女抬手之间，炎盟剑侍便已封死整条长街。”","archetype":"低费铺场"},{"id":"init_feine_spell","name":"红莲咏火 · 炎血织咒","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":2,"attack":2,"health":3,"keywords":[],"triggers":[{"subject":"friendly_hero","event":"cast_spell","effect":{"op":"damage","target":"random_enemy","value":2}}],"text":"每当你施放一个法术，随机对一个敌人造成2点伤害。","flavor":"“每一道燃起的火纹，都像她眼底未曾熄灭的战意。”","archetype":"低费法术"},{"id":"init_feine_draw","name":"阿斯摩德契约 · 血墨翻页","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":2,"attack":3,"health":2,"keywords":[],"battlecry":{"op":"discover_from","target":"self_hero","value":1,"draw":1,"self_damage":2},"text":"战吼：对己方英雄造成2点伤害，抽一张牌，并从牌库中发现一张牌的复制。","flavor":"“魔族的契约从不免费，但付得起代价的人永远多一张底牌。”","archetype":"低费快速过牌"},{"id":"init_feine_burn","name":"红莲三寸 · 绝影直刺","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":3,"attack":4,"health":3,"keywords":["rush","lifesteal"],"battlecry":{"op":"damage","target":"choose","value":3},"text":"突袭，吸血。战吼：对一个敌人造成3点伤害。","flavor":"“三寸寒锋不是警告，是她给对手留下的最后一步退路。”","archetype":"低费直伤抢血"},{"id":"init_feine_late","name":"乌尔萨恩嫡女 · 焚天红莲","type":"minion","faction":"asmodeus","tribe":"demon","rarity":"legendary","chapter":1,"cost":7,"attack":7,"health":7,"keywords":["rush","lifesteal","cleave"],"battlecry":{"op":"feine_prince_nova"},"text":"突袭，吸血，顺劈。战吼：如果场上（无论敌我）存在王子随从，则获得嘲讽。","flavor":"“当红莲彻底绽放时，整座战场都只剩下焦土与余烬。”","archetype":"高费后期大核"},{"id":"tok_cecilia_1_1","name":"塞西莉亚","faction":"royal","class":"royal","rarity":"legendary","chapter":1,"type":"minion","cost":1,"attack":1,"health":1,"keywords":["taunt"],"tribe":"human","token":true,"art":"cards/bond_cecilia_banner.webp","text":"嘲讽。","flavor":"殿下所指之处，便是白蔷薇的盾墙。"}];
  const CARD_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
  const CHAPTER_NAMES = ['第一篇·和平的舞台','第二篇·人类的诸面','第三篇·战争留下的人','第四篇·魔境初行','第五篇·魔王的疆土','第六篇·潮汐之路','第七篇·被删除的国家','第八篇·百日的终点'];
  const FACTION_LABELS = { all: '全部', royal: '王冠', asmodeus: '炎盟', tide: '潮汐', frontier: '行旅', bond: '誓约' };
  const BOND_VERSES = Object.freeze({
    '敌对未婚夫妻': '荆冠相抵，同命誓火在腕间微烫，长剑仍守着一臂寒夜。',
    '被迫合作的同伴': '两柄异乡之剑已在风雪中并肩出鞘，契约纹第一次向你低鸣。',
    '可信赖的朋友': '篝火分作两半，她不再转身提防，背后已可交给同路之人。',
    '无法承认的心动': '未宣之誓在剑鞘下滚烫，月色看见她没有退开，却先移开了眼。',
    '主动选择的爱情': '王冠与魔潮依旧沉重，而她已把余生归途写成两个人的名字。'
  });
  const POWER_RANK = Object.freeze({
    '敌对未婚夫妻': '誓火共鸣 Lv.1（打1）',
    '被迫合作的同伴': '誓火共鸣 Lv.2（打1叠2甲）',
    '可信赖的朋友': '誓火共鸣 Lv.3（打1叠2甲抽1）',
    '无法承认的心动': '誓火共鸣 Lv.4（打2叠2甲抽1）',
    '主动选择的爱情': '誓火共鸣 Lv.5（打3叠3甲抽1）'
  });
  const TRIBE_CN = Object.freeze({
    human: '人族', demon: '炎魔', windhorn: '风角族', tidefolk: '潮灵',
    slime: '史莱姆', spore: '月菌灵', dragon: '巨龙', beast: '异兽',
    construct: '构装', undead: '骸灵', elemental: '元素', all: '双生全族'
  });
  const SCHOOL_CN = Object.freeze({
    fire: '火焰', frost: '冰霜', holy: '神圣', shadow: '暗影',
    arcane: '奥术', nature: '自然', fel: '邪能', physical: '武技'
  });
  const KW_CN = Object.freeze({
    taunt: '嘲讽', divine_shield: '圣盾', charge: '冲锋', rush: '突袭',
    lifesteal: '吸血', windfury: '风怒', stealth: '潜行', poisonous: '剧毒',
    reborn: '复生', elusive: '扰魔', spell_damage: '法术伤害', freeze: '冻结',
    cleave: '顺劈', immune: '免疫', echo: '回响', magnet: '磁力'
  });
  const FEINE_WHISPERS = [
    '“别光盯着手札看，马车要发车了，殿下。”',
    '“今天要是能早点扎营，记得分我两块双层糖片。”',
    '“牌组要是还没顺手，趁现在多试两套配合——真打起来我可不替你洗牌。”',
    '“百日听起来很长，其实一盏灯、一站路，走着走着就近了。”',
    '“放心，只要并肩走到最后，我就一定会站在你身侧。”'
  ];

  const $one = s => document.querySelector(s);
  const text = (s, v) => { const n = $one(s); if (n) n.textContent = v == null || v === '' ? '—' : String(v); };
  const entries = v => v && typeof v === 'object' && !Array.isArray(v) ? Object.entries(v) : [];
  const el = (tag, cls, value) => { const n = document.createElement(tag); if (cls) n.className = cls; if (value != null) n.textContent = String(value); return n; };

  let draftDeck = null;
  let activeFaction = 'all';
  let activeChapter = 'all';
  let activeType = 'all';
  let activeScope = 'owned';
  let activeMana = 'all';
  let activeRarity = 'all';
  let searchQuery = '';
  let deckMsg = '';
  let lastState = null;
  let feineWhisperIdx = 0;
  const DECK_ART_CACHE = new Map();

  function extractState(value){
    if(!value || typeof value !== 'object') return null;
    if(value.stat_data && typeof value.stat_data === 'object') return value.stat_data;
    if(value.data && value.data.stat_data && typeof value.data.stat_data === 'object') return value.data.stat_data;
    return null;
  }

  function readState(preferred){
    const sources = [preferred];
    const messageId = typeof getCurrentMessageId === 'function' ? getCurrentMessageId() : undefined;
    const floor = messageId === undefined ? { type: 'message' } : { type: 'message', message_id: messageId };
    try { if (typeof Mvu !== 'undefined' && Mvu && typeof Mvu.getMvuData === 'function') sources.push(Mvu.getMvuData(floor)); } catch (_e) {}
    try { if (typeof getVariables === 'function') sources.push(getVariables(floor)); } catch (_e) {}
    try { if (typeof getVariables === 'function') sources.push(getVariables({ type: 'message' })); } catch (_e) {}
    try { if (typeof getAllVariables === 'function') sources.push(getAllVariables()); } catch (_e) {}
    for (const source of sources) {
      const state = extractState(source);
      if (state) return state;
    }
    return null;
  }

  function renderParty(partyObj){
    const box = $one('#lr-party');
    if (!box) return;
    box.textContent = '';
    const defs = [
      ['user', '王子 · 执剑者', 'm-user'],
      ['绯涅', '绯涅 · 红莲公主', 'm-feine'],
      ['塞西莉亚', '塞西莉亚 · 守誓骑士', 'm-cecilia'],
      ['弥珥莎', '弥珥莎 · 风角斥候', 'm-mirsha']
    ];
    defs.forEach(([key, label, cls]) => {
      const card = el('div', 'lr-member ' + cls);
      card.append(el('strong', '', label));
      card.append(el('span', '', (partyObj && partyObj[key]) || '随行整备中'));
      box.append(card);
    });
  }

  function renderRoute(state){
    const leftBox = $one('#lr-route-left');
    const rightBox = $one('#lr-route-right');
    if (!leftBox || !rightBox) return;
    leftBox.textContent = '';
    rightBox.textContent = '';
    const done = state.旅程 && state.旅程.已完成地点 || {};
    const current = state.旅程 && state.旅程.当前地点ID;
    for (let c = 1; c <= 8; c += 1) {
      const target = c <= 4 ? leftBox : rightBox;
      const section = el('section', 'lr-chapter');
      section.append(el('h3', '', CHAPTER_NAMES[c - 1]));
      const grid = el('div', 'lr-sites');
      LOCATIONS.filter(x => x.chapter === c).forEach(x => {
        const cls = 'lr-site' + (done[x.id] ? ' is-done' : '') + (current === x.id ? ' is-current' : '');
        const item = el('div', cls, x.name);
        item.append(el('em', '', done[x.id] ? '已成诗：' + (done[x.id].结论 || '已记录') : (current === x.id ? '◆ 当前驻足' : '未抵达')));
        grid.append(item);
      });
      section.append(grid);
      target.append(section);
    }
  }

  let activeBagCat = 'all';
  function renderBag(state){
    const box = $one('#lr-bag');
    if (!box) return;
    box.textContent = '';
    const rawBag = (state && (state.行囊 || state.背包)) || {};
    const items = Object.entries(rawBag)
      .map(([name, info]) => {
        if (info && typeof info === 'object') {
          return {
            name,
            qty: Number(info.数量 !== undefined ? info.数量 : (info.count !== undefined ? info.count : 1)),
            cat: String(info.类别 || info.category || '杂物'),
            desc: String(info.介绍 || info.描述 || info.desc || '随身携带的旅途物品。')
          };
        }
        return { name, qty: 1, cat: '杂物', desc: String(info || '随身携带的旅途物品。') };
      })
      .filter(it => it.qty > 0);

    const cats = ['all', '信物', '装备', '补给', '文书', '钱币', '杂物'];
    const fRow = el('div', 'lr-filter-row');
    cats.forEach(c => {
      const b = el('button', 'lr-filter-btn' + (activeBagCat === c ? ' is-active' : ''), c === 'all' ? `全部(${items.length})` : c);
      b.type = 'button';
      b.onclick = () => { activeBagCat = c; renderBag(lastState || state); };
      fRow.append(b);
    });
    box.append(fRow);

    const shown = activeBagCat === 'all' ? items : items.filter(it => it.cat === activeBagCat);
    if (!shown.length) {
      box.append(el('p', 'lr-empty', items.length ? '该分类下暂无随身物品。' : '行囊暂空。沿途获得的信物、装备、补给、文书与钱币会自动收录于此（战斗卡牌请移步「誓约牌库」）。'));
      return;
    }
    const grid = el('div', 'lr-bag-grid');
    shown.forEach(it => {
      const card = el('article', 'lr-bag-item');
      const top = el('div', 'lr-bag-top');
      top.append(el('strong', '', it.name));
      const tags = el('div', 'lr-bag-tags');
      tags.append(el('span', 'lr-bag-cat', it.cat), el('span', 'lr-bag-qty', '×' + it.qty));
      top.append(tags);
      card.append(top, el('p', 'lr-bag-desc', it.desc));
      grid.append(card);
    });
    box.append(grid);
  }

  function renderClues(state){
    const box = $one('#lr-clues');
    if (!box) return;
    box.textContent = '';
    const clues = (state && state.记忆 && state.记忆.开放线索) || {};
    const cond = (state && state.旅程 && state.旅程.行路条件) || {};
    const clueEntries = Object.entries(clues);
    if (clueEntries.length) {
      const list = el('div', 'lr-clue-list');
      clueEntries.forEach(([k, v]) => {
        const card = el('div', 'lr-clue-card');
        card.append(el('small', '', k), document.createTextNode(String(v || '')));
        list.append(card);
      });
      box.append(list);
    } else {
      box.append(el('p', 'lr-empty', '当前暂无未解开的开放线索。'));
    }
    const condEntries = Object.entries(cond);
    if (condEntries.length) {
      box.append(el('h3', 'lr-pg-head', '行路与补给条件'));
      const ledger = el('div', 'lr-ledger');
      condEntries.forEach(([k, v]) => {
        const row = el('div', 'lr-ledger-row');
        row.append(el('span', '', k), el('b', '', String(v)));
        ledger.append(row);
      });
      box.append(ledger);
    }
  }

  function renderChronicle(state){
    const box = $one('#lr-chronicle');
    if (!box) return;
    box.textContent = '';
    const done = state.旅程 && state.旅程.已完成地点 || {};
    const verses = state.记忆 && state.记忆.酒馆诗篇 || {};
    const visited = LOCATIONS.filter(loc => done[loc.id]);
    if (!visited.length) {
      box.append(el('p', 'lr-empty', '尚未落款。当你真正走完第一站并定下抉择，酒馆吟游诗人会为你刻下第一枚诗篇。'));
      return;
    }
    box.append(el('p', 'lr-verse-note', '每一站只留一枚一至四字短词；它可以是赞歌，也可以是谴责。'));
    for (let c = 1; c <= 8; c += 1) {
      const sites = visited.filter(loc => loc.chapter === c);
      if (!sites.length) continue;
      const section = el('section', 'lr-chapter');
      section.append(el('h3', '', CHAPTER_NAMES[c - 1]));
      const grid = el('div', 'lr-verse-grid');
      sites.forEach(loc => {
        const card = el('article', 'lr-verse-card');
        card.append(el('span', 'lr-verse-place', loc.name));
        card.append(el('strong', 'lr-verse', String(verses[loc.id] || '未题').slice(0, 4)));
        grid.append(card);
      });
      section.append(grid);
      box.append(section);
    }
  }

  function getDeckCounts(deckArr){
    const map = {};
    (deckArr || []).forEach(id => { map[id] = (map[id] || 0) + 1; });
    return map;
  }

  function renderDeck(state){
    const leftHost = $one('#lr-deck-left');
    const rightHost = $one('#lr-deck-right');
    if (!leftHost || !rightHost) return;
    leftHost.textContent = '';
    rightHost.textContent = '';
    const box = leftHost;
    const combat = state.战斗系统 || {};
    const customMap = combat.自制卡牌库 && typeof combat.自制卡牌库 === 'object' ? combat.自制卡牌库 : {};
    Object.values(customMap).forEach(cc => { if (cc && cc.id && !CARD_BY_ID[cc.id]) CARD_BY_ID[cc.id] = cc; });
    const collection = combat.卡牌收藏 && Object.keys(combat.卡牌收藏).length ? combat.卡牌收藏 : {};
    const deckId = combat.当前套牌ID || '默认套牌';
    const lsWins = [globalThis, typeof parent !== 'undefined' ? parent : null, typeof top !== 'undefined' ? top : null].filter(Boolean);
    const readLocalDeck = id => {
      for (const w of lsWins) {
        try {
          const raw = w.localStorage && w.localStorage.getItem('lr_saved_decks_v1');
          if (!raw) continue;
          const map = JSON.parse(raw);
          if (map && Array.isArray(map[id]) && map[id].length === 30) return map[id].slice();
        } catch (_e) {}
      }
      return null;
    };
    const writeLocalDeck = (id, arr) => {
      for (const w of lsWins) {
        try {
          if (!w.localStorage) continue;
          let map = {};
          try { map = JSON.parse(w.localStorage.getItem('lr_saved_decks_v1') || '{}') || {}; } catch (_e) { map = {}; }
          map[id] = arr.slice();
          map._ts = Date.now();
          w.localStorage.setItem('lr_saved_decks_v1', JSON.stringify(map));
        } catch (_e) {}
      }
    };
    let savedDeck = readLocalDeck(deckId) || ((combat.已保存套牌 && Array.isArray(combat.已保存套牌[deckId])) ? combat.已保存套牌[deckId] : []);
    // Auto-sync starter legendaries chosen on OpeningHome across swipe 0 -> swipe 1
    try {
      let rawPick = null;
      for (const w of lsWins) {
        try { if (w.localStorage) { rawPick = w.localStorage.getItem('lr_init_starter_picks_v1'); if (rawPick) break; } } catch (_e) {}
      }
      if (rawPick && deckId === '默认套牌' && savedDeck.length <= 28) {
        const pk = JSON.parse(rawPick);
        if (pk && pk.prince && pk.feine && (!savedDeck.includes(pk.prince) || !savedDeck.includes(pk.feine))) {
          const merged = savedDeck.filter(id => !String(id).startsWith('init_prince_') && !String(id).startsWith('init_feine_'));
          while (merged.length > 28) merged.pop();
          merged.push(pk.prince, pk.feine);
          savedDeck = merged;
          collection[pk.prince] = Math.max(1, Number(collection[pk.prince] || 0));
          collection[pk.feine] = Math.max(1, Number(collection[pk.feine] || 0));
          if (combat.已保存套牌) combat.已保存套牌[deckId] = merged.slice();
          draftDeck = merged.slice();
          if (globalThis.LRMVU && !globalThis.__lrStarterSynced) {
            globalThis.__lrStarterSynced = true;
            globalThis.LRMVU.update(s => {
              s.卡牌收藏 = s.卡牌收藏 || {};
              s.卡牌收藏[pk.prince] = Math.max(1, Number(s.卡牌收藏[pk.prince] || 0));
              s.卡牌收藏[pk.feine] = Math.max(1, Number(s.卡牌收藏[pk.feine] || 0));
              s.已保存套牌 = s.已保存套牌 || {};
              s.已保存套牌.默认套牌 = merged.slice();
              s.初始流派已选 = { prince: pk.prince, feine: pk.feine };
            }).then(() => globalThis.LRMVU.flush()).catch(() => {});
          }
        }
      }
    } catch (_e) {}
    const artBase = String(combat.图床前缀 || 'https://testingcf.jsdelivr.net/gh/yatexy/aldevia-hearth-assets@main/').trim();
    const normBase = artBase ? (artBase.endsWith('/') ? artBase : (artBase + '/')) : '';
    if (!draftDeck) draftDeck = savedDeck.slice();

    const deckCounts = getDeckCounts(draftDeck);
    const total = draftDeck.length;

    // Update page header stats + move art base config neatly to bottom of right page
    text('#lr-deck-coll-stat', `已收集 ${Object.keys(collection).length} / ${CARDS.filter(x => !x.token).length} 种`);
    text('#lr-deck-side-stat', `${deckId} (${total}/30)`);
    const artWrap = el('div', 'lr-deck-btns');
    artWrap.style.marginTop = '10px';
    const artInput = document.createElement('input');
    artInput.type = 'text';
    artInput.value = artBase;
    artInput.placeholder = 'GitHub 原画前缀…';
    artInput.style.cssText = 'flex:1;min-width:130px;padding:4px 7px;border-radius:5px;border:1px solid rgba(138,93,28,.4);background:#fffaf0;color:#2b1d15;font-size:.66rem;';
    const artSave = el('button', 'lr-mini-btn', '保存图床');
    artSave.type = 'button';
    artSave.onclick = async () => {
      if (!globalThis.LRMVU) return;
      const val = artInput.value.trim();
      await globalThis.LRMVU.update(s => { s.图床前缀 = val; });
      await globalThis.LRMVU.flush();
      deckMsg = val ? '已保存 GitHub 原画前缀，牌库与牌局卡面已同步生效！' : '已清空原画前缀。';
      renderDeck(lastState || state);
    };
    artWrap.append(artInput, artSave);

    if (deckMsg) box.append(el('p', 'lr-deck-msg', deckMsg));

    // Prominent Search Bar + Match Count + Reset Filters
    const sRow = el('div', 'lr-search-bar');
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'lr-search-input';
    searchInput.value = searchQuery;
    searchInput.placeholder = '搜索卡名、效果、种族、法术派系、关键词（如 龙 / 火焰 / 嘲讽 / 战吼）…';
    const matchMeta = el('span', 'lr-search-meta', '');
    const clearFilterBtn = el('button', 'lr-mini-btn', '重置筛选');
    clearFilterBtn.type = 'button';
    clearFilterBtn.onclick = () => {
      activeFaction = 'all';
      activeChapter = 'all';
      activeType = 'all';
      activeScope = 'owned';
      activeRarity = 'all';
      activeMana = 'all';
      searchQuery = '';
      renderDeck(lastState || state);
    };
    sRow.append(searchInput, matchMeta, clearFilterBtn);
    box.append(sRow);

    // Row 1: Scope (已收藏 / 已入套牌 / ✦剧情自制) + Type (全类型 / 随从 / 法术 / 武器 / 英雄牌)
    const tRow = el('div', 'lr-filter-row');
    const scopeLabels = { owned: '已收藏', in_deck: '已入套牌', custom: '✦ 剧情自制' };
    Object.entries(scopeLabels).forEach(([key, label]) => {
      const b = el('button', 'lr-filter-btn' + (activeScope === key ? ' is-active' : ''), label);
      b.type = 'button';
      b.onclick = () => { activeScope = key; renderDeck(lastState || state); };
      tRow.append(b);
    });
    const typeLabels = { all: '全类型', minion: '随从', spell: '法术', weapon: '武器', hero: '英雄牌' };
    Object.entries(typeLabels).forEach(([key, label]) => {
      const b = el('button', 'lr-filter-btn' + (activeType === key ? ' is-active' : ''), label);
      b.type = 'button';
      b.onclick = () => { activeType = key; renderDeck(lastState || state); };
      tRow.append(b);
    });
    box.append(tRow);

    // Row 2: Faction + Rarity
    const fRow = el('div', 'lr-filter-row');
    Object.entries(FACTION_LABELS).forEach(([key, label]) => {
      const b = el('button', 'lr-filter-btn' + (activeFaction === key ? ' is-active' : ''), label);
      b.type = 'button';
      b.onclick = () => { activeFaction = key; renderDeck(lastState || state); };
      fRow.append(b);
    });
    const rLabels = { all: '全品质', common: '白', rare: '蓝', epic: '紫', legendary: '金' };
    Object.entries(rLabels).forEach(([key, label]) => {
      const b = el('button', 'lr-filter-btn' + (activeRarity === key ? ' is-active' : ''), label);
      b.type = 'button';
      b.onclick = () => { activeRarity = key; renderDeck(lastState || state); };
      fRow.append(b);
    });
    box.append(fRow);

    // Row 3: Mana Curve Filter
    const mRow = el('div', 'lr-filter-row');
    ['all', '0', '1', '2', '3', '4', '5', '6', '7+'].forEach(mc => {
      const b = el('button', 'lr-filter-btn' + (activeMana === mc ? ' is-active' : ''), mc === 'all' ? '全费' : mc + '费');
      b.type = 'button';
      b.onclick = () => { activeMana = mc; renderDeck(lastState || state); };
      mRow.append(b);
    });
    box.append(mRow);

    // Row 4: 8-Region Archetype Filter
    const chRow = el('div', 'lr-filter-row');
    const chLabels = {
      all: '全地区',
      '1': '1·均衡铺场',
      '2': '2·战吼赌局',
      '3': '3·亡语Buff',
      '4': '4·烈焰快攻',
      '5': '5·暗影法术',
      '6': '6·潮汐跳费',
      '7': '7·奥术法强',
      '8': '8·后期誓约'
    };
    Object.entries(chLabels).forEach(([key, label]) => {
      const b = el('button', 'lr-filter-btn' + (activeChapter === key ? ' is-active' : ''), label);
      b.type = 'button';
      b.onclick = () => { activeChapter = key; renderDeck(lastState || state); };
      chRow.append(b);
    });
    box.append(chRow);

    // Left Page = Visual Card Collection Grid, Right Page = Current 30-Card Deck!
    const leftArea = el('div', '');

    const ownedIds = Object.keys(collection).filter(id => Number(collection[id] || 0) > 0 && CARD_BY_ID[id] && !CARD_BY_ID[id].token);

    function matchSearch(c, q) {
      if (!q) return true;
      const needle = q.toLowerCase();
      const kwStr = (c.keywords || []).map(k => k + ' ' + (KW_CN[k] || '')).join(' ');
      const tribeStr = c.tribe ? (c.tribe + ' ' + (TRIBE_CN[c.tribe] || '')) : '';
      const schoolStr = c.spell_school ? (c.spell_school + ' ' + (SCHOOL_CN[c.spell_school] || '')) : '';
      const hay = [c.name, c.text, c.flavor, tribeStr, schoolStr, kwStr, FACTION_LABELS[c.faction] || ''].join(' ').toLowerCase();
      return hay.includes(needle);
    }

    function renderGridOnly() {
      leftArea.textContent = '';
      const filtered = ownedIds
        .map(id => CARD_BY_ID[id])
        .filter(c => activeScope === 'in_deck' ? (deckCounts[c.id] || 0) > 0 : activeScope === 'custom' ? Boolean(customMap[c.id] || c.is_custom) : true)
        .filter(c => activeType === 'all' || c.type === activeType)
        .filter(c => activeFaction === 'all' || c.faction === activeFaction)
        .filter(c => activeChapter === 'all' || Number(c.chapter || 1) === Number(activeChapter))
        .filter(c => activeRarity === 'all' || c.rarity === activeRarity)
        .filter(c => activeMana === 'all' || (activeMana === '7+' ? c.cost >= 7 : c.cost === Number(activeMana)))
        .filter(c => matchSearch(c, searchQuery))
        .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name, 'zh-CN'));

      matchMeta.textContent = `命中 ${filtered.length} / ${ownedIds.length} 张`;

      if (!filtered.length) {
        leftArea.append(el('p', 'lr-empty', '当前筛选条件下暂无已收藏秘牌；可点击“重置筛选”或击败沿途强敌收入新牌。'));
        return;
      }
      const grid = el('div', 'lr-hs-grid');
      filtered.forEach(c => {
        const maxCopies = c.rarity === 'legendary' ? 1 : 2;
        const owned = Math.min(maxCopies, Number(collection[c.id] || 0));
        const inDeck = deckCounts[c.id] || 0;
        const cardBtn = el('button', `lr-hs-card r-${c.rarity || 'common'}${inDeck > 0 ? ' is-in-deck' : ''}`);
        cardBtn.type = 'button';
        cardBtn.title = `${c.name}：${c.text || ''}${c.flavor ? '\n秘闻：' + c.flavor : ''}\n（点击加入套牌）`;
        cardBtn.onclick = () => {
          if (inDeck < owned && draftDeck.length < 30) {
            draftDeck.push(c.id);
            deckMsg = '';
            renderDeck(lastState || state);
          }
        };

        const artBox = el('div', 'lr-hs-art');
        if (normBase) {
          const img = document.createElement('img');
          img.decoding = 'async';
          const cached = DECK_ART_CACHE.get(c.id);
          if (cached) {
            img.src = cached;
          } else {
            const vq = 'my70v2bf';
            const q = vq && !vq.includes('BUILD_VER') ? ('?v=' + vq) : '';
            const primary = normBase + 'cards/' + c.id + '.webp' + q;
            let h = 2166136261;
            const hk = String(c.id || c.name || 'c');
            for (let i = 0; i < hk.length; i += 1) { h ^= hk.charCodeAt(i); h = Math.imul(h, 16777619); }
            h = h >>> 0;
            const pad2 = n => String(n).padStart(2, '0');
            let fbPath = 'generic/gen_human_' + pad2((h % 20) + 1) + '.webp';
            if (c.type === 'weapon') {
              fbPath = 'generic/gen_wep_' + pad2((h % 30) + 1) + '.webp';
            } else if (c.type === 'spell') {
              const sc = String(c.spell_school || '');
              const spTxt = (c.name || '') + ' ' + (c.text || '');
              const spGrp = sc === 'frost' || /冰|霜|雪|冻/.test(spTxt) ? ['gen_sp_frost', 10]
                : sc === 'holy' || c.faction === 'royal' || c.faction === 'bond' ? ['gen_sp_holy', 12]
                : sc === 'shadow' || /暗|影|虚空|消灭|精控/.test(spTxt) ? ['gen_sp_shadow', 12]
                : sc === 'arcane' || /时空|抽|镜|沉默|赌/.test(spTxt) ? ['gen_sp_arcane', 12]
                : sc === 'nature' || c.faction === 'tide' ? ['gen_sp_nature', 10]
                : ['gen_sp_fire', 14];
              fbPath = 'generic/' + spGrp[0] + '_' + pad2((h % spGrp[1]) + 1) + '.webp';
            } else {
              const trMap = { human: ['gen_human', 20], demon: ['gen_demon', 20], windhorn: ['gen_windhorn', 12], tidefolk: ['gen_tidefolk', 12], slime: ['gen_slime', 10], spore: ['gen_spore', 10], dragon: ['gen_dragon', 12], beast: ['gen_beast', 12], construct: ['gen_construct', 12], undead: ['gen_undead', 10], elemental: ['gen_elemental', 10] };
              const g = trMap[c.tribe] || (c.faction === 'asmodeus' ? ['gen_demon', 20] : c.faction === 'tide' ? ['gen_tidefolk', 12] : ['gen_human', 20]);
              fbPath = 'generic/' + g[0] + '_' + pad2((h % g[1]) + 1) + '.webp';
            }
            const fb = normBase + fbPath + q;
            img.src = primary;
            img.onload = () => { DECK_ART_CACHE.set(c.id, img.src); };
            img.onerror = function () {
              if (!this.dataset.fb && fb) {
                this.dataset.fb = '1';
                DECK_ART_CACHE.set(c.id, fb);
                this.src = fb;
              } else {
                this.style.display = 'none';
              }
            };
          }
          artBox.append(img);
        }
        const bodyWrap = el('div', 'lr-hs-body');
        const foot = el('div', 'lr-hs-foot');
        const statStr = c.type === 'minion' ? `${c.attack}/${c.health}` : c.type === 'weapon' ? `武 ${c.attack}/${c.durability}` : c.type === 'hero' ? `英雄 +${c.armor || 5}甲` : '法术';
        const tagStr = (customMap[c.id] || c.is_custom) ? '✦自制' : (c.tribe && TRIBE_CN[c.tribe] ? TRIBE_CN[c.tribe] : (c.pool === 'universal' ? '通用' : `第${c.chapter || 1}篇`));
        foot.append(el('span', '', statStr), el('span', '', tagStr));
        bodyWrap.append(el('div', 'lr-hs-cname', c.name), el('div', 'lr-hs-ctext', c.text || '基础单位'), foot);
        cardBtn.append(el('span', 'lr-hs-cost', String(c.cost)), el('span', 'lr-hs-own', `${inDeck}/${owned}`), artBox, bodyWrap);
        grid.append(cardBtn);
      });
      leftArea.append(grid);
    }

    searchInput.oninput = () => {
      searchQuery = searchInput.value.trim();
      renderGridOnly();
    };
    renderGridOnly();

    // Right Hearthstone Deck Sidebar
    const side = el('aside', 'lr-hs-sidebar');
    side.append(el('div', 'lr-deck-count', `${deckId}（${total} / 30）`));

    // Live Highlander / Odd / Even badges
    const badges = el('div', 'lr-hs-badges');
    const deckObjs = draftDeck.map(id => CARD_BY_ID[id]).filter(Boolean);
    if (total === 30 && new Set(draftDeck).size === 30) badges.append(el('span', 'lr-hs-badge', '✦ 宇宙套牌就绪'));
    if (total === 30 && deckObjs.every(c => c.cost % 2 === 1)) badges.append(el('span', 'lr-hs-badge', '☾ 奇数巴库就绪'));
    if (total === 30 && deckObjs.every(c => c.cost % 2 === 0)) badges.append(el('span', 'lr-hs-badge', '☀ 偶数格雷就绪'));
    if (badges.childNodes.length) side.append(badges);

    // Mana curve mini-bar chart (0-7+)
    const bins = [0, 0, 0, 0, 0, 0, 0, 0];
    deckObjs.forEach(c => { bins[Math.min(7, Math.max(0, Number(c.cost || 0)))] += 1; });
    const maxBin = Math.max(1, ...bins);
    const curve = el('div', 'lr-curve');
    bins.forEach((cnt, cost) => {
      const col = el('div', 'lr-curve-col');
      const fill = el('div', 'lr-curve-fill');
      fill.style.height = Math.round((cnt / maxBin) * 24) + 'px';
      col.append(fill, el('span', '', cost === 7 ? '7+' : String(cost)));
      curve.append(col);
    });
    side.append(curve);

    const btns = el('div', 'lr-deck-btns');
    const saveBtn = el('button', 'lr-mini-btn is-primary', '保存套牌');
    saveBtn.type = 'button';
    saveBtn.disabled = total !== 30;
    saveBtn.onclick = async () => {
      if (draftDeck.length !== 30) return;
      const nextDeck = draftDeck.slice();
      writeLocalDeck(deckId, nextDeck);
      if (combat) {
        combat.已保存套牌 = combat.已保存套牌 || {};
        combat.已保存套牌[deckId] = nextDeck.slice();
      }
      if (lastState && lastState.战斗系统) {
        lastState.战斗系统.已保存套牌 = lastState.战斗系统.已保存套牌 || {};
        lastState.战斗系统.已保存套牌[deckId] = nextDeck.slice();
      }
      if (globalThis.LRMVU) {
        await globalThis.LRMVU.update(s => {
          s.已保存套牌 = s.已保存套牌 || {};
          s.已保存套牌[deckId] = nextDeck.slice();
          s.当前套牌ID = deckId;
        });
        await globalThis.LRMVU.flush();
        // Also mirror to latest message floor if user edited an earlier floor's status bar
        try {
          const upd = globalThis.LRMVU.api && globalThis.LRMVU.api('updateVariablesWith');
          const getLast = globalThis.LRMVU.api && globalThis.LRMVU.api('getLastMessageId');
          if (upd && getLast) {
            const lastId = getLast();
            if (lastId !== undefined && lastId !== null) {
              await upd(vars => {
                const host = (vars && vars.stat_data && typeof vars.stat_data === 'object') ? vars.stat_data : vars;
                host.战斗系统 = (host.战斗系统 && typeof host.战斗系统 === 'object') ? host.战斗系统 : {};
                host.战斗系统.已保存套牌 = host.战斗系统.已保存套牌 || {};
                host.战斗系统.已保存套牌[deckId] = nextDeck.slice();
                host.战斗系统.当前套牌ID = deckId;
                return vars;
              }, { type: 'message', message_id: lastId });
            }
          }
        } catch (_e) {}
      }
      deckMsg = '已保存最新 30 张出战套牌（已跨楼层同步，下场战斗立即生效）！';
      renderDeck(lastState || state);
    };
    const resetBtn = el('button', 'lr-mini-btn', '还原');
    resetBtn.type = 'button';
    resetBtn.onclick = () => { draftDeck = savedDeck.slice(); deckMsg = '已还原。'; renderDeck(lastState || state); };
    const clearBtn = el('button', 'lr-mini-btn', '清空');
    clearBtn.type = 'button';
    clearBtn.onclick = () => { draftDeck = []; deckMsg = '已清空，请点击左侧卡面重新编组30张。'; renderDeck(lastState || state); };
    btns.append(saveBtn, resetBtn, clearBtn);
    side.append(btns);

    // Compact vertical deck strips (click to remove 1 copy!)
    const strips = el('div', 'lr-hs-strips');
    const uniqueInDeck = Object.keys(deckCounts)
      .map(id => CARD_BY_ID[id])
      .filter(Boolean)
      .sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name, 'zh-CN'));
    uniqueInDeck.forEach(c => {
      const strip = el('button', 'lr-hs-strip');
      strip.type = 'button';
      strip.title = '点击移出一张';
      strip.onclick = () => {
        const idx = draftDeck.indexOf(c.id);
        if (idx >= 0) draftDeck.splice(idx, 1);
        deckMsg = '';
        renderDeck(lastState || state);
      };
      strip.append(
        el('span', 'lr-hs-strip-cost', String(c.cost)),
        el('span', 'lr-hs-strip-name', c.name),
        el('span', 'lr-hs-strip-cnt', c.rarity === 'legendary' ? '★' : (deckCounts[c.id] > 1 ? '×2' : '×1'))
      );
      strips.append(strip);
    });
    side.append(strips, artWrap);
    box.append(leftArea);
    rightHost.append(side);
  }

  function leisureText(pressure){
    return pressure === '从容' ? '行程从容 · 可细逛市井' : pressure === '吃紧' ? '行程略紧 · 宜小憩整备' : pressure === '危急' ? '时限迫近 · 须兼程赴约' : '星盘静候推演';
  }

  function applyAtmosphereArt(combat){
    const raw = String((combat && combat.图床前缀) || 'https://testingcf.jsdelivr.net/gh/yatexy/aldevia-hearth-assets@main/').trim();
    const base = raw ? (raw.endsWith('/') ? raw : (raw + '/')) : '';
    if (!base) return;
    const desk = $one('#lr-root');
    if (desk && !desk.dataset.bgSet) {
      desk.dataset.bgSet = '1';
      desk.style.backgroundImage = `radial-gradient(ellipse at 50% 48%,rgba(26,14,12,.38),rgba(10,6,6,.82)),url('${base}ui/book_tabletop_bg.webp')`;
    }
    const crest = $one('#lr-book-crest');
    if (crest && !crest.getAttribute('src')) {
      crest.src = base + 'ui/book_emblem_header.webp';
    }
    const img = $one('#lr-feine-img');
    if (img && !img.getAttribute('src')) {
      img.src = base + 'ui/feine_status_portrait.webp';
    }
  }

  function refresh(preferred){
    try {
      const state = readState(preferred);
      if (!state) throw new Error('星盘仍在等待本楼层同步旅程手札；稍候片刻即可亮起');
      lastState = state;
      const journey = state.旅程 || {}, rel = state.关系 || {}, peace = state.和平 || {}, event = state.事件 || {}, combat = state.战斗系统 || {};
      applyAtmosphereArt(combat);
      const count = entries(journey.已完成地点).length;
      const currentIndex = LOCATIONS.findIndex(x => x.id === journey.当前地点ID);
      const nextLoc = LOCATIONS[currentIndex < 0 ? 0 : (currentIndex + 1) % LOCATIONS.length];
      const nextName = currentIndex === LOCATIONS.length - 1 ? '黎痕城（百日返程）' : nextLoc.name;
      const day = Math.max(1, Math.min(100, Number(journey.日期) || 1));
      const remaining = Math.max(0, 100 - day);
      const threat = event.威胁层级 || '无';
      const stage = rel.关系阶段 || '敌对未婚夫妻';

      text('#lr-day-num', day);
      text('#lr-countdown', remaining === 0 ? '婚钟今朝已鸣' : '婚钟尚余 ' + remaining + ' 日');
      text('#lr-time-slot', (journey.时段 || '早晨') + ' · ' + (journey.时间模式 || '行旅'));
      text('#lr-location', journey.当前地点 || '黎痕城');
      text('#lr-chapter-tag', '第' + ['一','二','三','四','五','六','七','八'][Math.max(0, Math.min(7, (Number(journey.篇章) || 1) - 1))] + '篇 · ' + (journey.时代 || '现代'));
      text('#lr-next', nextName);
      text('#lr-progress', count + '/72');
      text('#lr-pressure', journey.行程压力 || '从容');
      text('#lr-leisure', leisureText(journey.行程压力));
      text('#lr-stage-pill', stage);
      text('#lr-bond', BOND_VERSES[stage] || '剑锋未收，静候下一段同路光景。');
      text('#lr-power-rank', POWER_RANK[stage] || POWER_RANK['敌对未婚夫妻']);
      text('#lr-peace', peace.阶段 || '脆弱停战');
      text('#lr-event', event.状态 === '无' ? '沿途风平浪静' : (event.名称 || '未命名') + ' · ' + (event.阶段 || event.状态 || ''));
      text('#lr-threat', threat === '无' ? '剑在鞘中' : threat);
      const threatNode = $one('#lr-threat');
      if (threatNode) threatNode.className = threat === '灾厄' ? 'lr-threat-danger' : (threat === '英杰' ? 'lr-threat-hot' : '');

      const stats = combat.统计 || {};
      text('#lr-combat-stat', `${Number(stats.胜利 || 0)}胜 ${Number(stats.失败 || 0)}败`);

      const arc = $one('#lr-dial-arc');
      if (arc) {
        const circ = 131.95;
        arc.style.strokeDashoffset = String(Math.max(0, circ * (1 - day / 100)));
      }
      const bar = $one('#lr-progressbar');
      if (bar) bar.style.width = Math.max(0, Math.min(100, count / 72 * 100)) + '%';

      renderParty(state.队伍 && state.队伍.状态);
      renderRoute(state);
      renderChronicle(state);
      renderDeck(state);
      renderBag(state);
      renderClues(state);
      if (map3dCtx) map3dCtx.syncState(state);
      $one('#lr-error').hidden = true;
      return true;
    } catch (error) {
      applyAtmosphereArt(null);
      text('#lr-pressure', '星盘待启');
      const box = $one('#lr-error');
      if (box) {
        box.hidden = false;
        box.textContent = '手札同步中：' + (error && error.message ? error.message : String(error));
      }
      return false;
    }
  }

  async function waitForMvu(timeoutMs){
    if (typeof Mvu !== 'undefined' && Mvu) return true;
    if (typeof waitGlobalInitialized !== 'function') return false;
    let timer;
    try {
      return await Promise.race([
        Promise.resolve(waitGlobalInitialized('Mvu')).then(() => true),
        new Promise(resolve => { timer = setTimeout(() => resolve(false), timeoutMs); })
      ]);
    } catch (_e) {
      return false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // === 3D RTS CONTINENT SANDBOX MAP (Three.js + Draco GLB, Lazy-Loaded) ===
  const MAP_COORDS = {
    L001:[4,10,11,1], L002:[-12,15,5,2], L003:[-24,20,6,2], L004:[-38,38,6,2], L005:[-50,32,7,2],
    L006:[-42,4,6,1], L007:[-28,-4,5,2], L008:[-20,-18,5,2], L009:[-4,-22,5,2],
    L010:[-58,14,13,1], L011:[-132,-8,7,1], L012:[-86,58,24,1], L013:[-68,46,15,2], L014:[-116,38,18,1],
    L015:[-96,-4,14,1], L016:[-84,-18,7,1], L017:[-108,-16,6,2], L018:[-100,-28,6,2],
    L019:[-72,-32,7,2], L020:[-62,-34,8,1], L021:[-76,-42,6,2], L022:[-88,-42,6,2], L023:[-82,-52,7,2],
    L024:[-64,-48,7,2], L025:[-44,-52,7,2], L026:[-28,-40,5,2], L027:[-36,-32,6,2],
    L028:[68,-14,24,1], L029:[122,-24,33,1], L030:[94,-24,12,2], L031:[84,-34,8,2], L032:[56,-34,7,2],
    L033:[104,-8,14,2], L034:[54,4,10,2], L035:[44,12,10,2], L036:[70,22,18,1],
    L037:[94,46,28,1], L038:[82,42,18,2], L039:[112,30,12,1], L040:[132,18,8,1], L041:[106,12,12,2],
    L042:[78,56,16,2], L043:[58,50,14,2], L044:[114,44,15,2], L045:[88,30,15,2],
    L046:[44,-54,7,2], L047:[58,-68,9,1], L048:[24,-68,5,2], L049:[40,-78,7,2], L050:[74,-52,9,2],
    L051:[32,-38,7,2], L052:[50,-48,7,2], L053:[28,-46,7,2], L054:[26,-56,8,1],
    L055:[4,-64,17,1], L056:[4,-58,16,2], L057:[-6,-64,8,2], L058:[12,-64,8,2], L059:[4,-74,6,2],
    L060:[-2,-56,7,2], L061:[10,-56,7,2], L062:[4,-64,19,2], L063:[4,-50,7,2],
    L064:[2,-40,6,2], L065:[-50,-78,16,1], L066:[-64,-68,8,2], L067:[-78,-70,10,1], L068:[48,-84,12,2],
    L069:[-22,-88,8,1], L070:[-8,-34,7,2], L071:[4,-26,7,2], L072:[2,-28,15,1]
  };

  let map3dCtx = null;

  async function initMap3D() {
    const host = $one('#lr-map3d');
    if (!host) return;
    if (map3dCtx) {
      map3dCtx.syncState(lastState);
      map3dCtx.resize();
      return;
    }
    host.textContent = '';
    const wrap = el('div', 'lr-map3d-wrap');
    const canvas = document.createElement('canvas');
    canvas.className = 'lr-map3d-canvas';
    const bootBox = el('div', 'lr-map3d-boot', '正在加载阿尔德维亚 3D 大陆沙盘（约 2.1 MB）……');

    const bar = el('div', 'lr-map3d-bar');
    const btns = el('div', 'lr-map3d-btns');
    const btnLocate = el('button', 'lr-map3d-btn is-hi', '🎯 定位当前');
    const btnOverview = el('button', 'lr-map3d-btn', '🌍 全大陆');
    const btnLabels = el('button', 'lr-map3d-btn', '🏷 地名：要地');
    const btnTall = el('button', 'lr-map3d-btn', '⛶ 放大视口');
    [btnLocate, btnOverview, btnLabels, btnTall].forEach(b => { b.type = 'button'; btns.append(b); });
    const statusPill = el('span', 'lr-map3d-status', '载入中…');
    bar.append(btns, statusPill);

    const infoCard = el('div', 'lr-map3d-info');
    infoCard.hidden = true;
    const hint = el('div', 'lr-map3d-hint', '左键旋转 · 滚轮缩放 · 右键平移 · 点击悬浮地名聚焦');

    wrap.append(canvas, bar, infoCard, hint, bootBox);
    host.append(wrap);

    let labelMode = 'major';
    let currentLocId = (lastState && lastState.旅程 && lastState.旅程.当前地点ID) || 'L001';

    try {
      const cdnBase = 'https://fastly.jsdelivr.net/npm/three@0.170.0';
      const [THREE, { OrbitControls }, { GLTFLoader }, { DRACOLoader }] = await Promise.all([
        import(cdnBase + '/+esm'),
        import(cdnBase + '/examples/jsm/controls/OrbitControls.js/+esm'),
        import(cdnBase + '/examples/jsm/loaders/GLTFLoader.js/+esm'),
        import(cdnBase + '/examples/jsm/loaders/DRACOLoader.js/+esm')
      ]);

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0c1420);
      scene.fog = new THREE.FogExp2(0x0c1420, 0.00085);

      const camera = new THREE.PerspectiveCamera(40, Math.max(1, wrap.clientWidth) / Math.max(1, wrap.clientHeight), 0.8, 1600);
      camera.position.set(0, 185, 228);

      const controls = new OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 12;
      controls.maxDistance = 420;
      controls.maxPolarAngle = Math.PI * 0.47;
      controls.minPolarAngle = 0.12;
      controls.target.set(0, 4, 6);
      controls.update();

      const hemi = new THREE.HemisphereLight(0xa4c8f0, 0x2a242c, 0.82);
      scene.add(hemi);
      const sun = new THREE.DirectionalLight(0xffe9c4, 2.55);
      sun.position.set(145, 190, 125);
      scene.add(sun);
      const rim = new THREE.DirectionalLight(0x78b0ff, 0.65);
      rim.position.set(-145, 110, -120);
      scene.add(rim);

      const beaconGroup = new THREE.Group();
      const pillarGeo = new THREE.CylinderGeometry(0.45, 1.35, 26, 12, 1, true);
      const pillarMat = new THREE.MeshBasicMaterial({ color: 0xffd260, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.y = 13;
      const ringGeo = new THREE.RingGeometry(2.6, 4.2, 24);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4664, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI * 0.5;
      ring.position.y = 0.8;
      const orbGeo = new THREE.OctahedronGeometry(2.1, 0);
      const orbMat = new THREE.MeshStandardMaterial({ color: 0xffe078, emissive: 0xff5a42, emissiveIntensity: 1.4, roughness: 0.25, metalness: 0.6 });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.y = 14;
      beaconGroup.add(pillar, ring, orb);
      scene.add(beaconGroup);

      const locToVec = id => {
        const c = MAP_COORDS[id] || [4, 10, 10, 1];
        return new THREE.Vector3(c[0], c[2], -c[1]);
      };

      let flyAnim = null;
      function flyTo(vec, dist) {
        const startTarget = controls.target.clone();
        const startPos = camera.position.clone();
        const dir = new THREE.Vector3(0.08, 0.78, 0.92).normalize();
        const endPos = vec.clone().addScaledVector(dir, dist || 82);
        flyAnim = { startTarget, endTarget: vec.clone(), startPos, endPos, t: 0 };
      }

      // True 3D Spatial Floating Sprite Labels (Perspective Scaling + Depth-Tested Mountain Occlusion + Vertical Stems)
      const labelGroup = new THREE.Group();
      scene.add(labelGroup);
      const spriteList = [];
      const pinItems = [];

      function makeLabelTexture(textStr, kind) {
        const c = document.createElement('canvas');
        c.width = 384;
        c.height = 96;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const fontSize = kind === 'current' ? 42 : (kind === 'wonder' ? 36 : 30);
        ctx.font = `800 ${fontSize}px "Noto Serif SC","Source Han Serif SC","Microsoft YaHei",serif`;
        // Crisp dark outline halo so pure floating text reads cleanly against snow, lava & sky!
        ctx.lineJoin = 'round';
        ctx.lineWidth = kind === 'current' ? 11 : 9;
        ctx.strokeStyle = kind === 'current' ? 'rgba(68,10,24,0.95)' : 'rgba(8,10,18,0.92)';
        ctx.strokeText(textStr, c.width / 2, c.height / 2);
        ctx.shadowColor = kind === 'current' ? 'rgba(255,196,88,0.85)' : (kind === 'wonder' ? 'rgba(255,212,118,0.55)' : 'rgba(0,0,0,0.65)');
        ctx.shadowBlur = kind === 'current' ? 14 : 8;
        ctx.fillStyle = kind === 'current' ? '#ffe896' : (kind === 'done' ? '#9bf5c8' : (kind === 'wonder' ? '#ffdfa0' : '#f4efe6'));
        ctx.fillText(textStr, c.width / 2, c.height / 2);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        return tex;
      }

      LOCATIONS.forEach(loc => {
        const coord = MAP_COORDS[loc.id];
        if (!coord) return;
        const basePos = locToVec(loc.id);
        const isWonder = coord[3] === 1;
        const stemH = isWonder ? 9.5 : 6.2;

        // Thin luminous 3D pin stem rising vertically from the landmark rooftop
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          basePos.clone(),
          new THREE.Vector3(basePos.x, basePos.y + stemH, basePos.z)
        ]);
        const lineMat = new THREE.LineBasicMaterial({
          color: isWonder ? 0xf5c868 : 0xcbd8e6,
          transparent: true,
          opacity: isWonder ? 0.72 : 0.48,
          depthTest: true
        });
        const stem = new THREE.Line(lineGeo, lineMat);

        const initKind = isWonder ? 'wonder' : 'minor';
        const spMat = new THREE.SpriteMaterial({
          map: makeLabelTexture(loc.name, initKind),
          transparent: true,
          depthTest: true,
          depthWrite: false,
          sizeAttenuation: true
        });
        const sprite = new THREE.Sprite(spMat);
        sprite.position.set(basePos.x, basePos.y + stemH + 2.2, basePos.z);
        const baseScaleX = isWonder ? 21 : 15;
        const baseScaleY = baseScaleX * 0.25;
        sprite.scale.set(baseScaleX, baseScaleY, 1);
        sprite.userData = { loc, basePos };

        labelGroup.add(stem, sprite);
        spriteList.push(sprite);
        pinItems.push({ loc, coord, pos: basePos, stem, sprite, spMat, kind: initKind, baseScaleX, baseScaleY });
      });

      function showLocInfo(loc) {
        const doneMap = (lastState && lastState.旅程 && lastState.旅程.已完成地点) || {};
        const verses = (lastState && lastState.记忆 && lastState.记忆.酒馆诗篇) || {};
        const doneObj = doneMap[loc.id];
        infoCard.hidden = false;
        infoCard.textContent = '';
        infoCard.append(
          el('strong', '', `${loc.id} · ${loc.name}${loc.id === currentLocId ? '（📍当前所在）' : ''}`),
          el('small', '', CHAPTER_NAMES[loc.chapter - 1] || ''),
          el('div', '', doneObj ? `状态：已成诗「${verses[loc.id] || doneObj.结论 || '已记录'}」` : (loc.id === currentLocId ? '状态：◆ 正在此地驻足探索' : '状态：尚未抵达'))
        );
      }

      // Raycaster click-to-fly on 3D Spatial Sprite Labels
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let downX = 0, downY = 0;
      canvas.addEventListener('pointerdown', ev => { downX = ev.clientX; downY = ev.clientY; });
      canvas.addEventListener('pointerup', ev => {
        if (Math.hypot(ev.clientX - downX, ev.clientY - downY) > 6) return;
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const visibleSprites = spriteList.filter(s => s.visible);
        const hits = raycaster.intersectObjects(visibleSprites, false);
        if (hits.length) {
          const ud = hits[0].object.userData;
          if (ud && ud.loc) {
            flyTo(ud.basePos, 66);
            showLocInfo(ud.loc);
          }
        }
      });

      function syncState(st) {
        const journey = (st && st.旅程) || {};
        currentLocId = journey.当前地点ID || 'L001';
        const doneMap = journey.已完成地点 || {};
        const curVec = locToVec(currentLocId);
        beaconGroup.position.copy(curVec);
        const curObj = LOCATIONS.find(x => x.id === currentLocId);
        statusPill.textContent = `📍 ${currentLocId} · ${curObj ? curObj.name : '黎痕城'}（${Object.keys(doneMap).length}/72）`;
        pinItems.forEach(item => {
          const isCur = item.loc.id === currentLocId;
          const isDone = Boolean(doneMap[item.loc.id]);
          const nextKind = isCur ? 'current' : (isDone ? 'done' : (item.coord[3] === 1 ? 'wonder' : 'minor'));
          if (item.kind !== nextKind) {
            item.kind = nextKind;
            const txt = isCur ? ('📍 ' + item.loc.name) : (isDone ? ('✓ ' + item.loc.name) : item.loc.name);
            if (item.spMat.map) item.spMat.map.dispose();
            item.spMat.map = makeLabelTexture(txt, nextKind);
            item.spMat.needsUpdate = true;
            const sx = isCur ? 25 : item.baseScaleX;
            item.sprite.scale.set(sx, sx * 0.25, 1);
            item.sprite.position.y = item.pos.y + (isCur ? 19.5 : (item.coord[3] === 1 ? 11.7 : 8.4));
          }
        });
      }

      syncState(lastState);

      const rawBase = String((lastState && lastState.战斗系统 && lastState.战斗系统.图床前缀) || 'https://testingcf.jsdelivr.net/gh/yatexy/aldevia-hearth-assets@main/').trim();
      const base = rawBase.endsWith('/') ? rawBase : (rawBase + '/');
      const vq = '/*__BUILD_VER__*/';
      const q = vq && !vq.includes('BUILD_VER') ? ('?v=' + vq) : '';
      const glbUrl = base + 'maps/aldevia_rts_v3.glb' + q;

      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath(cdnBase + '/examples/jsm/libs/draco/gltf/');
      loader.setDRACOLoader(draco);

      loader.load(
        glbUrl,
        gltf => {
          scene.add(gltf.scene);
          bootBox.remove();
          flyTo(locToVec(currentLocId), 115);
        },
        xhr => {
          if (xhr && xhr.total) {
            bootBox.textContent = `正在加载阿尔德维亚 3D 沙盘 ${Math.min(100, Math.round((xhr.loaded / xhr.total) * 100))}%……`;
          }
        },
        err => {
          bootBox.textContent = '3D 地图模型加载失败，请检查网络或刷新重试：' + String(err && err.message ? err.message : err);
        }
      );

      btnLocate.onclick = () => flyTo(locToVec(currentLocId), 78);
      btnOverview.onclick = () => {
        flyAnim = {
          startTarget: controls.target.clone(), endTarget: new THREE.Vector3(0, 4, 6),
          startPos: camera.position.clone(), endPos: new THREE.Vector3(0, 195, 240), t: 0
        };
      };
      btnLabels.onclick = () => {
        labelMode = labelMode === 'major' ? 'all' : labelMode === 'all' ? 'off' : 'major';
        btnLabels.textContent = labelMode === 'all' ? '🏷 地名：全部72站' : labelMode === 'off' ? '🏷 地名：已隐藏' : '🏷 地名：要地';
      };
      btnTall.onclick = () => {
        wrap.classList.toggle('is-tall');
        btnTall.textContent = wrap.classList.contains('is-tall') ? '🗗 恢复大小' : '⛶ 放大视口';
        resize();
      };

      function resize() {
        const w = Math.max(1, wrap.clientWidth);
        const h = Math.max(1, wrap.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
      resize();
      window.addEventListener('resize', resize);

      const proj = new THREE.Vector3();
      let animId = 0;
      let tClock = 0;
      function tick() {
        animId = requestAnimationFrame(tick);
        if (wrap.offsetParent === null) return;
        tClock += 0.035;
        orb.rotation.y += 0.03;
        orb.position.y = 14 + Math.sin(tClock * 1.4) * 1.6;
        const pulse = 1 + 0.35 * Math.sin(tClock * 2.2);
        ring.scale.set(pulse, pulse, 1);
        ringMat.opacity = 0.55 + 0.35 * Math.cos(tClock * 2.2);

        if (flyAnim) {
          flyAnim.t = Math.min(1, flyAnim.t + 0.045);
          const e = 1 - Math.pow(1 - flyAnim.t, 3);
          controls.target.lerpVectors(flyAnim.startTarget, flyAnim.endTarget, e);
          camera.position.lerpVectors(flyAnim.startPos, flyAnim.endPos, e);
          if (flyAnim.t >= 1) flyAnim = null;
        }
        const camDist = camera.position.distanceTo(controls.target);
        for (let i = 0; i < pinItems.length; i += 1) {
          const item = pinItems[i];
          const isCur = item.loc.id === currentLocId;
          const show = isCur || (labelMode === 'all') || (labelMode === 'major' && (item.coord[3] === 1 || camDist < 135));
          item.sprite.visible = show;
          item.stem.visible = show && !isCur;
        }
        controls.update();
        renderer.render(scene, camera);
      }
      tick();

      map3dCtx = {
        syncState,
        resize,
        dispose() {
          cancelAnimationFrame(animId);
          window.removeEventListener('resize', resize);
          controls.dispose();
          renderer.dispose();
        }
      };
    } catch (err) {
      bootBox.textContent = '3D 引擎初始化失败：' + String(err && err.message ? err.message : err);
    }
  }

  // === 6-SPREAD OPEN BOOK PAGE-TURN CONTROLLER ===
  const SPREAD_TITLES = ['卷首纪要', '旅伴与酒馆诗篇', '誓约牌库与构筑', '七十二站巡礼录', '阿尔德维亚 3D 沙盘', '随身行囊与开放线索'];
  let activeSpread = 0;

  function goSpread(nextIdx) {
    const idx = Math.max(0, Math.min(SPREAD_TITLES.length - 1, Number(nextIdx) || 0));
    const dirCls = idx >= activeSpread ? 'lr-flip-next' : 'lr-flip-prev';
    activeSpread = idx;
    document.querySelectorAll('.lr-ribbon[data-page]').forEach(btn => {
      btn.setAttribute('aria-selected', String(Number(btn.getAttribute('data-page')) === idx));
    });
    document.querySelectorAll('.lr-spread[data-spread]').forEach(sec => {
      const isTarget = Number(sec.getAttribute('data-spread')) === idx;
      sec.hidden = !isTarget;
      sec.classList.remove('lr-flip-next', 'lr-flip-prev');
      if (isTarget) {
        void sec.offsetWidth;
        sec.classList.add(dirCls);
      }
    });
    const prevBtn = $one('#lr-prev-page');
    const nextBtn = $one('#lr-next-page');
    const ind = $one('#lr-page-indicator');
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === SPREAD_TITLES.length - 1;
    if (ind) ind.textContent = `第 ${idx + 1} / ${SPREAD_TITLES.length} 跨页 · ${SPREAD_TITLES[idx]}`;
    if (idx === 4) {
      requestAnimationFrame(() => initMap3D());
    }
  }

  document.addEventListener('click', event => {
    const rib = event.target.closest && event.target.closest('[data-page]');
    if (rib) { goSpread(Number(rib.getAttribute('data-page'))); return; }
    const jmp = event.target.closest && event.target.closest('[data-jump]');
    if (jmp) { goSpread(Number(jmp.getAttribute('data-jump'))); return; }
    if (event.target.closest && event.target.closest('#lr-prev-page')) { goSpread(activeSpread - 1); return; }
    if (event.target.closest && event.target.closest('#lr-next-page')) { goSpread(activeSpread + 1); return; }
  });
  goSpread(0);

  const disposers = [];
  let retryTimer = null;
  text('#lr-pressure', '点亮灯火');
  refresh();
  const ready = await waitForMvu(5000);
  refresh();
  if (ready && typeof eventOn === 'function' && typeof Mvu !== 'undefined' && Mvu && Mvu.events) {
    ['VARIABLE_INITIALIZED', 'VARIABLE_UPDATE_ENDED'].forEach(key => {
      const eventName = Mvu.events[key];
      if (eventName) {
        const handle = eventOn(eventName, variables => {
          draftDeck = null;
          requestAnimationFrame(() => refresh(variables));
        });
        if (handle) disposers.push(handle);
      }
    });
  }
  let retries = 0;
  if (!readState()) {
    retryTimer = setInterval(() => {
      retries += 1;
      if (refresh() || retries >= 12) {
        clearInterval(retryTimer);
        retryTimer = null;
      }
    }, 750);
  }
  window.addEventListener('pagehide', () => {
    if (retryTimer) clearInterval(retryTimer);
    if (map3dCtx && map3dCtx.dispose) map3dCtx.dispose();
    disposers.forEach(d => { if (d && typeof d.stop === 'function') d.stop(); });
  }, { once: true });
})();