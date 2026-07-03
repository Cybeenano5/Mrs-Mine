// ==========================
// Element References
// ==========================
const loader = document.getElementById("loader");
const main = document.getElementById("main");
const stars = document.getElementById("stars");
const btn = document.getElementById("startBtn");
const scene = document.getElementById("envelopeScene");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const text = document.getElementById("letterText");
const next = document.getElementById("nextBtn");
const tapText = document.getElementById("tapText");

const storyPage = document.getElementById("storyPage");
const storyNext = document.getElementById("storyNext");
const distancePage = document.getElementById("distancePage");
const promiseBtn = document.getElementById("promiseBtn");
const promisePage = document.getElementById("promisePage");
const finalBtn = document.getElementById("finalBtn");
const finalPage = document.getElementById("finalPage");
const finalTitle = document.getElementById("finalTitle");
const finalMessage = document.getElementById("finalMessage");
const signature = document.getElementById("signature");

// ==========================
// Loading Screen
// ==========================
setTimeout(function () {
  loader.style.display = "none";
  main.style.display = "block";
}, 4000);

// ==========================
// Create Scattered Twinkling Stars
// Continuous — No Jump
// ==========================
for (let i = 0; i < 200; i++) {

  let s = document.createElement("div");

  // Random size between 1px and 3px
  let size = 1 + Math.random() * 2;

  s.style.position = "absolute";
  s.style.width = size + "px";
  s.style.height = size + "px";
  s.style.background = "white";
  s.style.borderRadius = "50%";

  // Scattered across the FULL doubled height (200%)
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 200 + "%";

  // Random base opacity
  s.style.opacity = 0.3 + Math.random() * 0.7;

  // Each star twinkles at its own unique speed
  let speed = 2 + Math.random() * 4;
  let delay = Math.random() * 5;

  s.style.animation =
    "starTwinkle " + speed + "s " + delay + "s ease-in-out infinite alternate";

  // Random glow on bigger stars
  if (size > 2) {
    s.style.boxShadow = "0 0 " + (3 + Math.random() * 6) + "px white";
  }

  stars.appendChild(s);
}

// ==========================
// Start Button — Open Envelope
// ==========================
btn.onclick = function () {
  scene.style.display = "flex";
};

// ==========================
// Letter Message
// ==========================
const message = `My Princess ❤️🥹

I know we haven't met yet...

Yet somehow you've become one of the brightest parts of my life.

Thank you for every smile,
every laugh,
and every moment we've shared.

One day I'll finally get to hold your hand.

One day "Mrs Mine" won't just be a nickname.

Until then...

I'll keep choosing Rutendo.

Ngiykuthanda Ntombie yami🥲😘

❤️

Forever Yours,

Ashley`;

// ==========================
// Envelope Click — Open
// ==========================
envelope.onclick = function () {
  envelope.classList.add("open");

  setTimeout(function () {
    envelope.style.display = "none";
    tapText.style.display = "none";
    letter.style.display = "block";
    typeMessage();
  }, 1200);
};

// ==========================
// Type Letter Message
// ==========================
function typeMessage() {
  let i = 0;

  function type() {
    if (i < message.length) {
      text.innerHTML += message.charAt(i);
      i++;
      setTimeout(type, 35);
    } else {
      next.style.display = "inline-block";

      next.onclick = function () {
        letter.style.display = "none";
        scene.style.display = "none";
        storyPage.style.display = "flex";
      };
    }
  }

  type();
}

// ==========================
// Page Navigation
// ==========================

// Story → Distance
storyNext.onclick = function () {
  storyPage.style.display = "none";
  distancePage.style.display = "flex";
};

// Distance → Promise
promiseBtn.onclick = function () {
  distancePage.style.display = "none";
  promisePage.style.display = "flex";
};

// Promise → Final
finalBtn.onclick = function () {
  promisePage.style.display = "none";
  finalPage.style.display = "flex";
  startFinal();
};

// ==========================
// Countdown Timer
// ==========================
const meetDate = new Date("August 17, 2026 00:00:00").getTime();

setInterval(function () {
  const now = new Date().getTime();
  const distance = meetDate - now;

  if (distance < 0) {
    document.getElementById("countdown").innerHTML =
      "We finally made it ❤️";
    return;
  }

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const mins = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const secs = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  document.getElementById("countdown").innerHTML =
    days + " Days ❤️<br>" +
    hours + " Hours<br>" +
    mins + " Minutes<br>" +
    secs + " Seconds";
}, 1000);

// ==========================
// Floating Hearts
// ==========================
function createHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = "❤️";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = (18 + Math.random() * 25) + "px";
  document.body.appendChild(h);

  setTimeout(function () {
    h.remove();
  }, 8000);
}

setInterval(createHeart, 600);

// ==========================
// Falling Petals
// ==========================
function createPetal() {
  const p = document.createElement("div");
  p.className = "petal";
  p.innerHTML = "🌸";
  p.style.left = Math.random() * 100 + "vw";
  p.style.fontSize = (20 + Math.random() * 15) + "px";
  document.body.appendChild(p);

  setTimeout(function () {
    p.remove();
  }, 10000);
}

setInterval(createPetal, 1200);

// ==========================
// Shooting Stars
// ==========================
function createShootingStar() {
  const s = document.createElement("div");
  s.className = "shootingStar";
  s.style.left = Math.random() * 100 + "vw";
  s.style.top = Math.random() * 25 + "vh";
  document.body.appendChild(s);

  setTimeout(function () {
    s.remove();
  }, 2000);
}

setInterval(createShootingStar, 4000);

// ==========================
// Final Page Animation
// ==========================
function startFinal() {
  const title = "❤️ Mrs Mine ❤️";

  const finalText =
    `If you've made it this far...

Thank you for opening my heart.

Every smile you've given me
has meant more than you know.

Although miles separate us today,

I believe they won't forever.

I can't wait for

August ❤️

Until then...

Keep smiling for me.

I'll keep choosing Rutendo.

Every single day.`;

  // Clear any previous content
  finalTitle.innerHTML = "";
  finalMessage.innerHTML = "";
  signature.innerHTML = "";

  // Start typing title first
  typeTitle(title);

  // Start typing body after title finishes
  setTimeout(function () {
    typeBody(finalText);
  }, 2500);
}

// ==========================
// Type Final Title
// ==========================
function typeTitle(txt) {
  let i = 0;

  function write() {
    if (i < txt.length) {
      finalTitle.innerHTML += txt.charAt(i);
      i++;
      setTimeout(write, 120);
    }
  }

  write();
}

// ==========================
// Type Final Body
// ==========================
function typeBody(txt) {
  let i = 0;

  function write() {
    if (i < txt.length) {
      finalMessage.innerHTML += txt.charAt(i);
      i++;
      setTimeout(write, 35);
    } else {
      // Show signature after body finishes
      signature.innerHTML =
        "Forever Yours,<br><br>Ashley ❤️";
    }
  }

  write();
}