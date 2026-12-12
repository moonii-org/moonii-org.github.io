/* Shows the home page in the visitor's language: a visitor who opens the
   Korean home page is sent on to the English one when they last chose
   English with the header switch or, having never chosen, when their
   browser prefers English to Korean. Crawlers and visitors who came from
   another page of this site stay where they are. */
(function () {
  var storageKey = "moonii-lang";

  function readChoice() {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function saveChoice(lang) {
    try {
      localStorage.setItem(storageKey, lang);
    } catch (error) {
      /* Ignores storage that the browser blocks. */
    }
  }

  function readBrowserLanguage() {
    var langs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i]).slice(0, 2).toLowerCase();
      if (code === "ko" || code === "en") return code;
    }
    return "en";
  }

  function isHome() {
    return location.pathname === "/" || location.pathname === "/index.html";
  }

  function shouldStay() {
    var fromSite = document.referrer.indexOf(location.origin + "/") === 0;
    var crawler = /bot|crawl|spider|slurp/i.test(navigator.userAgent);
    return fromSite || crawler;
  }

  if (isHome() && !shouldStay()) {
    if ((readChoice() || readBrowserLanguage()) === "en") {
      location.replace("/en/" + location.hash);
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("[data-lang]");
    if (link) saveChoice(link.getAttribute("data-lang"));
  });
})();
