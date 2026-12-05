/* ===== A Concha do Igbin · script principal =====
   Por enquanto só o essencial. Próximas etapas entram em arquivos próprios:
   js/galeria.js (registros), js/velas.js (exposição), js/carrossel.js (visualizador). */

(function () {
  "use strict";

  // Vídeo de abertura: escolhe o arquivo de desktop ou de celular
  var video = document.getElementById("video-abertura");
  var mq = window.matchMedia("(max-width: 760px)");
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // a capa é só imagem: sem som nunca (os arquivos têm áudio gravado, aqui ele fica sempre desligado)
  video.muted = true;
  video.volume = 0;
  video.addEventListener("volumechange", function () { if (!video.muted) video.muted = true; });

  function carregarVideo() {
    var src = mq.matches ? video.dataset.srcMobile : video.dataset.srcDesktop;
    if (video.getAttribute("src") === src) return;
    video.classList.remove("pronto");
    video.src = src;
    video.load();
  }
  video.addEventListener("loadeddata", function () {
    video.classList.add("pronto");
    if (reduzir) video.pause();
  });
  // Se o arquivo ainda não existe, a abertura fica preta (sem erro visível)
  video.addEventListener("error", function () { video.classList.remove("pronto"); });
  carregarVideo();
  mq.addEventListener("change", carregarVideo);

  // Indicador de rolagem some depois que a pessoa começa a rolar
  var rolar = document.querySelector(".rolar");
  window.addEventListener("scroll", function () {
    rolar.classList.toggle("oculto", window.scrollY > 80);
  }, { passive: true });

  // Objetos da prateleira (samambaia e Duomo): animação ao clicar
  document.querySelectorAll(".objeto").forEach(function (o) {
    o.addEventListener("click", function () {
      o.classList.remove("ativo"); void o.offsetWidth; o.classList.add("ativo");
    });
  });

  // Ano no rodapé
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
