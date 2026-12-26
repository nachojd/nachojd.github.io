(function () {
  "use strict";

  var KEY = "nachojd_lang";
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-setlang]");

  function readStored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function store(lang) {
    try { window.localStorage.setItem(KEY, lang); } catch (e) { /* sin storage: no pasa nada */ }
  }

  function apply(lang, persist) {
    if (lang !== "es" && lang !== "en") { lang = "es"; }
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", String(buttons[i].getAttribute("data-setlang") === lang));
    }

    var nodes = document.querySelectorAll("[data-es][data-en]");
    for (var j = 0; j < nodes.length; j++) {
      var el = nodes[j];
      var value = el.getAttribute("data-" + lang);
      if (el.tagName === "META") {
        el.setAttribute("content", value);
      } else if (el.tagName === "TITLE") {
        document.title = value;
      }
    }

    if (persist) { store(lang); }
  }

  for (var k = 0; k < buttons.length; k++) {
    buttons[k].addEventListener("click", function () {
      apply(this.getAttribute("data-setlang"), true);
    });
  }

  var stored = readStored();
  if (stored === "es" || stored === "en") {
    apply(stored, false);
  } else if (navigator.language && navigator.language.toLowerCase().indexOf("en") === 0) {
    apply("en", false);
  } else {
    apply("es", false);
  }
})();
