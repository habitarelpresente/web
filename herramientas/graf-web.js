/* Versión en pantalla de los gráficos de las fichas: más sencilla que la del PDF, para ir viendo cómo queda. */
(function () {
  const PET = '#0F433F', OLI = '#A9AF79', ORO = '#DBB985', AZ = '#5E8580', COB = '#C98A2E', LINE = '#C8CBBD', SOFT = '#E4E3D7';
  const PAL = [PET, OLI, ORO, AZ, '#7C8450', COB];
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const h3 = t => t ? `<h3 class="gwt">${e(t)}</h3>` : '';
  const vac = '<p class="gwv">Aún no hay nada aquí.</p>';
  const R = {};
  R.cajas = g => h3(g.t) + `<div class="gwc" style="--col:${Math.min(g.col || 2, 3)}">${g.cs.map(c => `<div class="gwk"><h4><i style="background:${c.c || PET}"></i>${e(c.t)}</h4>${c.d ? `<small>${e(c.d)}</small>` : ''}<ul>${(c.l.length ? c.l : ['-']).map(x => `<li>${e(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  R.barras = g => h3(g.t) + `<div class="gwk">${g.filas.map(r => { const mn = r.min || 0, mx = r.max || 10, p = r.v == null ? 0 : Math.max(0, (r.v - mn) / (mx - mn)) * 100; return `<div class="gwb"><span>${e(r.l)}</span><b><i style="width:${p}%;background:${r.c || PET}"></i></b><em>${e(r.txt != null ? r.txt : r.v ?? '-')}</em></div>` }).join('')}${g.ext ? `<p class="gwe"><span>${e(g.ext[0])}</span><span>${e(g.ext[1])}</span></p>` : ''}</div>`;
  R.termo = g => R.barras({ t: g.t, ext: g.ext, filas: g.marcas.map(m => ({ l: m.n, v: m.v, min: g.min, max: g.max, c: m.c })) });
  R.columnas = g => h3(g.t) + `<div class="gwk gwcol">${g.cols.map(c => `<div><b><i style="height:${(c.v || 0) / 10 * 100}%;background:${c.c || PET}"></i></b><strong>${e(c.v ?? '-')}</strong><span>${e(c.l)}</span></div>`).join('')}</div>`;
  R.ranking = g => h3(g.t) + `<div class="gwk"><ol class="gwr">${g.items.map((x, i) => `<li><i style="background:${i ? (i < 3 ? AZ : OLI) : PET}">${i + 1}</i>${e(x.t)}</li>`).join('') || vac}</ol></div>`;
  R.linea = g => h3(g.t) + `<div class="gwk"><ul class="gwl">${g.items.map(x => `<li><i style="background:${x.c || PET}"></i>${x.b ? '<b>' + e(x.t) + '</b>' : e(x.t)}</li>`).join('') || vac}</ul>${ley(g.leyenda)}</div>`;
  const ley = l => l && l.length ? `<p class="gwley">${l.map(([t, c]) => `<span><i style="background:${c}"></i>${e(t)}</span>`).join('')}</p>` : '';
  R.pares = g => h3(g.t) + `<div class="gwk">${g.cab ? `<div class="gwp gwph"><span>${e(g.cab[0])}</span><span></span><span>${e(g.cab[1])}</span></div>` : ''}${g.filas.map(([a, b]) => `<div class="gwp"><span>${e(a) || '-'}</span><span class="gwa">→</span><span><b>${e(b) || '-'}</b></span></div>`).join('')}</div>`;
  R.check = g => h3(g.t) + `<div class="gwc" style="--col:${Math.min(g.grupos.length, 3)}">${g.grupos.map(gr => `<div class="gwk"><h4>${e(gr.t)}</h4><ul class="gwchk">${gr.items.map(x => `<li class="${x.ok ? 'ok' : ''}"><i>${x.ok ? '✓' : ''}</i>${e(x.t)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  R.cita = g => g.texto ? h3(g.t) + `<blockquote class="gwq">${e(g.texto)}</blockquote>` : '';
  R.cuadrantes = g => h3(g.t) + `${g.x ? `<div class="gwx"><span>${e(g.x[0])}</span><span>${e(g.x[1])}</span></div>` : ''}<div class="gwc" style="--col:2">${g.q.map((c, i) => `<div class="gwk"${c.fondo ? ` style="background:${c.fondo}"` : ''}><h4><i style="background:${c.c || PAL[i]}"></i>${e(c.t)}</h4>${g.y && i % 2 === 0 ? `<small>${e(g.y[i >> 1])}</small>` : ''}<ul>${((c.items || []).filter(Boolean).length ? c.items.filter(Boolean) : [c.vacio || '-']).map(x => `<li>${e(x)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  const svg = (w, h, inner, pad = 0) => `<svg viewBox="${-pad} 0 ${w + 2 * pad} ${h}" class="gws" style="max-width:${420 + 2 * pad}px" role="img">${inner}</svg>`;
  const lado = (x, y, txt, cls) => `<text x="${x}" y="${y}" class="${cls || ''}">${e(txt)}</text>`;
  R.radar = g => { const n = g.ejes.length, C = 160, Rr = 95, mx = g.max || 10, a = i => -Math.PI / 2 + i * 2 * Math.PI / n, p = (i, v) => [C + Rr * v / mx * Math.cos(a(i)), C + Rr * v / mx * Math.sin(a(i))];
    let s = ''; for (let k = 1; k <= 5; k++) s += `<polygon points="${g.ejes.map((_, i) => p(i, mx * k / 5).join(',')).join(' ')}" fill="none" stroke="${LINE}"/>`;
    g.ejes.forEach((x, i) => { const [px, py] = p(i, mx); s += `<line x1="${C}" y1="${C}" x2="${px}" y2="${py}" stroke="${LINE}"/>`; const c = Math.cos(a(i)); s += `<text x="${C + (Rr + 8) * c}" y="${C + (Rr + 12) * Math.sin(a(i)) + 4}" text-anchor="${Math.abs(c) < .15 ? 'middle' : c > 0 ? 'start' : 'end'}" font-size="11">${e(x)}</text>` });
    g.series.forEach(se => { s += `<polygon points="${se.v.map((v, i) => p(i, v || 0).join(',')).join(' ')}" fill="${se.c}" fill-opacity=".3" stroke="${se.c}" stroke-width="2"/>` });
    return h3(g.t) + `<div class="gwk">${svg(320, 320, s, 95)}${ley(g.series.map(x => [x.n, x.c]))}</div>` };
  R.piramide = g => { const n = g.niveles.length, W = 220, S = 34; let s = '';
    g.niveles.forEach((v, i) => { const w0 = W * (i + .45) / (n + .45), w1 = W * (i + 1.45) / (n + .45), z = i * S, cx = W / 2 + 4, op = v.v == null ? .15 : .25 + .75 * v.v / (v.max || g.max || 10);
      s += `<polygon points="${cx - w0 / 2},${z} ${cx + w0 / 2},${z} ${cx + w1 / 2},${z + S - 3} ${cx - w1 / 2},${z + S - 3}" fill="${PET}" fill-opacity="${op}" ${v.marca ? `stroke="${COB}" stroke-width="3"` : ''}/><text x="${cx}" y="${z + S / 2 + 3}" text-anchor="middle" font-size="13" fill="${op > .55 ? '#FAF7EE' : PET}">${e(v.v ?? '')}</text><text x="${W + 22}" y="${z + S / 2 + 3}" font-size="13" ${v.marca ? `fill="${COB}" font-weight="600"` : ''}>${e(v.l)}</text>` });
    return h3(g.t) + `<div class="gwk">${svg(W + 200, n * S, s)}</div>` };
  R.escalera = g => R.piramide({ t: g.t, max: g.max, niveles: g.pasos.slice().reverse() });
  const anillos = (n, X, Y, Rr, cs) => { let s = ''; for (let i = n - 1; i >= 0; i--) s += `<circle cx="${X}" cy="${Y}" r="${Rr * (i + 1) / n}" fill="${cs[i]}" fill-opacity="${i ? .3 + (n - 1 - i) * .12 : .9}" stroke="#FAF7EE" stroke-width="2"/>`; return s };
  R.dianas = g => { const n = g.anillos.length, Rr = 90; let s = anillos(n, 100, 100, Rr, g.anillos.map((a, i) => a.c || PAL[i]));
    g.anillos.forEach((a, i) => { if (i) { s += `<text x="100" y="${100 - Rr * (i + .5) / n + 4}" text-anchor="middle" font-size="11" font-weight="600" fill="${PET}">${e(a.t)}</text>`; return } const w = a.t.split(' '), m = Math.ceil(w.length / 2), ls = w.length > 1 ? [w.slice(0, m).join(' '), w.slice(m).join(' ')] : [a.t]; ls.forEach((l, j) => { s += `<text x="100" y="${104 + (j - (ls.length - 1) / 2) * 13}" text-anchor="middle" font-size="11" font-weight="600" fill="#FAF7EE">${e(l)}</text>` }) });
    return h3(g.t) + `<div class="gwk gwside">${svg(200, 200, s)}<div>${g.anillos.map((a, i) => `<h4><i style="background:${a.c || PAL[i]}"></i>${e(a.t)}</h4><ul>${(a.items.length ? a.items : ['-']).map(x => `<li>${e(x)}</li>`).join('')}</ul>`).join('')}</div></div>` };
  R.orbita = g => { const n = g.anillos.length, Rr = 120, r0 = 22, rr = k => r0 + (Rr - r0) * k / n, X = 160, Y = 140; let s = '';
    for (let i = n - 1; i >= 0; i--) s += `<circle cx="${X}" cy="${Y}" r="${rr(i + 1)}" fill="${PAL[i]}" fill-opacity="${.1 + (n - 1 - i) * .06}" stroke="${LINE}"/><text x="${X}" y="${Y - rr(i + 1) + 13}" text-anchor="middle" font-size="10" fill="#4f625f">${e(g.anillos[i])}</text>`;
    s += `<circle cx="${X}" cy="${Y}" r="${r0 - 3}" fill="${PET}"/><text x="${X}" y="${Y + 4}" text-anchor="middle" font-size="12" fill="#FAF7EE">${e(g.centro)}</text>`;
    const by = {}; g.items.forEach(it => (by[it.a] = by[it.a] || []).push(it));
    Object.entries(by).forEach(([a, l]) => { const r = (rr(+a) + rr(+a + 1)) / 2, lo = -Math.PI / 2 + .55, hi = 3 * Math.PI / 2 - .55; l.forEach((it, k) => { const an = lo + (hi - lo) * (((k + .5) / l.length + (+a) * .13) % 1), px = X + r * Math.cos(an), py = Y + r * Math.sin(an), c = Math.cos(an);
      s += `<circle cx="${px}" cy="${py}" r="6" fill="${it.c || OLI}" stroke="#FAF7EE" stroke-width="1.5"/><text x="${px + (c >= 0 ? 9 : -9)}" y="${py + 4}" font-size="11" text-anchor="${c >= 0 ? 'start' : 'end'}">${e(it.t)}</text>` }) });
    return h3(g.t) + `<div class="gwk">${svg(320, 280, s, 80)}</div>` };
  R.tonkin = g => { const r = Math.max(18, 80 * Math.sqrt(Math.max(.4, g.ocupa) / 10) * .85);
    const s = `<circle cx="95" cy="95" r="88" fill="${OLI}" fill-opacity=".35" stroke="${OLI}"/><text x="95" y="24" text-anchor="middle" font-size="11">Mi vida</text><circle cx="95" cy="95" r="${r}" fill="${PET}"/><text x="95" y="93" text-anchor="middle" font-size="12" fill="#FAF7EE">Mi duelo</text><text x="95" y="109" text-anchor="middle" font-size="11" fill="#FAF7EE">${e(g.ocupa)} de 10</text>`;
    return h3(g.t) + `<div class="gwk gwside">${svg(190, 190, s)}<div><h4><i style="background:${OLI}"></i>Lo que ya crece a su alrededor</h4><ul>${(g.items.length ? g.items : ['-']).map(x => `<li>${e(x)}</li>`).join('')}</ul><h4><i style="background:${ORO}"></i>Lo que quiero añadir o cuidar</h4><ul>${((g.quiero || []).length ? g.quiero : ['-']).map(x => `<li>${e(x)}</li>`).join('')}</ul></div></div>` };
  R.onda = g => { const n = g.items.length, W = 300, H = 90; if (!n) return h3(g.t) + `<div class="gwk">${vac}</div>`;
    const pts = g.items.map((x, i) => [95 + (n < 2 ? (W - 110) / 2 : (W - 110) * i / (n - 1)), x.lado < 0 ? 18 : x.lado > 0 ? H - 18 : H / 2]);
    let s = `<rect x="0" y="0" width="${W}" height="${H / 2 - 2}" rx="8" fill="#E9EDDF"/><rect x="0" y="${H / 2 + 2}" width="${W}" height="${H / 2 - 2}" rx="8" fill="#F3E9D6"/><text x="6" y="14" font-size="9" fill="${PET}">${e(g.ejes[0])}</text><text x="6" y="${H - 6}" font-size="9" fill="#9A6B22">${e(g.ejes[1])}</text>`;
    s += `<path d="${pts.map((p, i) => i ? `C${(pts[i - 1][0] + p[0]) / 2},${pts[i - 1][1]} ${(pts[i - 1][0] + p[0]) / 2},${p[1]} ${p[0]},${p[1]}` : `M${p[0]},${p[1]}`).join(' ')}" fill="none" stroke="${PET}" stroke-width="2"/>`;
    pts.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="${g.items[i].lado < 0 ? PET : g.items[i].lado > 0 ? COB : OLI}"/><text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" font-size="10" fill="#FAF7EE">${i + 1}</text>` });
    return h3(g.t) + `<div class="gwk">${svg(W, H, s)}<ol class="gwo">${g.items.map(x => `<li>${e(x.t)}</li>`).join('')}</ol></div>` };
  R.fases = g => { const W = 320, H = 110, cs = [AZ, ORO, OLI]; let s = '';
    g.fases.forEach((f, i) => { const x0 = 10 + (W - 20) * i * .28, w = (W - 20) * .44, on = g.marca.includes(i); let d = `M${x0},${H - 20}`; for (let k = 0; k <= 30; k++) { const u = k / 30; d += ` L${x0 + w * u},${H - 20 - Math.sin(Math.PI * u) * 70}` }
      s += `<path d="${d} Z" fill="${cs[i]}" fill-opacity="${on ? .85 : .28}"/><text x="${x0 + w / 2}" y="${H - 4}" text-anchor="middle" font-size="11" ${on ? 'font-weight="600"' : 'fill="#4f625f"'}>${e(f)}</text>${on ? `<text x="${x0 + w / 2}" y="${H - 96}" text-anchor="middle" font-size="10" fill="${PET}">Estoy aquí</text>` : ''}` });
    return h3(g.t) + `<div class="gwk">${svg(W, H, s)}</div>` };
  R.petalos = g => { const n = g.familias.length, P = 2 * Math.PI / n, X = 110, Y = 110, Rr = 100, cs = ['#C9B25C', '#8FA36B', '#4F7A5A', '#3E6E74', '#5B6E8F', '#7A6A8E', '#B0675A', '#C98A2E'];
    const sec = (r0, r1, i) => { const c = -Math.PI / 2 - P / 2 + i * P, A = t => [X + Math.cos(c + P * t), Y + Math.sin(c + P * t)]; const pt = (r, t) => { const [cx, cy] = A(t); return [X + (cx - X) * r, Y + (cy - Y) * r] };
      return `M${pt(r1, 0)} A${r1},${r1} 0 0 1 ${pt(r1, 1)} L${pt(r0, 1)} A${r0},${r0} 0 0 0 ${pt(r0, 0)} Z` };
    let s = ''; g.familias.forEach((fm, i) => fm.forEach((em, j) => { s += `<path d="${sec([18, 48, 78][j] * Rr / 100, [48, 78, 100][j] * Rr / 100, i)}" fill="${cs[i]}" fill-opacity="${g.sel.includes(em) ? 1 : .2}" stroke="#FAF7EE" stroke-width="1.5"><title>${e(em)}</title></path>` }));
    return h3(g.t) + `<div class="gwk gwside">${svg(220, 220, s)}<div><h4>Lo que siento</h4><ul>${g.sel.length ? g.sel.map(x => `<li>${e(x)}</li>`).join('') : '<li>-</li>'}</ul>${g.int != null ? `<h4>Intensidad: ${e(g.int)} de 10</h4>` : ''}<small>Cuanto más cerca del centro, más intensa es la emoción.</small></div></div>` };
  window.pintaGraf = function (gs, el) {
    if (!el) return; let html = '';
    for (const g of gs || []) { try { if (R[g.tipo]) html += R[g.tipo](g) } catch (x) {} }
    el.innerHTML = html;
  };
  const css = document.createElement('style');
  css.textContent = `.fgraf{margin:14px 0 30px}.gwt{font:400 20px/1.2 Georgia,serif;margin:18px 0 10px;color:var(--bg)}
.gwk{border-radius:18px;padding:14px 16px;background:var(--bg);color:var(--ink);overflow-wrap:anywhere;margin-bottom:12px}
.gwk h4{font:400 18px/1.2 Georgia,serif;margin:0 0 6px;display:flex;align-items:center;gap:8px}.gwk h4 i,.gwley i,.gwl i{width:12px;height:12px;border-radius:50%;flex:none;display:inline-block}
.gwk ul{margin:4px 0 8px;padding-left:20px;font-size:15px}.gwk small{display:block;color:var(--mute);font-size:13px;margin-bottom:4px}
.gwc{display:grid;grid-template-columns:repeat(var(--col),minmax(0,1fr));gap:12px}.gwc .gwk{margin:0}
@media(max-width:700px){.gwc{grid-template-columns:minmax(0,1fr)}}
.gwb{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;gap:10px;align-items:center;padding:6px 0;font-size:15px}.gwb b{height:12px;border-radius:6px;background:${SOFT};overflow:hidden}.gwb b i{display:block;height:100%;border-radius:6px}.gwb em{font-style:normal;font-weight:600;min-width:2ch;text-align:right}
.gwe{display:flex;justify-content:space-between;font-size:12px;color:var(--mute);margin:2px 0 0}
.gwcol{display:flex;gap:10px;align-items:flex-end}.gwcol>div{flex:1;text-align:center;font-size:13px}.gwcol b{display:flex;align-items:flex-end;height:120px;background:${SOFT};border-radius:8px;overflow:hidden}.gwcol b i{width:100%;display:block}.gwcol strong{display:block;font-size:17px;margin-top:4px}
.gwr{list-style:none;margin:0;padding:0}.gwr li{display:flex;align-items:center;gap:12px;padding:6px 0;font-size:16px;font-weight:600}.gwr i{width:30px;height:30px;border-radius:50%;color:#FAF7EE;display:grid;place-items:center;font-style:normal;font-size:14px;flex:none}
.gwl{list-style:none;margin:0;padding:0}.gwl li{display:flex;gap:10px;align-items:baseline;padding:6px 0;border-left:2px solid ${LINE};padding-left:12px;margin-left:5px;position:relative}.gwl li i{position:absolute;left:-7px;top:11px}
.gwley{display:flex;flex-wrap:wrap;gap:12px;font-size:13px;color:var(--mute);margin:6px 0 0}.gwley span{display:flex;gap:6px;align-items:center}
.gwp{display:grid;grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr);gap:8px;align-items:center;padding:6px 0;font-size:15px}.gwph{font-size:13px;color:var(--mute);padding:0}.gwa{color:${COB};font-size:20px;text-align:center}
.gwchk{list-style:none;padding:0!important}.gwchk li{display:flex;gap:8px;align-items:flex-start;padding:3px 0;color:var(--mute)}.gwchk li.ok{color:var(--ink)}.gwchk i{width:18px;height:18px;border-radius:50%;border:1.5px solid ${LINE};flex:none;display:grid;place-items:center;font-style:normal;font-size:12px;margin-top:2px}.gwchk li.ok i{background:${PET};border-color:${PET};color:#FAF7EE}
.gwq{margin:0 0 12px;padding:12px 16px;border-left:3px solid ${ORO};background:var(--bg);color:var(--ink);border-radius:0 14px 14px 0;font:16px/1.6 Georgia,serif;white-space:pre-line}
.gwx{display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:center;font-size:13px;color:rgba(250,247,238,.85);margin-bottom:6px}
.gws{width:100%;max-width:420px;display:block;margin:0 auto;font-family:inherit;fill:var(--ink)}
.gwside{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:16px;align-items:center}@media(max-width:600px){.gwside{grid-template-columns:minmax(0,1fr)}}
.gwo{font-size:14px;margin:8px 0 0;padding-left:20px}.gwv{color:var(--mute);font-size:14px;margin:0}`;
  document.head.append(css);
})();
