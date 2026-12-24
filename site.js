// ============================================================
//  ✏️  CONTATTI — cambia solo queste due righe
//  WhatsApp: solo cifre, con 39 davanti, senza + e senza spazi
//            es. 3331234567  ->  "393331234567"
// ============================================================
var WHATSAPP = "393391887532";
var EMAIL = "sabine.preyer@gmail.com";
// ============================================================

(function () {
  var greetings = {
    it: "Buongiorno Sabine, vorrei informazioni su una visita guidata.",
    de: "Guten Tag Sabine, ich hätte gerne Informationen zu einer Führung.",
    en: "Hello Sabine, I'd like some information about a guided tour."
  };

  function fillContacts(lang) {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(greetings[lang]);
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll("[data-mail]").forEach(function (a) {
      a.href = "mailto:" + EMAIL;
      if (a.hasAttribute("data-mail-text")) a.textContent = EMAIL;
    });
  }

  var buttons = document.querySelectorAll(".lang button");
  function setLang(l) {
    document.body.classList.remove("l-it", "l-de", "l-en");
    document.body.classList.add("l-" + l);
    document.documentElement.lang = l;
    buttons.forEach(function (b) { b.classList.toggle("on", b.dataset.l === l); });
    try { localStorage.setItem("lang", l); } catch (e) {}
    fillContacts(l);
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.l); });
  });

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var guess = (navigator.language || "it").slice(0, 2);
  setLang(saved || (["it", "de", "en"].indexOf(guess) >= 0 ? guess : "en"));

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
