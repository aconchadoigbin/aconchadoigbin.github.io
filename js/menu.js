/* ===== A Concha do Igbin · menu (laptop de brinquedo) =====
   O mesmo menu aparece em todas as páginas (index, parceiros, promo).
   Clicar no laptop fechado abre; "fechar", Esc, clicar fora ou escolher um link fecha. */

(function () {
  "use strict";

  var lap = document.querySelector(".lap");
  if (!lap) return;
  var botao = lap.querySelector(".lap__fechado");
  var menu = lap.querySelector(".lap__aberto");

  // na página inicial, os links das dobras só rolam a página (sem recarregar)
  lap.querySelectorAll('a[href^="index.html#"]').forEach(function (a) {
    var id = a.getAttribute("href").split("#")[1];
    if (document.getElementById(id)) a.setAttribute("href", "#" + id);
  });

  function abrir(sim) {
    lap.classList.toggle("aberto", sim);
    botao.setAttribute("aria-expanded", sim ? "true" : "false");
    if (sim) {
      setTimeout(function () { var a = menu.querySelector("a"); if (a) a.focus({ preventScroll: true }); }, 350);
    }
  }

  botao.addEventListener("click", function () { abrir(true); });
  lap.querySelector(".lap__sair").addEventListener("click", function () { abrir(false); botao.focus(); });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { abrir(false); }); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lap.classList.contains("aberto")) { abrir(false); botao.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (lap.classList.contains("aberto") && !lap.contains(e.target)) abrir(false);
  });
})();
