// Looks slideshow in the hero. Pauses when someone points at it (or taps it on a phone).
// Pauses for people who ask for less motion.
(function () {
  var box = document.querySelector(".hero-slides");
  var slides = document.querySelectorAll(".hero-slides img");
  var dotsBox = document.querySelector(".slide-dots");
  if (slides.length < 2 || !dotsBox) return;
  var dots = [];
  var current = 0;
  var paused = false;
  slides.forEach(function (_, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show look " + (n + 1));
    b.addEventListener("click", function (e) { e.stopPropagation(); show(n); restart(); });
    dotsBox.appendChild(b);
    dots.push(b);
  });
  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (img, k) { img.classList.toggle("on", k === current); });
    dots.forEach(function (d, k) { d.classList.toggle("on", k === current); });
  }
  // Mouse: pause while the pointer is over the slideshow.
  box.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") paused = true; });
  box.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") paused = false; });
  // Phone/tablet: a tap pauses, another tap carries on.
  box.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".slide-dots")) return;
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) paused = !paused;
  });
  var timer = null;
  function restart() {
    clearInterval(timer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () { if (!paused) show(current + 1); }, 2000);
  }
  show(0);
  restart();
})();
