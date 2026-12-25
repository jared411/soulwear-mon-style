// Looks slideshow in the hero (desktop). Pauses for people who ask for less motion.
(function () {
  var slides = document.querySelectorAll(".hero-slides img");
  var dotsBox = document.querySelector(".slide-dots");
  if (slides.length < 2 || !dotsBox) return;
  var dots = [];
  var current = 0;
  slides.forEach(function (_, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show look " + (n + 1));
    b.addEventListener("click", function () { show(n); restart(); });
    dotsBox.appendChild(b);
    dots.push(b);
  });
  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (img, k) { img.classList.toggle("on", k === current); });
    dots.forEach(function (d, k) { d.classList.toggle("on", k === current); });
  }
  var timer = null;
  function restart() {
    clearInterval(timer);
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () { show(current + 1); }, 2000);
  }
  show(0);
  restart();
})();
