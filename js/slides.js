// Looks slideshow in the hero. Keeps moving on its own every 2 seconds.
// Computer: holds on a look for 4 seconds while the pointer is over it.
// Phone: once touched, it stays on that look until the person swipes, taps an arrow or taps a dot.
// People who ask for less motion get no automatic movement.
(function () {
  var box = document.querySelector(".hero-slides");
  var slides = document.querySelectorAll(".hero-slides img");
  var dotsBox = document.querySelector(".slide-dots");
  var prevBtn = document.querySelector(".slide-nav.prev");
  var nextBtn = document.querySelector(".slide-nav.next");
  if (slides.length < 2 || !dotsBox) return;
  var HOLD_MS = 4000;
  var STEP_MS = 2000;
  var CHECK_MS = 200;
  var holdUntil = 0;
  var lastChange = 0;
  var touchLocked = false;   // phone: stays put until the person moves it
  var startX = null;
  var dots = [];
  var current = 0;
  var timer = null;

  function show(n) {
    current = (n + slides.length) % slides.length;
    lastChange = Date.now();
    slides.forEach(function (img, k) { img.classList.toggle("on", k === current); });
    dots.forEach(function (d, k) { d.classList.toggle("on", k === current); });
  }
  function hold() { holdUntil = Date.now() + HOLD_MS; }
  function moveTo(n) { touchLocked = false; show(n); hold(); restart(); }
  function restart() {
    clearInterval(timer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () {
      var now = Date.now();
      if (touchLocked || now < holdUntil) return;
      if (now - lastChange < STEP_MS) return;
      show(current + 1);
    }, CHECK_MS);
  }

  slides.forEach(function (_, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show look " + (n + 1));
    b.addEventListener("click", function (e) { e.stopPropagation(); moveTo(n); });
    dotsBox.appendChild(b);
    dots.push(b);
  });
  if (prevBtn) prevBtn.addEventListener("click", function (e) { e.stopPropagation(); moveTo(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function (e) { e.stopPropagation(); moveTo(current + 1); });

  // No right-click menu on the photos.
  box.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  // Computer: hold on the look for 4 seconds after the pointer arrives.
  box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hold(); });

  // Phone/tablet: touching the photo locks it. A swipe left or right moves it on.
  box.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse") return;
    touchLocked = true;
    startX = e.clientX;
  });
  box.addEventListener("pointerup", function (e) {
    if (e.pointerType === "mouse" || startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (e.target.closest && (e.target.closest(".slide-dots") || e.target.closest(".slide-nav"))) return;
    if (Math.abs(dx) > 40) moveTo(dx < 0 ? current + 1 : current - 1);
  });
  // If the browser takes the touch to scroll the page, let the slideshow carry on.
  box.addEventListener("pointercancel", function () { touchLocked = false; startX = null; });

  show(0);
  restart();
})();
