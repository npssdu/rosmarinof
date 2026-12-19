(function () {
  var WA = "573204334161";

  // Mobile menu
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Category filters
  var chips = document.querySelectorAll(".chip");
  var cats = document.querySelectorAll(".cat");
  var pair = document.querySelector(".cat-pair");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-selected", on);
      });
      cats.forEach(function (cat) {
        var show = f === "todo" || cat.dataset.cat === f;
        cat.classList.toggle("is-hidden", !show);
        if (show) cat.classList.add("in");
      });
      var anyInPair = pair.querySelectorAll(".cat:not(.is-hidden)").length > 0;
      pair.classList.toggle("is-hidden", !anyInPair);
      pair.style.gridTemplateColumns = (f === "casa" || f === "compartir") ? "1fr" : "";
    });
  });

  // Order buttons -> WhatsApp with the dish prefilled
  document.querySelectorAll(".order").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var msg = "Hola Rosmarinof, quiero pedir: " + btn.dataset.item + ".";
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });
  });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    cats.forEach(function (c) { c.classList.add("reveal"); io.observe(c); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
