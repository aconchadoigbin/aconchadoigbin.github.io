/* ===== A Concha do Igbin · velas da exposição =====
   Arraste uma vela do recipiente até um castiçal (ou toque na vela e depois no castiçal).
   A vela chega apagada. Clique: 90% acende; 10% acende e apaga. Clique na acesa: apaga (fumaça). */

(function () {
  "use strict";

  var CHANCE_APAGAR = 0.1;
  var parede = document.getElementById("parede");
  var recipiente = document.getElementById("recipiente");
  if (!parede || !recipiente) return;

  var arrasto = null;      // { fantasma, x0, y0, moveu }
  var selecionada = false; // modo toque: vela escolhida, esperando castiçal

  function castiçalEm(x, y) {
    var alvos = parede.querySelectorAll(".suporte");
    for (var i = 0; i < alvos.length; i++) {
      var r = alvos[i].getBoundingClientRect();
      var folga = r.width; // área de soltura um pouco maior que o castiçal
      if (x > r.left - folga && x < r.right + folga && y > r.top - folga * 2 && y < r.bottom + folga) return alvos[i];
    }
    return null;
  }

  function acender(vela) {
    vela.classList.remove("apagada", "fumaca");
    vela.classList.add("acesa");
    vela.closest(".quadro").classList.add("iluminado");
    vela.setAttribute("aria-label", "Vela acesa");
  }

  function apagar(vela) {
    vela.classList.remove("acesa");
    vela.classList.add("apagada", "fumaca");
    vela.closest(".quadro").classList.remove("iluminado");
    vela.setAttribute("aria-label", "Vela apagada. Clique para acender de novo");
    setTimeout(function () { vela.classList.remove("fumaca"); }, 1600);
  }

  function colocar(suporte) {
    if (!suporte || suporte.querySelector(".vela")) return false;
    var vela = document.createElement("button");
    vela.type = "button";
    vela.className = "vela";
    suporte.appendChild(vela);
    suporte.setAttribute("aria-label", "Suporte com vela");
    vela.classList.add("apagada");
    // derreteu tudo: apaga, some e libera o castiçal
    vela.addEventListener("animationend", function (e) {
      if (e.animationName !== "derreter") return;
      clearTimeout(vela._apagar);
      apagar(vela);
      vela.classList.add("fim");
      setTimeout(function () {
        vela.remove();
        suporte.setAttribute("aria-label", "Suporte de vela vazio");
      }, 1600);
    });
    vela.setAttribute("aria-label", "Vela apagada. Clique para acender");
    return true;
  }

  // Clique na vela: apagada → risca o fósforo e acende (10% de chance de apagar logo depois);
  // acesa → apaga e solta fumaça
  parede.addEventListener("click", function (e) {
    var vela = e.target.closest(".vela");
    if (vela) {
      if (vela.classList.contains("riscando")) return;
      if (vela.classList.contains("acesa")) { clearTimeout(vela._apagar); apagar(vela); return; }
      vela.classList.add("riscando");
      setTimeout(function () {
        vela.classList.remove("riscando");
        acender(vela);
        if (Math.random() < CHANCE_APAGAR) vela._apagar = setTimeout(function () { apagar(vela); }, 900 + Math.random() * 700);
      }, 450);
      return;
    }
    // modo toque: vela selecionada + clique no castiçal
    var suporte = e.target.closest(".suporte");
    if (selecionada && suporte && colocar(suporte)) { consumir(null); desselecionar(); }
  });

  // ===== estoque limitado: 6 velas; vazio → celular já compra e reabastece em 10 s =====
  var ESTOQUE = 6, REABASTECER_MS = 10000;
  var celular = document.getElementById("celular");
  var botao = celular && celular.querySelector(".app__botao");
  var statusApp = celular && celular.querySelector(".app__status");
  var caminhao = celular && celular.querySelector(".app__caminhao");
  var progresso = celular && celular.querySelector(".app__progresso span");
  var timers = [];

  function depois(ms, fn) { timers.push(setTimeout(fn, ms)); }

  // pedido feito: separa o pacote e o caminhãozinho sai pra entrega até o fim dos 20 s
  function comprar() {
    if (botao.disabled) return;
    botao.disabled = true;
    botao.setAttribute("aria-label", "Pedido feito");
    statusApp.textContent = "Pedido feito, velas a caminho";
    // barrinha enche e o caminhão anda juntos até a chegada
    var falta = Math.max(1000, REABASTECER_MS - 1000 - (Date.now() - celular._inicio));
    progresso.style.transitionDuration = caminhao.style.transitionDuration = falta + "ms";
    progresso.style.width = "100%";
    caminhao.style.left = "calc(100% - 1.1em)";
  }

  function ligarCelular() {
    if (!celular) return;
    timers.forEach(clearTimeout); timers = [];
    celular._inicio = Date.now();
    celular.classList.remove("chegou");
    botao.disabled = false;
    botao.setAttribute("aria-label", "Comprar velas");
    statusApp.textContent = "Pote vazio: comprando velas";
    progresso.style.transitionDuration = caminhao.style.transitionDuration = "0ms";
    progresso.style.width = "0";
    caminhao.style.left = "0";
    celular.classList.add("ligado");
    celular.setAttribute("aria-hidden", "false");
    void celular.offsetWidth; // aplica o estado inicial antes de animar
    comprar(); // o celular já aparece com a compra feita
    depois(REABASTECER_MS - 1000, function () {
      celular.classList.add("chegou");
      statusApp.textContent = "Velas chegaram";
    });
  }

  function desligarCelular() {
    if (!celular) return;
    timers.forEach(clearTimeout); timers = [];
    celular.classList.remove("ligado", "chegou");
    celular.setAttribute("aria-hidden", "true");
  }

  if (botao) botao.addEventListener("click", comprar);

  function consumir(v) {
    if (!v) { var vs = recipiente.querySelectorAll(".vela-apagada:not(.saindo)"); v = vs[vs.length - 1]; }
    if (!v) return;
    v.classList.remove("voltando"); v.classList.add("saindo");
    setTimeout(function () {
      v.remove();
      if (!recipiente.querySelector(".vela-apagada")) {
        recipiente.classList.add("vazio");
        recipiente.setAttribute("aria-label", "Pote vazio: encomendando velas");
        ligarCelular();
        setTimeout(reabastecer, REABASTECER_MS);
      }
    }, 350);
  }

  function reabastecer() {
    recipiente.classList.remove("vazio");
    recipiente.setAttribute("aria-label", "Recipiente com velas");
    desligarCelular();
    for (var i = 0; i < ESTOQUE; i++) {
      var v = document.createElement("span");
      v.className = "vela-apagada voltando";
      v.style.animationDelay = (i * 0.08) + "s";
      recipiente.appendChild(v);
    }
  }

  function desselecionar() {
    selecionada = false;
    recipiente.classList.remove("selecionado");
  }

  // Arrastar a partir do recipiente
  recipiente.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    if (!recipiente.querySelector(".vela-apagada:not(.saindo)")) return; // pote vazio
    var f = document.createElement("span");
    f.className = "vela vela--fantasma";
    f.style.fontSize = getComputedStyle(parede).fontSize;
    document.body.appendChild(f);
    // tira uma vela do pote (a tocada ou a última) e balança as outras
    var velas = recipiente.querySelectorAll(".vela-apagada:not(.saindo)");
    var origem = e.target.closest(".vela-apagada:not(.saindo)") || velas[velas.length - 1];
    if (origem) { origem.classList.remove("voltando"); origem.classList.add("saindo"); }
    recipiente.classList.remove("mexendo"); void recipiente.offsetWidth; recipiente.classList.add("mexendo");
    arrasto = { fantasma: f, x0: e.clientX, y0: e.clientY, moveu: false, origem: origem };
    mover(e);
  });

  // a vela não foi usada: volta pro pote
  function repor(v) {
    if (!v) return;
    setTimeout(function () { v.classList.remove("saindo"); v.classList.add("voltando"); }, 400);
  }
  recipiente.addEventListener("animationend", function (e) {
    if (e.animationName === "volta") { e.target.classList.remove("voltando"); e.target.style.animationDelay = ""; }
    if (e.animationName === "balanca") recipiente.classList.remove("mexendo");
  });

  function mover(e) {
    if (!arrasto) return;
    if (Math.abs(e.clientX - arrasto.x0) + Math.abs(e.clientY - arrasto.y0) > 6) arrasto.moveu = true;
    arrasto.fantasma.style.left = e.clientX + "px";
    arrasto.fantasma.style.top = e.clientY + "px";
    var alvo = castiçalEm(e.clientX, e.clientY);
    parede.querySelectorAll(".suporte.alvo").forEach(function (s) { if (s !== alvo) s.classList.remove("alvo"); });
    if (alvo && !alvo.querySelector(".vela")) alvo.classList.add("alvo");
  }

  window.addEventListener("pointermove", mover);
  window.addEventListener("pointerup", function (e) {
    if (!arrasto) return;
    var a = arrasto; arrasto = null;
    a.fantasma.remove();
    parede.querySelectorAll(".suporte.alvo").forEach(function (s) { s.classList.remove("alvo"); });
    if (!a.moveu) { // toque simples: seleciona a vela
      repor(a.origem);
      selecionada = !selecionada;
      recipiente.classList.toggle("selecionado", selecionada);
      return;
    }
    if (colocar(castiçalEm(e.clientX, e.clientY))) consumir(a.origem); else repor(a.origem);
    desselecionar();
  });
  window.addEventListener("pointercancel", function () {
    if (arrasto) { arrasto.fantasma.remove(); repor(arrasto.origem); arrasto = null; }
  });
})();
