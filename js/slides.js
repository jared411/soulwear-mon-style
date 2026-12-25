// Looks slideshow in the hero. Keeps moving on its own every 2 seconds.
// When someone points at it, taps it, or uses the arrows/dots, it holds on that look for 4 seconds, then carries on.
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
  var lastChange = 0;
  var holdUntil = 0;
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
  function restart() {
    clearInterval(timer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () {
      var now = Date.now();
      if (now < holdUntil) return;
      if (now - lastChange < STEP_MS) return;
      show(current + 1);
    }, CHECK_MS);
  }

  slides.forEach(function (_, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show look " + (n + 1));
    b.addEventListener("click", function (e) { e.stopPropagation(); show(n); hold(); restart(); });
    dotsBox.appendChild(b);
    dots.push(b);
  });
  if (prevBtn) prevBtn.addEventListener("click", function (e) { e.stopPropagation(); show(current - 1); hold(); restart(); });
  if (nextBtn) nextBtn.addEventListener("click", function (e) { e.stopPropagation(); show(current + 1); hold(); restart(); });

  // No right-click menu on the photos.
  box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  // Mouse: hold on the look for 4 seconds after the pointer arrives.
  box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hold(); });
  // Phone/tablet: a tap holds on the look for 4 seconds.
  box.addEventListener("click", function (e) {
    if (e.target.closest && (e.target.closest(".slide-dots") || e.target.closest(".slide-nav"))) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) hold();
  });

  show(0);
  restart();
})();
