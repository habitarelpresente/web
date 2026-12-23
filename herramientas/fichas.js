/* Herramientas del Maletín del Coach en formato «ficha»: una base común para todas.
   Cada herramienta se describe en FICHAS (más abajo, en fichas-*.js) y esta base pinta los pasos,
   guarda lo escrito en el dispositivo, prepara el PDF y lo envía a Nia como las demás herramientas. */
window.FICHAS = window.FICHAS || [];
window.ficha = function (f) {
  const $ = i => document.getElementById(i);
  const K = 'f-' + f.id + '-1';
  const campos = f.pasos.flatMap(p => p.campos);
  const nuevo = () => { const o = { p: 0, quien: '' }; for (const c of [...campos, ...f.fin]) o[c.k] = c.t === 'lista' ? [] : c.t === 'elige' ? [] : c.t === 'escalas' ? {} : c.t === 'escala' ? null : ''; return o };
  let s = nuevo(), seguro = 0;
  try { const g = JSON.parse(localStorage.getItem(K)); if (g && typeof g === 'object') s = { ...nuevo(), ...g } } catch {}
  const guarda = () => { try { localStorage.setItem(K, JSON.stringify(s)) } catch {} };
  const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e };
  const vacio = (c, v = s[c.k]) => c.t === 'lista' || c.t === 'elige' ? !v.length : c.t === 'escalas' ? (c.filas || []).concat(c.extra ? (s[c.extra] || []).map(x => x.t || x) : []).some(r => v[r] == null) : c.t === 'escala' ? v == null : !String(v || '').trim();

  // Intro
  $('fh1').textContent = f.n;
  $('fintro').replaceChildren(...(f.intro || []).map(x => el('li', x)));
  if (f.sos) { $('fsos').hidden = false; $('fviol').hidden = f.sos !== 'violencia' }
  if (f.nota) { $('fnota').hidden = false; $('fnota').textContent = f.nota }

  // Pasos
  $('ftabs').replaceChildren(...f.pasos.map((p, i) => { const b = el('button', (i + 1) + ' · ' + p.corto); b.type = 'button'; b.addEventListener('click', () => ve(i)); return b }));
  $('ftabs').style.gridTemplateColumns = 'repeat(' + Math.min(f.pasos.length, 3) + ',1fr)';

  function control(c, dark) {
    const w = el('div', null, 'fc'); const id = 'fx-' + c.k;
    const lab = el('label', c.l); lab.htmlFor = id; w.append(lab);
    if (c.ayuda) w.append(el('p', c.ayuda, 'fay'));
    if (c.t === 'area' || c.t === 'linea' || !c.t) {
      const x = el(c.t === 'linea' ? 'input' : 'textarea'); x.id = id; if (c.t !== 'linea') x.rows = c.filas || 3; x.maxLength = c.max || (c.t === 'linea' ? 120 : 600);
      if (c.ph) x.placeholder = c.ph; x.value = s[c.k] || ''; x.addEventListener('input', () => { s[c.k] = x.value; $('aviso').textContent = $('fav').textContent = ''; guarda() }); w.append(x);
    } else if (c.t === 'escala') {
      const g = el('div', null, 'fesc'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', c.l);
      const mn = c.min ?? 0, mx = c.max ?? 10;
      for (let n = mn; n <= mx; n++) { const b = el('button', String(n)); b.type = 'button'; b.setAttribute('aria-pressed', s[c.k] === n); b.addEventListener('click', () => { s[c.k] = n; guarda(); pinta() }); g.append(b) }
      w.append(g); if (c.ext) w.append(el('p', mn + ' = ' + c.ext[0] + ' · ' + mx + ' = ' + c.ext[1], 'fay'));
      if (c.lee && s[c.k] != null) { const t = c.lee(s[c.k]); if (t) w.append(el('p', t, 'flee')) }
      lab.removeAttribute('for');
    } else if (c.t === 'escalas') {
      lab.removeAttribute('for');
      const filas = (c.filas || []).concat(c.extra ? (s[c.extra] || []).map(x => x.t || x) : []);
      if (!filas.length) w.append(el('p', c.vacio || 'Primero completa el paso anterior.', 'fay'));
      const mn = c.min ?? 0, mx = c.max ?? 10;
      for (const r of filas) {
        const fila = el('div', null, 'ffila'); fila.append(el('span', r));
        const g = el('div', null, 'fesc'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', r);
        for (let n = mn; n <= mx; n++) { const b = el('button', String(n)); b.type = 'button'; b.setAttribute('aria-pressed', s[c.k][r] === n); b.addEventListener('click', () => { s[c.k][r] = n; guarda(); pinta() }); g.append(b) }
        fila.append(g); w.append(fila);
      }
      if (c.ext) w.append(el('p', mn + ' = ' + c.ext[0] + ' · ' + mx + ' = ' + c.ext[1], 'fay'));
    } else if (c.t === 'elige') {
      lab.removeAttribute('for');
      const g = el('div', null, 'fchips'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', c.l);
      const ops = [...c.op, ...s[c.k].filter(x => !c.op.includes(x))];
      for (const o of ops) {
        const b = el('button', o); b.type = 'button'; const on = s[c.k].includes(o); b.setAttribute('aria-pressed', on);
        b.addEventListener('click', () => {
          const i = s[c.k].indexOf(o);
          if (i >= 0) s[c.k].splice(i, 1); else { if (c.maxsel === 1) s[c.k].length = 0; if (c.maxsel && s[c.k].length >= c.maxsel) { $('fav').textContent = 'Puedes elegir hasta ' + c.maxsel + '. Quita una si quieres cambiarla.'; return } s[c.k].push(o) }
          guarda(); pinta();
        }); g.append(b);
      }
      w.append(g);
      if (c.otra) {
        const fm = el('form', null, 'fmete'), x = el('input'); x.placeholder = c.otra; x.maxLength = 50; x.setAttribute('aria-label', c.otra);
        const b = el('button', 'Añadir'); fm.append(x, b);
        fm.addEventListener('submit', e => { e.preventDefault(); const v = x.value.trim(); if (!v) return; if (c.maxsel && s[c.k].length >= c.maxsel) { $('fav').textContent = 'Puedes elegir hasta ' + c.maxsel + '. Quita una si quieres añadir esta.'; return } if (!s[c.k].includes(v)) s[c.k].push(v); guarda(); pinta() });
        w.append(fm);
      }
      if (c.maxsel) w.append(el('p', 'Elige hasta ' + c.maxsel + '.', 'fay'));
    } else if (c.t === 'lista') {
      lab.removeAttribute('for');
      w.append(el('p', 'Una cosa por línea: escríbela, pulsa «Añadir» y escribe la siguiente.', 'fay fun'));
      const fm = el('form', null, 'fmete'), x = el('input'); x.id = id; x.placeholder = c.ph || 'Escribe aquí'; x.maxLength = c.largo || 90; x.autocomplete = 'off'; x.setAttribute('aria-label', c.l);
      const b = el('button', 'Añadir'); fm.append(x, b);
      fm.addEventListener('submit', e => { e.preventDefault(); mete(c, x) });
      w.append(fm);
      const ul = el('ul', null, 'fitems');
      s[c.k].forEach((it, i) => {
        const li = el('li'), q = el('button', 'Quitar'); q.type = 'button'; q.setAttribute('aria-label', 'Quitar: ' + it.t);
        q.addEventListener('click', () => { s[c.k].splice(i, 1); guarda(); pinta() });
        li.append(el('span', it.t), q);
        if (c.nota) {
          const g = el('div', null, 'fnum'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', c.nota.l + ': ' + it.t); g.append(c.nota.l);
          for (const v of c.nota.op) { const o = el('button', v); o.type = 'button'; o.setAttribute('aria-pressed', it.n === v); o.addEventListener('click', () => { it.n = v; guarda(); pinta() }); g.append(o) }
          li.append(g);
        }
        ul.append(li);
      });
      w.append(ul);
    }
    if (c.calc) { const t = c.calc(s); if (t) w.append(el('p', t, 'flee')) }
    return w;
  }
  function mete(c, x) {
    const v = (x || $('fx-' + c.k)).value.trim(); if (!v) return true;
    if (s[c.k].length >= (c.maxi || 8)) { $('fav').textContent = 'Con ' + (c.maxi || 8) + ' es suficiente. Quita una si quieres añadir esta.'; return false }
    if (!s[c.k].some(y => y.t === v)) s[c.k].push({ t: v, n: null }); guarda(); pinta(); const n = $('fx-' + c.k); if (n) n.focus(); return true;
  }
  const pendientes = () => { for (const c of f.pasos[s.p].campos) if (c.t === 'lista') { const x = $('fx-' + c.k); if (x && x.value.trim() && !mete(c, x)) return false } return true };
  function falla(c) {
    if (c.opc) return '';
    if (vacio(c)) return c.t === 'lista' ? 'Escribe al menos una respuesta en «' + c.l + '».' : c.t === 'elige' ? 'Elige al menos una opción en «' + c.l + '».' : c.t === 'escala' || c.t === 'escalas' ? 'Falta poner un número en «' + c.l + '».' : 'Falta responder: «' + c.l + '».';
    if (c.t === 'lista' && c.nota && s[c.k].some(x => x.n == null)) return 'En «' + c.l + '», marca ' + c.nota.l.toLowerCase() + ' de cada una.';
    if (c.t === 'lista' && c.min && s[c.k].length < c.min) return 'En «' + c.l + '», escribe al menos ' + c.min + '.';
    return '';
  }
  function pinta() {
    const p = f.pasos[s.p];
    [...$('ftabs').children].forEach((b, i) => b.setAttribute('aria-pressed', i === s.p));
    $('fpt').textContent = p.t; $('fpd').textContent = p.d || ''; $('fpq').replaceChildren(...(p.q || []).map(x => el('li', x))); $('fpq').hidden = !(p.q || []).length;
    $('fcampos').replaceChildren(...p.campos.map(c => control(c)));
    $('fsig').textContent = s.p < f.pasos.length - 1 ? 'Siguiente: ' + f.pasos[s.p + 1].corto.toLowerCase() : 'Ir al final';
    $('fresumen').replaceChildren(...resumen());
    if (window.pintaGraf && window.GRAF && GRAF[f.id]) { try { pintaGraf(GRAF[f.id](s), $('fgraf')); $('fasi').hidden = false } catch (e) {} }
    guarda();
  }
  function texto(c, v = s[c.k]) {
    if (c.t === 'lista') return v.map(x => '• ' + x.t + (x.n != null ? ' (' + (c.nota.l.toLowerCase()) + ': ' + x.n + ')' : '')).join('\n');
    if (c.t === 'elige') return v.join(', ');
    if (c.t === 'escala') return v == null ? '' : v + (c.max === 10 || c.max == null ? ' de 10' : ' de ' + c.max) + (c.lee ? ' · ' + c.lee(v) : '');
    if (c.t === 'escalas') return Object.keys(v).filter(r => v[r] != null).map(r => '• ' + r + ': ' + v[r]).join('\n') + (c.calc && c.calc(s) ? '\n' + c.calc(s) : '');
    return String(v || '').trim();
  }
  function resumen() {
    const out = [];
    f.pasos.forEach((p, i) => {
      const con = p.campos.filter(c => !vacio(c));
      if (!con.length) return;
      const d = el('div'); d.append(el('h3', (i + 1) + ' · ' + p.corto));
      for (const c of con.slice(0, 4)) { const t = texto(c); d.append(el('p', t.length > 160 ? t.slice(0, 157) + '…' : t)) }
      out.push(d);
    });
    $('fres').hidden = !out.length; return out;
  }
  const ve = i => { if (!pendientes()) return; s.p = i; $('fav').textContent = ''; pinta(); $('fpanel').scrollIntoView({ block: 'start' }) };
  $('fsig').addEventListener('click', () => {
    if (!pendientes()) return;
    for (const c of f.pasos[s.p].campos) { const m = falla(c); if (m) { $('fav').textContent = m; return } }
    if (s.p < f.pasos.length - 1) return ve(s.p + 1);
    $('fin').scrollIntoView();
  });

  // Final
  $('ffinh').textContent = f.finT || '¿Qué te llevas?';
  $('ffin').replaceChildren(...f.fin.map(c => control(c, true)));
  $('quien').value = s.quien; $('quien').addEventListener('input', e => { s.quien = e.target.value; $('aviso').textContent = ''; guarda() });

  const datos = () => {
    let g = null; try { g = window.GRAF && GRAF[f.id] ? GRAF[f.id](s) : null } catch (e) { g = null }
    const notas = [], oc = new Set(g && g.length ? (window.GRAF_OCULTA || {})[f.id] || [] : []);
    for (const p of f.pasos) for (const c of p.campos) { const t = texto(c); if (t && !oc.has(c.k)) notas.push([c.pdf || c.l, t]) }
    for (const c of f.fin) { const t = texto(c); if (t && !oc.has(c.k)) notas.push([c.pdf || c.l, t]) }
    const sub = f.sub ? [[f.sub[0], texto(campos.find(c => c.k === f.sub[1]))]] : [];
    return { g, nombre: s.quien.trim(), cierre: f.cierre, sub: sub.filter(x => x[1]), notas: sub.length ? notas.filter(n => n[0] !== (campos.find(c => c.k === f.sub[1]) || {}).l) : notas };
  };
  const falta = () => {
    const no = (m, i) => { $('aviso').textContent = m; if (i != null && i !== s.p) { s.p = i; pinta() } return true };
    for (let i = 0; i < f.pasos.length; i++) for (const c of f.pasos[i].campos) { const m = falla(c); if (m) return no('Paso ' + (i + 1) + ': ' + m, i) }
    for (const c of f.fin) { const m = falla(c); if (m) return no(m) }
    if (!s.quien.trim()) { $('quien').focus(); return no('Escribe tu nombre.') }
    return false;
  };
  const limpia = () => { s = nuevo(); $('quien').value = ''; $('ffin').replaceChildren(...f.fin.map(c => control(c, true))); pinta() };
  $('borrar').addEventListener('click', () => { if (Date.now() - seguro > 5000) { seguro = Date.now(); $('aviso').textContent = 'Se borrará todo lo escrito. Pulsa otra vez para confirmar.'; return } seguro = 0; limpia(); scrollTo(0, 0) });
  $('sosb').addEventListener('click', () => { limpia(); try { localStorage.removeItem(K) } catch {} $('sosd').textContent = 'Borrado. En este dispositivo ya no queda nada de lo que habías escrito aquí.' });
  pinta();
  informe(f.titulo || f.n, datos, falta);
  return () => s;
};

/* Plantilla común (se crea una por herramienta para que el espacio la abra como a las demás) */
window.plantillaFicha = id => {
  const t = document.createElement('template'); t.id = 't-' + id;
  t.innerHTML = `
<style>
.intro{padding-top:18px}.intro h1{font-size:clamp(32px,5vw,46px);line-height:1.08}
.intro ul{margin:12px 0 0;padding-left:20px;max-width:62ch}.intro li{margin:4px 0}
.fnota{max-width:62ch;margin-top:14px;padding:12px 16px;border-radius:14px;background:var(--card);border:1px solid var(--line)}
input,textarea{width:100%;min-height:44px;border:1px solid var(--line);border-radius:12px;background:var(--card);padding:10px 12px;font-size:16px;font-family:inherit;color:var(--ink)}
.fgrid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:24px 48px;align-items:start;padding-block:24px 36px}
.ftabs{display:grid;gap:8px}
.ftabs button{min-height:44px;border-radius:999px;border:1px solid var(--line);background:var(--card);cursor:pointer;padding:0 10px;font-size:15px;color:var(--ink)}
.ftabs [aria-pressed=true]{border:2px solid var(--pet);font-weight:600}
#fpanel{scroll-margin-top:12px}#fpanel h2{font-size:28px;line-height:1.15;margin-top:18px}
#fpq{margin:10px 0 4px;padding-left:20px;color:var(--mute)}
.fc{margin-top:18px}.fc label{display:block;font-weight:600;margin-bottom:6px}
.fay{font-size:14px;color:var(--mute);margin:0 0 8px}.fun{color:var(--ink)}
.flee{margin-top:8px;font-weight:600;color:var(--pet)}
.fesc{display:flex;flex-wrap:wrap;gap:4px}
.fesc button{width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--card);cursor:pointer;color:var(--ink)}
.fesc [aria-pressed=true]{background:var(--pet);border-color:var(--pet);color:var(--bg);font-weight:600}
.ffila{padding:10px 0;border-bottom:1px solid var(--line)}.ffila>span{display:block;margin-bottom:6px;overflow-wrap:anywhere}
.fchips{display:flex;flex-wrap:wrap;gap:8px}
.fchips button{min-height:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);cursor:pointer;color:var(--ink)}
.fchips [aria-pressed=true]{background:var(--pet);border-color:var(--pet);color:var(--bg)}
.fmete{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:8px}
.fmete button{min-height:44px;padding:0 18px;border-radius:12px;border:1px solid var(--pet);background:none;color:var(--pet);font-weight:600;cursor:pointer}
.fitems{list-style:none;margin:8px 0 0;padding:0}
.fitems li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0;overflow-wrap:anywhere}
.fitems>li>button{min-height:40px;padding:0 8px;border:0;background:none;color:var(--mute);text-decoration:underline;font-size:14px;cursor:pointer}
.fnum{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:14px;color:var(--mute)}
.fnum button{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);cursor:pointer;color:var(--ink)}
.fnum [aria-pressed=true]{background:var(--pet);border-color:var(--pet);color:var(--bg)}
.fsig{width:100%;min-height:48px;margin-top:20px;border:0;border-radius:999px;background:var(--pet);color:var(--bg);font-weight:600;cursor:pointer}
#fav{color:var(--err);min-height:24px;margin-top:8px}
.fres{border:1px solid var(--line);border-radius:22px;background:var(--card);padding:16px 18px;position:sticky;top:12px}
.fres h2{font:400 21px/1.2 Georgia,serif;margin:0 0 4px}
.fres h3{font-size:15px;margin:14px 0 4px;color:var(--pet)}.fres p{font-size:14px;margin:2px 0;white-space:pre-line;overflow-wrap:anywhere}
.sos{border:2px solid var(--err);border-radius:18px;background:var(--card);padding:16px 18px;margin-top:22px;max-width:680px;scroll-margin-top:12px}
.sos h2{font-size:21px;line-height:1.25}.sos p{margin-top:6px}.sos ul{margin:8px 0 0;padding-left:20px}.sos li{margin:6px 0}
.sos a{color:var(--pet);font-weight:600}
.sos button{min-height:44px;margin-top:12px;padding:0 18px;border-radius:999px;border:1px solid var(--err);background:none;color:var(--err);font-weight:600;cursor:pointer}
.fin{background:var(--pet);color:var(--bg)}.fin .band{padding-block:32px 36px}
.fin h2{font-size:28px;line-height:1.15}
.fin .fc label,.fin>div>label{display:block;margin-top:20px;font-weight:600;color:var(--bg)}
.fin .fay{color:rgba(250,247,238,.8)}
.fin input,.fin textarea{color:var(--ink);max-width:620px;display:block}
.fin>div>label+*{margin-top:8px}
.acc{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.acc button{min-height:48px;padding:0 22px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid var(--bg);background:none;color:var(--bg)}
.acc .wa{background:var(--bg);color:var(--ink);font-weight:600}
#aviso{margin-top:12px;min-height:24px;color:var(--gold)}
.fecha{margin-top:22px}.fecha+.acc{margin-top:12px}
.priv{font-size:14px;margin-top:8px;max-width:62ch}
@media(max-width:760px){.fgrid{grid-template-columns:minmax(0,1fr)}.fres{position:static}}
</style>
<section class="band intro">
  <h1 id="fh1"></h1>
  <ul id="fintro"></ul>
  <p class="fnota" id="fnota" hidden></p>
  <aside class="sos" id="fsos" hidden aria-labelledby="sost" tabindex="-1">
    <h2 id="sost">Si algo te remueve mucho, para aquí</h2>
    <p>Esta práctica no tiene que hacerte daño. Si sientes un malestar muy intenso, déjala y retómala en sesión con Nia.</p>
    <ul>
      <li><b>Si piensas en hacerte daño:</b> en España llama al <a href="tel:024">024</a>, gratis y a cualquier hora</li>
      <li><b>Si corres peligro:</b> llama al <a href="tel:112">112</a></li>
      <li id="fviol" hidden><b>Violencia contra las mujeres:</b> llama al <a href="tel:016">016</a> o escribe por WhatsApp al <a href="https://wa.me/34600000016" target="_blank" rel="noopener">600 000 016</a>. Es gratis y atienden las 24 horas</li>
      <li><b>Fuera de España:</b> llama al teléfono de emergencias de tu país</li>
      <li><b>Ponte en contacto con Nia:</b> escríbele por <a href="https://wa.me/34677038110?text=Hola%2C%20Nia.%20Necesito%20hablar%20contigo." target="_blank" rel="noopener">WhatsApp</a>. No es un servicio de urgencias y puede tardar en contestar</li>
    </ul>
    <button type="button" id="sosb">Borrar lo que he escrito</button>
    <p id="sosd" role="status"></p>
  </aside>
</section>
<section class="band fgrid">
  <div id="fpanel">
    <div class="ftabs" id="ftabs"></div>
    <h2 id="fpt"></h2><p id="fpd"></p><ul id="fpq"></ul>
    <div id="fcampos"></div>
    <button type="button" class="fsig" id="fsig"></button>
    <p id="fav" role="status"></p>
  </div>
  <aside class="fres" id="fres" hidden><h2>Lo que llevas</h2><div id="fresumen"></div></aside>
</section>
<section class="fin" id="fin"><div class="band">
  <div id="fasi" hidden><h2>Así queda tu práctica</h2><div class="fgraf" id="fgraf"></div></div>
  <h2 id="ffinh"></h2>
  <div id="ffin"></div>
  <label for="quien">Tu nombre</label>
  <input id="quien" maxlength="40" autocomplete="given-name" required>
  <p class="fecha" id="fecha"></p>
  <div class="acc">
    <button class="wa" id="wa" type="button">Enviar a Nia por WhatsApp</button>
    <button id="mio" type="button">Enviármelo a mí</button>
    <button id="borrar" type="button">Empezar de nuevo</button>
  </div>
  <p id="aviso" role="status"></p>
  <p class="priv">Lo que escribes se guarda solo en este dispositivo. Nia no lo ve hasta que tú se lo envías.</p>
</div></section>`;
  document.body.append(t);
};
