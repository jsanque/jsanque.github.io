(function () {
  var nav = document.querySelector(".navbar-brand-dark .nav");
  if (!nav) return;

  var links = Array.prototype.slice.call(nav.querySelectorAll(".nav-link"));
  var current = nav.querySelector('.nav-link[aria-current="page"]') || links[0];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var pill = document.createElement("span");
  pill.className = "nav-pill no-anim";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);

  function moveTo(link, instant) {
    pill.classList.toggle("no-anim", !!instant);
    pill.style.width = link.offsetWidth + "px";
    pill.style.height = link.offsetHeight + "px";
    pill.style.transform = "translate(" + link.offsetLeft + "px, " + link.offsetTop + "px)";
  }

  var fromIndex = sessionStorage.getItem("navPillFrom");
  sessionStorage.removeItem("navPillFrom");
  var startLink = links[fromIndex] || current;
  moveTo(startLink, true);

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      moveTo(current, false);
    });
  });

  links.forEach(function (link) {
    link.addEventListener("mouseenter", function () { moveTo(link); });
    link.addEventListener("focus", function () { moveTo(link); });

    link.addEventListener("click", function (e) {
      if (link === current || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;

      e.preventDefault();
      moveTo(link);
      sessionStorage.setItem("navPillFrom", links.indexOf(current));
      setTimeout(function () {
        window.location.href = link.href;
      }, reduceMotion ? 0 : 280);
    });
  });

  nav.addEventListener("mouseleave", function () { moveTo(current); });
  nav.addEventListener("focusout", function (e) {
    if (!nav.contains(e.relatedTarget)) moveTo(current);
  });

  window.addEventListener("resize", function () { moveTo(current, true); });
  if (document.fonts) document.fonts.ready.then(function () { moveTo(current, true); });

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) moveTo(current, true);
  });
})();
