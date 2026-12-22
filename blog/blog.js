/* Blog de Habitar el presente.
   Los artículos se apuntan en blog/articulos.json.
   - "fecha": día y hora en que se publica solo.
   - "listo": true cuando el artículo ya está escrito y subido.
   Hasta entonces se muestra como «Próximamente», con su tema y su fecha. */
(function () {
  var base = new URL('.', document.currentScript.src); // carpeta /blog/
  var ahora = new Date();
  var meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function fechaCorta(d) { return d.getDate() + ' de ' + meses[d.getMonth()]; }
  function fechaBonita(d) { return fechaCorta(d) + ' de ' + d.getFullYear(); }
  function esc(t) { var s = document.createElement('span'); s.textContent = t || ''; return s.innerHTML; }

  // Artículo programado: si alguien entra antes de tiempo, no se muestra
  var art = document.querySelector('[data-fecha]');
  if (art) {
    var f = new Date(art.getAttribute('data-fecha'));
    var previa = /[?&]vista=previa/.test(location.search);
    // data-borrador: artículo subido para revisarlo, todavía sin validar. Solo se ve con ?vista=previa
    if ((f > ahora || art.hasAttribute('data-borrador')) && !previa) {
      art.innerHTML = '<div class="empty"><p class="eyebrow">Próximamente</p><h2>Este artículo se publicará el ' + fechaBonita(f) + '</h2><p><a class="btn" href="' + base + '">Ver el blog</a></p></div>';
    }
  }

  var lista = document.getElementById('blog-list');
  var ultimos = document.getElementById('blog-latest');
  if (!lista && !ultimos) return;

  // Cabeceras de tarjeta con círculos, en los colores de la marca
  var cabeceras = [
    '<div aria-hidden="true" style="position:relative;height:150px;background:#0F433F"><span style="position:absolute;right:24px;top:20px;width:110px;height:110px;border-radius:50%;background:#A9AF79"></span><span style="position:absolute;right:70px;top:62px;width:52px;height:52px;border-radius:50%;background:#082E2C"></span></div>',
    '<div aria-hidden="true" style="position:relative;height:150px;background:#A9AF79"><span style="position:absolute;left:24px;top:26px;width:96px;height:96px;border-radius:50%;background:#FAF7EE"></span><span style="position:absolute;left:90px;top:56px;width:60px;height:60px;border-radius:50%;background:#0F433F"></span></div>',
    '<div aria-hidden="true" style="position:relative;height:150px;background:#E9EDDF"><span style="position:absolute;left:50%;top:15px;width:120px;height:120px;margin-left:-60px;border-radius:50%;border:1.5px dashed #0F433F;box-sizing:border-box"></span><span style="position:absolute;left:50%;top:45px;width:60px;height:60px;margin-left:-30px;border-radius:50%;background:#A9AF79"></span></div>'
  ];

  function tarjeta(a, i, publicado) {
    var d = new Date(a.fecha);
    var meta = (publicado ? '' : 'Próximamente · ') + esc(a.tipo) + ' · ' + fechaCorta(d);
    var cabecera = a.img
      ? '<img src="' + new URL(a.img, base) + '" alt="" loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover">'
      : cabeceras[i % 3];
    var cuerpo = cabecera +
      '<div style="padding:24px;display:flex;flex-direction:column;gap:10px;flex:1">' +
      '<span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:600">' + meta + '</span>' +
      '<h3 style="margin:0;font-family:Georgia,serif;font-weight:400;font-size:23px;line-height:1.2;color:#082E2C">' + esc(a.titulo) + '</h3>' +
      (a.resumen ? '<p style="margin:0;font-size:15px">' + esc(a.resumen) + '</p>' : '') +
      (a.serie ? '<span style="margin-top:auto;font-size:13px;opacity:.85">Serie «' + esc(a.serie) + '»</span>' : '') +
      '</div>';
    var estilo = 'display:flex;flex-direction:column;background:#FAF7EE;border:1.5px solid #E9EDDF;border-radius:28px;overflow:hidden;text-decoration:none;color:#0F433F';
    return publicado
      ? '<a class="card" href="' + new URL(a.slug + '/', base) + '" style="' + estilo + '">' + cuerpo + '</a>'
      : '<article style="' + estilo + '">' + cuerpo + '</article>';
  }

  fetch(new URL('articulos.json', base), { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (todos) {
      var publicados = todos
        .filter(function (a) { return a.listo && new Date(a.fecha) <= ahora; })
        .sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); });
      var proximos = todos
        .filter(function (a) { return publicados.indexOf(a) < 0; })
        .sort(function (a, b) { return new Date(a.fecha) - new Date(b.fecha); });

      if (ultimos) {
        var n = parseInt(ultimos.getAttribute('data-limite') || '3', 10);
        var html = publicados.slice(0, n).map(function (a, i) { return tarjeta(a, i, true); });
        proximos.slice(0, n - html.length).forEach(function (a, i) { html.push(tarjeta(a, html.length + i, false)); });
        if (html.length) ultimos.innerHTML = html.join('');
      }

      if (lista) {
        var partes = [];
        if (publicados.length) partes.push(publicados.map(function (a, i) { return tarjeta(a, i, true); }).join(''));
        if (proximos.length) {
          partes.push('<h2 style="grid-column:1/-1;margin:24px 0 0;font-size:26px">Próximamente</h2>');
          partes.push(proximos.map(function (a, i) { return tarjeta(a, i, false); }).join(''));
        }
        lista.innerHTML = partes.join('') ||
          '<div class="empty" style="grid-column:1/-1"><p class="eyebrow">Muy pronto</p><h2>El blog empieza en enero de 2027</h2></div>';
      }
    })
    .catch(function () {});
})();
