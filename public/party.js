// Cover couple, photo dancers, VIP badge and music. Uses globals from index.html.
(() => {
const css = document.createElement("style");
css.textContent = `
#troupe{position:absolute;z-index:5;left:10px;width:370px;height:auto;bottom:82px;pointer-events:none;display:none;object-fit:contain;transform-origin:50% 80%;animation:group-groove 1.5s ease-in-out infinite}
@keyframes group-groove{0%,100%{transform:translateY(0) rotate(-.6deg)}50%{transform:translateY(-4px) rotate(.6deg)}}
#party-props{position:absolute;z-index:5;left:0;right:0;bottom:86px;height:125px;display:none;pointer-events:none;align-items:end;justify-content:space-evenly}
.prop{width:68px;height:92px;overflow:visible;transform-origin:50% 85%;animation:prop-dance 1.15s ease-in-out infinite alternate;filter:drop-shadow(0 4px 3px #0004)}
.prop:nth-child(2){animation-delay:-.4s;animation-duration:1.35s}.prop:nth-child(3){animation-delay:-.8s;animation-duration:1.05s}
@keyframes prop-dance{0%{transform:translateY(0) rotate(-12deg) scale(.96)}45%{transform:translateY(-15px) rotate(9deg) scale(1.04)}100%{transform:translateY(0) rotate(14deg) scale(.96)}}
.prop .accent{animation:prop-shine 1.15s ease-in-out infinite alternate;transform-origin:center}
@keyframes prop-shine{to{opacity:.45}}
@media(prefers-reduced-motion:reduce){#troupe,.prop,.prop .accent{animation:none}}
.page .urdu{font-size:1.05em;line-height:2.1}
.body{bottom:200px}.page:first-child .body{bottom:104px}.page.finale .body{top:70px;bottom:290px}
#walk{position:absolute;z-index:5;left:0;right:0;bottom:80px;height:210px;pointer-events:none;opacity:0;transition:opacity .6s}
.p{position:absolute;bottom:0;height:112px;transform:translateX(-50%);transition:left 1.2s,height 1s,opacity .6s}
.p img{height:100%;display:block;transform-origin:50% 100%;filter:drop-shadow(0 6px 4px #0005)}
.dance img{animation:dance .9s ease-in-out infinite}
.dance:nth-child(even) img{animation-name:dance2}
.gangnam img{animation:gallop .9s linear infinite}
@keyframes dance{0%,100%{transform:rotate(-6deg)}25%{transform:translateY(-12px) scale(.97,1.03)}50%{transform:rotate(6deg)}75%{transform:translateY(-12px) scale(.97,1.03)}}
@keyframes dance2{0%,100%{transform:translateX(-5px) rotate(5deg)}25%{transform:scale(1.04,.95)}50%{transform:translateX(5px) rotate(-5deg)}75%{transform:translateY(-16px) scaleX(-1)}}
@keyframes gallop{0%{transform:translate(-9px,0) rotate(-7deg) scale(1.05,.93)}12%{transform:translate(-5px,-14px) rotate(-3deg)}25%{transform:translate(0,0) scale(1.05,.93)}37%{transform:translate(5px,-14px) rotate(3deg)}50%{transform:translate(9px,0) rotate(7deg) scale(1.05,.93)}62%{transform:translate(5px,-14px)}75%{transform:translate(0,0) scale(1.05,.93)}87%{transform:translate(-5px,-18px) scaleX(-1)}100%{transform:translate(-9px,0) rotate(-7deg) scale(1.05,.93)}}
.vip{position:relative;align-self:center;width:230px;margin-top:22px;padding:30px 14px 16px;border-radius:18px;color:#fff3d6;background:linear-gradient(150deg,#7d1020,#3f050d 55%,#7d1020);border:2px solid #e8bd5a;box-shadow:0 14px 26px #0006,0 0 22px #e8bd5a99;overflow:visible;transform-origin:50% -20px;animation:swing 3.2s ease-in-out infinite}
.vip:before{content:"VIP GUEST";position:absolute;top:-15px;left:50%;translate:-50%;white-space:nowrap;font:700 13px Cinzel,serif;letter-spacing:3px;color:#3f050d;background:linear-gradient(90deg,#c99a35,#fff0b5,#c99a35);border-radius:99px;padding:5px 16px}
.vip:after{content:"";position:absolute;inset:0;border-radius:16px;background:linear-gradient(115deg,transparent 35%,#fff7 50%,transparent 65%) 0 0/250% 100%;animation:shine 2.4s linear infinite;pointer-events:none}
.vip b{display:block;font:700 1.25em/1.4 Cinzel,serif;white-space:pre-line}.vip small{display:block;font-size:.75em;letter-spacing:2px;color:#e8bd5a}
@keyframes swing{0%,100%{rotate:-2.5deg}50%{rotate:2.5deg}}
@keyframes shine{from{background-position:150% 0}to{background-position:-100% 0}}
#for{display:inline-block;max-width:100%;padding:3px 16px;border:1.5px solid #c99a35;border-radius:99px;background:#fff8}
.mote{position:absolute;z-index:4;bottom:-8px;width:4px;height:4px;border-radius:50%;background:#e6b84f;box-shadow:0 0 8px 2px #f7d98a;pointer-events:none;animation:float linear infinite}
@keyframes float{50%{opacity:.9}to{transform:translateY(-740px);opacity:0}}
.her,.him{animation:breathe 2.6s ease-in-out infinite alternate;transform-origin:100px 240px}@keyframes breathe{to{transform:rotate(1.2deg)}}
.veil{animation:veil 2.4s ease-in-out infinite alternate;transform-origin:133px 44px}@keyframes veil{to{transform:rotate(2.5deg)}}`;
document.head.append(css);
const stage = document.getElementById("stage");

const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const line = (d, c, w, extra = "") => path(d, "none", `stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}`);
const grad = (id, c) => `<linearGradient id="${id}" x2="1">${c.map((x, n) => `<stop offset="${n / (c.length - 1)}" stop-color="${x}"/>`).join("")}</linearGradient>`;
const GOLD = "#d9a843", SKIN = "#c68e68";
document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${grad("red", ["#4f0410", "#b4142a", "#e0344a", "#a10d22", "#4f0410"])}${grad("ivory", ["#c9b893", "#fff8e8", "#f4e9cd", "#b9a67f"])}
<pattern id="buti" width="12" height="14" patternUnits="userSpaceOnUse"><path d="M3 1l2 3-2 3-2-3zM9 8l1.5 2-1.5 2-1.5-2z" fill="#f6d27a"/></pattern></defs></svg>`);
const groom = () => `<g class="him">
  ${path("M46 178h13l-2 48h-9zM66 178h13l-2 48h-9z", "#efe4c8")}${path("M45 224h14q3 9-7 9t-7-9zM65 224h14q3 9-7 9t-7-9z", "#7a4a1c")}
  ${path("M40 74Q62 62 84 74L91 186Q62 198 33 186Z", "url(#ivory)", 'stroke="#b79a58"')}
  ${line("M62 82V188", "#b79a58", 1.2)}${line("M35 181Q62 192 89 181", GOLD, 6)}${line("M36 173Q62 183 88 173", GOLD, 1.5, 'stroke-dasharray="2 3"')}
  ${line("M43 78Q31 108 36 144", "#f1e6ca", 12)}${line("M81 78Q92 106 98 146", "#f1e6ca", 12)}
  ${line("M31 136l10 2M93 137l10-3", GOLD, 4)}
  ${path("M55 54h14v18H55z", SKIN)}${line("M50 72Q62 78 74 72", GOLD, 4)}
  ${path("M42 50C38 22 86 22 82 50Q78 64 62 64T42 50Z", "url(#red)")}${line("M44 44Q62 58 81 36M43 53Q66 62 82 46M48 32Q62 40 76 30", "#f08a92", 1.2)}
  ${path("M68 56Q82 82 74 124L62 118Q70 86 60 62Z", "url(#red)", `stroke="${GOLD}"`)}</g>`;
const bride = () => {
  const skirt = "M112 132C106 172 88 208 68 228Q132 252 198 228C178 206 162 170 154 132Z";
  const veil = "M133 42C108 44 110 78 105 110C99 158 92 188 82 210Q132 234 186 210C172 186 166 150 162 110C158 76 160 42 133 42Z";
  return `<g class="her">${path(skirt, "url(#red)")}${path(skirt, "url(#buti)", 'opacity=".7"')}
  ${line("M112 150Q104 194 90 232M133 140V240M154 150Q162 194 178 232", "#0004", 3)}
  ${line("M71 227Q132 249 195 227", GOLD, 8)}${line("M77 218Q132 238 189 218", GOLD, 2, 'stroke-dasharray="1 5"')}
  ${line("M112 84Q92 120 98 146", "#b4142a", 9)}${line("M98 138l-1 8", GOLD, 9)}<circle cx="98" cy="149" r="5" fill="${SKIN}"/>
  <g class="veil">${path(veil, "url(#red)", 'opacity=".93"')}${path(veil, "url(#buti)", 'opacity=".45"')}${line(veil, GOLD, 3)}
  ${line("M133 46Q128 120 112 214M140 60Q146 140 164 216", "#ff9aa6", 1.5, 'opacity=".5"')}${line("M116 62Q133 74 151 62", GOLD, 2, 'stroke-dasharray="1 4"')}</g></g>`;
};
const splash = "";
const couple = () => groom() + bride();
const art = () => `<svg viewBox="0 0 200 244">${couple()}</svg>`;
document.querySelector("#couple").innerHTML = `<g transform="translate(36 70) scale(1.16)">${couple()}</g>`;

// photo characters, groom first
const walk = document.createElement("div");
walk.id = "walk";
stage.append(walk);
const people = ["groom", "f1", "f2", "f3", "f4"].map(n => {
  const d = document.createElement("div");
  d.className = "p";
  d.style.left = "-90px";
  d.innerHTML = `<img src="/img/${n}.webp" alt="">`;
  walk.append(d);
  return d;
});
for (let n = 0; n < 16; n++) {
  const d = document.createElement("i");
  d.className = "mote";
  d.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
  stage.append(d);
}

// Puts your own songs from public/audio first, otherwise plays an original dhol beat.
const music = (() => {
  const btn = document.getElementById("mute");
  let player, ctx, loop, step = 0, track = "", paused = false;
  function tone(type, from, to, dur, vol, t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur);
  }
  function beat() {
    clearInterval(loop);
    const fast = track === "dance";
    let next = ctx.currentTime + .05;
    loop = setInterval(() => {
      while (next < ctx.currentTime + .2) {
        const s = step++ % 16;
        if ([0, 3, 8, 11].includes(s) || (fast && s % 4 === 0)) tone("sine", 150, 48, .22, .5, next);
        if ([4, 6, 12, 14, 15].includes(s)) tone("triangle", 420, 180, .08, .25, next);
        if (s % 2) tone("square", 1800, 900, .02, .03, next);
        const note = (fast ? [587, 0, 659, 784, 0, 659, 587, 0, 880, 784, 0, 659, 587, 659, 587, 0] : [392, 0, 440, 523, 0, 0, 523, 0, 587, 523, 0, 440, 0, 440, 392, 0])[s];
        if (note) tone(fast ? "square" : "triangle", note, note, .16, fast ? .06 : .14, next);
        next += 60 / (fast ? 132 : 104) / 4;
      }
    }, 50);
  }
  function play(name) {
    if (!player || name === track) return;
    track = name;
    clearInterval(loop);
    player.pause();
    if (!name) return;
    player.src = `/audio/${name}.mp3`;
    player.muted = false;
    if (paused) return;
    player.play().catch(() => { if (track === name && !paused) beat(); });
  }
  return {
    play,
    start() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      // unlock audio during the tap so it can start on the next page
      player = new Audio("/audio/song.mp3");
      player.loop = true;
      player.muted = true;
      player.play().then(() => { if (!track) player.pause(); }).catch(() => {});
      btn.hidden = false;
      btn.textContent = "PAUSE";
      btn.onclick = () => {
        paused = !paused;
        btn.textContent = paused ? "SOUND" : "PAUSE";
        if (paused) { player.pause(); ctx.suspend(); return; }
        ctx.resume();
        const name = track;
        track = "";
        play(name);
      };
    }
  };
})();

// Transparent rendered dance: the page music remains the only audio source.
const troupe = document.createElement("video");
troupe.id = "troupe";
troupe.src = "/img/dance-loop.webm";
troupe.poster = "/img/dance-poster.png";
troupe.muted = true;
troupe.defaultMuted = true;
troupe.loop = true;
troupe.playsInline = true;
troupe.preload = "auto";
troupe.setAttribute("aria-label", "Friends dancing at the wedding");
troupe.addEventListener("error", () => {
  if (troupe.tagName !== "VIDEO") return;
  const fallback = Object.assign(document.createElement("img"), {
    id: "troupe", src: "/img/dance-poster.png", alt: "Friends dancing"
  });
  fallback.style.display = troupe.style.display;
  troupe.replaceWith(fallback);
});
stage.append(troupe);
// Decorative wedding props dance on information pages instead of repeating photos.
const props = document.createElement("div");
props.id = "party-props";
props.setAttribute("aria-hidden", "true");
const propArt = [
`<g stroke="#e9b956" stroke-width="3" stroke-linejoin="round"><path d="M17 33L42 19L62 42L37 57Z" fill="#97152c"/><ellipse cx="18" cy="34" rx="12" ry="19" fill="#f9e5b6"/><ellipse cx="42" cy="20" rx="12" ry="19" fill="#fff2cf"/><path d="M8 25L30 49M14 17L36 41M26 14L48 38M34 10L56 34" fill="none"/><path d="M7 9L58 72" stroke="#fff1c4" stroke-width="5"/><path d="M11 12L55 68" stroke="#9e2034" stroke-width="2"/></g>`,
`<g stroke="#e9b956" stroke-width="3"><path d="M20 18Q35 2 50 18L54 59H16Z" fill="#8d1630"/><path d="M20 22H50M15 55H55" fill="none"/><circle cx="35" cy="62" r="5" fill="#f9d37c"/><path class="accent" d="M7 29L0 22M63 29L70 22M35 0V-7" stroke="#f7d98a" stroke-linecap="round"/></g>`,
`<g stroke="#e9b956" stroke-width="3" stroke-linejoin="round"><path d="M34 12C16 2 8 15 17 27C3 32 9 48 24 44C24 60 44 60 46 44C61 48 67 32 53 27C62 15 54 2 34 12Z" fill="#a21832"/><circle cx="35" cy="33" r="11" fill="#f6d27a"/><circle class="accent" cx="35" cy="33" r="5" fill="#fff5c6"/></g>`
];
props.innerHTML = propArt.map((art,i)=>`<svg class="prop" viewBox="-5 -10 80 90" style="animation-delay:-${i*.37}s">${art}</svg>`).join("");
stage.append(props);

let auto;
function update() {
  clearTimeout(auto);
  const last = at === pages.length - 1;
  if (!last) auto = setTimeout(() => go(at + 1), at ? 8000 : 10000);
  // Keep the original photos for the finale; show playful props elsewhere.
  walk.style.opacity = 0;
  props.style.display = at > 0 && !last ? "flex" : "none";
  troupe.style.display = last ? "block" : "none";
  if (troupe instanceof HTMLVideoElement) {
    if (last) {
      troupe.currentTime = 0;
      troupe.play().catch(() => {});
    } else {
      troupe.pause();
      if (troupe.readyState) troupe.currentTime = 0;
    }
  }
  music.play(at ? "song" : "");
  if (!at) return;
  if (last) return;
  // [x, height, stacking] for groom, then friends
  const spots = [[195, 112, 3], [139, 106, 2], [251, 106, 2], [86, 100, 1], [304, 104, 1]];
  people.forEach((p, i) => {
    const [x, h, z] = spots[i];
    p.className = "p dance";
    p.style.left = x + "px";
    p.style.height = h + "px";
    p.style.zIndex = z;
  });
}

// VIP badge on the invitation page and the closing line on the last page
function decorate() {
  if (!pages.length || document.querySelector(".vip")) return;
  pages[0].querySelector(".in").children[2].className = "ar urdu";
  const box = pages[1].querySelector(".in"), name = box.children[1];
  const badge = document.createElement("div");
  badge.className = "vip";
  badge.innerHTML = "<small>★ ★ ★</small><b></b><small>OUR SPECIAL GUEST</small>";
  badge.querySelector("b").textContent = name.textContent;
  name.replaceWith(badge);
  const end = pages[pages.length - 1];
  end.classList.add("finale");
  const p = document.createElement("p");
  p.className = "title";
  const date = pages[3].querySelector(".big");
  p.textContent = "We will be waiting for you on " + date.textContent;
  end.querySelector(".in").append(p);
}

window.sound = () => music.start();
window.fit = () => {
  decorate();
  document.querySelectorAll(".page .in").forEach(e => {
    let s = 21;
    e.style.fontSize = s + "px";
    while ((e.offsetHeight > e.parentNode.clientHeight || e.scrollWidth > e.clientWidth) && s > 10) e.style.fontSize = (s -= .5) + "px";
  });
  ["#groom", "#bride"].forEach(q => { const h = document.querySelector(q); let s = 34; h.style.fontSize = s + "px"; while (h.offsetHeight > 44 && s > 17) h.style.fontSize = (s -= 1) + "px"; });
};
const oldUi = ui;
window.ui = () => { oldUi(); update(); };
if (pages.length) fit();
})();
