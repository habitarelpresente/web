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

/* Menú plegable en el móvil y botón flotante de WhatsApp (todas las páginas) */
(function () {
  var nav = document.querySelector('header nav');
  var header = nav && nav.closest('header');
  var css = document.createElement('style');
  css.textContent =
    '.menu-btn{display:none;width:48px;height:48px;border-radius:50%;border:0;background:#0F433F;cursor:pointer;align-items:center;justify-content:center;flex-direction:column;gap:5px;position:relative;z-index:61}' +
    '.menu-btn span{display:block;width:20px;height:2px;border-radius:2px;background:#FAF7EE;transition:transform .25s ease,opacity .25s ease}' +
    '.menu-btn[aria-expanded="true"]{background:#FAF7EE}.menu-btn[aria-expanded="true"] span{background:#0F433F}' +
    '.menu-btn[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}.menu-btn[aria-expanded="true"] span:nth-child(2){opacity:0}.menu-btn[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '.wa-float{position:fixed;right:18px;bottom:18px;z-index:40;display:inline-flex;align-items:center;gap:8px;min-height:52px;padding:0 18px;border-radius:999px;background:#A9AF79;color:#082E2C !important;text-decoration:none;font:600 15px Poppins,Arial,sans-serif;box-shadow:0 10px 24px rgba(8,46,44,.22)}' +
    '@media (min-width:761px){.wa-float{display:none}}' +
    '@media (max-width:760px){.menu-btn{display:flex}' +
    'header nav{display:none !important}' +
    'header nav.open{display:flex !important;position:fixed;inset:0;z-index:60;background:#0F433F;flex-direction:column;align-items:flex-start !important;justify-content:flex-start;gap:4px !important;padding:100px 28px 32px;font-family:Georgia,serif !important;font-size:30px !important;overflow:auto}' +
    'header nav.open a{color:#FAF7EE !important;background:none !important;padding:6px 0 !important;border:0 !important;border-radius:0 !important}}';
  document.head.appendChild(css);

  if (nav && header) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'menu-btn';
    btn.setAttribute('aria-label', 'Abrir menú');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    header.appendChild(btn);
    var close = function () {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    };
    btn.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  var wa = document.createElement('a');
  wa.className = 'wa-float';
  wa.href = 'https://wa.me/34677038110';
  wa.target = '_blank';
  wa.rel = 'noopener';
  wa.setAttribute('aria-label', 'Escríbenos por WhatsApp');
  wa.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.7-5.2A8.5 8.5 0 1 1 21 12z"></path></svg>Escríbenos';
  document.body.appendChild(wa);
})();
