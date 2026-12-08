/*
  Motor común de "Tu dosis diaria".
  Elige el dato según la fecha local del visitante y rota en bucle.
  Funciona en GitHub Pages sin servidor: todo ocurre en el navegador.
  Para ver otro día en pruebas: ?dia=2026-12-05 (solo días ya pasados).
*/
(function () {
  var D = window.DOSIS;
  if (!D || !D.datos || !D.datos.length) return;

  var $ = function (s) { return document.querySelector(s); };
  var DIA = 86400000;

  function numDia(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / DIA); }
  function leer(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
    return m ? numDia(+m[1], +m[2], +m[3]) : null;
  }
  var ahora = new Date();
  var hoy = numDia(ahora.getFullYear(), ahora.getMonth() + 1, ahora.getDate());
  var inicio = leer(D.inicio);
  if (inicio === null) inicio = hoy;
  var actual = hoy;

  try {
    var pedido = leer(new URLSearchParams(location.search).get("dia"));
    if (pedido !== null && pedido <= hoy) actual = pedido;
  } catch (e) {}

  var N = D.datos.length;
  function indice(n) { return (((n - inicio) % N) + N) % N; }

  var fecha = new Intl.DateTimeFormat("es-ES", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  });

  function lista(el, items, etiqueta) {
    el.textContent = "";
    (items || []).forEach(function (t) {
      var n = document.createElement(etiqueta);
      if (t && t.url) {
        // fuente con enlace: { texto: "...", url: "https://..." }
        n.appendChild(document.createTextNode(t.texto + " "));
        var a = document.createElement("a");
        a.href = t.url; a.textContent = "Ver la fuente"; a.rel = "noopener"; a.target = "_blank";
        n.appendChild(a);
      } else {
        n.textContent = t;
      }
      el.appendChild(n);
    });
  }

  function pintar() {
    var i = indice(actual), d = D.datos[i];
    $("[data-fecha]").setAttribute("datetime", new Date(actual * DIA).toISOString().slice(0, 10));
    $("[data-fecha]").textContent = fecha.format(new Date(actual * DIA));
    $("[data-numero]").textContent = "Dosis " + (i + 1) + " de " + N;
    var cultura = $("[data-cultura]");
    if (cultura) { cultura.textContent = d.cultura || ""; cultura.hidden = !d.cultura; }
    $("[data-titulo]").textContent = d.titulo;
    lista($("[data-texto]"), d.texto, "p");
    var fu = $("[data-fuentes]");
    if (fu) {
      lista(fu, d.fuentes, "li");
      // Sin fuentes (p. ej. propuestas propias del diario), se oculta la sección
      if (fu.parentNode.classList.contains("fuentes")) fu.parentNode.hidden = !(d.fuentes && d.fuentes.length);
    }

    // Campos opcionales de las temáticas de recetas (no afectan a las demás)
    var ing = $("[data-ingredientes]");
    if (ing) { lista(ing, d.ingredientes, "li"); ing.parentNode.hidden = !d.ingredientes; }
    var pasos = $("[data-pasos]");
    if (pasos) { lista(pasos, d.pasos, "li"); pasos.parentNode.hidden = !d.pasos; }
    var ficha = $("[data-ficha]");
    if (ficha) {
      ficha.textContent = "";
      (d.claves || [["Raciones", d.raciones], ["Tiempo", d.tiempo], ["Dificultad", d.dificultad]]).forEach(function (c) {
        if (!c[1]) return;
        var li = document.createElement("li"), b = document.createElement("span");
        b.textContent = c[0]; li.appendChild(b); li.appendChild(document.createTextNode(c[1]));
        ficha.appendChild(li);
      });
      ficha.hidden = !ficha.childNodes.length;
    }

    var nota = $("[data-nota]");
    nota.hidden = !d.nota;
    $("[data-nota-texto]").textContent = d.nota || "";

    var rev = $("[data-revision]");
    if (rev) rev.hidden = d.revision !== "pendiente";

    $("[data-sig]").disabled = actual >= hoy;
    $("[data-hoy]").disabled = actual === hoy;

    var art = $("[data-dato]");
    art.classList.remove("entra");
    void art.offsetWidth;
    art.classList.add("entra");
  }

  $("[data-ant]").addEventListener("click", function () { actual -= 1; pintar(); });
  $("[data-sig]").addEventListener("click", function () { if (actual < hoy) { actual += 1; pintar(); } });
  $("[data-hoy]").addEventListener("click", function () { actual = hoy; pintar(); });

  var copiar = $("[data-copiar]");
  if (copiar) {
    copiar.addEventListener("click", function () {
      var correo = $("[data-correo]");
      var listo = function () { copiar.textContent = "Copiado"; setTimeout(function () { copiar.textContent = "Copiar"; }, 1800); };
      var seleccionar = function () {
        var r = document.createRange(); r.selectNodeContents(correo);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      };
      try {
        navigator.clipboard.writeText(correo.textContent.trim()).then(listo, seleccionar);
      } catch (e) { seleccionar(); }
    });
  }

  pintar();
})();
