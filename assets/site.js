/* Zero-cookie, zero-tracking view switcher for Arabic / English / Both & Light/Dark theme. */
(function () {
  var body = document.body;
  var root = document.documentElement;
  var langButtons = document.querySelectorAll("[data-set-lang]");
  var themeButton = document.querySelector("[data-toggle-theme]");

  function applyLang(mode) {
    if (mode !== "ar" && mode !== "en" && mode !== "both") {
      mode = "both";
    }
    body.setAttribute("data-lang-mode", mode);
    if (mode === "ar") {
      root.setAttribute("dir", "rtl");
      root.setAttribute("lang", "ar");
    } else if (mode === "en") {
      root.setAttribute("dir", "ltr");
      root.setAttribute("lang", "en");
    } else {
      root.setAttribute("dir", body.getAttribute("data-default-dir") || "rtl");
      root.setAttribute("lang", "ar");
    }
    for (var i = 0; i < langButtons.length; i++) {
      var btn = langButtons[i];
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === mode ? "true" : "false");
    }
  }

  var params = new URLSearchParams(window.location.search);
  var requested = params.get("lang");
  if (requested === "ar" || requested === "en" || requested === "both") {
    applyLang(requested);
  } else {
    applyLang(body.getAttribute("data-initial-lang") || "both");
  }

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener("click", function () {
      var mode = this.getAttribute("data-set-lang");
      applyLang(mode);
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      var next;
      if (!current) {
        next = prefersDark ? "light" : "dark";
      } else {
        next = current === "dark" ? "light" : "dark";
      }
      root.setAttribute("data-theme", next);
      themeButton.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
    });
  }
})();
