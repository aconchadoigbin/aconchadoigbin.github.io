/* ===== A Concha do Igbin · exposição (linha reta de quadros, rolagem infinita) =====
   A exposição tem duas partes, escolhidas na chave em cima dos quadros:
     concha   → "a concha do ìgbín" (fotografia de terreiro)
     andancas → "andanças" (projetos pessoais e trabalhos de outras áreas)
   Cada item é um quadro da faixa, na ordem em que aparecem.
     id     → nome da galeria em js/galerias.js (as fotos do "ver fotos")
     foto   → caminho da foto de capa (vazio = quadro escuro)
     ar     → formato da foto, largura/altura (ex.: "4/3" deitada, "3/4" em pé), para não cortar
     titulo → nome da galeria, aparece em cima do quadro selecionado
     alt    → descrição curta da foto de capa (para o Google e para quem usa leitor de tela)
     botao  → (opcional) texto do botão no lugar de "ver fotos" (ex.: "assistir", quando a galeria é um vídeo)
   Para uma galeria nova: copie uma linha, troque id/foto/ar/titulo e crie a lista das fotos em js/galerias.js. */

var EXPOSICAO = {
  concha: [
    { id: "colecao-1", foto: "assets/exposicao/cavuca-murundu/web/IMG_3538.jpg", ar: "4/3", titulo: "cavuca murundu", alt: "Duas pessoas em silhueta sob luz vermelha no terreiro, uma de chapéu de aba larga e charuto na mão, em gira de Exus e Pombagiras" },
    { id: "colecao-2", foto: "assets/exposicao/um-baiano-um-coco/web/IMG_7600.jpg", ar: "9/16", titulo: "um baiano, um coco", alt: "Homem de chapéu de palha, camiseta vermelha e guias no pescoço, gesticulando durante gira de baianos" },
    { id: "colecao-3", foto: "assets/exposicao/quitandinha-de-eres/web/VCF04648.jpg", ar: "16/9", titulo: "quitandinha de erês", alt: "Pessoa de turbante branco e chupeta, sentada no chão de braços abertos diante de cestos de frutas, em festa de erês" },
    { id: "colecao-4", foto: "assets/exposicao/chapeu-de-couro-por-zambi-abencoado/web/IMG_6958.jpg", ar: "9/16", titulo: "Chapéu de couro por Zambi abençoado", alt: "Homem de chapéu de couro e guias no pescoço, fumando, em gira de boiadeiros" },
    { id: "colecao-5", foto: "assets/exposicao/conversa-de-malandro/web/VCF09485.jpg", ar: "9/16", titulo: "Conversa de malandro", alt: "Mulher de vestido vermelho e branco erguendo um chapéu, ao lado de uma vela acesa, em gira de malandros" },
    { id: "xire", foto: "assets/exposicao/xire/web/VCF03934.jpg", ar: "16/9", titulo: "Xirê", alt: "Pessoa de roupa branca rendada dançando no xirê, sob bandeirinhas de papel branco" },
    { id: "ela-e-maior", foto: "assets/exposicao/ela-e-maior-que-tudo/web/capa.jpg", ar: "16/9", titulo: "Ela é maior que tudo", alt: "Grupo vestido de branco caminhando em procissão na areia da praia", botao: "assistir" }
  ],
  andancas: [
    { id: "quizas", foto: "assets/exposicao/quizas-quizas-quizas/web/IMG_5574.jpg", ar: "3/4", titulo: "quizás, quizás, quizás", alt: "Drinque com gelo e rodela de laranja desidratada, em foto de viagem por Milão" },
    { id: "anhembi", foto: "assets/exposicao/e-carnaval-no-brasil/web/ECO04725-2.jpg", ar: "4/5", titulo: "é carnaval no Brasil", alt: "Alegoria de escola de samba com cavalos-marinhos e polvo brilhantes, no carnaval do Anhembi" },
    { id: "confluencia", foto: "assets/exposicao/confluencia/web/capa.jpg", ar: "16/9", titulo: "Confluência", alt: "Bailarino sem camisa no meio da mata, cena do videodança Confluência", botao: "assistir" }
  ]
};

// rolagem infinita (a faixa dá a volta) em cada parte; sem ela, a faixa para no primeiro e no último quadro
var INFINITO = { concha: true, andancas: false };

(function () {
  "use strict";

  var secao = document.getElementById("exposicao");
  var janela = document.getElementById("expo-janela");
  var trilho = document.getElementById("expo-trilho");
  var ant = document.getElementById("expo-ant");
  var prox = document.getElementById("expo-prox");
  var chaves = secao ? secao.querySelectorAll(".expo__chave button") : [];
  if (!secao || !trilho || !EXPOSICAO.concha) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var n = 0;        // quantos quadros tem a parte escolhida
  var copias = 3;   // quantas vezes a lista aparece no trilho (1 quando só tem um quadro)

  function quadro(c) {
    var img = c.foto ? '<img src="' + esc(c.foto) + '" alt="' + esc(c.alt || c.titulo) + '" onerror="this.hidden=true">' : "";
    return '<li class="expo__item" style="--ar:' + esc(c.ar || "3/4") + '">' +
      '<button type="button" class="expo__quadro" aria-label="' + esc(c.titulo) + '">' + img + '</button>' +
      '<div class="expo__info">' +
        '<h3 class="expo__titulo">' + esc(c.titulo) + '</h3>' +
        '<button type="button" class="expo__ver" data-colecao="' + esc(c.id) + '">' + esc(c.botao || "ver fotos") + '</button>' +
      '</div>' +
      '<svg class="expo__traco" aria-hidden="true" focusable="false"><path/></svg>' +
    '</li>';
  }

  /* ---- traçado à mão em volta do quadro selecionado ----
     O traço anda no vão de VAO px por fora da foto (o mesmo valor do inset no CSS),
     sempre a pelo menos 4px da borda: nunca entra na imagem. Cada vez que um quadro é
     selecionado sai um traço diferente, e ele dá ~1 volta e um pouquinho, como à mão. */
  var VAO = 16;
  var semMovimento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dAtual = "";

  function caminhoAMao(w, h) {
    var P = 2 * (w + h);
    var inicio = Math.random() * P;
    var volta = P * 1.08;
    var f1 = Math.random() * 6.3, f2 = Math.random() * 6.3;
    var cantos = [w, w + h, 2 * w + h, P];

    // posições ao longo do contorno: a cada 22px + os 4 cantos (pra curva nunca cortar o canto da foto)
    var ss = [];
    for (var s = 0; s <= volta; s += 22) ss.push(s);
    cantos.forEach(function (c) {
      for (var k = 0; k < 2; k++) {
        var sc = ((c - inicio) % P + P) % P + k * P;
        if (sc > 0 && sc < volta) ss.push(sc);
      }
    });
    ss.sort(function (a, b) { return a - b; });

    var pts = ss.map(function (s) {
      var u = (inicio + s) % P, x, y, nx, ny, eps = 0.01;
      if (u < w) { x = u; y = 0; nx = 0; ny = -1; }
      else if (u < w + h) { x = w; y = u - w; nx = 1; ny = 0; }
      else if (u < 2 * w + h) { x = 2 * w + h - u; y = h; nx = 0; ny = 1; }
      else { x = 0; y = P - u; nx = -1; ny = 0; }
      // canto: empurra na diagonal
      if (Math.abs(u - w) < eps) { nx = 1; ny = -1; }
      else if (Math.abs(u - (w + h)) < eps) { nx = 1; ny = 1; }
      else if (Math.abs(u - (2 * w + h)) < eps) { nx = -1; ny = 1; }
      else if (u < eps || P - u < eps) { nx = -1; ny = -1; }
      var d = 8 + 2.2 * Math.sin(s / 41 + f1) + 1.2 * Math.sin(s / 11 + f2) + (Math.random() - 0.5) * 1.2;
      if (s > P) d += 3 * (s - P) / (volta - P); // o fim passa um pouco por fora do começo
      d = Math.max(4, Math.min(VAO - 2, d));
      return [VAO + x + nx * d, VAO + y + ny * d];
    });

    // curva suave passando pelos pontos
    function r(v) { return Math.round(v * 10) / 10; }
    var d = "M" + r(pts[0][0]) + " " + r(pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) {
      var mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += "Q" + r(pts[i][0]) + " " + r(pts[i][1]) + " " + r(mx) + " " + r(my);
    }
    var ult = pts[pts.length - 1];
    return d + "L" + r(ult[0]) + " " + r(ult[1]);
  }

  // modo: "anima" (traço novo sendo desenhado) · "novo" (traço novo, já pronto) · "copia" (continua o traço atual)
  function tracar(li, modo, resto) {
    var path = li.querySelector(".expo__traco path");
    var w = li.offsetWidth, h = li.offsetHeight;
    path.parentNode.setAttribute("viewBox", "0 0 " + (w + 2 * VAO) + " " + (h + 2 * VAO));
    if (modo !== "copia" || !dAtual) dAtual = caminhoAMao(w, h);
    path.setAttribute("d", dAtual);
    var L = path.getTotalLength();
    var de = modo === "anima" && !semMovimento ? L : (modo === "copia" ? Math.min(resto || 0, L) : 0);
    path.style.transition = "none";
    path.style.strokeDasharray = L + " " + L;
    path.style.strokeDashoffset = de;
    if (de > 0) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          path.style.transition = modo === "anima"
            ? "stroke-dashoffset 1.4s cubic-bezier(.45,.05,.3,1) .25s"
            : "stroke-dashoffset .9s cubic-bezier(.2,.6,.3,1)";
          path.style.strokeDashoffset = 0;
        });
      });
    }
  }

  // rolagem infinita: a lista aparece 3 vezes seguidas e a gente fica sempre na cópia do meio
  // (com um quadro só, ele aparece uma vez, sem setas)
  var itens = trilho.children;
  var atual = 0;
  var acerto = null;
  var visto = false; // a exposição já apareceu na tela (o primeiro traço só sai aí)
  var parte = "";

  function meio() { return copias > 1 ? n : 0; } // onde começa a cópia do meio

  function centralizar() {
    var li = itens[atual];
    if (!li) return;
    trilho.style.transform = "translateX(" + (janela.clientWidth / 2 - (li.offsetLeft + li.offsetWidth / 2)) + "px)";
  }

  function marcar() {
    var m = meio();
    for (var j = 0; j < itens.length; j++) {
      var sel = j === atual, doMeio = j >= m && j < m + n;
      itens[j].classList.toggle("ativo", sel);
      itens[j].setAttribute("aria-hidden", doMeio ? "false" : "true"); // cópias ficam ocultas pro leitor de tela
      itens[j].querySelector(".expo__quadro").tabIndex = doMeio ? 0 : -1;
      itens[j].querySelectorAll(".expo__info a,.expo__info button").forEach(function (b) { b.tabIndex = sel ? 0 : -1; });
    }
  }

  // volta pra cópia do meio sem animação (a pessoa não percebe o pulo)
  function semAnimacao(fn) {
    trilho.classList.add("sem-anim");
    fn();
    void trilho.offsetWidth;
    trilho.classList.remove("sem-anim");
  }
  function normalizar() {
    if (atual >= meio() && atual < meio() + n) return;
    var antes = itens[atual].querySelector(".expo__traco path");
    var resto = parseFloat(getComputedStyle(antes).strokeDashoffset) || 0; // quanto do traço ainda faltava desenhar
    semAnimacao(function () { atual = n + ((atual % n) + n) % n; marcar(); centralizar(); tracar(itens[atual], "copia", resto); });
  }

  // sem rolagem infinita, as setas apagam nas pontas
  function setas() {
    ant.disabled = copias === 1 && atual <= 0;
    prox.disabled = copias === 1 && atual >= n - 1;
  }

  function ir(k) {
    if (n < 2) return;
    if (copias === 1) {
      if (k < 0 || k > n - 1 || k === atual) return; // sem infinito: para nas pontas
    }
    clearTimeout(acerto);
    if (k < 0 || k >= copias * n) { normalizar(); k = atual + (k < 0 ? -1 : 1); }
    atual = k;
    marcar();
    setas();
    centralizar();
    tracar(itens[atual], "anima");
    acerto = setTimeout(normalizar, 750);
  }

  // monta a faixa de quadros da parte escolhida na chave
  function montar(qual) {
    var lista = EXPOSICAO[qual] || [];
    parte = qual;
    n = lista.length;
    copias = (INFINITO[qual] && n > 1) ? 3 : 1;
    clearTimeout(acerto);
    var umaVez = lista.map(quadro).join("");
    var tudo = "";
    for (var c = 0; c < copias; c++) tudo += umaVez;
    trilho.innerHTML = tudo;
    atual = meio();
    dAtual = "";
    secao.classList.toggle("expo--um", n < 2); // um quadro só: some com as setas
    semAnimacao(function () { marcar(); centralizar(); });
    setas();
    if (visto && n) tracar(itens[atual], "anima");
    chaves.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.parte === qual ? "true" : "false"); });
  }

  // chave "a concha do ìgbín" / "andanças": a faixa some, troca e volta
  chaves.forEach(function (b) {
    b.addEventListener("click", function () {
      var qual = b.dataset.parte;
      if (qual === parte) return;
      chaves.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
      janela.classList.add("trocando");
      setTimeout(function () { montar(qual); janela.classList.remove("trocando"); }, semMovimento ? 0 : 280);
    });
  });

  ant.addEventListener("click", function () { ir(atual - 1); });
  prox.addEventListener("click", function () { ir(atual + 1); });

  // clicar num quadro do lado traz ele pro meio
  var arrastou = false;
  trilho.addEventListener("click", function (e) {
    if (arrastou) { arrastou = false; return; }
    var ver = e.target.closest(".expo__ver");
    if (ver) { secao.dispatchEvent(new CustomEvent("abrir-colecao", { detail: ver.dataset.colecao, bubbles: true })); return; }
    var q = e.target.closest(".expo__quadro");
    if (!q) return;
    var i = Array.prototype.indexOf.call(itens, q.parentNode);
    if (i !== atual) ir(i);
  });

  // setas do teclado quando o foco está na exposição
  secao.addEventListener("keydown", function (e) {
    if (e.target.closest(".expo__chave")) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
  });

  // deslizar com o dedo / mouse
  var x0 = null;
  janela.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
  janela.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { arrastou = true; ir(atual + (dx < 0 ? 1 : -1)); setTimeout(function () { arrastou = false; }, 0); }
  });
  janela.addEventListener("pointercancel", function () { x0 = null; });

  window.addEventListener("resize", function () {
    semAnimacao(function () { centralizar(); if (dAtual) tracar(itens[atual], "novo"); });
  });

  montar("concha");

  // o primeiro traço só é desenhado quando a exposição aparece na tela
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { obs.disconnect(); visto = true; if (!dAtual && n) tracar(itens[atual], "anima"); }
    }, { threshold: 0.4 });
    obs.observe(janela);
  } else {
    visto = true;
    if (n) tracar(itens[atual], "anima");
  }
})();
