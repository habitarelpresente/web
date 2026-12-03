/* Blog de Habitar el presente.
   Los articulos se apuntan en blog/articulos.json.
   Cada articulo solo aparece cuando llega su fecha y hora ("fecha"),
   asi se pueden dejar programados con antelacion. */
(function () {
  var base = new URL('.', document.currentScript.src);
  var ahora = new Date();
  var meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function fechaBonita(d) { return d.getDate() + ' de ' + meses[d.getMonth()] + ' de ' + d.getFullYear(); }
  function esc(t) { var s = document.createElement('span'); s.textContent = t || ''; return s.innerHTML; }

  var art = document.querySelector('[data-fecha]');
  if (art) {
    var f = new Date(art.getAttribute('data-fecha'));
    if (f > ahora && !/[?&]vista=previa/.test(location.search)) {
      art.innerHTML = '<div class="empty"><p class="eyebrow">Próximamente</p><h2>Este artículo se publicará el ' + fechaBonita(f) + '</h2><p><a class="btn" href="' + base + '">Ver el blog</a></p></div>';
    }
  }

  var lista = document.getElementById('blog-list');
  var ultimos = document.getElementById('blog-latest');
  if (!lista && !ultimos) return;

  fetch(new URL('articulos.json', base), { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (todos) {
      var publicados = todos
        .filter(function (a) { return new Date(a.fecha) <= ahora; })
        .sort(function (a, b) { return new Date(b.fecha) - new Date(a.fecha); });

      function tarjeta(a) {
        return '<a class="post-card" href="' + new URL(a.slug + '/', base) + '">' +
          '<span class="meta">' + esc(a.tipo) + ' · ' + fechaBonita(new Date(a.fecha)) + '</span>' +
          '<h3>' + esc(a.titulo) + '</h3>' +
          '<p>' + esc(a.resumen) + '</p>' +
          (a.serie ? '<span class="meta">Serie: ' + esc(a.serie) + '</span>' : '') +
          '</a>';
      }

      if (ultimos) {
        var n = parseInt(ultimos.getAttribute('data-limite') || '3', 10);
        if (publicados.length) {
          ultimos.innerHTML = publicados.slice(0, n).map(tarjeta).join('');
        }
      }

      if (lista) {
        var filtros = document.getElementById('blog-filters');
        var tipos = [];
        publicados.forEach(function (a) { if (a.tipo && tipos.indexOf(a.tipo) < 0) tipos.push(a.tipo); });
        function pinta(tipo) {
          var sel = tipo ? publicados.filter(function (a) { return a.tipo === tipo; }) : publicados;
          lista.innerHTML = sel.length ? sel.map(tarjeta).join('') :
            '<div class="empty" style="grid-column:1/-1"><p class="eyebrow">Muy pronto</p><h2>El blog empieza en enero de 2027</h2><p>Dos artículos a la semana, los lunes y los jueves.</p></div>';
          if (filtros) [].forEach.call(filtros.querySelectorAll('button'), function (b) {
            b.setAttribute('aria-pressed', String((b.getAttribute('data-tipo') || '') === (tipo || '')));
          });
        }
        if (filtros && tipos.length > 1) {
          filtros.innerHTML = '<button type="button" data-tipo="">Todos</button>' +
            tipos.map(function (t) { return '<button type="button" data-tipo="' + esc(t) + '">' + esc(t) + '</button>'; }).join('');
          filtros.addEventListener('click', function (e) {
            if (e.target.tagName === 'BUTTON') pinta(e.target.getAttribute('data-tipo') || '');
          });
        }
        pinta('');
      }
    })
    .catch(function () {});
})();
