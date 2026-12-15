(function(){
"use strict";
var P = window.PROJECTS, CATS = window.CATS;
var $ = function(s, r){ return (r||document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function img(n){ return "../img/" + n + ".webp"; }
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------ hero reel */
var reel = $("#reel"), reelIdx = 0, reelPick = ["lost-blue", "you-cant-see-it", "knowing-house", "go-deeper"].map(function(id){ return P.filter(function(p){ return p.id === id; })[0]; });
reel.innerHTML = reelPick.map(function(p, i){ return '<img src="' + img(p.img) + '" alt="" class="' + (i ? "" : "on") + '" style="object-position:' + (p.reelFit || p.fit || "50% 50%") + '">'; }).join("") +
  '<span class="cap"><b></b><span></span></span>';
function setReel(i){
  reelIdx = i;
  $$("img", reel).forEach(function(im, j){ im.classList.toggle("on", j === i); });
  $(".cap b", reel).textContent = reelPick[i].title;
  $(".cap span", reel).textContent = reelPick[i].client;
}
setReel(0);
if (!reduce) setInterval(function(){ setReel((reelIdx + 1) % reelPick.length); }, 4200);
reel.addEventListener("click", function(){ openCase(reelPick[reelIdx].id); });

/* ------------------------------------------------ work grid + filter */
var chips = $("#chips"), grid = $("#grid"), cur = "all";
function counts(k){ return k === "all" ? P.length : P.filter(function(p){ return p.cats.indexOf(k) > -1; }).length; }
chips.innerHTML = CATS.map(function(c){ return '<button class="chip" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === "all") + '">' + c[1] + '<small>' + counts(c[0]) + '</small></button>'; }).join("");
function art(p){
  if (p.art === "audible") {
    var bars = ""; for (var i = 0; i < 44; i++) { var h = (i > 28 && i < 33) ? 3 : 8 + Math.abs(Math.sin(i * 1.7) * 38) * (i < 28 ? 1 : .5); bars += '<rect x="' + (i * 14) + '" y="' + (27 - h / 2) + '" width="8" height="' + h + '" rx="4" fill="#1A1405"/>'; }
    return '<div class="art-audible"><svg viewBox="0 0 616 54" preserveAspectRatio="none" aria-hidden="true">' + bars + '</svg><b>Don\'t come home</b></div>';
  }
  return '<img src="' + img(p.img) + '" alt="" loading="lazy" style="object-position:' + (p.fit || "50% 50%") + '">';
}
grid.innerHTML = P.map(function(p){
  return '<button class="card" data-id="' + p.id + '" data-cats="' + p.cats.join(" ") + '" style="--c:' + p.acc + '">' +
    '<div class="ph">' + art(p) + '<span class="bar"></span></div>' +
    '<div class="info"><span class="cl">' + esc(p.client) + '</span><h3>' + esc(p.title) + '</h3><p class="ln">' + esc(p.line) + '</p>' +
    '<div class="tg">' + p.tags.map(function(t){ return "<span>" + esc(t) + "</span>"; }).join("") + '</div></div></button>';
}).join("");
function applyFilter(k){
  cur = k; var n = 0;
  $$(".card", grid).forEach(function(c, i){
    var show = k === "all" || c.dataset.cats.split(" ").indexOf(k) > -1;
    c.hidden = !show; c.classList.remove("in");
    if (show) { n++; void c.offsetWidth; c.style.animationDelay = (n * 60) + "ms"; c.classList.add("in"); }
  });
  $$(".chip", chips).forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.cat === k); });
  var label = CATS.filter(function(c){ return c[0] === k; })[0][1];
  $("#count").textContent = n + (n === 1 ? " project" : " projects") + (k === "all" ? "" : " in " + label.toLowerCase());
}
applyFilter("all");
chips.addEventListener("click", function(e){ var b = e.target.closest(".chip"); if (b) applyFilter(b.dataset.cat); });
grid.addEventListener("click", function(e){ var c = e.target.closest(".card"); if (c) openCase(c.dataset.id); });

/* ------------------------------------------------ case studies */
var caseEl = $("#case"), inner = $("#case-inner"), curProj = null, REG = {}, uid = 0, audioEl = null, raf = 0;
function lum(hex){ var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }

function figure(src, cap, cls){
  return '<figure class="fig ' + (cls || "") + '"><button data-lb="' + src + '" data-cap="' + esc(cap || "") + '" aria-label="Enlarge image"><img src="' + img(src) + '" alt="' + esc(cap || "") + '" loading="lazy"></button>' + (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
}
function stepper(b, id, kind){
  REG[id] = b.items;
  var ph = b.phone ? " phone" : "";
  return '<div class="stepper' + ph + '" data-st="' + id + '"><div class="st-stage" tabindex="0" role="group" aria-label="Use arrow keys to step"><img alt=""></div>' +
    '<div class="st-side"><span class="st-count"></span><h3 class="st-title"></h3><p class="st-text"></p><p class="st-sub" hidden></p>' +
    '<div class="st-ctl"><button class="ibtn st-prev" aria-label="Previous">Prev</button><input type="range" min="0" max="' + (b.items.length - 1) + '" value="0" aria-label="Step"><button class="ibtn st-next" aria-label="Next">Next</button></div></div></div>';
}
function setStep(el, i){
  var items = REG[el.dataset.st], it = items[Math.max(0, Math.min(items.length - 1, i))];
  i = Math.max(0, Math.min(items.length - 1, i)); el.dataset.i = i;
  var im = $(".st-stage img", el); im.style.opacity = .0; im.src = img(it.img); im.alt = it.title;
  im.onload = function(){ im.style.opacity = 1; };
  $(".st-stage", el).dataset.lb = it.img; $(".st-stage", el).dataset.cap = it.title + ". " + (it.text || "");
  $(".st-count", el).textContent = (i + 1) + " of " + items.length;
  $(".st-title", el).textContent = it.title; $(".st-text", el).textContent = it.text || "";
  var sub = $(".st-sub", el); sub.hidden = !it.sub; sub.textContent = it.sub || "";
  $("input", el).value = i;
}
function block(b, p){
  switch (b.t) {
    case "lead": return '<p class="lead">' + esc(b.text) + "</p>";
    case "facts": return '<div class="facts">' + b.items.map(function(f){ return "<div><h4>" + esc(f[0]) + "</h4><p>" + esc(f[1]) + "</p></div>"; }).join("") + "</div>";
    case "h": return '<div class="sh"><h3>' + esc(b.text) + "</h3>" + (b.sub ? "<p>" + esc(b.sub) + "</p>" : "") + "</div>";
    case "p": return '<p class="para">' + esc(b.text) + "</p>";
    case "fig": return figure(b.img, b.cap, b.narrow ? "narrow" : "");
    case "grid": return '<div class="gal c' + b.cols + (b.tall ? " tall" : "") + (b.feat ? " feat" : "") + '">' + b.imgs.map(function(g){
        return '<figure class="gimg"><button data-lb="' + g[0] + '" data-cap="' + esc(g[1]) + '" aria-label="Enlarge image"><img src="' + img(g[0]) + '" alt="' + esc(g[1]) + '" loading="lazy"></button><figcaption>' + esc(g[1]) + "</figcaption></figure>"; }).join("") + "</div>";
    case "stats": return '<div class="stats">' + b.items.map(function(s){ return "<div><b>" + esc(s[0]) + "</b><span>" + esc(s[1]) + "</span></div>"; }).join("") + "</div>" + (b.src ? '<p class="src">' + esc(b.src) + "</p>" : "");
    case "rationale": return '<div class="rat">' + b.items.map(function(s){ return "<div><h4>" + esc(s[0]) + "</h4><p>" + esc(s[1]) + "</p></div>"; }).join("") + "</div>";
    case "quote": return '<div class="quote">' + esc(b.text) + "<small>" + esc(b.by) + "</small></div>";
    case "stepper": return stepper(b, "s" + (++uid));
    case "storyboard": return stepper({ items: p.frames.map(function(f, i){ return { img: "sb-" + ("0" + (i + 1)).slice(-2), title: f[0], text: f[1], sub: f[2] }; }) }, "s" + (++uid));
    case "accordion": return "<div>" + b.items.map(function(a, i){ return '<details class="acc"' + (i === 0 ? " open" : "") + "><summary>" + esc(a[0]) + "</summary><p>" + esc(a[1]) + "</p></details>"; }).join("") + "</div>";
    case "compare": return '<div class="cmp" style="--p:50%"><img src="' + img(b.before) + '" alt="' + esc(b.beforeLabel) + '"><div class="after"><img src="' + img(b.after) + '" alt="' + esc(b.afterLabel) + '"></div><span class="lab la">' + esc(b.beforeLabel) + '</span><span class="lab lb2">' + esc(b.afterLabel) + '</span><div class="hd"></div><input type="range" min="0" max="100" value="50" aria-label="Compare the first and revised billboard"></div>';
    case "videopair": return '<div class="vpair"><figure class="fig"><div class="vid"><video controls preload="metadata" poster="' + b.wposter + '" src="' + b.wide + '"></video></div><figcaption>' + esc(b.wcap) + '</figcaption></figure><figure class="fig"><div class="vid"><video controls preload="metadata" src="' + b.tall + '#t=0.5"></video></div><figcaption>' + esc(b.tcap) + '</figcaption></figure></div>';
    case "video": return '<figure class="fig"><div class="vid"><video controls preload="metadata" poster="' + b.poster + '" src="' + b.src + '"></video></div>' + (b.cap ? "<figcaption>" + esc(b.cap) + "</figcaption>" : "") + "</figure>";
    case "tabs": var id = "t" + (++uid);
      return '<div class="tabs" role="tablist" data-tabs="' + id + '">' + b.tabs.map(function(t, i){ return '<button class="tab" role="tab" id="' + id + "-" + i + '" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(t.label) + "</button>"; }).join("") + "</div>" +
        b.tabs.map(function(t, i){ return '<div class="tabpanel" role="tabpanel" aria-labelledby="' + id + "-" + i + '" data-panel="' + id + '" ' + (i ? "hidden" : "") + ">" + t.blocks.map(function(x){ return block(x, p); }).join("") + "</div>"; }).join("");
    case "height": return heightDemo();
    case "audio": return audioBlock(p);
    case "copy": return '<div class="sign"><div class="neon"><h4>Rooftop sign</h4><p>Legend has it you walk out knowing.</p></div><div><h4>Headline</h4><p>Nobody\'s born knowing what escrow means.</p></div><div><h4>Tagline</h4><p>Your first key is knowing.</p></div><div><h4>Call to action</h4><p>Find the Knowing House near you.</p></div></div>';
    case "quiz": return '<div class="qz" id="qz"></div>';
    case "social3": return '<div class="ph3">' + [["kh-phone1", "1", "Tease", "One to two weeks before: mystery posts, no logo."], ["kh-phone2", "2", "Reveal", "During: people walk out holding their key, live stories."], ["kh-phone3", "3", "Amplify", "After: real visitors on how they felt before and after."]].map(function(s){
        return '<figure><button data-lb="' + s[0] + '" data-cap="' + s[2] + '" style="border:0;background:none;padding:0;cursor:zoom-in"><img src="' + img(s[0]) + '" alt="' + s[2] + ' phase" loading="lazy"></button><b>' + s[1] + " " + s[2] + "</b><span>" + s[3] + "</span></figure>"; }).join("") + "</div>";
    case "people": return '<div class="ppl">' + p.people.map(function(x){
        function ul(a){ return "<ul>" + a.map(function(i){ return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }
        return '<div class="pc"><div class="pic"><img src="' + img(x.img) + '" alt="' + esc(x.name) + '" loading="lazy"></div><div class="pt"><h4>' + esc(x.name) + '</h4><p class="fr">' + x.age + " years old. " + esc(x.from) + "</p><h5>Who they are</h5>" + ul(x.who) + "<h5>What home means</h5>" + ul(x.home) + "<h5>Their fears</h5>" + ul(x.fear) + '<h5>What drives them</h5><p class="dr">' + esc(x.drive) + "</p></div></div>"; }).join("") + "</div>";
    case "interview": return '<div class="itv" id="itv"><div><div class="who" id="itv-who">' + p.people.map(function(x, i){ return '<button class="chip" data-p="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(x.name) + "</button>"; }).join("") + '</div><div class="qs" id="itv-q">' + p.qa.map(function(q, i){ return '<button class="q" data-q="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(q) + "</button>"; }).join("") + '</div></div><div class="ans" aria-live="polite"><p id="itv-a"></p><small id="itv-n"></small></div></div>';
  }
  return "";
}

function heightDemo(){
  return '<div class="demo" id="demo"><div><h3>Try the bus stop</h3><p class="hint">The poster reads your height, then compares it to 28 feet of lost clarity. Set your height and see how many of you Tahoe lost.</p>' +
    '<div class="big" id="d-out"></div><label for="d-in">Your height <span class="ft" id="d-ft"></span></label><input id="d-in" type="range" min="48" max="84" value="68"></div>' +
    '<div class="stack" id="d-stack" aria-hidden="true"></div></div>';
}
function updDemo(){
  var inch = +$("#d-in").value, ft = inch / 12, n = 28 / ft, r = Math.round(n), txt;
  if (n < r && r - n < 0.3) txt = "almost " + r; else if (n > r && n - r < 0.3) txt = "a little over " + r; else txt = "about " + n.toFixed(1);
  $("#d-ft").textContent = Math.floor(inch / 12) + "'" + (inch % 12) + '"';
  $("#d-out").textContent = "Tahoe lost " + txt + " of you.";
  var H = 340, h = H * ft / 28, cnt = Math.ceil(n), s = "";
  for (var i = 0; i < cnt; i++) s += '<svg viewBox="0 0 40 100" style="height:' + h + 'px;width:auto;max-width:100%" preserveAspectRatio="xMidYMax meet"><circle cx="20" cy="12" r="9" fill="#9FD0FF"/><rect x="8" y="24" width="24" height="46" rx="10" fill="#9FD0FF"/><rect x="10" y="68" width="8" height="32" rx="4" fill="#9FD0FF"/><rect x="22" y="68" width="8" height="32" rx="4" fill="#9FD0FF"/></svg>';
  $("#d-stack").innerHTML = s + '<span class="mark" style="top:0">28 ft</span>';
}

function audioBlock(p){
  var lines = p.script.map(function(l, i){ return '<div class="ln" data-g="' + l[0] + '"><b>' + l[1] + "</b><span>" + esc(l[2]) + "</span></div>"; }).join("");
  return '<div class="player"><div class="pl-box"><div class="pl-top"><button class="pl-play" id="pl-play" aria-label="Play the spot">Play</button><div><div class="pl-t">Don\'t Come Home, :30</div><div class="pl-time" id="pl-time">0:00 / 0:30</div></div></div>' +
    '<div class="pl-wave" id="pl-wave"><canvas id="pl-cv"></canvas><div class="pl-cut" id="pl-cut"><span>The cut</span></div></div><p class="pl-note">Click the waveform to jump. Listen for the moment the story stops.</p>' +
    '<audio id="pl-au" src="../media/dont-come-home.mp3" preload="metadata"></audio></div><div class="scr" id="scr">' + lines + "</div></div>";
}
function initAudio(){
  var au = $("#pl-au"); if (!au) return; audioEl = au;
  var cv = $("#pl-cv"), box = $("#pl-wave"), btn = $("#pl-play"), W = window.WAVE, dur = window.WAVE_DUR, cut = window.CUT_AT;
  function draw(){
    if (!box.isConnected) return;
    var w = box.clientWidth, h = box.clientHeight, dpr = window.devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
    var c = cv.getContext("2d"); c.scale(dpr, dpr); c.clearRect(0, 0, w, h);
    var t = au.currentTime || 0, n = W.length, bw = w / n;
    for (var i = 0; i < n; i++) {
      var amp = Math.max(.03, W[i]), bh = amp * h * .92, x = i * bw, tt = i / n * dur;
      c.fillStyle = tt <= t ? "#F2A900" : "rgba(255,243,209,.3)";
      var r = Math.max(1, bw * .32); c.beginPath(); c.roundRect ? c.roundRect(x + 1, (h - bh) / 2, bw - 2, bh, r) : c.rect(x + 1, (h - bh) / 2, bw - 2, bh); c.fill();
    }
    $("#pl-cut").style.left = (cut / dur * 100) + "%";
    var d = au.duration || dur, m = function(s){ s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
    $("#pl-time").textContent = m(t) + " / " + m(d);
    var g = t < cut - .05 ? "Story" : (t < cut + .5 ? "Cut" : "Announcer");
    if (au.paused && t === 0) g = "";
    $$(".scr .ln").forEach(function(l){ l.classList.toggle("on", !!g && (l.dataset.g === g)); });
  }
  function loop(){ draw(); if (!au.paused) raf = requestAnimationFrame(loop); }
  draw(); window.addEventListener("resize", draw);
  btn.addEventListener("click", function(){ if (au.paused) { var pr = au.play(); if (pr && pr.catch) pr.catch(function(){ btn.textContent = "Blocked"; }); } else au.pause(); });
  au.addEventListener("play", function(){ btn.textContent = "Pause"; cancelAnimationFrame(raf); loop(); });
  au.addEventListener("pause", function(){ btn.textContent = "Play"; draw(); });
  au.addEventListener("ended", function(){ btn.textContent = "Replay"; au.currentTime = 0; draw(); });
  box.addEventListener("click", function(e){ var r = box.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * (au.duration || dur); draw(); });
}

var QZ = [["ESCROW", true, "A neutral third party holds the money until the sale closes."], ["DEED TETHER", false, "Made up. Nobody will ask you for one at closing."], ["PMI", true, "Private mortgage insurance. It protects the lender when the down payment is small."]];
function initQuiz(){
  var el = $("#qz"); if (!el) return; var q = 0, score = 0;
  function show(fb){
    if (q >= QZ.length) {
      el.innerHTML = '<div><h3>Jargon or real word?</h3><p class="hint">A small version of the quiz that lives on screens at bus stops, airports and campuses.</p></div><div class="screen"><span class="k">Your score</span><div class="word">' + score + " out of 3</div><p class=\"res\">Everyone starts somewhere. Find the Knowing House near you.</p><div class=\"row2\"><button class=\"qb\" data-r=\"1\">Play again</button></div></div>"; return;
    }
    el.innerHTML = '<div><h3>Jargon or real word?</h3><p class="hint">A small version of the quiz that lives on screens at bus stops, airports and campuses.</p></div><div class="screen"><span class="k">Question ' + (q + 1) + " of 3</span><div class=\"word\">" + QZ[q][0] + "</div>" +
      (fb ? '<p class="res"><b>' + (fb.ok ? "Right. " : "Not quite. ") + "</b>" + esc(QZ[q][2]) + '</p><div class="row2"><button class="qb" data-n="1">' + (q === 2 ? "See my score" : "Next word") + "</button></div>" :
      '<div class="row2"><button class="qb" data-a="1">Real word</button><button class="qb alt" data-a="0">Made up</button></div>') + "</div>";
  }
  el.addEventListener("click", function(e){
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.r) { q = 0; score = 0; show(); }
    else if (b.dataset.n) { q++; show(); }
    else if (b.dataset.a) { var ok = (b.dataset.a === "1") === QZ[q][1]; if (ok) score++; show({ ok: ok }); }
  });
  show();
}
function initInterview(p){
  var el = $("#itv"); if (!el) return; var who = 0, qi = 0;
  function upd(){
    $("#itv-a").textContent = "“" + p.answers[who][qi].replace(/^“|”$/g, "") + "”";
    $("#itv-n").textContent = p.people[who].name + ", " + p.people[who].age;
    $$("#itv-who .chip").forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.p === who); });
    $$("#itv-q .q").forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.q === qi); });
  }
  el.addEventListener("click", function(e){ var a = e.target.closest("[data-p]"), b = e.target.closest("[data-q]"); if (a) who = +a.dataset.p; if (b) qi = +b.dataset.q; if (a || b) upd(); });
  upd();
}

function openCase(id, noHash){
  var i = P.map(function(p){ return p.id; }).indexOf(id); if (i < 0) return;
  var p = P[i]; curProj = i; REG = {}; uid = 0;
  var ink = lum(p.acc) > .62 ? "#14120A" : "#FFFFFF";
  var heroFig = p.img ? '<div class="hero-fig"><img src="' + img(p.img) + '" alt="' + esc(p.title) + '" style="object-position:' + (p.fit || "50% 50%") + '"></div>' : "";
  var next = P[(i + 1) % P.length];
  inner.innerHTML = '<div class="chead" style="--acc:' + p.acc + ";--on-acc:" + ink + '"><div class="wrap"><div class="cl">' + esc(p.client) + '</div><h2 id="case-title">' + esc(p.title) + '</h2><p class="ln">' + esc(p.line) + '</p><div class="tg">' + p.tags.map(function(t){ return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" + (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") + '</div></div>' +
    '<div class="cbody" style="--acc:' + (lum(p.acc) > .62 ? "#7A5600" : p.acc) + ';--on-acc:' + (lum(p.acc) > .62 ? "#FFFFFF" : ink) + '"><div class="wrap">' + heroFig +
    p.blocks.map(function(b){ return block(b, p); }).join("") +
    '<div class="next"><button data-go="' + next.id + '"><small>Next project</small><b>' + esc(next.title) + "</b></button></div></div></div>";
  $$(".stepper", inner).forEach(function(el){ setStep(el, 0); });
  $("#c-pos").textContent = (i + 1) + " of " + P.length;
  caseEl.classList.add("open"); caseEl.scrollTop = 0; document.body.style.overflow = "hidden"; caseEl.focus({ preventScroll: true });
  initAudio(); initQuiz(); initInterview(p); if ($("#demo")) { updDemo(); }
  if (!noHash) { try { history.replaceState(null, "", "#" + id); } catch (e) { location.hash = id; } }
}
function closeCase(){
  if (audioEl) { try { audioEl.pause(); } catch (e) {} audioEl = null; }
  $$("video", inner).forEach(function(v){ v.pause(); });
  caseEl.classList.remove("open"); document.body.style.overflow = ""; inner.innerHTML = "";
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
}
function step(d){ var n = (curProj + d + P.length) % P.length; closeCaseSoft(); openCase(P[n].id); }
function closeCaseSoft(){ if (audioEl) { try { audioEl.pause(); } catch (e) {} audioEl = null; } $$("video", inner).forEach(function(v){ v.pause(); }); }

$("#c-close").addEventListener("click", closeCase);
$("#c-prev").addEventListener("click", function(){ step(-1); });
$("#c-next").addEventListener("click", function(){ step(1); });

/* case delegation */
inner.addEventListener("click", function(e){
  var t = e.target, el;
  if ((el = t.closest("[data-go]"))) { closeCaseSoft(); openCase(el.dataset.go); return; }
  if ((el = t.closest(".tab"))) { var id = el.parentNode.dataset.tabs; $$('[data-tabs="' + id + '"] .tab').forEach(function(b){ b.setAttribute("aria-selected", b === el); }); $$('[data-panel="' + id + '"]').forEach(function(pn, i){ pn.hidden = i !== +el.dataset.i; }); return; }
  if ((el = t.closest(".stepper"))) {
    var i = +el.dataset.i;
    if (t.closest(".st-prev")) return setStep(el, i - 1);
    if (t.closest(".st-next")) return setStep(el, i + 1);
    if (t.closest(".st-stage")) return openLb(t.closest(".st-stage").dataset.lb, t.closest(".st-stage").dataset.cap, el);
  }
  if ((el = t.closest("[data-lb]"))) openLb(el.dataset.lb, el.dataset.cap);
});
inner.addEventListener("input", function(e){
  var t = e.target, el;
  if ((el = t.closest(".stepper")) && t.type === "range") setStep(el, +t.value);
  else if (t.closest(".cmp")) t.closest(".cmp").style.setProperty("--p", t.value + "%");
  else if (t.id === "d-in") updDemo();
});
inner.addEventListener("keydown", function(e){
  var el = e.target.closest && e.target.closest(".stepper");
  if (el && (e.key === "ArrowRight" || e.key === "ArrowLeft") && e.target.type !== "range") { setStep(el, +el.dataset.i + (e.key === "ArrowRight" ? 1 : -1)); e.preventDefault(); }
});

/* lightbox */
var lb = $("#lb"), lbList = [], lbI = 0;
function openLb(src, cap){
  lbList = $$("[data-lb]", inner).map(function(b){ return { s: b.dataset.lb, c: b.dataset.cap }; });
  var seen = {}; lbList = lbList.filter(function(x){ if (seen[x.s]) return false; seen[x.s] = 1; return true; });
  lbI = Math.max(0, lbList.map(function(x){ return x.s; }).indexOf(src));
  if (lbList.length === 0 || lbList[lbI].s !== src) { lbList.push({ s: src, c: cap }); lbI = lbList.length - 1; }
  showLb(); lb.classList.add("open");
}
function showLb(){ var x = lbList[lbI]; $("#lb-img").src = img(x.s); $("#lb-img").alt = x.c || ""; $("#lb-cap").textContent = x.c || ""; }
function lbStep(d){ lbI = (lbI + d + lbList.length) % lbList.length; showLb(); }
$("#lb-x").addEventListener("click", function(){ lb.classList.remove("open"); });
$("#lb-p").addEventListener("click", function(e){ e.stopPropagation(); lbStep(-1); });
$("#lb-n").addEventListener("click", function(e){ e.stopPropagation(); lbStep(1); });
lb.addEventListener("click", function(e){ if (e.target === lb) lb.classList.remove("open"); });

document.addEventListener("keydown", function(e){
  if (lb.classList.contains("open")) { if (e.key === "Escape") lb.classList.remove("open"); else if (e.key === "ArrowRight") lbStep(1); else if (e.key === "ArrowLeft") lbStep(-1); return; }
  if (caseEl.classList.contains("open") && e.key === "Escape") closeCase();
});

function route(){
  var h = location.hash.slice(1);
  if (h && P.some(function(p){ return p.id === h; })) { if (!caseEl.classList.contains("open") || P[curProj].id !== h) openCase(h, true); }
}
window.addEventListener("hashchange", function(){ if (!location.hash && caseEl.classList.contains("open")) closeCase(); else route(); });
route();
})();
