/* ===== A Concha do Igbin · destaques (estilo stories do Instagram) =====
   Cada destaque é uma bolinha embaixo da abertura, na ordem desta lista.
   A chave é o nome da pasta em assets/destaques/<pasta>/.
     titulo → nome embaixo da bolinha
     capa   → arquivo da capa dentro da pasta (nome livre: capa.jpg, concha.png...)
     hover  → (opcional) outra capa que aparece com o mouse em cima
     nome   → (opcional) imagem (ex.: emoji em PNG) que aparece no lugar do nome escrito
     alt      → descrição curta da capa (para o Google e para leitor de tela)
     altFotos → descrição das fotos do destaque; o site junta "foto N de X"
     fotos  → arquivos em <pasta>/fotos/, na ordem em que aparecem. Destaque sem fotos não abre.
              O site mostra as versões leves de <pasta>/web/ (mesmo nome): peça ao Claude para gerar
              quando colocar fotos novas. */

var DESTAQUES = {
  "destaque-exu": {
    titulo: "exu",
    capa: "capa.jpg",        // recorte quadrado de "DESTAQUE - EXU.png" (círculo colorido no preto e branco)
    hover: "capa-hover.jpg", // mesmo recorte de "DESTAQUE - EXU - hover.png" (toda colorida)
    nome: "nome-exu-emoji.png", // emoji no lugar do nome escrito (o título continua para leitor de tela)
    alt: "Pessoa agachada à luz de vela, em foto preto e branco com um círculo colorido",
    altFotos: "Fotografia de terreiro: gira de Exu",
    fotos: [
      "1125.jpg", "IMG_0532.jpg", "IMG_0632.jpg", "IMG_0640.jpg", "IMG_0641.jpg", "IMG_0642.jpg",
      "IMG_0653.jpg", "IMG_0656.jpg", "IMG_0659.jpg", "IMG_0671.jpg", "IMG_0676.jpg", "IMG_0702.jpg",
      "IMG_0719.jpg", "IMG_0773.jpg", "IMG_0776.jpg", "IMG_0800.jpg", "IMG_0809.jpg", "IMG_0929.jpg",
      "IMG_1084.jpg", "IMG_1380.jpg", "IMG_1404.jpg", "IMG_1436.jpg", "IMG_1566.jpg", "IMG_1674.jpg",
      "IMG_1788.jpg", "IMG_2395.jpg", "IMG_2552.jpg", "IMG_2582.jpg", "IMG_2626.jpg", "IMG_2684.jpg",
      "IMG_2723.jpg", "IMG_2737.jpg", "IMG_2806.jpg"
    ]
  }
};

(function () {
  "use strict";

  // monta as bolinhas a partir da lista DESTAQUES
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function capaDe(pasta) { var d = DESTAQUES[pasta]; return "assets/destaques/" + pasta + "/" + (d.capa || "capa.png"); }
  var ul = document.querySelector(".destaques");
  if (ul) {
    ul.innerHTML = Object.keys(DESTAQUES).map(function (pasta) {
      var d = DESTAQUES[pasta];
      var hover = d.hover ? '<img class="hover" src="' + esc("assets/destaques/" + pasta + "/" + d.hover) + '" alt="" onerror="this.hidden=true">' : "";
      var nome = d.nome
        ? '<img class="destaque__emoji" src="' + esc("assets/destaques/" + pasta + "/" + d.nome) + '" alt="' + esc(d.titulo) + '">'
        : esc(d.titulo);
      return '<li><button type="button" data-categoria="' + esc(pasta) + '"><span class="destaque__capa">' +
        '<img src="' + esc(capaDe(pasta)) + '" alt="' + esc(d.alt || "") + '" onerror="this.hidden=true">' + hover + '</span>' + nome + '</button></li>';
    }).join("");
  }

  var DURACAO = 5000; // tempo de cada foto (ms)
  var dlg = document.getElementById("stories");
  if (!dlg) return;
  var foto = dlg.querySelector(".stories__foto");
  var fundo = dlg.querySelector(".stories__fundo");
  var barras = dlg.querySelector(".stories__barras");
  var capa = dlg.querySelector(".stories__capa");
  var nome = dlg.querySelector(".stories__nome");

  var altFotos, cat, lista, idx, decorrido, ultimo, pausado, carregando, raf, apertou;

  // as fotos saem da pasta web/ (versões leves das originais em fotos/)
  function caminho(i) { return "assets/destaques/" + cat + "/web/" + lista[i]; }

  function abrir(c) {
    var d = DESTAQUES[c];
    if (!d || !d.fotos.length) return;
    cat = c; lista = d.fotos; altFotos = d.altFotos || ("Destaque " + d.titulo);
    nome.textContent = d.titulo;
    capa.src = capaDe(c);
    barras.innerHTML = lista.map(function () { return "<span><i></i></span>"; }).join("");
    document.body.style.overflow = "hidden";
    dlg.showModal();
    mostrar(0);
    ultimo = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  function mostrar(i) {
    idx = i; decorrido = 0; carregando = true;
    foto.src = fundo.src = caminho(i);
    foto.alt = altFotos + ", foto " + (i + 1) + " de " + lista.length;
    var bs = barras.children;
    for (var j = 0; j < bs.length; j++) bs[j].firstChild.style.width = j < i ? "100%" : "0";
    if (i + 1 < lista.length) new Image().src = caminho(i + 1); // pré-carrega a próxima
  }
  foto.addEventListener("load", function () { carregando = false; });
  foto.addEventListener("error", function () { carregando = false; });

  function tick(t) {
    if (!dlg.open) return;
    if (!pausado && !carregando) decorrido += t - ultimo;
    ultimo = t;
    barras.children[idx].firstChild.style.width = Math.min(100, decorrido / DURACAO * 100) + "%";
    if (decorrido >= DURACAO) proxima();
    raf = requestAnimationFrame(tick);
  }

  function proxima() { if (idx + 1 < lista.length) mostrar(idx + 1); else dlg.close(); }
  function anterior() { mostrar(Math.max(0, idx - 1)); }

  // segurar pausa (como no Insta); toque rápido navega
  var palco = dlg.querySelector(".stories__palco");
  palco.addEventListener("pointerdown", function () { pausado = true; apertou = performance.now(); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
    palco.addEventListener(ev, function () { pausado = false; });
  });
  function toqueRapido() { return performance.now() - apertou < 300; }
  dlg.querySelector(".stories__toque--prox").addEventListener("click", function () { if (toqueRapido()) proxima(); });
  dlg.querySelector(".stories__toque--ant").addEventListener("click", function () { if (toqueRapido()) anterior(); });
  dlg.querySelector(".stories__fechar").addEventListener("click", function () { dlg.close(); });

  // clique fora da foto fecha; setas do teclado navegam
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") proxima();
    if (e.key === "ArrowLeft") anterior();
  });
  dlg.addEventListener("close", function () {
    cancelAnimationFrame(raf);
    document.body.style.overflow = "";
  });

  document.querySelectorAll(".destaques button").forEach(function (b) {
    b.addEventListener("click", function () { abrir(b.dataset.categoria); });
  });
})();
