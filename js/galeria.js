/* ===== A Concha do Igbin · galeria do "ver fotos" =====
   Abre todas as fotos do quadro escolhido de uma vez, numa grade (lista em js/galerias.js).
   A ordem é sorteada de novo toda vez que a galeria abre: nunca segue a ordem alfabética.
   Clicar numa foto mostra ela grande por cima da grade, com × para fechar. */

(function () {
  "use strict";

  var dlg = document.getElementById("visualizador");
  var secao = document.getElementById("exposicao");
  if (!dlg || !secao || typeof GALERIAS === "undefined") return;

  var titulo = dlg.querySelector(".vis__titulo");
  var grade = dlg.querySelector(".vis__grade");
  var zoom = dlg.querySelector(".vis__zoom");
  var foto = dlg.querySelector(".vis__foto");
  var lista = [], idx = 0, voltarPara = null, descricao = "";

  // embaralha (Fisher-Yates): cada ordem tem a mesma chance
  function embaralhar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // miniatura carregou: aparece; se a foto não estava em js/formatos.js, acerta o formato agora
  window.galeriaPronta = function (img) {
    if (img.naturalWidth && img.naturalHeight) {
      img.parentNode.parentNode.style.setProperty("--r", (img.naturalWidth / img.naturalHeight).toFixed(4));
    }
    img.classList.add("pronta");
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // vídeo do YouTube + texto + ficha técnica, em cima das fotos (só se a galeria tiver)
  var sobre = dlg.querySelector(".vis__sobre");
  function montarSobre(g) {
    var h = "";
    if (g.video) {
      var id = encodeURIComponent(g.video);
      var noYoutube = "https://www.youtube.com/watch?v=" + id;
      // O YouTube só toca incorporado se souber o endereço do site (senão dá "erro de configuração", 153).
      // Aberto direto do arquivo (file://) não tem endereço: aí mostra a capa e abre no YouTube.
      if (/^https?:$/.test(location.protocol)) {
        h += '<div class="vis__video"><iframe src="https://www.youtube.com/embed/' + id + '?rel=0&playsinline=1&origin=' +
          encodeURIComponent(location.origin) + '" title="Vídeo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
          'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';
      } else {
        h += '<a class="vis__video vis__video--link" href="' + noYoutube + '" target="_blank" rel="noopener" aria-label="Assistir no YouTube">' +
          '<img src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" alt=""><span class="vis__play" aria-hidden="true"></span></a>';
      }
      h += '<p class="vis__yt"><a href="' + noYoutube + '" target="_blank" rel="noopener">assistir no YouTube ↗</a></p>';
    }
    if (g.texto || g.ficha) {
      h += '<div class="vis__info">';
      if (g.texto) h += '<div class="vis__texto">' + g.texto.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
      if (g.ficha) {
        h += '<div class="vis__ficha"><p class="vis__ficha-tit">Ficha técnica</p><dl>' + g.ficha.map(function (l) {
          return "<div><dt>" + esc(l[0]) + "</dt><dd>" + esc(l[1]) + "</dd></div>";
        }).join("") + "</dl></div>";
      }
      h += "</div>";
    }
    sobre.innerHTML = h;
    sobre.hidden = !h;
  }

  function abrir(chave, nome) {
    var g = GALERIAS[chave];
    if (!g || !(g.fotos.length || g.video || g.texto)) return;
    montarSobre(g);
    lista = embaralhar(g.fotos).map(function (f) {
      return { grande: g.pasta + f, mini: (g.mini || g.pasta) + f };
    });
    titulo.textContent = nome || "";
    descricao = g.alt || ("Fotografia da coleção " + (nome || ""));
    // cada foto entra na fileira no formato dela (largura ÷ altura, de js/formatos.js)
    var formatos = typeof FORMATOS !== "undefined" ? FORMATOS : {};
    grade.innerHTML = lista.map(function (f, i) {
      var r = formatos[f.mini] || 0.75;
      return '<li style="--r:' + r + '"><button type="button" data-i="' + i + '" aria-label="Ampliar foto ' + (i + 1) + '">' +
        '<img src="' + esc(f.mini) + '" alt="' + esc(altDe(i)) + '" loading="lazy" decoding="async" onload="galeriaPronta(this)"></button></li>';
    }).join("");
    fecharZoom();
    document.body.style.overflow = "hidden";
    dlg.showModal();
    dlg.scrollTop = 0;
    dlg.focus();
  }

  secao.addEventListener("abrir-colecao", function (e) {
    var item = e.target.querySelector(".expo__item.ativo .expo__titulo");
    abrir(e.detail, item ? item.textContent : "");
  });

  // descrição de cada foto (alt): a da galeria + "foto N de X"
  function altDe(i) { return descricao + ", foto " + (i + 1) + " de " + lista.length; }

  // ---- foto grande ----
  function mostrar(i) {
    idx = (i + lista.length) % lista.length; // dá a volta nas pontas
    foto.classList.remove("pronta");
    foto.src = lista[idx].grande;
    foto.alt = altDe(idx);
    new Image().src = lista[(idx + 1) % lista.length].grande; // pré-carrega a próxima
  }
  foto.addEventListener("load", function () { foto.classList.add("pronta"); });

  function abrirZoom(i, botao) {
    voltarPara = botao;
    zoom.hidden = false;
    mostrar(i);
    zoom.querySelector(".vis__fechar--zoom").focus();
  }
  function fecharZoom() {
    if (zoom.hidden) return;
    zoom.hidden = true;
    foto.removeAttribute("src");
    if (voltarPara) voltarPara.focus();
  }

  grade.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-i]");
    if (b) abrirZoom(+b.dataset.i, b);
  });
  dlg.querySelector(".vis__topo .vis__fechar").addEventListener("click", function () { dlg.close(); });
  zoom.querySelector(".vis__fechar--zoom").addEventListener("click", fecharZoom);
  zoom.querySelector(".vis__seta--prox").addEventListener("click", function () { mostrar(idx + 1); });
  zoom.querySelector(".vis__seta--ant").addEventListener("click", function () { mostrar(idx - 1); });
  // clique no fundo escuro (fora da foto) fecha a foto grande
  var deslizou = false;
  zoom.addEventListener("click", function (e) {
    if (deslizou) { deslizou = false; return; }
    if (e.target === zoom) fecharZoom();
  });

  // Esc: com a foto grande aberta, fecha só ela; senão fecha a galeria
  dlg.addEventListener("cancel", function (e) {
    if (!zoom.hidden) { e.preventDefault(); fecharZoom(); }
  });
  dlg.addEventListener("keydown", function (e) {
    if (zoom.hidden) return;
    if (e.key === "ArrowRight") mostrar(idx + 1);
    if (e.key === "ArrowLeft") mostrar(idx - 1);
  });
  dlg.addEventListener("close", function () {
    zoom.hidden = true;
    foto.removeAttribute("src");
    grade.innerHTML = "";
    sobre.innerHTML = ""; sobre.hidden = true; // para o vídeo ao fechar
    document.body.style.overflow = "";
  });

  // deslizar com o dedo na foto grande
  var x0 = null;
  zoom.addEventListener("pointerdown", function (e) { x0 = e.clientX; deslizou = false; });
  zoom.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { deslizou = true; mostrar(idx + (dx < 0 ? 1 : -1)); }
  });
})();
