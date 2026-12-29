/* Speedi website. No dependencies. */
const IOS_APP = "https://apps.apple.com/us/app/speedi-delivery/id6468661813?ppid=5ef2ade9-41c3-4c90-be44-4b4346b1c730";
const ANDROID_APP = "https://play.google.com/store/apps/details?id=com.speedi.delivery";
const calm = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- The rider ----------
   One drawing used everywhere: the road on the home page, the reading road
   on the Terms and Privacy pages, and the bikes you send by tapping. */
const BAG =
  "M149.75 128.50L47.06 128.50L118.53 84.94L100.90 81.20L141.61 44.67ZM113.69 77.78L134.55 82.20L68.43 122.50L143.14 122.50L136.79 57.06ZM53.50 43.50L139.85 43.50L76.47 87.06L93.00 88.90L45.38 127.18ZM52.73 113.57L77.99 93.27L59.80 91.24L120.52 49.50L58.95 49.50ZM78.50 37.50L78.50 33.00L78.59 31.14L78.87 29.29L79.32 27.48L79.95 25.73L80.74 24.04L81.70 22.44L82.81 20.95L84.06 19.56L85.45 18.31L86.94 17.20L88.54 16.24L90.23 15.45L91.98 14.82L93.79 14.37L95.64 14.09L97.50 14.00L99.36 14.09L101.21 14.37L103.02 14.82L104.77 15.45L106.46 16.24L108.06 17.20L109.55 18.31L110.94 19.56L112.19 20.95L113.30 22.44L114.26 24.04L115.05 25.73L115.68 27.48L116.13 29.29L116.41 31.14L116.50 33.00L116.50 37.50L110.50 37.50L110.50 33.00L110.44 31.73L110.25 30.46L109.94 29.23L109.51 28.03L108.96 26.87L108.31 25.78L107.55 24.75L106.69 23.81L105.75 22.95L104.72 22.19L103.63 21.54L102.47 20.99L101.27 20.56L100.04 20.25L98.77 20.06L97.50 20.00L96.23 20.06L94.96 20.25L93.73 20.56L92.53 20.99L91.37 21.54L90.28 22.19L89.25 22.95L88.31 23.81L87.45 24.75L86.69 25.78L86.04 26.87L85.49 28.03L85.06 29.23L84.75 30.46L84.56 31.73L84.50 33.00L84.50 37.50Z";

const wheel = (x) => `
  <g transform="translate(${x} 160)">
    <circle r="33" fill="#fff" stroke="#0D0D0D" stroke-width="8"/>
    <g class="spin" stroke="#0D0D0D" stroke-width="2.5"><path d="M0-29V29M-25.1-14.5 25.1 14.5M-25.1 14.5 25.1-14.5"/></g>
    <circle r="6" fill="#0D0D0D"/>
  </g>`;

function makeRider(el) {
  el.innerHTML = `
  <svg viewBox="0 -14 240 214" aria-hidden="true" focusable="false">
    <g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <g class="edge" stroke="#fff">
        <circle cx="52" cy="160" r="34" stroke-width="18"/><circle cx="190" cy="160" r="34" stroke-width="18"/>
        <path d="M52 160 46 105H94" stroke-width="17"/>
        <path d="M52 160 112 158 96 92M52 160 98 104M190 160 169 88 164 68 180 64M81 90H110M178 81V83" stroke-width="20"/>
        <path d="M112 158 170 100" stroke-width="27"/>
        <g class="bag" stroke-width="15"><path d="M24 102 29 51H82.5L88 102Z" fill="#fff"/><path d="M45.5 46V43.6a10 10 0 0 1 20 0V46"/></g>
        <path class="leg far" stroke-width="25"/><path class="shoe far" stroke-width="22"/>
        <path class="leg near" stroke-width="27"/><path class="shoe near" stroke-width="27"/>
        <path d="M98 82 134 40" stroke-width="43"/><path d="M134 44 148 70 173 65" stroke-width="28"/>
        <circle cx="149" cy="15" r="13" stroke-width="17"/><path d="M131 13C131-2 141-9 151-9 162-9 169-1 169 10L171 12H131Z" stroke-width="16"/>
      </g>
      <path class="leg far" stroke="#55565C" stroke-width="13"/>
      <path class="shoe far" stroke="#55565C" stroke-width="10"/>
      ${wheel(52)}${wheel(190)}
      <path d="M52 160 46 105H94" stroke="#0D0D0D" stroke-width="5"/>
      <path d="M52 160 112 158 96 92M52 160 98 104" stroke="#0D0D0D" stroke-width="7"/>
      <path d="M112 158 170 100" stroke="#0D0D0D" stroke-width="15"/>
      <path d="M122 148 160 110" stroke="#F5AE38" stroke-width="6"/>
      <path d="M190 160 169 88 164 68 180 64" stroke="#0D0D0D" stroke-width="7"/>
      <path d="M81 90H110" stroke="#0D0D0D" stroke-width="9"/>
      <circle cx="178" cy="82" r="6" fill="#FFD98C" stroke="#0D0D0D" stroke-width="4"/>
      <g class="bag">
        <path d="M23 103 28.4 50.4H83L88.4 103Z" fill="#F5AE38"/>
        <path transform="translate(-5.4 23) scale(.625)" d="${BAG}" fill="#0D0D0D" stroke="#0D0D0D" stroke-width="2"/>
      </g>
      <g class="crank" stroke="#0D0D0D"><circle cx="112" cy="158" r="9" fill="#0D0D0D"/><path class="arm" stroke-width="5"/></g>
      <path class="leg near" stroke="#0D0D0D" stroke-width="15"/>
      <path class="shoe near" stroke="#0D0D0D" stroke-width="15"/>
      <path class="shoe near" stroke="#fff" stroke-width="7"/>
      <path d="M98 82 134 40" stroke="#0D0D0D" stroke-width="31"/>
      <path d="M98 82 134 40" stroke="#F5AE38" stroke-width="22"/>
      <path d="M134 44 148 70 173 65" stroke="#0D0D0D" stroke-width="16"/>
      <path d="M134 44 148 70 168 66" stroke="#F5AE38" stroke-width="8"/>
      <circle cx="149" cy="15" r="13" fill="#fff" stroke="#0D0D0D" stroke-width="5"/>
      <path d="M131 13C131-2 141-9 151-9 162-9 169-1 169 10L171 12H131Z" fill="#0D0D0D" stroke="#0D0D0D" stroke-width="4"/>
      <path d="M140 0C144-4 152-5 158-1" stroke="#F5AE38" stroke-width="4"/>
    </g>
  </svg>`;
  const q = (s) => el.querySelectorAll(s);
  const spin = q(".spin"), arm = q(".arm")[0];
  const legs = { near: q(".leg.near"), far: q(".leg.far") };
  const shoes = { near: q(".shoe.near"), far: q(".shoe.far") };
  const HIP = [98, 86], BB = [112, 158], THIGH = 47, SHIN = 48, CRANK = 15;

  function leg(side, a) {
    const fx = BB[0] + Math.cos(a) * CRANK, fy = BB[1] + Math.sin(a) * CRANK;
    const ax = fx - 4, ay = fy - 6; // ankle sits just above the pedal
    const dx = ax - HIP[0], dy = ay - HIP[1];
    const d = Math.min(Math.hypot(dx, dy), THIGH + SHIN - 0.5);
    const bend = Math.acos((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d));
    const t = Math.atan2(dy, dx) - bend;
    const kx = HIP[0] + Math.cos(t) * THIGH, ky = HIP[1] + Math.sin(t) * THIGH;
    const d1 = `M${HIP[0]} ${HIP[1]} ${kx.toFixed(1)} ${ky.toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`;
    legs[side].forEach((l) => l.setAttribute("d", d1));
    shoes[side].forEach((s) => s.setAttribute("d", `M${(fx - 6).toFixed(1)} ${(fy - 2).toFixed(1)}h15`));
    return [fx, fy];
  }

  /* roll: how far the bike has travelled, in drawing units */
  el.roll = (dist) => {
    if (!Number.isFinite(dist)) return; // the bike is hidden, so it has no width
    const w = dist / 37;
    spin.forEach((s) => s.setAttribute("transform", `rotate(${((w * 180) / Math.PI).toFixed(1)})`));
    const a = w * 0.55 + 0.5;
    const n = leg("near", a), f = leg("far", a + Math.PI);
    arm.setAttribute("d", `M${f[0].toFixed(1)} ${f[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`);
  };
  el.roll(0);
  return el;
}
document.querySelectorAll(".rider").forEach(makeRider);

/* ---------- One loop for everything that rides ---------- */
const riding = new Set();
let looping = false;
function ride(step) {
  riding.add(step);
  if (looping) return;
  looping = true;
  requestAnimationFrame(function loop(now) {
    riding.forEach((s) => s(now) === false && riding.delete(s));
    if (riding.size) requestAnimationFrame(loop);
    else looping = false;
  });
}
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

/* ---------- Tap anywhere, a bike goes over ----------
   Listens for a tap that did not move, because iPhones do not send
   "click" for plain parts of a page. */
let press = null, waiting = 0, last = null;
addEventListener("pointerdown", (e) => {
  clearTimeout(waiting); // a double click selects a word, it is not a tap
  press = { x: e.clientX, y: e.clientY, t: e.timeStamp };
});
addEventListener("pointercancel", () => (press = null));
addEventListener("pointerup", (e) => {
  if (!press || e.button) return;
  const still = Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8 && e.timeStamp - press.t < 500;
  press = null;
  if (!still || closeMenu(e.target)) return;
  if (e.target.closest("a, button, input, textarea, select, label, summary, form, .road, .phone, .nav")) return;
  const { clientX: x, clientY: y } = e;
  if (e.target.closest(".hero")) {
    const twice = last && e.timeStamp - last.t < 320 && Math.hypot(x - last.x, y - last.y) < 8;
    last = { x, y, t: e.timeStamp };
    return twice ? undefined : bring(x, y); // a double click is one tap
  }
  waiting = setTimeout(() => !String(getSelection()) && passBy(x, y), 230);
});

function passBy(x, y) {
  if (calm.matches || document.querySelectorAll(".sent").length > 8) return;
  const el = document.createElement("div");
  el.className = "sent";
  document.body.append(makeRider(el));
  const w = el.offsetWidth, x0 = x - w / 2, y0 = y - w * 0.55, end = innerWidth + 40;
  const run = Math.max(700, (end - x0) * 1.55), t0 = performance.now();
  el.style.transform = `translate(${x0}px, ${y0}px)`;
  ride((now) => {
    const p = clamp((now - t0) / run, 0, 1), d = p * p * (end - x0);
    const wheelie = p < 0.3 ? Math.sin((p / 0.3) * Math.PI) * -16 : 0;
    el.style.transform = `translate(${x0 + d}px, ${y0}px) rotate(${wheelie}deg)`;
    el.roll((d * 240) / w);
    if (p === 1) return el.remove(), false;
  });
}
let bring = passBy; // on the home page a tap in the hero brings a real item

/* ---------- Menu ---------- */
const burger = document.querySelector(".burger");
const links = document.querySelector(".links");
function setMenu(open) {
  links.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
function closeMenu(target) {
  if (!links?.classList.contains("open") || target.closest(".nav")) return false;
  setMenu(false);
  return true;
}
if (burger) {
  burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !links.classList.contains("open")) return;
    setMenu(false);
    burger.focus();
  });
}

/* ---------- Changing pages ----------
   A bike sweeps the page away in Speedi yellow and the next one opens behind it.
   The menu, footer and logo use it, and so does any link to another page.
   Same page: both halves run here. New page: it opens with the "arriving"
   class from the small script in its <head>. */
const pageOf = (u) => u.pathname.replace(/(index)?(\.html)?$/, "").replace(/\/$/, "");
let now = null; // the change that is running
function sweep(done, stay) {
  if (now?.covering) return void now.aim(done, stay); // a second choice before the page is covered wins
  now?.clear();
  const sheet = document.createElement("div"), bike = document.createElement("div");
  document.body.append(sheet, makeRider(bike));
  const me = {
    covering: true,
    aim(d, s) {
      (done = d), (stay = s);
      sheet.className = "sheet" + (s ? " stay" : "");
      bike.className = "sweeper" + (s ? " stay" : "");
    },
    clear() {
      sheet.remove(), bike.remove();
      if (now === me) now = null;
    },
  };
  me.aim(done, stay);
  now = me;
  const W = innerWidth, H = innerHeight, pad = H * 0.12, full = W + pad * 2, w = bike.offsetWidth;
  const slide = (d) => (sheet.style.transform = `translateX(${d}px) skewX(-9deg)`);
  const open = () => {
    const t0 = performance.now();
    ride((t) => {
      if (now !== me) return false;
      const p = clamp((t - t0) / 420, 0, 1);
      slide(full * (1 - (1 - p) ** 2.2));
      if (p === 1) return me.clear(), false;
    });
  };
  const t0 = performance.now();
  slide(-full);
  ride((t) => {
    if (now !== me) return false;
    const p = clamp((t - t0) / 400, 0, 1), d = p ** 1.5 * full;
    slide(d - full);
    bike.style.transform = `translateX(${d - pad - H * 0.08 - w * (0.5 - p * 0.75)}px)`;
    bike.roll((d * 240) / w);
    if (p < 1) return;
    me.covering = false;
    done();
    if (stay) requestAnimationFrame(open);
    else setTimeout(() => now === me && open(), 4000); // the next page never came
    return false;
  });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm.matches) return;
  const to = new URL(a.href), stay = pageOf(to) === pageOf(location);
  if (to.origin !== location.origin || (stay && !a.closest(".nav, .footer"))) return;
  e.preventDefault();
  if (window.turnPage) return void sweep(() => turnPage(a), true); // the one-file preview
  if (!stay) {
    return void sweep(() => {
      try { sessionStorage.sweep = Date.now(); } catch {}
      location.href = to.href;
    });
  }
  sweep(() => {
    const root = document.documentElement, spot = to.hash && document.getElementById(to.hash.slice(1));
    root.style.scrollBehavior = "auto";
    if (to.hash !== location.hash) history.pushState(null, "", to.hash || to.pathname);
    if (spot) {
      spot.scrollIntoView();
      spot.tabIndex = -1; // the keyboard and screen readers continue from here
      spot.focus({ preventScroll: true });
    } else scrollTo(0, 0);
    root.style.scrollBehavior = "";
  }, true);
});
addEventListener("pageshow", (e) => {
  if (!e.persisted) return; // the Back button brings the page back as it was left
  now?.clear();
});
addEventListener("animationend", (e) => e.animationName === "uncover" && document.documentElement.classList.remove("arriving"));
// Fetch a page when someone reaches for its link, so it is ready when the bike is
const ready = new Set([pageOf(location)]);
document.addEventListener("pointerover", (e) => {
  const a = e.target.closest?.("a[href]");
  if (!a || a.target || window.turnPage) return;
  const to = new URL(a.href);
  if (to.origin !== location.origin || ready.has(pageOf(to))) return;
  ready.add(pageOf(to));
  document.head.append(Object.assign(document.createElement("link"), { rel: "prefetch", href: to.pathname }));
});

/* The footer year keeps itself current */
document.querySelectorAll("[data-year]").forEach((s) => (s.textContent = Math.max(2026, new Date().getFullYear())));

/* ---------- App links ----------
   /app/ works for everyone. On a phone we skip it and open the right store. */
const STORE = /Android/i.test(navigator.userAgent) ? ANDROID_APP : /iPhone|iPad|iPod/i.test(navigator.userAgent) ? IOS_APP : "";
if (STORE) document.querySelectorAll("a[data-app]").forEach((a) => (a.href = STORE));
if (STORE === ANDROID_APP) {
  document.querySelectorAll(".cta").forEach((c) => {
    const a = c.querySelector(".android"), i = c.querySelector(".ios");
    if (!a || !i) return;
    c.prepend(a);
    a.classList.remove("line");
    i.classList.add("line");
  });
}

/* ---------- Home: the page delivers ----------
   One bag drives the road, the shelves, the phone, and the receipt.
   Money is in cents. Change a fee here and everything follows. */
const FEES = { delivery: 199, freeOver: 2500, firstMin: 1000, service: 0 };
const dataEl = document.getElementById("data");
if (dataEl) {
  const { items, hero: HERO, nights: NIGHTS } = JSON.parse(dataEl.textContent);
  const $ = (id) => document.getElementById(id);
  const usd = (c) => "$" + (c / 100).toFixed(2);
  const pic = (id) => `assets/p/${id}.webp`;
  const plural = (n) => `${n} item${n === 1 ? "" : "s"}`;
  const bag = new Map();
  const nights = new Set(); // which ready-made bags are in
  let mode = "me", phase = "cart", whole = false, run = 0;

  const count = () => [...bag.values()].reduce((a, q) => a + q, 0);
  const total = () => [...bag].reduce((a, [id, q]) => a + items[id].c * q, 0);
  function fee(t = total(), m = mode) {
    if (m === "plus" || t >= FEES.freeOver) return 0;
    if (m === "first" && t >= FEES.firstMin) return 0;
    return FEES.delivery;
  }
  // What the bag has to reach for free delivery
  const goalFor = () => (mode === "first" ? FEES.firstMin : FEES.freeOver);
  const MAX = 50;
  const say = (t) => ($("say").textContent = t);

  function change(id, n) {
    const q = clamp((bag.get(id) || 0) + n, 0, MAX);
    q ? bag.set(id, q) : bag.delete(id);
  }
  function put(id, n) {
    change(id, n);
    // taking something out of a ready-made bag means it is your own bag now
    nights.forEach((k) => Object.entries(NIGHTS[k].bag).some(([i, q]) => (bag.get(i) || 0) < q) && nights.delete(k));
    if (phase === "done") phase = "cart";
    draw();
    say(`${items[id].n} ${n > 0 ? "added" : "removed"}. ${plural(count())}, ${usd(total())}.`);
  }
  // A ready-made bag goes in next to what you already have. Press again to take it out.
  function toggleNight(k) {
    const on = !nights.has(k);
    Object.entries(NIGHTS[k].bag).forEach(([id, q]) => change(id, on ? q : -q));
    on ? nights.add(k) : nights.delete(k);
    if (phase === "done") phase = "cart";
    draw();
    say(`${NIGHTS[k].label} ${on ? "added" : "taken out"}. ${plural(count())}, ${usd(total())}.`);
  }
  function fill(entries) {
    bag.clear();
    nights.clear();
    entries.forEach(([id, q]) => bag.set(String(id), clamp(q, 1, MAX)));
    phase = "cart";
    draw();
    say(`${plural(count())} in the bag, ${usd(total())}.`);
  }

  /* ---- The road ---- */
  const road = $("road"), car = road.querySelector(".rider"), sky = $("sky"), heroEl = $("top");
  const shop = heroEl.querySelector(".shop-front"), dorm = heroEl.querySelector(".dorm"), mini = road.querySelector(".mini");
  let x = null, s = 1, top = 1, spot = 0, crossing = null, moving = false, atOrder = false;
  function drive() {
    if (moving) return;
    moving = true;
    ride(() => {
      const W = car.offsetWidth;
      if (!W) return (moving = false);
      const small = (innerWidth <= 640 ? 50 : 62) / W;
      const up = scrollY < 120 ? 1 : 0;
      const jump = calm.matches ? 1 : 0.14;
      top += (up - top) * jump;
      s = small + (1 - small) * top;
      const a = shop.getBoundingClientRect(), b = dorm.getBoundingClientRect(), m = mini.getBoundingClientRect();
      const from = top * (a.left + a.width * 0.42) + (1 - top) * 8;
      const to = top * (b.left + b.width * 0.18) + (1 - top) * (m.left - W * small * 0.86);
      const goal = crossing ? crossing.p : phase === "done" ? 1 : fee() ? clamp(total() / goalFor(), 0, 0.94) : 1;
      spot += (goal - spot) * (crossing ? 1 : jump);
      const want = from + (to - from) * spot;
      const before = x ?? want;
      x = want;
      car.style.transform = `translate(${x.toFixed(1)}px, ${((1 - top) * 5).toFixed(1)}px) scale(${s.toFixed(3)})`;
      if (Math.abs(x - before) > 0.02) car.roll((x * 240) / (W * s));
      const rest = !crossing && Math.abs(goal - spot) < 0.0008 && Math.abs(up - top) < 0.004;
      if (rest) return (moving = false);
    });
  }
  addEventListener("scroll", () => {
    document.body.classList.toggle("scrolled", scrollY > 120);
    drive();
  }, { passive: true });
  addEventListener("resize", drive);

  const roadBtn = $("roadBtn"), roadEmpty = $("roadEmpty"), appHref = roadBtn.href;
  let undo = null, undoing = 0;
  function emptyBag() {
    const was = { bag: [...bag], nights: [...nights] };
    halt();
    whole = false;
    fill([]);
    undo = was;
    clearTimeout(undoing);
    undoing = setTimeout(() => ((undo = null), drawRoad()), 7000);
    drawRoad();
    say("Your bag is empty. Undo is in the bar at the bottom.");
  }
  roadEmpty.addEventListener("click", () => {
    if (!undo) return emptyBag();
    const was = undo;
    fill(was.bag);
    was.nights.forEach((k) => nights.add(k));
    draw();
    say(`Everything is back. ${plural(count())}, ${usd(total())}.`);
  });
  function drawRoad() {
    const n = count(), t = total(), free = !fee();
    $("tally").textContent = n ? `${plural(n)} · ${usd(t)}` : "Your bag is empty";
    $("toFree").textContent = phase === "done" ? "Delivered" : !n ? "$1.99 flat, free over $25"
      : t >= FEES.freeOver ? "Free delivery"
      : mode === "plus" ? "Free delivery with Speedi+"
      : mode === "first" && free ? "Free first delivery"
      : `${usd(goalFor() - t)} to ${mode === "first" ? "a free first delivery" : "free delivery"}`;
    road.querySelector(".tally").classList.toggle("free", phase === "done" || (!!n && free));
    const lit = (n && free) || phase === "done";
    road.classList.toggle("lit", lit);
    heroEl.classList.toggle("lit", lit);
    const see = n && !atOrder;
    roadBtn.textContent = see ? "See your bag" : "Get the app";
    roadBtn.href = see ? "#phone" : appHref;
    if (!see && STORE) roadBtn.target = "_blank";
    else roadBtn.removeAttribute("target");
    // in the bar, "See your bag" has "Empty the bag" beside it, then a few seconds to take that back
    if (n) undo = null;
    const kept = document.activeElement === roadEmpty;
    roadEmpty.hidden = !see && !undo;
    roadEmpty.innerHTML = undo ? "Undo" : "Empty<span> the bag</span>";
    roadEmpty.setAttribute("aria-label", undo ? "Undo, put everything back" : "Empty the bag");
    if (kept && roadEmpty.hidden) roadBtn.focus({ preventScroll: true });
    drive();
  }
  new IntersectionObserver((e) => {
    atOrder = e[0].isIntersecting || e[0].boundingClientRect.top < 0;
    drawRoad();
  }, { rootMargin: "0px 0px -45% 0px" }).observe($("order"));

  /* ---- The hero: a bike brings a real item to the spot you tapped ---- */
  const drops = [];
  // where the button's items land: % across, share of the open street below the words
  const PRESETS = [[74, 0.4], [35, 0.5], [59, 0.62], [46, 0.62], [75, 0.7], [29, 0.42]];
  const PRESETS_PHONE = [[84, 0], [80, 0.5], [22, 0.55], [50, 0.72], [66, 0.8], [35, 0.8]];
  let brought = 0, next = 0, bikes = 0;
  function dropAt(px, py, id, gift) {
    const o = items[id], b = document.createElement("button");
    b.type = "button";
    b.className = "drop";
    b.style.left = px + "%";
    b.style.top = py + "px";
    b.style.setProperty("--r", (drops.length % 2 ? 5 : -5) + "deg");
    b.setAttribute("aria-label", `${o.n}, ${usd(o.c)}, ${gift ? "add to bag" : "remove"}`);
    b.innerHTML = `<img src="${pic(id)}" alt="" width="${o.w}" height="${o.h}"><span>${usd(o.c)}</span>`;
    b.dataset.id = id;
    b.gift = gift;
    b.first = !!gift; // the can that is there when the page opens
    b.fx = px / 100;
    b.fy = py / sky.offsetHeight;
    b.dataset.do = gift ? "Add to bag" : "Remove";
    const born = performance.now();
    b.addEventListener("click", () => {
      if (performance.now() - born < 350) return; // the same tap that ordered it
      if (!b.gift) return put(id, -1);
      b.gift = false;
      b.dataset.do = "Remove";
      b.setAttribute("aria-label", `${o.n}, ${usd(o.c)}, remove`);
      put(id, 1);
    });
    settle(b);
    sky.append(b);
    drops.push(b);
    if (!gift) put(id, 1);
  }
  function syncDrops() {
    const seen = {};
    [...drops].forEach((b) => {
      if (b.gift) return;
      const id = b.dataset.id;
      seen[id] = (seen[id] || 0) + 1;
      if (seen[id] <= (bag.get(id) || 0)) return;
      drops.splice(drops.indexOf(b), 1);
      if (heroEl.contains(document.activeElement) && document.activeElement === b) $("send").focus({ preventScroll: true });
      b.classList.add("off");
      setTimeout(() => b.remove(), 160);
    });
  }
  function nextItem() {
    const out = new Set(drops.map((b) => b.dataset.id));
    for (let i = 0; i < HERO.length; i++) {
      const id = String(HERO[(next + i) % HERO.length]);
      if (!out.has(id)) return (next = (next + i + 1) % HERO.length), id;
    }
    return null;
  }
  // The nearest spot where the whole item shows: clear of the menu bar, the road and the intro text
  function clearSpot(x, y, small) {
    const r = sky.getBoundingClientRect(), phone = innerWidth <= 640;
    const half = small ? 28 : phone ? 46 : 68, tall = small ? 38 : phone ? 54 : 82;
    const px = clamp(x, half, r.width - half), low = r.height - tall - 6;
    let py = clamp(y, tall, low);
    const t = heroEl.querySelector(".pitch").getBoundingClientRect(), t0y = t.top - r.top, t1y = t.bottom - r.top;
    if (px + r.left > t.left - half && px + r.left < t.right + half && py > t0y - tall && py < t1y + tall) {
      const over = t0y - tall, under = t1y + tall;
      py = under <= low ? under : Math.max(over, tall); // below the words, so a bike never has to squeeze in at the top
    }
    return [px, py];
  }
  const smallFirst = () => innerWidth <= 860;
  function firstSpot() {
    const r = sky.getBoundingClientRect(), h = heroEl.querySelector("h1").getBoundingClientRect();
    if (!smallFirst()) return openSpot(0);
    // on phones and narrow windows the first can sits in the gap beside the slogan's short line
    const tall = getComputedStyle(heroEl.querySelector(".tall")).display !== "none"; // the slogan is on three lines
    return clearSpot(r.width * (tall ? 0.7 : 0.78), h.top - r.top + h.height * (tall ? 0.49 : 0.17), true);
  }
  function openSpot(i) {
    const r = sky.getBoundingClientRect(), phone = innerWidth <= 640;
    const top = heroEl.querySelector(".pitch").getBoundingClientRect().bottom - r.top, room = r.height - top;
    const [px, py] = (phone ? PRESETS_PHONE : PRESETS)[i % 6], lap = Math.floor(i / 6) % 2;
    const half = phone ? 54 : 82, words = phone ? top : heroEl.querySelector("h1").getBoundingClientRect().bottom - r.top;
    return clearSpot((r.width * (px + lap * 7)) / 100, Math.max(top + room * (py - lap * 0.14), words + half));
  }
  // The window changed size: every item finds its place again
  function settle(b) {
    const r = sky.getBoundingClientRect();
    if (!r.height) return;
    const [x, y] = b.first ? firstSpot() : clearSpot(b.fx * r.width, b.fy * r.height);
    b.classList.toggle("small", b.first && smallFirst());
    b.style.left = (x / r.width) * 100 + "%";
    b.style.top = y + "px";
  }
  // iPhones also say "resize" when the address bar shrinks. The street stays the same size then, so nothing moves.
  let street = sky.offsetWidth + "x" + sky.offsetHeight;
  addEventListener("resize", () => {
    const now = sky.offsetWidth + "x" + sky.offsetHeight;
    if (now !== street) drops.forEach(settle);
    street = now;
  });
  bring = (cx, cy, first) => {
    const r = sky.getBoundingClientRect();
    const [px, py] = first ? firstSpot() : clearSpot(cx - r.left, cy - r.top);
    const pct = (px / r.width) * 100;
    if (!first) hint(++brought);
    const id = full() ? null : nextItem();
    if (calm.matches) return void (id && dropAt(pct, py, id, first));
    if (bikes > 5) return;
    if (id) new Image().src = pic(id);
    bikes++;
    const el = document.createElement("div");
    el.className = "bike";
    sky.after(makeRider(el));
    const w = el.offsetWidth, menu = Math.max(document.querySelector(".nav").getBoundingClientRect().bottom - r.top, 0);
    const y0 = Math.max(py - w * 0.52, menu + 16), x0 = -w - 10, stop = px - w * 0.42, end = r.width + 30;
    const inT = clamp((stop - x0) * 0.85, 420, 900), outT = clamp((end - stop) * 1.25, 520, 1300), t0 = performance.now();
    let dropped = false;
    el.style.transform = `translate(${x0}px, ${y0}px)`; // waits off screen, not in the corner
    ride((now) => {
      const t = now - t0;
      let at, tilt = 0;
      if (t < inT) {
        const p = Math.max(t / inT, 0);
        at = x0 + (stop - x0) * (1 - (1 - p) ** 2);
        tilt = p > 0.7 ? Math.sin(((p - 0.7) / 0.3) * Math.PI) * 7 : 0;
      } else {
        if (!dropped) {
          dropped = true;
          if (id) dropAt(pct, py, id, first);
        }
        const p = clamp((t - inT - 90) / outT, 0, 1);
        at = stop + (end - stop) * p * p;
        tilt = p < 0.35 ? Math.sin((p / 0.35) * Math.PI) * -15 : 0;
        if (p === 1) return bikes--, el.remove(), false;
      }
      el.style.transform = `translate(${at}px, ${y0}px) rotate(${tilt}deg)`;
      el.roll(((at - x0) * 240) / w);
    });
  };
  const STREET = 12; // items that fit on the first screen
  const full = () => drops.length >= Math.min(STREET, HERO.length);
  function hint(n) {
    if (n) $("send").textContent = n === 10 ? "10 bikes sent. Don't you have a paper due?" : "Send another";
    if (full()) $("send").textContent = "The street is full. See your bag";
    else if (!n && /full/.test($("send").textContent)) $("send").textContent = "Send another";
  }
  function preset(i, first) {
    const r = sky.getBoundingClientRect(), [x, y] = openSpot(i);
    bring(r.left + x, r.top + y, first);
  }
  $("send").addEventListener("click", () => (full() ? $("phone").scrollIntoView({ block: "start" }) : preset(brought + 1)));

  /* ---- Shelves ---- */
  const cells = [...document.querySelectorAll(".item")];
  cells.forEach((li) => {
    const id = li.dataset.id;
    li.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.classList.contains("less")) {
        put(id, -1);
        if (!bag.get(id)) li.querySelector(".more").focus({ preventScroll: true });
        return;
      }
      put(id, 1);
      toss(li);
    });
  });
  function toss(li) {
    if (calm.matches) return;
    li.classList.add("hop");
    setTimeout(() => li.classList.remove("hop"), 160);
    const img = li.querySelector("img"), a = img.getBoundingClientRect(), b = car.getBoundingClientRect();
    const f = img.cloneNode();
    f.className = "fly";
    f.style.cssText = `width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const ex = b.left + b.width * 0.2 - a.width / 2, ey = b.top + b.height * 0.2 - a.height / 2;
    f.animate(
      [
        { transform: `translate(${a.left}px, ${a.top}px)` },
        { transform: `translate(${(a.left + ex) / 2}px, ${Math.min(a.top, ey) - 60}px) scale(.8)`, offset: 0.45 },
        { transform: `translate(${ex}px, ${ey}px) scale(.18)` },
      ],
      { duration: 450, easing: "ease-in" }
    ).onfinish = () => f.remove();
  }
  document.querySelectorAll("[data-night]").forEach((b) => b.addEventListener("click", () => toggleNight(b.dataset.night)));
  const list2 = (a) => (a.length < 2 ? a[0] : a.slice(0, -1).join(", ") + " and " + a.at(-1));
  let shown = "";
  function drawShelves() {
    cells.forEach((li) => {
      const q = bag.get(li.dataset.id) || 0;
      li.querySelector(".less").hidden = li.querySelector(".n").hidden = !q;
      li.querySelector(".n").textContent = q;
      li.querySelector(".more").disabled = q >= MAX;
    });
    document.querySelectorAll("[data-night]").forEach((b) => b.setAttribute("aria-pressed", nights.has(b.dataset.night)));
    // what the ready-made bag put in, right under the buttons
    const box = $("packed"), on = nights.size > 0;
    box.classList.toggle("open", on);
    box.setAttribute("aria-hidden", !on);
    box.querySelector("a").tabIndex = on ? 0 : -1;
    if (!on) return void (shown = "");
    const names = [...nights].map((k) => NIGHTS[k].label), f = fee();
    $("packedText").innerHTML = `<b>${list2(names)} ${names.length > 1 ? "are" : "is"} packed.</b> ${plural(count())}, ${usd(total())}. ${f ? `Delivery is ${usd(f)}.` : "Delivery is free."}`;
    const key = [...bag].join();
    if (key === shown) return;
    const before = new Set(shown.split(",").filter((_, i) => i % 2 === 0));
    let n = 0;
    $("packedItems").innerHTML = [...bag].map(([id, q]) => `<li${before.has(id) ? "" : ` class="pop" style="animation-delay:${n++ * 55}ms"`}><img src="${pic(id)}" alt="${items[id].n}" width="${items[id].w}" height="${items[id].h}">${q > 1 ? `<b>${q}</b>` : ""}</li>`).join("");
    shown = key;
  }

  /* ---- The phone ---- */
  const screen = $("screen"), STAGES = [["Placed", 0], ["Packing", 0.1], ["On the way", 0.26], ["Arriving", 0.84], ["Delivered", 1]];
  const BAR = '<div class="bar" aria-hidden="true"><span>9:41</span><svg viewBox="0 0 44 13" fill="#141414"><path d="M0 9h2.6v4H0zM4 6.4h2.6V13H4zM8 3.4h2.6V13H8z"/><path d="M12 0"/><rect x="18" y="1.2" width="21" height="10.6" rx="3.2" fill="none" stroke="#141414" stroke-width="1.2"/><rect x="19.9" y="3.1" width="17.2" height="6.8" rx="1.7"/><path d="M40.4 4.8v3.4c1.1-.3 1.7-.9 1.7-1.7s-.6-1.4-1.7-1.7z"/></svg></div>';
  const line = (id, q, steps) => {
    const o = items[id];
    return `<div class="row"><img src="${pic(id)}" alt="" width="${o.w}" height="${o.h}"><div><b>${o.n}</b>${o.s}  <em>${usd(o.c * q)}</em></div>${
      steps ? `<span class="q"><button type="button" data-less="${id}" aria-label="Remove one ${o.n}">\u2212</button><span>${q}</span><button type="button" data-more="${id}" aria-label="Add one ${o.n}">+</button></span>` : `<em>×${q}</em>`
    }</div>`;
  };
  function drawPhone() {
    const n = count(), t = total(), list = [...bag];
    if (phase !== "cart") return;
    if (list.length <= 2) whole = false;
    if (!n) {
      screen.innerHTML = `${BAR}<h3>Cart</h3><div class="card"><b>Nothing in here yet</b><p class="away">Tap something on the shelves, or start with a movie night.</p></div><button class="pay" type="button" data-fill>Pack a movie night</button>`;
      return;
    }
    const rows = whole ? list.length : innerHeight < 700 ? 2 : 4, more = list.length - rows, f = fee();
    screen.innerHTML = `${BAR}<h3>Cart</h3><div class="card${whole ? " whole" : ""}"><b>${plural(n)}</b><div class="rows">${list.slice(0, rows).map(([id, q]) => line(id, q, true)).join("")}</div>${more > 0 || whole ? `<button class="all" type="button" data-all>${whole ? "Show less" : `See whole cart · ${more} more`}</button>` : ""}
      <p class="fees"><span>Delivery</span><b>${f ? usd(f) : "Free"}</b></p>
      <p class="away">${!fee() ? "<b>Free delivery</b> on this order" : `<b>${usd(goalFor() - t)}</b> to free delivery · ${mode === "first" ? "first order" : "free over $25"}`}</p><div class="meter"><i style="width:${clamp((t / goalFor()) * 100, 3, 100)}%"></i></div></div>
      <button class="pay" type="button" data-checkout>Checkout · ${usd(t + fee() + FEES.service)}</button>`;
  }
  function drawTrack(p) {
    const i = STAGES.findLastIndex(([, at]) => p >= at), sec = Math.round(p * 570);
    if (phase !== "moving" && phase !== "done") return;
    if (!screen.querySelector(".stage")) {
      screen.innerHTML = `${BAR}<h3 tabindex="-1">Your order</h3><div class="stage"><b></b><p class="clock"></p></div><ol class="five">${STAGES.map(([n]) => `<li>${n}</li>`).join("")}</ol>
        <p class="cap">Sped up. Our average is about 9.5 minutes.</p><div class="card"><b>${plural(count())}</b><div class="rows">${[...bag].slice(0, innerHeight < 700 ? 1 : 3).map(([id, q]) => line(id, q)).join("")}</div></div>`;
      screen.querySelector("h3").focus({ preventScroll: true });
    }
    const b = screen.querySelector(".stage b");
    if (b.textContent !== STAGES[i][0]) {
      b.textContent = STAGES[i][0];
      say(STAGES[i][0]);
    }
    screen.querySelector(".clock").textContent = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    screen.querySelectorAll(".five li").forEach((li, n) => li.classList.toggle("on", n <= i));
  }
  function checkout() {
    phase = "moving";
    screen.textContent = "";
    const me = ++run, t0 = performance.now(), T = calm.matches ? 1 : 7000;
    crossing = { p: 0 };
    if ($("phone").getBoundingClientRect().top < 76) $("phone").scrollIntoView({ block: "start" });
    drawTrack(0);
    drive();
    ride((now) => {
      if (me !== run) return false;
      const p = clamp((now - t0) / T, 0, 1);
      crossing.p = p;
      drawTrack(p);
      if (p < 1) return;
      crossing = null;
      phase = "done";
      drawTrack(1);
      const get = `<a class="pay" href="${STORE || "/app/"}">Get the app and do it for real</a><button class="pay" type="button" data-again>Order again</button>`;
      screen.querySelector(".card").remove();
      screen.insertAdjacentHTML("beforeend", get);
      drawRoad();
      drawSlip();
      return false;
    });
  }
  function halt() {
    run++;
    crossing = null;
    phase = "cart";
  }
  screen.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { less, more } = b.dataset, id = less || more;
    if (id) {
      put(id, more ? 1 : -1);
      (screen.querySelector(`[data-${more ? "more" : "less"}="${id}"]`) || screen.querySelector("button"))?.focus({ preventScroll: true });
    } else if ("checkout" in b.dataset) checkout();
    else if ("fill" in b.dataset) {
      toggleNight("movie");
      screen.querySelector("button")?.focus({ preventScroll: true });
    }
    else if ("all" in b.dataset) {
      whole = !whole;
      drawPhone();
      screen.querySelector("[data-all]")?.focus({ preventScroll: true });
    }
    else if ("again" in b.dataset) {
      halt();
      draw();
      screen.querySelector("button")?.focus({ preventScroll: true });
    }
  });

  /* ---- The receipt ---- */
  function noteFor(t, f) {
    const left = usd(goalFor() - t), over = t >= FEES.freeOver;
    if (mode === "first") return `Your first delivery is free on an order of $10 or more.${f && t ? ` Add ${left} to get there.` : ""}`;
    if (mode === "friends") return over ? "One cart, one delivery. You're over $25, so there's no delivery fee to split." : "One cart, one delivery. Everyone pays for their own and splits the $1.99, or one person pays for it all.";
    if (mode === "plus") return `Free delivery on every order. 7 days free, then $5.99 a month. Renews until you cancel.${over ? " This bag is over $25, so it's free without it too." : ""}`;
    return over ? "Your bag is over $25, so delivery is free." : t ? `Add ${left} and delivery is free.` : "Delivery is a flat $1.99, and free once your bag reaches $25.";
  }
  function drawSlip() {
    const list = [...bag], t = total(), f = fee();
    const why = f ? "" : t >= FEES.freeOver ? ", over $25" : mode === "first" ? ", first order" : ", Speedi+";
    const split = mode === "friends" && f ? `<div class="fee"><dt>Split 4 ways</dt><dd>about $0.50 each</dd></div>` : "";
    $("slip").innerHTML = `<h3>Speedi</h3><p class="at">140 W Franklin St, Chapel Hill</p><dl>${list
      .map(([id, q]) => `<div><dt>${q > 1 ? q + " × " : ""}${items[id].n}</dt><dd>${usd(items[id].c * q)}</dd></div>`)
      .join("")}<div class="fee"><dt>Delivery${why}</dt><dd>${f ? usd(f) : "Free"}</dd></div>${split}<div class="fee"><dt>Service fee</dt><dd>${usd(FEES.service)}</dd></div></dl>${
      list.length
        ? `<p class="sum">${usd(t + f + FEES.service)}</p><p>plus tax and tip</p><p class="tiny">Sample receipt. Prices from October 2026.</p>`
        : `<p class="wait">Add a snack and the rest prints here.</p>`
    }${phase === "done" ? '<span class="stamp">Delivered</span>' : ""}`;
    $("note").textContent = noteFor(t, f);
    document.querySelectorAll("[data-fee]").forEach((b) => {
      const w = fee(t, b.dataset.fee);
      b.textContent = !w ? "Free" : b.dataset.fee === "friends" ? "$0.50 each" : b.dataset.fee === "first" && !t ? "Free from $10" : usd(w);
    });
    $("share").hidden = $("empty").hidden = !bag.size;
  }
  document.querySelectorAll('[name="way"]').forEach((r) =>
    r.addEventListener("change", () => {
      mode = r.value;
      if (phase === "done") phase = "cart";
      draw();
    })
  );
  $("empty").addEventListener("click", () => {
    emptyBag();
    screen.querySelector("button")?.focus({ preventScroll: true });
  });

  /* ---- Text the bag to a friend. The link opens the page with the same bag. ---- */
  const shareBtn = $("share"), shareLabel = shareBtn.textContent;
  shareBtn.addEventListener("click", async () => {
    const f = fee(), names = [...bag].map(([id, q]) => (q > 1 ? q + " " : "") + items[id].n).join(", ");
    // The ready-made texts quote a total, so only use one when the bag is exactly that bag
    const k = nights.size === 1 && [...nights][0], same = k && Object.entries(NIGHTS[k].bag).every(([id, q]) => bag.get(id) === q) && bag.size === Object.keys(NIGHTS[k].bag).length;
    const text = same && (mode === "me" || mode === "friends") ? NIGHTS[k].text : `Speedi run: ${names}. ${usd(total())} plus ${f ? "delivery, tax, and tip" : "tax and tip, delivery's free"}. Who's in?`;
    const url = "https://www.speedi.delivery/?bag=" + [...bag].map(([id, q]) => `${id}.${q}`).join("-");
    try {
      if (STORE && navigator.share) return void (await navigator.share({ text, url }));
      await navigator.clipboard.writeText(`${text} ${url}`);
      shareBtn.textContent = "Copied. Paste it in the chat";
    } catch (err) {
      if (err.name === "AbortError") return;
      shareBtn.textContent = "Couldn't copy. Screenshot the receipt";
    }
    setTimeout(() => (shareBtn.textContent = shareLabel), 2600);
  });

  function draw() {
    if (phase === "moving") halt();
    syncDrops();
    hint();
    drawShelves();
    drawPhone();
    drawSlip();
    drawRoad();
  }

  /* ---- Opening ---- */
  const packed = (new URLSearchParams(location.search).get("bag") || "").split("-").slice(0, 25)
    .map((p) => p.split(".")).map(([id, q = "1"]) => [id, parseInt(q, 10)])
    .filter(([id, q]) => Object.hasOwn(items, id) && q > 0);
  if (packed.length) {
    fill(packed);
    $("send").textContent = "A friend packed your bag. Add something";
  } else {
    draw();
    const open = () => scrollY < 80 && !drops.length && !bag.size && preset(0, true);
    if (calm.matches) open();
    else document.fonts.ready.then(() => setTimeout(open, 700));
  }
}

/* ---------- Terms and Privacy: the bike rides as you read ---------- */
document.querySelectorAll(".readway").forEach((readway) => {
  const rider = readway.querySelector(".rider");
  const doc = readway.nextElementSibling;
  const toc = doc.querySelector(".toc");
  const marks = [...toc.querySelectorAll("a")];
  const parts = marks.map((a) => doc.querySelector(a.hash));
  let queued = false;
  const update = () => {
    queued = false;
    const r = doc.getBoundingClientRect();
    if (!r.height) return;
    const p = Math.min(Math.max((140 - r.top) / (r.height - innerHeight + 140), 0), 1);
    const x = p * (readway.clientWidth - rider.offsetWidth);
    rider.style.transform = `translateX(${x}px)`;
    rider.roll((x * 240) / rider.offsetWidth);
    let now = 0;
    parts.forEach((s, i) => s.getBoundingClientRect().top < 190 && (now = i));
    if (p >= 1) now = parts.length - 1;
    marks.forEach((a, i) => a.classList.toggle("now", i === now));
  };
  const ask = () => !queued && (queued = true) && requestAnimationFrame(update);
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  update();

  // Contents: always open beside the text, folded away on phones
  const wide = matchMedia("(min-width: 901px)");
  const fit = () => (toc.open = wide.matches);
  wide.addEventListener("change", fit);
  fit();
  toc.addEventListener("click", (e) => e.target.closest("a") && !wide.matches && (toc.open = false));
});

/* ---------- Forms (sent to our inbox by FormSubmit) ---------- */
document.querySelectorAll("form.form").forEach((form) => {
  const applying = form.id === "applyForm";
  const btn = form.querySelector("button[type=submit]");
  const note = form.querySelector(".form-note");
  const label = btn.textContent;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    btn.disabled = true;
    btn.textContent = "Sending";
    try {
      data.append("_subject", applying ? "New Speedi job application" : "New Speedi contact message");
      const res = await fetch("https://formsubmit.co/ajax/contact@speedi.delivery", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(res.status);
      const out = await res.json().catch(() => ({}));
      if (String(out.success) === "false") throw new Error(out.message); // FormSubmit can refuse with a 200
      form.querySelectorAll("input, textarea, select").forEach((f) => (f.disabled = true));
      btn.textContent = "Sent";
      note.textContent = note.dataset.sent;
    } catch {
      data.delete("_subject");
      const body = [...data].map(([k, v]) => `${k}: ${v}`).join("\n");
      btn.disabled = false;
      btn.textContent = label;
      note.textContent = "That didn't send. We opened an email with your message instead, or write to contact@speedi.delivery.";
      location.href = `mailto:contact@speedi.delivery?subject=${encodeURIComponent(applying ? "Speedi job application" : "Speedi contact")}&body=${encodeURIComponent(body)}`;
    }
  });
});
