const SKILLS = [
  { group: "Programming languages", items: [
    ["C++", "cplusplus.webp", "Used throughout my coursework to practise algorithms and data structures, with a focus on efficient code and how memory and pointers work."],
    ["Java", "java.svg", "My main language for object-oriented programming: designing classes, using inheritance and interfaces, and structuring larger programs."],
    ["Python", "python.webp", "Quick scripts and small programs, such as processing data and automating repetitive tasks."],
    ["JavaScript", "javascript.webp", "Making web pages interactive: responding to clicks and input, updating content and adding animations, including on this site."],
    ["PHP", "php.webp", "Server-side scripting for web apps on Apache, such as handling form submissions and reading or writing MySQL data."],
    ["TypeScript", null, "Typed JavaScript for larger web apps; CertChain is written in TypeScript end to end, from the pages to the API routes."],
    ["Solidity", null, "Writing and deploying smart contracts on Ethereum; I wrote CertChain's contract for issuing, revoking and verifying certificates on Sepolia."],
    ["SQL", "sql.webp", "Writing queries to create tables and to insert, select, update and delete data, including filtering, sorting and joins."],
  ]},
  { group: "Web development", items: [
    ["HTML5 & CSS3", "htmlcss.webp", "Structuring pages with semantic HTML and styling them with CSS, including Flexbox and Grid layouts."],
    ["Next.js", null, "Building full web apps with pages, routing and API routes in one project, as in CertChain, deployed on Vercel."],
    ["DOM manipulation", null, "Using JavaScript to find and change elements on a page while it's open, such as showing, hiding or updating content."],
    ["Form validation", null, "Checking what users type before a form is submitted, like required fields, email format and matching passwords, with clear error messages."],
    ["Responsive layouts", null, "Pages that adapt to different screen sizes, so they work well on phones, tablets and desktops."],
  ]},
  { group: "Databases & servers", items: [
    ["MySQL", "mysql.webp", "Creating databases and tables and managing their data, often through phpMyAdmin while building web apps locally."],
    ["XAMPP", "xampp.webp", "Running Apache, MySQL and PHP on my own computer to build and test web apps before putting them online."],
    ["Tables & relationships", null, "Setting up tables with primary keys and linking related tables with foreign keys, such as users and their orders."],
  ]},
  { group: "Blockchain", items: [
    ["Smart contract integration", null, "Connecting web apps to smart contracts on the Sepolia testnet: FundChain's backend records donation hashes, and CertChain issues, revokes and verifies certificates on-chain."],
    ["Transaction relaying", null, "As FundChain's relayer, signing and submitting transactions on behalf of the app, so users don't need their own crypto wallet."],
    ["MetaMask wallet integration", null, "Letting users sign in and send transactions with their own wallet; in CertChain, campus staff issue and revoke certificates through MetaMask."],
    ["SHA-256 & Keccak-256 hashing", null, "Turning data into a fixed fingerprint so any later change can be detected: Keccak-256 for FundChain donations and SHA-256 for CertChain's certificate PDFs."],
  ]},
  { group: "CS fundamentals", items: [
    ["Algorithm & programming", null, "Breaking problems into steps and turning that logic into working code with variables, conditions, loops and functions."],
    ["Object-oriented programming", null, "Organising code into classes and objects, using encapsulation, inheritance and polymorphism."],
    ["Data structures", null, "Arrays, linked lists, stacks, queues, trees and graphs, and choosing the right one for a problem."],
    ["Database systems", null, "How relational databases work: modelling data into tables, normalising them and querying them with SQL."],
  ]},
  { group: "Tools", items: [
    ["Git & GitHub", "git.webp", "Tracking changes with Git and using GitHub to store, share and collaborate on code."],
    ["VS Code", "vscode.webp", "My main code editor, with extensions for formatting, live previews and Git."],
    ["Figma", "figma.webp", "Sketching wireframes and UI mock-ups to plan a page before coding it."],
    ["Trello", "trello.webp", "Planning and tracking sprint tasks with my team on FundChain."],
  ]},
];

const skillList = document.getElementById("skillGroups");
skillList.innerHTML = SKILLS.map(({ group, items }) => `
  <div class="skill-group">
    <dt data-count="${items.length}"><span>${group}</span></dt>
    <dd>${items.map(([name, logo, info]) =>
      `<button type="button" class="chip" data-info="${info}" aria-expanded="false">${logo ? `<img src="assets/logos/${logo}" alt="" width="18" height="18">` : ""}${name}</button>`
    ).join("")}</dd>
  </div>`).join("");


// Skill explanations: hover on desktop, tap on phones.
const tip = document.getElementById("skillTip");
let openChip = null;

function showTip(chip) {
  if (openChip && openChip !== chip) openChip.setAttribute("aria-expanded", "false");
  openChip = chip;
  chip.setAttribute("aria-expanded", "true");
  tip.innerHTML = `<strong>${chip.textContent}</strong>${chip.dataset.info}`;
  tip.hidden = false;
  chip.setAttribute("aria-describedby", "skillTip");

  const r = chip.getBoundingClientRect();
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  let top = r.top + scrollY - th - 10;
  if (r.top - th - 10 < 70) top = r.bottom + scrollY + 10; // not enough room above
  const left = Math.max(16, Math.min(r.left + r.width / 2 - tw / 2, innerWidth - tw - 16));
  tip.style.top = top + "px";
  tip.style.left = left + scrollX + "px";
}

function hideTip() {
  if (!openChip) return;
  openChip.setAttribute("aria-expanded", "false");
  openChip.removeAttribute("aria-describedby");
  openChip = null;
  tip.hidden = true;
}

skillList.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") showTip(chip); });
  chip.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hideTip(); });
  chip.addEventListener("focus", () => showTip(chip));
  chip.addEventListener("blur", hideTip);
  chip.addEventListener("click", e => {
    e.stopPropagation();
    if (openChip === chip && e.pointerType !== "mouse") hideTip();
    else showTip(chip);
  });
});
document.addEventListener("click", hideTip);
document.addEventListener("keydown", e => { if (e.key === "Escape") hideTip(); });
window.addEventListener("resize", hideTip);


// The name "tunes in" from static when the page loads.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const GLYPHS = "#%&@$/\\<>[]{}=+*?01";

function tuneIn(el, delay) {
  const final = el.textContent;
  const duration = 700;
  let start = null;

  function frame(now) {
    if (start === null) start = now + delay;
    const progress = Math.max(0, (now - start) / duration);
    const settled = Math.floor(progress * final.length);
    el.textContent = [...final].map((ch, i) =>
      i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    ).join("");
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  }
  requestAnimationFrame(frame);
}

if (!reduceMotion) {
  document.querySelectorAll(".name-line").forEach((line, i) => tuneIn(line, i * 160));
}


// Highlight the nav link for the section on screen.
const navLinks = [...document.querySelectorAll(".nav-links a, .quickbar a")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link =>
      link.setAttribute("aria-current", link.hash === "#" + entry.target.id ? "true" : "false"));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();


// Background: this site's own source code typing itself out in random,
// overlapping fragments spread over the whole page (they scroll with it).
const rain = document.getElementById("codeRain");
const rctx = rain.getContext("2d");
const CORRUPT = "#%&@$/\\<>[]{}=+*?01";
let codeLines = [];
let typers = [];
let codeColor = "";
let pageHeight = 0;

async function loadSourceLines() {
  const chunks = [];
  const inlineStyle = document.querySelector("style");
  const inlineScript = [...document.scripts].find(s => !s.src && s.textContent.length > 200);
  if (inlineStyle && inlineScript) {
    chunks.push(inlineStyle.textContent, inlineScript.textContent);
  } else {
    for (const url of ["css/style.css", "js/main.js"]) {
      try { chunks.push(await (await fetch(url)).text()); } catch (e) { /* skip */ }
    }
  }
  chunks.push(document.querySelector("main").innerHTML);
  return chunks.join("\n").split("\n")
    .map(line => line.replace(/\s+$/, ""))
    .filter(line => line.trim().length > 3 && line.length < 90 && !line.includes("base64"));
}

function sizeRain() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  rain.width = innerWidth * dpr;
  rain.height = innerHeight * dpr;
  rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  codeColor = "rgba(255, 255, 255, .075)"; // blended with difference, so it shows on light and dark sections
  pageHeight = document.documentElement.scrollHeight;
}

function overlaps(a, b) {
  const gap = 18;
  return a.x < b.x + b.w + gap && b.x < a.x + a.w + gap &&
         a.y - a.size < b.y - b.size + b.h + gap && b.y - b.size < a.y - a.size + a.h + gap;
}

// try a few random spots until the fragment doesn't land on top of another one
function placeTyper(t) {
  for (let tries = 0; tries < 30; tries++) {
    t.x = Math.random() * Math.max(innerWidth - t.w * 0.6, 40) - 20;
    t.y = Math.random() * pageHeight;
    if (!typers.some(other => other !== t && overlaps(t, other))) return true;
  }
  return false;
}

function newTyper(randomProgress) {
  const start = Math.floor(Math.random() * codeLines.length);
  // sometimes stitch together lines from two unrelated places
  let lines = codeLines.slice(start, start + 1 + Math.floor(Math.random() * 7));
  if (Math.random() < 0.35) {
    const other = Math.floor(Math.random() * codeLines.length);
    lines = lines.concat(codeLines.slice(other, other + 1 + Math.floor(Math.random() * 3)));
  }
  const fast = Math.random() < 0.25;
  const size = 10 + Math.floor(Math.random() * 6);
  const indents = lines.map(() => (Math.random() < 0.3 ? Math.floor(Math.random() * 6) * 14 : 0));
  const longest = Math.max(...lines.map((l, i) => l.length * size * 0.6 + indents[i]));
  const typer = {
    lines,
    indents,
    w: longest,
    h: lines.length * size * 1.45,
    x: 0,
    y: 0,
    size,
    alpha: 0.6 + Math.random() * 0.8,
    speed: fast ? 90 + Math.random() * 120 : 8 + Math.random() * 40,   // characters per second
    typed: randomProgress ? Math.random() * 200 : 0,
    total: lines.join("").length,
    hold: 1 + Math.random() * 4,
    fade: 1,
    stutter: 0,
    shift: 0,
  };
  return placeTyper(typer) ? typer : null;
}

let lastTime = performance.now();
function drawRain(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;
  const scroll = window.scrollY;
  rctx.clearRect(0, 0, innerWidth, innerHeight);
  rctx.fillStyle = codeColor;

  // finished fragments make room for new ones in free space
  typers = typers.filter(Boolean);
  while (typers.length < targetCount) {
    const t = newTyper(false);
    if (!t) break;
    typers.push(t);
  }

  typers.forEach((t, k) => {
    // type forward; sometimes stall, sometimes delete a few characters
    if (t.typed < t.total) {
      if (Math.random() < 0.012) t.stutter = 0.2 + Math.random() * 0.8;
      if (t.stutter > 0) t.stutter -= dt;
      else t.typed += t.speed * dt * (Math.random() < 0.03 ? -5 : 1);
    } else if (t.hold > 0) {
      t.hold -= dt;
    } else {
      t.fade -= dt / 1.2;
      if (t.fade <= 0) { typers[k] = null; return; }
    }

    // a short sideways jump now and then
    if (t.shift > 0) t.shift -= dt;
    else if (Math.random() < 0.002) t.shift = 0.08 + Math.random() * 0.12;

    const y = t.y - scroll;
    const blockHeight = t.lines.length * t.size * 1.45;
    if (y < -blockHeight || y > innerHeight + t.size) return; // off screen

    const corrupt = Math.random() < 0.02;
    const dx = t.shift > 0 ? (Math.random() - 0.5) * 16 : 0;
    rctx.globalAlpha = Math.max(t.fade, 0) * t.alpha;
    rctx.font = `${t.size}px "IBM Plex Mono", ui-monospace, monospace`;
    let left = Math.max(0, Math.floor(t.typed));
    t.lines.forEach((line, i) => {
      if (left <= 0) return;
      let shown = line.slice(0, left);
      left -= line.length;
      if (corrupt) {
        shown = [...shown].map(ch => (Math.random() < 0.15 ? CORRUPT[Math.floor(Math.random() * CORRUPT.length)] : ch)).join("");
      }
      const cursor = left < 0 && Math.floor(now / 380) % 2 ? "_" : "";
      rctx.fillText(shown + cursor, t.x + t.indents[i] + dx, y + i * t.size * 1.45);
    });
  });
  rctx.globalAlpha = 1;
  if (!reduceMotion) requestAnimationFrame(drawRain);
}

let targetCount = 0;
function spawnTypers() {
  // roughly 16 fragments per screen-height of page, fewer on phones
  const perScreen = innerWidth < 600 ? 9 : 16;
  targetCount = Math.round(perScreen * pageHeight / innerHeight);
  typers = [];
  for (let i = 0; i < targetCount; i++) {
    const t = newTyper(true);
    if (t) typers.push(t);
  }
}

loadSourceLines().then(lines => {
  codeLines = lines;
  if (!codeLines.length) return;
  sizeRain();
  spawnTypers();
  if (reduceMotion) {
    // no animation: a still scatter of fully typed fragments, redrawn on scroll
    typers.forEach(t => { t.typed = t.total; t.hold = Infinity; });
    drawRain(performance.now());
    window.addEventListener("scroll", () => drawRain(performance.now()), { passive: true });
    return;
  }
  requestAnimationFrame(drawRain);
});

window.addEventListener("resize", () => { sizeRain(); spawnTypers(); });
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sizeRain);


// Welcome screen: live Jakarta clock, cursor parallax and a short boot sequence on first visit.
const hudClock = document.getElementById("hudClock");
if (hudClock) {
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const tick = () => { hudClock.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 1000);
}

const welcome = document.getElementById("welcome");
if (welcome && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  let raf = 0;
  welcome.addEventListener("pointermove", (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = welcome.getBoundingClientRect();
      welcome.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
      welcome.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
  });
  welcome.addEventListener("pointerleave", () => {
    welcome.style.setProperty("--px", 0);
    welcome.style.setProperty("--py", 0);
  });
}

const boot = document.getElementById("boot");
const bootText = document.getElementById("bootText");
let seenBoot = false;
try { seenBoot = sessionStorage.getItem("rma-boot") === "1"; sessionStorage.setItem("rma-boot", "1"); } catch (e) {}
if (boot && !reduceMotion && !seenBoot) {
  const lines = [
    "> booting portfolio.sys",
    "> loading profile: reyhan_mikola_ansori",
    "> mounting projects: fundchain, certchain, quest, v-phone",
    "> status: open_to_internships  [ok]",
    "> access granted",
  ];
  boot.classList.add("on");
  let li = 0, ci = 0, done = false;
  const finish = () => {
    if (done) return;
    done = true;
    boot.classList.add("off");
    setTimeout(() => boot.remove(), 460);
  };
  boot.addEventListener("click", finish);
  const type = () => {
    if (done) return;
    if (li >= lines.length) { setTimeout(finish, 280); return; }
    ci += 3;
    const shown = lines.slice(0, li).join("\n") + (li ? "\n" : "") + lines[li].slice(0, ci);
    bootText.textContent = shown + "_";
    if (ci >= lines[li].length) { li++; ci = 0; setTimeout(type, 110); }
    else setTimeout(type, 16);
  };
  type();
} else if (boot) {
  boot.remove();
}


// Copy the email address with one tap.
const copyBtn = document.getElementById("copyEmail");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyBtn.textContent = "Copied \u2713";
    } catch (e) {
      copyBtn.textContent = copyBtn.dataset.email;
    }
    setTimeout(() => { copyBtn.textContent = "Copy email"; }, 2200);
  });
}


// Tech stacks read better as small tags than as a comma list.
document.querySelectorAll(".tech").forEach(el => {
  const items = el.textContent.split(/,\s*(?![^()]*\))/).map(t => t.trim()).filter(Boolean);
  el.replaceChildren(...items.map(t => { const s = document.createElement("span"); s.textContent = t; return s; }));
});
