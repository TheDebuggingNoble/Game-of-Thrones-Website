/* =========================================================
   GAME OF THRONES — Iron Throne  ·  interaction engine
   Vanilla JS, no dependencies.
   ========================================================= */
(() => {
  "use strict";
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  const hover = window.matchMedia("(hover:hover)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------------------------------------------------
     HOUSE DATA — accurate to the lore
  --------------------------------------------------------- */
  const HOUSES = [
    { id:"stark", name:"Stark", words:"Winter Is Coming", seat:"Winterfell · The North",
      sigil:"A grey direwolf on a white field",
      desc:"The Kings of Winter and Wardens of the North, Starks are hard as the frozen land they rule. They keep the faith of the old gods and the heart trees, and remember that the long night always returns.",
      facts:["Region — The North","Founder — Brandon the Builder","Notable — Eddard, Jon Snow, Arya, Sansa, Bran","Allegiance — Old Gods of the Forest"] },
    { id:"lannister", name:"Lannister", words:"Hear Me Roar!", seat:"Casterly Rock · The Westerlands",
      sigil:"A golden lion on a crimson field",
      desc:"Richest of the Great Houses, the Lannisters mine gold beneath Casterly Rock and gild every ambition. Their unofficial words ring louder than their motto: a Lannister always pays his debts.",
      facts:["Region — The Westerlands","Founder — Lann the Clever","Notable — Tywin, Cersei, Jaime, Tyrion","Wealth — The gold of Casterly Rock"] },
    { id:"targaryen", name:"Targaryen", words:"Fire and Blood", seat:"Dragonstone · King's Landing",
      sigil:"A red three-headed dragon on black",
      desc:"Blood of old Valyria, the Targaryens rode dragons out of the Doom to conquer six of the Seven Kingdoms. For three centuries they held the Iron Throne — until fire and blood turned upon themselves.",
      facts:["Region — Crownlands","Conqueror — Aegon the Dragon","Notable — Aegon I, Daenerys, Rhaegar","Dragons — Balerion, Drogon, Rhaegal, Viserion"] },
    { id:"baratheon", name:"Baratheon", words:"Ours Is the Fury", seat:"Storm's End · The Stormlands",
      sigil:"A black crowned stag on a golden field",
      desc:"Born of Orys Baratheon, said to be Aegon's bastard brother, the stormlords are famed for raw strength and rebellion. Robert's Rebellion ended the dragons and set a Baratheon on the Iron Throne.",
      facts:["Region — The Stormlands","Founder — Orys Baratheon","Notable — Robert, Stannis, Renly","Stronghold — Storm's End, never fallen"] },
    { id:"tully", name:"Tully", words:"Family, Duty, Honour", seat:"Riverrun · The Riverlands",
      sigil:"A silver trout on a field of red and blue",
      desc:"Lords of Riverrun and the Trident, the Tullys bind the Riverlands through marriage and loyalty. Their words name the things they hold dearest, in the order that they hold them.",
      facts:["Region — The Riverlands","Seat — Riverrun, at the Trident","Notable — Hoster, Catelyn, Lysa, Edmure","Bond — Wed to Stark and Arryn"] },
    { id:"arryn", name:"Arryn", words:"As High as Honour", seat:"The Eyrie · The Vale",
      sigil:"A white falcon and crescent moon on sky-blue",
      desc:"The Kings of Mountain and Vale rule from the Eyrie, a castle perched among the clouds and guarded by the Bloody Gate. Pure of blood and proud of honour, the Arryns sit above the realm.",
      facts:["Region — The Vale of Arryn","Seat — The Eyrie","Notable — Jon Arryn, Lysa, Robin","Defence — The Mountains of the Moon"] },
    { id:"tyrell", name:"Tyrell", words:"Growing Strong", seat:"Highgarden · The Reach",
      sigil:"A golden rose on a green field",
      desc:"Stewards risen to lordship, the Tyrells command the fertile Reach and the largest army in Westeros. With wealth in grain and roses in bloom, they grow strong through cunning and alliance.",
      facts:["Region — The Reach","Seat — Highgarden","Notable — Mace, Olenna, Margaery, Loras","Strength — Greatest host in the realm"] },
    { id:"greyjoy", name:"Greyjoy", words:"We Do Not Sow", seat:"Pyke · The Iron Islands",
      sigil:"A golden kraken on a black field",
      desc:"Reavers of the salt sea, the ironborn take what they will and pay the iron price. From storm-lashed Pyke, House Greyjoy dreams again of the old way and crowns of driftwood.",
      facts:["Region — The Iron Islands","Seat — Pyke","Notable — Balon, Euron, Yara, Theon","Creed — The Drowned God; pay the iron price"] },
    { id:"mormont", name:"Mormont", words:"Here We Stand", seat:"Bear Island · The North",
      sigil:"A black bear on a green field",
      desc:"Bannermen to the Starks, the Mormonts of Bear Island are fierce and unyielding. Their women are warriors as readily as their men — and they stand where lesser houses would flee.",
      facts:["Region — Bear Island, The North","Liege — House Stark","Notable — Jeor (Lord Commander), Jorah, Lyanna","Spirit — Small in number, mighty in valour"] },
    { id:"clegane", name:"Clegane", words:"Sworn to Lannister", seat:"Clegane's Keep · The Westerlands",
      sigil:"Three black dogs on a yellow field",
      desc:"A young house raised up for service to the Lannisters, the Cleganes are remembered through two brothers — the monstrous Mountain and the burned Hound — whose deeds outweigh their lineage.",
      facts:["Region — The Westerlands","Liege — House Lannister","Notable — Gregor 'The Mountain', Sandor 'The Hound'","Origin — Knighted for slaying a lioness"] },
  ];

  const QUOTES = [
    { t:"When you play the game of thrones, you win or you die. There is no middle ground.", a:"Cersei Lannister" },
    { t:"Winter is coming.", a:"Eddard Stark" },
    { t:"A Lannister always pays his debts.", a:"Tyrion Lannister" },
    { t:"The night is dark and full of terrors.", a:"Melisandre" },
    { t:"Fire and blood.", a:"House Targaryen" },
    { t:"Valar Morghulis — all men must die.", a:"The Faceless Men" },
    { t:"A girl has no name.", a:"Arya Stark" },
    { t:"I drink and I know things.", a:"Tyrion Lannister" },
  ];

  /* =========================================================
     PRELOADER
  ========================================================= */
  const pre = document.getElementById("preloader");
  const preBar = document.getElementById("preBar");
  const preWords = document.getElementById("preWords");
  const cycleWords = ["Winter Is Coming","Fire and Blood","Hear Me Roar","Ours Is the Fury","Valar Morghulis"];
  let wi = 0;
  const wInt = setInterval(() => { wi = (wi+1)%cycleWords.length; preWords.textContent = cycleWords[wi]; }, 700);

  let prog = 0;
  const grow = setInterval(() => {
    prog = Math.min(100, prog + Math.random()*16 + 6);
    if (preBar) preBar.style.width = prog + "%";
    if (prog >= 100) clearInterval(grow);
  }, 180);

  function finishPreload(){
    clearInterval(wInt); clearInterval(grow);
    if (preBar) preBar.style.width = "100%";
    setTimeout(() => { pre.classList.add("is-done"); startHero(); }, 480);
  }
  window.addEventListener("load", () => setTimeout(finishPreload, 900));
  setTimeout(finishPreload, 4200); // safety

  /* =========================================================
     CUSTOM CURSOR + MAGNETIC
  ========================================================= */
  const cursor = document.getElementById("cursor");
  if (hover && cursor) {
    let cx = innerWidth/2, cy = innerHeight/2, tx = cx, ty = cy;
    addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; });
    (function follow(){
      cx = lerp(cx, tx, .22); cy = lerp(cy, ty, .22);
      cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(follow);
    })();
    const hot = "a,button,.house-card,[data-magnetic],.realm-card,.words__dots button,.footer__valar";
    document.addEventListener("mouseover", e => { if (e.target.closest(hot)) cursor.classList.add("is-hot"); });
    document.addEventListener("mouseout", e => { if (e.target.closest(hot)) cursor.classList.remove("is-hot"); });

    // magnetic pull
    document.querySelectorAll("[data-magnetic]").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width/2);
        const my = e.clientY - (r.top + r.height/2);
        el.style.transform = `translate(${mx*.28}px,${my*.4}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  /* =========================================================
     SCROLL PROGRESS + NAV
  ========================================================= */
  const bar = document.getElementById("scrollProgress");
  const nav = document.getElementById("nav");
  function onScroll(){
    const h = document.documentElement;
    const sc = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    if (bar) bar.style.width = (sc*100) + "%";
    if (nav) nav.classList.toggle("is-stuck", h.scrollTop > 60);
  }
  addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  /* =========================================================
     PARTICLE CANVAS — embers (fire) / snow (ice)
  ========================================================= */
  const canvas = document.getElementById("fx");
  const ctx = canvas.getContext("2d");
  let W, H, parts = [], dpr = Math.min(devicePixelRatio || 1, 2);
  function resize(){
    const cw = document.documentElement.clientWidth, ch = innerHeight;
    W = canvas.width = cw*dpr; H = canvas.height = ch*dpr;
    canvas.style.width = cw+"px"; canvas.style.height = ch+"px"; }
  resize(); addEventListener("resize", resize);

  const COUNT = innerWidth < 700 ? 42 : 90;
  function makeParticle(){
    return {
      x: Math.random()*W,
      y: Math.random()*H,
      r: (Math.random()*2 + .6)*dpr,
      vx: (Math.random()-.5)*.3*dpr,
      vy: (Math.random()*.5 + .15)*dpr,
      life: Math.random(),
      drift: Math.random()*Math.PI*2,
    };
  }
  for (let i=0;i<COUNT;i++) parts.push(makeParticle());

  function tick(){
    ctx.clearRect(0,0,W,H);
    const ice = root.getAttribute("data-realm") === "ice";
    const baseHue = ice ? 200 : 26;
    for (const p of parts){
      p.drift += .01;
      if (ice){
        p.y += p.vy*0.7;
        p.x += Math.sin(p.drift)*0.6*dpr + p.vx*0.4;
      } else {
        p.y -= p.vy;                    // embers rise
        p.x += Math.sin(p.drift)*0.5*dpr;
      }
      p.life += .006;
      const flick = ice ? .8 : (0.6 + Math.abs(Math.sin(p.life*6))*0.4);
      // wrap
      if (ice && p.y > H+10){ p.y = -10; p.x = Math.random()*W; }
      if (!ice && p.y < -10){ p.y = H+10; p.x = Math.random()*W; }
      if (p.x < -10) p.x = W+10; if (p.x > W+10) p.x = -10;

      const grd = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
      const sat = ice ? 70 : 90, light = ice ? 90 : 60;
      grd.addColorStop(0, `hsla(${baseHue + (ice?0:Math.sin(p.life)*14)},${sat}%,${light}%,${flick})`);
      grd.addColorStop(1, `hsla(${baseHue},${sat}%,${light}%,0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r* (ice?2:3),0,Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  if (!reduce) tick();
  else { ctx.clearRect(0,0,W,H); } // static for reduced motion

  /* =========================================================
     HERO TITLE — split chars
  ========================================================= */
  function startHero(){
    const title = document.querySelector(".hero__title");
    if (!title) return;
    title.querySelectorAll("[data-split]").forEach(word => {
      const text = word.textContent;
      word.textContent = "";
      [...text].forEach(ch => {
        const s = document.createElement("span");
        s.className = "char"; s.textContent = ch;
        word.appendChild(s);
      });
    });
    const chars = title.querySelectorAll(".char");
    chars.forEach((c,i) => c.style.setProperty("--d", (i*0.045)+"s"));
    // dominant "A Song of Ice & Fire" enters first, alone
    const eyebrow = document.querySelector(".hero__eyebrow");
    if (eyebrow) setTimeout(() => eyebrow.classList.add("is-in"), 120);
    setTimeout(() => title.classList.add("is-in"), 360);
    // reveal hero supporting bits
    document.querySelectorAll(".hero .reveal").forEach((el,i) => {
      setTimeout(() => el.classList.add("is-in"), 700 + i*140);
    });
  }

  /* =========================================================
     HERO PARALLAX
  ========================================================= */
  const heroBgImg = document.querySelector("#heroBg img");
  if (heroBgImg && !reduce){
    let mx = 0, my = 0;
    addEventListener("scroll", () => {
      const y = window.scrollY;
      heroBgImg.style.transform = `scale(${1.1 + y*0.00012}) translate(${mx}px,calc(${y*0.16}px + ${my}px))`;
    }, { passive:true });
    addEventListener("mousemove", e => {
      mx = (e.clientX/innerWidth - .5) * -22;
      my = (e.clientY/innerHeight - .5) * -16;
      heroBgImg.style.transform = `scale(${1.1 + window.scrollY*0.00012}) translate(${mx}px,calc(${window.scrollY*0.16}px + ${my}px))`;
    });
  }

  // quote-section parallax background
  const wordsBgImg = document.querySelector("#wordsBg img");
  if (wordsBgImg && !reduce){
    const wordsSec = document.getElementById("words");
    addEventListener("scroll", () => {
      const r = wordsSec.getBoundingClientRect();
      const p = (r.top + r.height/2) / innerHeight - .5;
      wordsBgImg.style.transform = `translateY(${p*-60}px)`;
    }, { passive:true });
  }

  /* =========================================================
     REVEAL OBSERVER
  ========================================================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold:.18, rootMargin:"0px 0px -8% 0px" });
  document.querySelectorAll(".reveal, .reveal-line").forEach(el => io.observe(el));

  /* =========================================================
     HOUSE CARDS
  ========================================================= */
  const grid = document.getElementById("houseGrid");
  HOUSES.forEach((h,i) => {
    const card = document.createElement("article");
    card.className = "house-card";
    card.style.transitionDelay = (i*0.06)+"s";
    card.dataset.id = h.id;
    card.innerHTML = `
      <img src="assets/houses/${h.id}.jpg" alt="House ${h.name} banner — ${h.words}" loading="lazy" />
      <div class="house-card__shine"></div>
      <div class="house-card__glow"></div>
      <div class="house-card__hint">View ✦</div>
      <div class="house-card__plate">
        <h3>${h.name}</h3>
        <p>${h.words}</p>
      </div>`;
    grid.appendChild(card);

    // 3D tilt + shine
    if (hover && !reduce){
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left)/r.width;
        const py = (e.clientY - r.top)/r.height;
        card.style.transform = `perspective(800px) rotateX(${(.5-py)*10}deg) rotateY(${(px-.5)*12}deg) translateY(-6px)`;
        card.style.setProperty("--mx", (px*100)+"%");
        card.style.setProperty("--my", (py*100)+"%");
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    }
    card.addEventListener("click", () => openModal(h));
  });

  // observe cards for reveal
  const cardIO = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("is-in"); cardIO.unobserve(e.target); } });
  }, { threshold:.15 });
  document.querySelectorAll(".house-card").forEach(c => cardIO.observe(c));

  /* =========================================================
     MODAL
  ========================================================= */
  const modal = document.getElementById("houseModal");
  const mImg = document.getElementById("modalImg");
  const mName = document.getElementById("modalName");
  const mWords = document.getElementById("modalWords");
  const mSeat = document.getElementById("modalSeat");
  const mDesc = document.getElementById("modalDesc");
  const mFacts = document.getElementById("modalFacts");
  let lastFocus = null;

  function openModal(h){
    lastFocus = document.activeElement;
    mImg.src = `assets/houses/${h.id}.jpg`;
    mImg.alt = `House ${h.name} banner`;
    mName.textContent = "House " + h.name;
    mWords.textContent = "“" + h.words + "”";
    mSeat.textContent = h.seat;
    mDesc.textContent = h.desc;
    mFacts.innerHTML = h.facts.map(f => `<li>${f}</li>`).join("");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }
  function closeModal(){
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });

  /* =========================================================
     THRONE — parallax tilt + count up
  ========================================================= */
  const throneArt = document.getElementById("throneArt");
  if (throneArt && !reduce){
    const img = throneArt.querySelector("img");
    addEventListener("scroll", () => {
      const r = throneArt.getBoundingClientRect();
      const center = (r.top + r.height/2) / innerHeight - .5;
      img.style.transform = `translateY(${center*-30}px) scale(1.06)`;
    }, { passive:true });
    throneArt.addEventListener("mousemove", e => {
      const r = throneArt.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width - .5;
      const py = (e.clientY - r.top)/r.height - .5;
      throneArt.style.transform = `perspective(1400px) rotateY(${px*8}deg) rotateX(${-py*8}deg)`;
    });
    throneArt.addEventListener("mouseleave", () => { throneArt.style.transform = "perspective(1400px)"; });
  }

  // count up
  const statBox = document.getElementById("throneStats");
  if (statBox){
    const sio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        sio.disconnect();
        statBox.querySelectorAll("[data-count]").forEach(el => {
          const target = +el.dataset.count; let cur = 0;
          const step = target / 60;
          const run = () => { cur += step; if (cur >= target){ el.textContent = target.toLocaleString(); }
            else { el.textContent = Math.floor(cur).toLocaleString(); requestAnimationFrame(run); } };
          run();
        });
      });
    }, { threshold:.4 });
    sio.observe(statBox);
  }

  /* =========================================================
     QUOTES ROTATOR
  ========================================================= */
  const qBox = document.querySelector(".words");
  const qText = document.getElementById("quoteText");
  const qAuthor = document.getElementById("quoteAuthor");
  const qDots = document.getElementById("quoteDots");
  let qi = 0, qTimer;
  QUOTES.forEach((_,i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label","Quote "+(i+1));
    if (i===0) b.classList.add("is-active");
    b.addEventListener("click", () => { setQuote(i); restart(); });
    qDots.appendChild(b);
  });
  function setQuote(i){
    qi = i;
    qBox.classList.add("is-fading");
    setTimeout(() => {
      qText.textContent = QUOTES[i].t;
      qAuthor.textContent = "— " + QUOTES[i].a;
      qDots.querySelectorAll("button").forEach((d,di) => d.classList.toggle("is-active", di===i));
      qBox.classList.remove("is-fading");
    }, 420);
  }
  function nextQuote(){ setQuote((qi+1)%QUOTES.length); }
  function restart(){ clearInterval(qTimer); qTimer = setInterval(nextQuote, 5200); }
  restart();

  /* =========================================================
     REALM TOGGLE  (Fire <-> Ice)
  ========================================================= */
  const toggle = document.getElementById("realmToggle");
  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-realm") === "ice" ? "fire" : "ice";
    root.setAttribute("data-realm", next);
  });

  /* =========================================================
     FOOTER — Valar Morghulis / Valar Dohaeris
  ========================================================= */
  const valar = document.getElementById("valar");
  if (valar){
    const valarParent = document.querySelector(".footer__valar");
    valarParent.addEventListener("mouseenter", () => valar.textContent = "Valar Dohaeris");
    valarParent.addEventListener("mouseleave", () => valar.textContent = "Valar Morghulis");
  }

  /* =========================================================
     REALM CARD TILT
  ========================================================= */
  if (hover && !reduce){
    document.querySelectorAll(".realm-card[data-tilt]").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left)/r.width - .5;
        const py = (e.clientY - r.top)/r.height - .5;
        card.style.transform = `perspective(900px) rotateX(${-py*6}deg) rotateY(${px*8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
    // cast cards — gentler tilt, preserve the -6px hover lift
    document.querySelectorAll(".cast-card[data-tilt]").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left)/r.width - .5;
        const py = (e.clientY - r.top)/r.height - .5;
        card.style.transform = `perspective(1000px) rotateX(${-py*5}deg) rotateY(${px*6}deg) translateY(-6px)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
  }

})();
