/* ============ LOADING SCREEN ============
   The cookie gets a new bite taken out of it as the percent goes up.
   The percent is a timed animation (not a real download), so it always
   finishes in about LOAD_TIME milliseconds. */

const LOAD_TIME = 3000;          // total time of the loading animation (ms)
const BITE_COUNT = 14;           // how many bites the cookie gets
const BITE_RADIUS = 40;          // size of each bite
const SEEN_KEY = "cookieLoaderSeen";

const loader = document.getElementById("loader");
const percentEl = document.getElementById("loaderPercent");
const bitesGroup = document.getElementById("bites");

function finishLoading() {
  loader.classList.add("done");
  document.body.classList.remove("is-loading");
  sessionStorage.setItem(SEEN_KEY, "1");
}

function buildBites() {
  // Bites spiral from the outer edge of the cookie into the center.
  const NS = "http://www.w3.org/2000/svg";
  const bites = [];
  for (let i = 0; i < BITE_COUNT; i++) {
    const t = i / (BITE_COUNT - 1);           // 0 -> 1
    const distance = 120 * (1 - t);           // from the edge toward the middle
    const angle = (i * 137.5 + 20) * Math.PI / 180;
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 100 + distance * Math.cos(angle));
    c.setAttribute("cy", 100 + distance * Math.sin(angle));
    c.setAttribute("r", BITE_RADIUS);
    c.style.display = "none";
    bitesGroup.appendChild(c);
    bites.push(c);
  }
  return bites;
}

// One last big "gulp" at 100% so no crumbs are left behind
function buildLastGulp() {
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("cx", 100);
  c.setAttribute("cy", 100);
  c.setAttribute("r", 130);
  c.style.display = "none";
  bitesGroup.appendChild(c);
  return c;
}

function runLoader() {
  const bites = buildBites();
  const lastGulp = buildLastGulp();
  const start = performance.now();
  let shown = 0;

  function tick(now) {
    const progress = Math.min((now - start) / LOAD_TIME, 1);
    percentEl.textContent = Math.round(progress * 100) + "%";

    // Reveal bites in step with the percent
    const target = Math.floor(progress * BITE_COUNT);
    while (shown < target) {
      bites[shown].style.display = "";
      shown++;
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      // Make sure the last bite is shown, then open the site
      bites.forEach((b) => (b.style.display = ""));
      lastGulp.style.display = "";
      setTimeout(finishLoading, 350);
    }
  }
  requestAnimationFrame(tick);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (sessionStorage.getItem(SEEN_KEY) || reduceMotion) {
  // Skip the animation for repeat visits in the same tab, or if the visitor prefers less motion
  loader.style.display = "none";
  document.body.classList.remove("is-loading");
} else {
  runLoader();
}

/* ============ MOBILE MENU ============ */
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

// Close the menu after tapping a link
siteNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
});

/* ============ ORDER BUTTONS ============
   Until you paste a real Stripe Payment Link into a button,
   it shows a short message instead of going to a broken page. */
const toast = document.getElementById("toast");
let toastTimer;

document.querySelectorAll("a.buy").forEach((button) => {
  button.addEventListener("click", (e) => {
    if (button.getAttribute("href").includes("PASTE_STRIPE_LINK_HERE")) {
      e.preventDefault();
      toast.textContent = "Online ordering opens soon. Please check back shortly!";
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => (toast.hidden = true), 3500);
    }
  });
});

/* ============ FOOTER YEAR ============ */
document.getElementById("year").textContent = new Date().getFullYear();
