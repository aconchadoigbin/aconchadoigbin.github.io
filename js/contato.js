/* ===== A Concha do Igbin · contato (celular flip) =====
   O celular abre sozinho quando a seção de contato aparece na tela, e o holograma
   com os links sai da telinha. Clicar no celular fecha e abre de novo. */

(function () {
  "use strict";

  var flip = document.querySelector(".flip");
  if (!flip) return;
  var cel = flip.querySelector(".flip__cel");

  function abrir(sim) {
    flip.classList.toggle("aberto", sim);
    cel.setAttribute("aria-expanded", sim ? "true" : "false");
    cel.setAttribute("aria-label", sim ? "Fechar o celular" : "Abrir o celular e ver os contatos");
  }

  // relógio: o visorzinho e a telinha mostram a hora do aparelho de quem está vendo o site
  var horas = flip.querySelectorAll(".flip__hora");
  function relogio() {
    var d = new Date();
    var txt = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    horas.forEach(function (h) { h.textContent = txt; });
    setTimeout(relogio, (60 - d.getSeconds()) * 1000); // atualiza na virada de cada minuto
  }
  relogio();

  // ícones das redes: se existir assets/logos-e-icones/whatsapp.png (linkedin, behance, instagram),
  // ele entra no lugar do ícone desenhado
  flip.querySelectorAll(".holo__lista a").forEach(function (a) {
    var nome = a.textContent.trim().toLowerCase();
    var svg = a.querySelector("svg");
    if (!svg) return;
    var img = new Image();
    img.alt = "";
    img.onload = function () { svg.replaceWith(img); };
    img.src = "assets/logos-e-icones/" + nome + ".png";
  });

  // no celular (tela estreita) ele já fica aberto, sem animação e sem fechar
  var mobile = window.matchMedia("(max-width: 760px)");
  if (mobile.matches) { abrir(true); }

  cel.addEventListener("click", function () {
    if (mobile.matches) return;
    abrir(!flip.classList.contains("aberto"));
  });

  if (mobile.matches) {
    // nada: já está aberto
  } else if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { obs.disconnect(); setTimeout(function () { abrir(true); }, 350); }
    }, { threshold: 0.5 });
    obs.observe(flip);
  } else {
    abrir(true);
  }
})();
