(function () {
  "use strict";

  const ESPERADOS = [["test1", "Test 1"], ["test2", "Test 2"], ["test3", "Test 3"]];
  const BLOQUES = ["I", "II", "III", "IV", "INDEFINIDO"];
  const LETRAS = "abcd";
  const TEMAS = window.TEMAS || {};
  const app = document.getElementById("app");

  // ---------- Banco de preguntas (todos los tests cargados) ----------
  const tests = window.TESTS || [];
  const banco = [];
  tests.forEach((t) => {
    t.preguntas.forEach((p) => {
      banco.push(Object.assign({}, p, {
        testId: t.id,
        testNombre: t.nombre,
        ctx: p.parte !== "PP" && t.contextos ? t.contextos[p.parte] : null
      }));
    });
  });

  // ---------- Utilidades ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function barajar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function etiquetaTema(q) {
    if (q.bloque === "INDEFINIDO") return "INDEFINIDO";
    const b = TEMAS[q.bloque];
    if (!q.tema) return "Bloque " + q.bloque;
    const nombre = b && b.temas[q.tema] ? b.temas[q.tema].split(":")[0] : "";
    return "Bloque " + q.bloque + " · Tema " + q.tema + (nombre ? " (" + nombre + ")" : "");
  }

  const tick = '<svg class="m" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 12.5l4 4 7-8.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const cruz = '<svg class="m" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';

  // Texto con bloques de código delimitados por líneas "<<<" y ">>>"
  function enunciadoHTML(texto) {
    const out = [];
    let buf = [];
    let enCodigo = false;
    const volcar = () => {
      if (!buf.length) return;
      const t = buf.join("\n");
      out.push(enCodigo ? '<pre class="code">' + esc(t) + "</pre>" : '<span>' + esc(t) + "</span>");
      buf = [];
    };
    texto.split("\n").forEach((l) => {
      const m = l.trim();
      if (m === "<<<") { volcar(); enCodigo = true; }
      else if (m === ">>>") { volcar(); enCodigo = false; }
      else buf.push(l);
    });
    volcar();
    return out.join("");
  }

  const parrafos = (lista) => lista.map((p) => p.split("\n").map((l) => "<p>" + esc(l) + "</p>").join("")).join("");

  function contextoHTML(c) {
    return '<details class="supuesto" open><summary>' + esc(c.titulo) + "</summary>" +
      '<div class="cuerpo">' + parrafos(c.antes) +
      (c.imagen ? '<img src="' + esc(c.imagen) + '" alt="' + esc(c.imagenAlt || "Diagrama del supuesto") + '">' : "") +
      parrafos(c.despues || []) + "</div></details>";
  }

  // Enlace al Modo IA de Google con la pregunta, las opciones y la respuesta correcta
  function urlGoogleIA(q, elegida) {
    const limpia = (t) => t.replace(/<<<|>>>/g, "").replace(/\s+/g, " ").trim();
    const cortar = (t, n) => (t.length > n ? t.slice(0, n - 1) + "…" : t);
    const buena = LETRAS.indexOf(q.correcta);
    let url = "";
    [[1200, 400], [800, 200], [500, 120], [300, 80]].some(([nE, nO]) => {
      const texto =
        "Explícame por qué la respuesta correcta es la " + q.correcta + ") en esta pregunta de test de oposiciones " +
        "de Técnico Auxiliar de Informática de la Administración del Estado (España), y por qué las otras opciones son incorrectas.\n\n" +
        "Pregunta: " + cortar(limpia(q.enunciado), nE) + "\nOpciones:\n" +
        q.opciones.map((o, k) => LETRAS[k] + ") " + cortar(limpia(o), nO)).join("\n") + "\n" +
        "Respuesta correcta: " + q.correcta + ")" + (elegida >= 0 ? ". Yo elegí la " + LETRAS[elegida] + ")." : "");
      url = "https://www.google.com/search?udm=50&q=" + encodeURIComponent(texto);
      return url.length <= 1900;
    });
    return url;
  }

  // ---------- Estado ----------
  let S = null; // { cola, i, resp, contestada, config }
  let ultimaConfig = { orden: "original", reservas: false };

  // ---------- Selección de preguntas ----------
  function seleccionar(f) {
    let lista = banco.filter((q) =>
      !q.anulada &&
      f.tests.includes(q.testId) &&
      f.bloques.includes(q.bloque) &&
      (f.reservas || !q.reserva) &&
      (!f.tema || (q.bloque === f.tema.bloque && q.tema === f.tema.tema))
    );
    if (f.orden === "aleatorio") lista = barajar(lista);
    if (f.max && f.max < lista.length) lista = lista.slice(0, f.max);
    return lista;
  }

  // ---------- Pantalla de inicio ----------
  function pintarInicio() {
    S = null;
    const cargados = ESPERADOS.map(([id, nombre]) => {
      const t = tests.find((x) => x.id === id);
      return { id, nombre, t, n: t ? t.preguntas.filter((q) => !q.reserva && !q.anulada).length : 0 };
    });

    app.innerHTML =
      '<h1>Test de oposiciones TAI</h1>' +
      '<p class="muted">Elige una opción, responde y comprueba al instante si has acertado.</p>' +

      '<section class="panel"><h2>Tests completos</h2>' +
      '<div class="tests">' + cargados.map((c) =>
        '<button class="btn" data-test="' + c.id + '"' + (c.t ? "" : " disabled") + ">" + esc(c.nombre) +
        "<small>" + (c.t ? c.n + " preguntas" : "Pendiente de cargar") + "</small></button>").join("") + "</div>" +
      '<div class="row" style="margin-top:.9rem">' +
      '<label class="chk">Orden <select id="ordenRapido"><option value="original">Original</option><option value="aleatorio">Aleatorio</option></select></label>' +
      '<label class="chk"><input type="checkbox" id="resRapido"> Incluir preguntas de reserva</label></div></section>' +

      '<section class="panel"><h2>Test personalizado</h2>' +
      '<fieldset><legend>Tests de origen</legend><div class="checks">' + cargados.map((c) =>
        '<label class="chk"><input type="checkbox" name="tst" value="' + c.id + '"' + (c.t ? " checked" : " disabled") + "> " + esc(c.nombre) + "</label>").join("") + "</div></fieldset>" +
      '<fieldset><legend>Bloques</legend><div class="checks">' + BLOQUES.map((b) =>
        '<label class="chk"><input type="checkbox" name="blq" value="' + b + '" checked> ' +
        (b === "INDEFINIDO" ? "Sin clasificar (INDEFINIDO)" : "Bloque " + b + (TEMAS[b] ? " · " + esc(TEMAS[b].nombre) : "")) + "</label>").join("") + "</div></fieldset>" +
      '<fieldset><legend>Tema concreto</legend><select id="tema"></select>' +
      '<p class="muted" id="temaAyuda" style="font-size:.9rem"></p></fieldset>' +
      '<fieldset><legend>Número de preguntas y orden</legend><div class="row">' +
      '<label class="chk">Preguntas <input type="number" id="max" min="1" placeholder="Todas"></label>' +
      '<label class="chk">Orden <select id="orden"><option value="aleatorio">Aleatorio</option><option value="original">Original</option></select></label>' +
      '<label class="chk"><input type="checkbox" id="res"> Incluir reservas</label></div></fieldset>' +
      '<div class="row"><button class="btn" id="empezar">Empezar test</button>' +
      '<span class="count" id="cuenta"></span></div>' +
      '<p class="muted" style="font-size:.9rem">Las preguntas anuladas no se incluyen, porque no tienen respuesta correcta.</p></section>';

    const selTema = document.getElementById("tema");

    const leer = () => ({
      tests: [...document.querySelectorAll('input[name="tst"]:checked')].map((x) => x.value),
      bloques: [...document.querySelectorAll('input[name="blq"]:checked')].map((x) => x.value),
      tema: selTema.value ? { bloque: selTema.value.split("-")[0], tema: Number(selTema.value.split("-")[1]) } : null,
      max: parseInt(document.getElementById("max").value, 10) || 0,
      orden: document.getElementById("orden").value,
      reservas: document.getElementById("res").checked
    });

    function actualizarTemas() {
      const marcados = [...document.querySelectorAll('input[name="blq"]:checked')].map((x) => x.value);
      const un = marcados.length === 1 && TEMAS[marcados[0]] ? marcados[0] : null;
      const ant = selTema.value;
      selTema.innerHTML = '<option value="">Todos los temas</option>';
      if (un) {
        Object.keys(TEMAS[un].temas).forEach((n) => {
          selTema.innerHTML += '<option value="' + un + "-" + n + '">Tema ' + n + ": " + esc(TEMAS[un].temas[n]) + "</option>";
        });
        if ([...selTema.options].some((o) => o.value === ant)) selTema.value = ant;
      }
      selTema.disabled = !un;
      document.getElementById("temaAyuda").textContent = un ? "" : "Marca un único bloque para elegir un tema concreto.";
    }

    function actualizarCuenta() {
      const f = leer();
      const total = seleccionar(Object.assign({}, f, { max: 0 })).length;
      const n = f.max && f.max < total ? f.max : total;
      document.getElementById("cuenta").textContent = n + (n === 1 ? " pregunta" : " preguntas") + (n < total ? " de " + total : "");
      document.getElementById("empezar").disabled = n === 0;
    }

    document.querySelectorAll('input[name="blq"]').forEach((el) => el.addEventListener("change", () => { actualizarTemas(); actualizarCuenta(); }));
    app.querySelectorAll("#tema,#max,#orden,#res,input[name=tst]").forEach((el) => {
      el.addEventListener("change", actualizarCuenta);
      el.addEventListener("input", actualizarCuenta);
    });
    document.getElementById("empezar").addEventListener("click", () => {
      const f = leer();
      empezar(seleccionar(f), { orden: f.orden, reservas: f.reservas });
    });
    app.querySelectorAll("[data-test]").forEach((b) => b.addEventListener("click", () => {
      const orden = document.getElementById("ordenRapido").value;
      const reservas = document.getElementById("resRapido").checked;
      empezar(seleccionar({ tests: [b.dataset.test], bloques: BLOQUES, tema: null, max: 0, orden, reservas }), { orden, reservas });
    }));

    actualizarTemas();
    actualizarCuenta();
  }

  // ---------- Test en curso ----------
  function empezar(cola, config) {
    if (!cola.length) return;
    ultimaConfig = config;
    S = { cola, i: 0, resp: [], contestada: false };
    pintarPregunta();
    window.scrollTo(0, 0);
  }

  function pintarPregunta() {
    const q = S.cola[S.i];
    const total = S.cola.length;
    const aciertos = S.resp.filter((r) => r.ok).length;
    const fallos = S.resp.length - aciertos;
    const aviso = q.bloque === "INDEFINIDO" ? '<span class="tag warn">INDEFINIDO: sin clasificar</span>' : "";

    app.innerHTML =
      '<div class="top"><button class="btn sec" id="salir">Salir</button>' +
      '<div class="score" aria-label="Marcador">Pregunta <b>' + (S.i + 1) + "</b> de <b>" + total + "</b> &nbsp; Aciertos <b>" + aciertos + "</b> · Fallos <b>" + fallos + "</b></div></div>" +
      '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + S.i + '"><i style="width:' + (S.i / total * 100) + '%"></i></div>' +
      (q.ctx ? contextoHTML(q.ctx) : "") +
      (q.nota ? '<div class="nota">' + esc(q.nota) + "</div>" : "") +
      '<article class="q" tabindex="-1" id="preg"><div class="meta">' +
      '<span class="tag">' + esc(q.testNombre.split("·")[0].trim()) + " · " + esc(q.ref) + " · " + esc(q.id) + "</span>" +
      '<span class="tag">' + esc(etiquetaTema(q)) + "</span>" +
      (q.reserva ? '<span class="tag">Reserva</span>' : "") + aviso + "</div>" +
      '<p class="enun">' + enunciadoHTML(q.enunciado) + "</p>" +
      '<ul class="opts">' + q.opciones.map((o, k) =>
        '<li><button class="opt" data-k="' + k + '"><span class="l">' + LETRAS[k].toUpperCase() + ")</span>" +
        '<span class="t' + (o.includes("\n") ? " cod" : "") + '">' + esc(o) + "</span>" + "<span></span></button></li>").join("") + "</ul>" +
      '<div id="feedback"></div>' +
      '<div class="nav"><span></span><button class="btn" id="sig" hidden></button></div></article>';

    document.getElementById("salir").addEventListener("click", () => {
      if (confirm("¿Salir del test? Se perderá el progreso.")) pintarInicio();
    });
    app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => responder(Number(b.dataset.k))));
    document.getElementById("sig").addEventListener("click", siguiente);
    S.contestada = false;
    document.getElementById("preg").focus({ preventScroll: true });
  }

  function responder(k) {
    if (!S || S.contestada) return;
    S.contestada = true;
    const q = S.cola[S.i];
    const buena = LETRAS.indexOf(q.correcta);
    const ok = k === buena;
    S.resp.push({ q, elegida: k, ok });

    app.querySelectorAll(".opt").forEach((b) => {
      const idx = Number(b.dataset.k);
      b.disabled = true;
      const marca = b.lastElementChild;
      if (idx === buena) { b.classList.add("ok"); marca.outerHTML = tick; }
      else if (idx === k) { b.classList.add("bad"); marca.outerHTML = cruz; }
    });

    document.getElementById("feedback").innerHTML = ok
      ? '<div class="veredicto ok">' + tick.replace('class="m"', "") + "Correcto</div>"
      : '<div class="veredicto bad">' + cruz.replace('class="m"', "") + "Incorrecto. La respuesta correcta es la " + LETRAS[buena].toUpperCase() + ".</div>" +
        '<p><a class="btn sec" target="_blank" rel="noopener noreferrer" href="' + esc(urlGoogleIA(q, k)) + '">Pedir a Google que me lo explique</a></p>';

    const sig = document.getElementById("sig");
    sig.textContent = S.i + 1 < S.cola.length ? "Siguiente pregunta" : "Ver resultado";
    sig.hidden = false;
    sig.focus();
  }

  function siguiente() {
    if (!S || !S.contestada) return;
    S.i++;
    if (S.i < S.cola.length) { pintarPregunta(); window.scrollTo(0, 0); }
    else pintarResultado();
  }

  // ---------- Resultado ----------
  function pintarResultado() {
    const total = S.resp.length;
    const ok = S.resp.filter((r) => r.ok).length;
    const fallos = S.resp.filter((r) => !r.ok);
    const nota = (ok / total * 10).toFixed(2).replace(".", ",");

    app.innerHTML =
      "<h1>Resultado</h1>" +
      '<section class="panel"><div class="nota-final">' + nota + ' <span class="muted" style="font-size:1.1rem">/ 10</span></div>' +
      "<p><b>" + ok + "</b> aciertos de <b>" + total + "</b> · <b>" + fallos.length + "</b> fallos</p>" +
      '<div class="row">' +
      (fallos.length ? '<button class="btn" id="repetir">Repetir solo las falladas (' + fallos.length + ")</button>" : "") +
      '<button class="btn sec" id="inicio">Volver al inicio</button></div></section>' +
      (fallos.length
        ? '<section class="panel"><h2>Preguntas falladas</h2>' + fallos.map((r) =>
          '<div class="fallo"><p class="muted" style="font-size:.85rem">' + esc(r.q.id) + " · " + esc(r.q.ref) + "</p>" +
          "<p><b>" + esc(r.q.enunciado.replace(/<<<|>>>/g, "").replace(/\s+/g, " ").trim().slice(0, 220)) + (r.q.enunciado.length > 220 ? "…" : "") + "</b></p>" +
          '<p class="no">Tu respuesta: ' + LETRAS[r.elegida].toUpperCase() + ") " + esc(r.q.opciones[r.elegida].replace(/\s+/g, " ")) + "</p>" +
          '<p class="si">Correcta: ' + r.q.correcta.toUpperCase() + ") " + esc(r.q.opciones[LETRAS.indexOf(r.q.correcta)].replace(/\s+/g, " ")) + "</p>" +
          '<p><a class="btn sec" target="_blank" rel="noopener noreferrer" href="' + esc(urlGoogleIA(r.q, r.elegida)) + '">Pedir a Google que me lo explique</a></p></div>').join("") + "</section>"
        : '<p class="muted">Sin fallos. Buen trabajo.</p>');

    const rep = document.getElementById("repetir");
    if (rep) rep.addEventListener("click", () => {
      let cola = fallos.map((r) => r.q);
      if (ultimaConfig.orden === "aleatorio") cola = barajar(cola);
      empezar(cola, ultimaConfig);
    });
    document.getElementById("inicio").addEventListener("click", pintarInicio);
    window.scrollTo(0, 0);
  }

  // ---------- Teclado: a-d / 1-4 responden, Enter o → avanzan ----------
  document.addEventListener("keydown", (e) => {
    if (!S || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    const k = LETRAS.indexOf(e.key.toLowerCase());
    const n = "1234".indexOf(e.key);
    if (!S.contestada && (k >= 0 || n >= 0)) {
      const idx = k >= 0 ? k : n;
      if (idx < S.cola[S.i].opciones.length) { e.preventDefault(); responder(idx); }
    } else if (S.contestada && (e.key === "ArrowRight" || e.key === "Enter")) {
      if (e.target.id === "sig" && e.key === "Enter") return; // el botón ya lo gestiona
      e.preventDefault();
      siguiente();
    }
  });

  pintarInicio();
})();
