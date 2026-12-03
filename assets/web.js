/* Habitar el presente · interacciones de la web
   Cada parte solo se activa si esa página la tiene. */
(function () {

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  // Desplegables: espacios y cuento
  $$('[data-toggle]').forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute('data-toggle'));
    if (!target) return;
    var closedLabel = btn.textContent;
    var openLabel = btn.getAttribute('data-label-open') || 'Cerrar';
    btn.addEventListener('click', function () {
      var open = target.hasAttribute('hidden');
      if (open) target.removeAttribute('hidden'); else target.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? openLabel : closedLabel;
    });
  });

  // Si se llega a un espacio desde la portada (#duelo, #familias, #en-ti), se abre solo
  if (location.hash) {
    var card = document.getElementById(location.hash.slice(1));
    var tg = card && card.querySelector('[data-toggle]');
    if (tg && tg.getAttribute('aria-expanded') !== 'true') tg.click();
  }

  // Cuento: círculos que crecen
  var phases = [
    { size: 58, inset: 3.849242, caption: 'Al principio, el duelo lo ocupa casi todo. Parece que no queda sitio para nada más.' },
    { size: 80, inset: 7.071068, caption: 'El duelo no se hace más pequeño. Lo que empieza a crecer, poco a poco, es la vida a su alrededor.' },
    { size: 100, inset: 10.000000, caption: 'Y la vida sigue creciendo. El duelo sigue ahí, pero a su lado ya caben también las risas, los planes y nuevos domingos.' }
  ];
  var phaseBtns = $$('.phase-btn'), life = $('#life'), grief = $('#grief'), caption = $('#caption');
  if (life && grief && caption) {
    var phase = 0, phaseUser = false;
    var setPhase = function (i) {
      phase = i;
      var p = phases[i];
      life.style.width = p.size + '%'; life.style.height = p.size + '%';
      grief.style.left = p.inset + '%';
      grief.style.bottom = p.inset + '%';
      caption.textContent = p.caption;
      phaseBtns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    };
    phaseBtns.forEach(function (b, j) { b.addEventListener('click', function () { phaseUser = true; setPhase(j); }); });
    setInterval(function () { if (!phaseUser) setPhase((phase + 1) % phases.length); }, 4200);
  }

  // Testimonios
  var tq = $$('.tq'), dots = $$('.dot'), t = 0, tUser = false;
  if (tq.length && $('#tPrev') && $('#tNext')) {
    var setT = function (i) {
      t = (i + tq.length) % tq.length;
      tq.forEach(function (p, j) { p.classList.toggle('on', j === t); p.setAttribute('aria-hidden', j === t ? 'false' : 'true'); });
      dots.forEach(function (d, j) { d.classList.toggle('on', j === t); });
    };
    $('#tPrev').addEventListener('click', function () { tUser = true; setT(t - 1); });
    $('#tNext').addEventListener('click', function () { tUser = true; setT(t + 1); });
    setInterval(function () { if (!tUser) setT(t + 1); }, 7000);
  }

  // Preguntas frecuentes
  var faqs = $$('.faq-q');
  faqs.forEach(function (q) {
    q.addEventListener('click', function () {
      var wasOpen = q.getAttribute('aria-expanded') === 'true';
      faqs.forEach(function (o) { o.setAttribute('aria-expanded', 'false'); document.getElementById(o.getAttribute('aria-controls')).setAttribute('hidden', ''); });
      if (!wasOpen) { q.setAttribute('aria-expanded', 'true'); document.getElementById(q.getAttribute('aria-controls')).removeAttribute('hidden'); }
    });
  });

  // Formulario de testimonios
  var formToggle = $('#formToggle'), formBox = $('#formBox'), form = $('#tForm'), sent = $('#formSent');
  if (!formToggle || !formBox || !form) return;
  var nameBox = $('#nameBox'), nameInput = $('#t-firma'), nameLabel = $('#nameLabel');
  formToggle.addEventListener('click', function () {
    var open = formBox.hasAttribute('hidden');
    if (open) { formBox.removeAttribute('hidden'); tUser = true; } else formBox.setAttribute('hidden', '');
    formToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    formToggle.textContent = open ? 'Cerrar' : 'Comparte tu testimonio';
    form.removeAttribute('hidden'); sent.setAttribute('hidden', '');
  });
  function updateSign() {
    var v = $('input[name="firma"]:checked', form).value;
    var needs = v !== 'anon';
    if (needs) nameBox.removeAttribute('hidden'); else nameBox.setAttribute('hidden', '');
    nameInput.required = needs;
    nameLabel.textContent = v === 'nombre' ? 'Tu nombre' : 'Tus iniciales';
    nameInput.placeholder = v === 'nombre' ? 'Por ejemplo, Laura' : 'Por ejemplo, L. M.';
  }
  $$('input[name="firma"]', form).forEach(function (r) { r.addEventListener('change', updateSign); });
  updateSign();
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var btn = $('button[type="submit"]', form);
    if (btn.disabled || form.elements._honey.value) return;
    var error = $('#formError');
    error.setAttribute('hidden', '');
    var firmaTipo = $('input[name="firma"]:checked', form).value;
    btn.disabled = true;
    btn.textContent = 'Enviando…';
    try {
      var response = await fetch('https://formsubmit.co/ajax/niaroncero@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Nuevo testimonio para revisar · Habitar el presente',
          _template: 'table',
          _url: 'https://habitarelpresente.com/',
          Testimonio: form.elements.testimonio.value,
          'Tipo de firma': firmaTipo,
          Firma: firmaTipo === 'anon' ? 'Anónimo' : nameInput.value,
          Autorizacion: 'Autoriza publicar el testimonio con la firma elegida, después de revisarlo',
          'Informacion de privacidad': 'https://habitarelpresente.com/privacidad.html · versión 03/12/2026',
          'Fecha de envio': new Date().toISOString()
        })
      });
      var result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('No se ha aceptado el envío');
      }
      form.setAttribute('hidden', '');
      sent.removeAttribute('hidden');
      form.reset();
      updateSign();
    } catch (failure) {
      error.textContent = 'No se ha podido enviar. Puedes volver a intentarlo o escribir a niaroncero@gmail.com.';
      error.removeAttribute('hidden');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Enviar mi testimonio';
    }
  });
})();
