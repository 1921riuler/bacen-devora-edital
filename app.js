(() => {
const D = window.D, K = 'devora-v1', $ = s => document.querySelector(s), app = $('#app');
const vazio = () => ({q: {}, top: {}, tar: {}, card: {}, sim: [], prova: {}, dis: {}, hist: [], aula: {}});
let S = vazio();
try { S = Object.assign(S, JSON.parse(localStorage.getItem(K))); } catch (e) {}
const salva = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) { alert('Não consegui salvar neste navegador. Faça um backup na aba Backup.'); } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const dia = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const br = s => s.split('-').reverse().join('/');
const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nomeD = id => (D.disc.find(x => x.id === id) || {n: id === 'ger' ? 'Conhecimentos gerais' : id}).n;
const barra = p => `<div class="bar"><i style="width:${Math.round(p * 100)}%"></i></div>`;
const em = (sel, ev, fn) => app.querySelectorAll(sel).forEach(e => e.addEventListener(ev, () => fn(e)));
let relogio = null;
const cronometro = (el, seg) => { clearInterval(relogio); const fim = Date.now() + seg * 1000; const f = () => { const r = Math.max(0, Math.round((fim - Date.now()) / 1000)); const e = $(el); if (!e) return clearInterval(relogio); e.textContent = [r / 3600 | 0, r % 3600 / 60 | 0, r % 60].map(v => String(v).padStart(2, '0')).join(':') + (r ? '' : ' · tempo esgotado'); }; relogio = setInterval(f, 1000); f(); };

/* revisão espaçada: caixas com intervalo crescente */
const INT = [1, 3, 7, 14, 30];
function registra(mapa, id, certo) {
  const r = mapa[id] || {c: 0, e: 0, box: -1};
  certo ? (r.c++, r.box = Math.min(r.box + 1, 4)) : (r.e++, r.box = 0);
  r.ult = certo ? 1 : 0; r.due = dia(INT[r.box]); mapa[id] = r; salva();
}
/* ajuste ao desempenho: assuntos com mais erro e mais pontos aparecem mais */
const responde = (q, certo) => { S.hist.push([dia(), q.d, certo ? 1 : 0]); if (S.hist.length > 4000) S.hist.shift(); registra(S.q, q.id, certo); };
const chave = q => q.d + ':' + q.t;
function assuntos() {
  const m = {};
  D.q.forEach(q => { const a = m[chave(q)] || (m[chave(q)] = {d: q.d, t: q.t, total: 0, vistas: 0, ok: 0}); a.total++; const r = S.q[q.id]; if (r) { a.vistas++; a.ok += r.ult; } });
  Object.values(m).forEach(a => a.m = (a.ok + 1) / (a.vistas + 2));
  return m;
}
const pontos = d => D.disc.find(x => x.id === d).p;
function adaptativo(lista, n) {
  const A = assuntos(), hoje = dia(), qt = {};
  D.q.forEach(q => qt[q.d] = (qt[q.d] || 0) + 1);
  const peso = q => { const a = A[chave(q)], r = S.q[q.id]; const fraco = q.t === 'Diagnóstico' || !a.vistas ? .5 : 1 - a.m;
    return pontos(q.d) / qt[q.d] * (.1 + fraco) ** 2 * (!r ? 1 : !r.ult ? 1.5 : r.due <= hoje ? .6 : .1); };
  return juntaTextos(lista.map(q => [Math.random() ** (1 / peso(q)), q]).sort((x, y) => y[0] - x[0]).slice(0, n).map(x => x[1]));
}
/* perguntas do mesmo texto ficam juntas, como na prova */
function juntaTextos(l) { const o = []; l.forEach(q => { if (o.includes(q)) return; o.push(q); if (q.tx) l.forEach(x => { if (x.tx === q.tx && x !== q) o.push(x); }); }); return o; }
const fracos = () => Object.values(assuntos()).filter(a => a.t !== 'Diagnóstico' && a.vistas >= 2 && a.ok / a.vistas < .7).sort((a, b) => pontos(b.d) * (1 - b.m) - pontos(a.d) * (1 - a.m));
const semana = d => { const h = S.hist.filter(x => x[1] === d && x[0] > dia(-7)); return h.length ? Math.round(100 * h.reduce((a, x) => a + x[2], 0) / h.length) + '% (' + h.length + ')' : '–'; };
const reforco = () => {
  const l = D.disc.map(x => ({x, r: desempenho(x.id)})).filter(o => o.r.vistas >= 5 && o.r.taxa < .8).map(o => ({x: o.x, g: o.x.p * (1 - o.r.taxa)})).sort((a, b) => b.g - a.g).slice(0, 3);
  const s = l.reduce((a, o) => a + o.g, 0);
  return l.map(o => ({x: o.x, h: Math.max(.5, Math.round(12 * o.g / s) / 2)}));
};
function relatorio() {
  return 'Relatório Devora Edital ' + br(dia()) + '\n\nPor disciplina (acerto / vistas):\n' + D.disc.map(x => { const r = desempenho(x.id); return `- ${x.n}: ${r.vistas ? Math.round(r.taxa * 100) + '%' : 'sem dado'} (${r.vistas}/${r.total}), 7 dias: ${semana(x.id)}`; }).join('\n') +
    '\n\nAssuntos fracos:\n' + (fracos().slice(0, 12).map(a => `- ${nomeD(a.d)} / ${a.t}: ${a.ok}/${a.vistas}`).join('\n') || '- nenhum ainda') +
    '\n\nQuestões em que errei por último:\n' + (D.q.filter(q => S.q[q.id] && !S.q[q.id].ult).sort((a, b) => S.q[b.id].e - S.q[a.id].e).slice(0, 20).map(q => `- [${q.d}/${q.t}] ${q.q.split('\n')[0].slice(0, 140)}`).join('\n') || '- nenhuma');
}
const trecho = (a, s) => ((D.aulas.find(x => x.id === a) || {h: ''}).h.split(/(?=<h3>)/).find(p => p.startsWith(`<h3>${s}. `)) || '');
const rever = q => { const t = trecho(q.a, q.s).match(/^<h3>\d+\. (.*?)<\/h3>/); return t ? `<details class="rever" data-a="${q.a}" data-s="${q.s}"><summary>Rever na aula: ${t[1]}</summary><div></div></details>` : ''; };
/* comentário completo de uma questão, na ordem em que as alternativas apareceram */
function comentario(q, ops, marcada) {
  const letra = o => 'ABCDE'[ops.indexOf(o)];
  if (!q.k) {
    const pedido = `Errei esta questão do BACEN. Comente nos mínimos detalhes: por que a certa está certa, por que cada uma das outras está errada, o conceito por trás e como não errar de novo.\n\n${q.q}\n\n${ops.map((o, j) => 'ABCDE'[j] + ') ' + o).join('\n')}\n\nGabarito: ${letra(q.o[0])}. Eu marquei: ${marcada ? letra(marcada) : 'nada'}.` + (q.tx ? '\n\nTexto-base:\n' + D.textos[q.tx] : '');
    return `<p><b>Resposta certa: ${letra(q.o[0])}) ${esc(q.o[0])}</b></p><p>${esc(q.x)}</p><p class="mu">O comentário detalhado desta questão ainda não foi escrito.</p><button class="sec pedir" data-p="${esc(pedido)}">Copiar para o Claude comentar</button>${rever(q)}`;
  }
  const erradas = ops.filter(o => o !== q.o[0]).sort((a, b) => (b === marcada) - (a === marcada));
  return `<div class="com"><h3>Por que ${letra(q.o[0])} é a certa</h3><p><i>${esc(q.o[0])}</i></p><p>${esc(q.k.c)}</p>
  <h3>Por que as outras estão erradas</h3>${erradas.map(o => `<p class="${o === marcada ? 'minha' : ''}"><b>${letra(o)}) ${esc(o)}</b>${o === marcada ? ' <span class="mu">· a que você marcou</span>' : ''}<br>${esc(q.k.e[q.o.indexOf(o) - 1])}</p>`).join('')}
  <h3>Para não errar de novo</h3><p>${esc(q.k.d)}</p>${rever(q)}</div>`;
}
const textoBase = id => { const [titulo, ...resto] = D.textos[id].split('\n'); return `<div class="card texto"><b>${esc(titulo)}</b><div class="enun">${esc(resto.join('\n').trim())}</div></div>`; };
const vencidas = () => D.q.filter(q => S.q[q.id] && S.q[q.id].due <= dia());

/* acerto por disciplina = última resposta de cada questão vista */
function desempenho(d) {
  const v = D.q.filter(q => q.d === d && S.q[q.id]);
  return {vistas: v.length, total: D.q.filter(q => q.d === d).length, taxa: v.length ? v.filter(q => S.q[q.id].ult).length / v.length : 0};
}
function prontidao(g) {
  let pts = 0, max = 0, semDado = 0;
  D.disc.filter(x => x.g === g).forEach(x => { const r = desempenho(x.id); max += x.p; if (r.vistas < 5) semDado++; pts += x.p * r.taxa; });
  return {pts, max, semDado};
}
const dominio = d => { const t = D.topicos.filter(x => !d || x.d === d); return t.length ? t.reduce((a, x) => a + (S.top[x.id] || 0), 0) / (2 * t.length) : 0; };

const daAula = a => D.q.filter(q => q.a === a);
function diaDeHoje() {
  if (!S.hoje || S.hoje.d !== dia()) {
    const nota = a => { const r = desempenho(a.d), feitas = D.aulas.filter(x => x.d === a.d && S.aula[x.id]).length; return pontos(a.d) * (1 - (r.vistas >= 3 ? r.taxa : .5) + .05) / (1 + feitas); };
    const prox = D.aulas.filter(a => !S.aula[a.id] && daAula(a.id).length).sort((a, b) => nota(b) - nota(a))[0];
    S.hoje = {d: dia(), a: prox && prox.id, chk: 0, cards: 0};
  }
  return S.hoje;
}
function roteiro() {
  const h = diaDeHoje(), a = D.aulas.find(x => x.id === h.a), nv = vencidas().length, dg = D.q.filter(q => q.dg && S.q[q.id]).length;
  const p = [];
  if (dg < 40) p.push([false, `Fazer o diagnóstico (${dg}/40). É ele que ajusta o resto.`, '#treino/diag']);
  p.push([!nv, nv ? `Revisar ${nv} questão(ões) vencida(s)` : 'Revisão: nada vencido', '#treino/revisao']);
  if (a) p.push([!!S.aula[a.id], `Estudar: ${nomeD(a.d)} · ${esc(a.t)}`, '#aulas/' + a.id], [!!h.chk, `Checagem: ${Math.min(5, daAula(a.id).length)} questões dessa aula`, '#treino/aula:' + a.id]);
  p.push([h.cards >= 10, `Flashcards (${Math.min(h.cards, 10)}/10)`, '#cards']);
  const i = p.findIndex(x => !x[0]);
  return `<div class="card hoje"><h2>Estudar agora</h2>${p.map(([ok, t, u], j) => `<div class="top passo ${ok ? 'feito' : ''}"><span>${ok ? '✓' : j + 1 + '.'} ${t}</span><a class="btn ${j === i ? '' : 'sec'}" href="${u}">${j === i ? 'Começar' : 'Abrir'}</a></div>`).join('')}${i < 0 ? '<p><b>Roteiro de hoje concluído.</b></p>' : ''}</div>`;
}
const V = {};
V.inicio = () => {
  const faltam = Math.ceil((new Date('2027-04-11T08:00:00-03:00') - Date.now()) / 864e5);
  const hoje = D.crono.find(c => c.d === dia()) || D.crono.find(c => c.d > dia());
  const E = prontidao('E'), G = prontidao('G');
  const meta = (r, min) => `<div class="big">${r.pts.toFixed(0)}<span class="mu">/${r.max}</span></div>${barra(r.pts / r.max)}<div class="mu">mínimo ${min}${r.semDado ? ` · ${r.semDado} disciplina(s) com menos de 5 questões` : ''}</div>`;
  app.innerHTML = `<h1>${faltam > 0 ? faltam + ' dias para a prova' : 'Chegou o dia'}</h1>
  ${roteiro()}
  ${hoje ? `<div class="card"><div class="mu">${hoje.d === dia() ? 'Hoje' : 'Próxima tarefa'} · ${br(hoje.d)} · ${hoje.h}h</div><label class="tar"><input type="checkbox" data-t="${hoje.d}" ${S.tar[hoje.d] ? 'checked' : ''}><span>${esc(hoje.t)}</span></label></div>` : ''}
  <div class="grid">
   <div class="card"><div class="mu">Específicos (estimativa)</div>${meta(E, 30)}</div>
   <div class="card"><div class="mu">Gerais (estimativa)</div>${meta(G, 15)}</div>
   <div class="card"><div class="mu">Edital dominado</div><div class="big">${Math.round(dominio() * 100)}%</div>${barra(dominio())}<div class="mu">${D.topicos.length} tópicos</div></div>
   <div class="card"><div class="mu">Revisão vencida</div><div class="big">${vencidas().length}</div><a class="btn" href="#treino/revisao">Revisar agora</a></div>
  </div>
  <div class="row"><a class="btn" href="#treino/diag">Diagnóstico (40)</a><a class="btn sec" href="#treino">Treinar</a><a class="btn sec" href="#simulado">Simulado</a></div>
  <div class="card"><h2>Onde melhorar</h2>${fracos().length ? fracos().slice(0, 6).map(a => `<div class="top"><span><b>${esc(a.t)}</b> <span class="mu">${nomeD(a.d)} · ${a.ok}/${a.vistas}</span></span><a href="${(q => q ? `#aulas/${q.a}/${q.s}` : '#aulas')(D.q.find(q => chave(q) === chave(a)))}">aula</a><a href="#treino/t:${a.d}:${encodeURIComponent(a.t)}">treinar</a></div>`).join('') : '<p class="mu">Aparece depois que você responder algumas questões.</p>'}
  ${reforco().length ? `<p><b>Reforço sugerido para esta semana</b> (dentro das 20h): ${reforco().map(o => `${o.x.n} ${String(o.h).replace('.', ',')}h`).join(' · ')}.</p>` : ''}
  <div class="row"><a class="btn" href="#treino/adaptativo">Treino adaptativo (20)</a><button id="rel" class="sec">Copiar relatório para o Claude</button></div><textarea id="reltx" hidden></textarea></div>
  <div class="card"><h2>Por disciplina</h2><div class="tw"><table><tr><th>Disciplina</th><th>Pts</th><th>Acerto</th><th>7 dias</th><th>Questões vistas</th><th>Edital</th></tr>
  ${D.disc.map(x => { const r = desempenho(x.id); return `<tr><td><a href="#treino/${x.id}">${x.n}</a></td><td>${x.p}</td><td>${r.vistas ? Math.round(r.taxa * 100) + '%' : '–'}</td><td>${semana(x.id)}</td><td>${r.vistas}/${r.total}</td><td>${Math.round(dominio(x.id) * 100)}%</td></tr>`; }).join('')}
  </table></div><p class="mu">A estimativa multiplica o seu acerto em cada disciplina pelos pontos dela. É treino com questões autorais, não previsão de nota.</p></div>`;
  em('[data-t]', 'change', e => { S.tar[e.dataset.t] = e.checked; salva(); });
  $('#rel').onclick = () => { const t = relatorio(), ta = $('#reltx'); ta.hidden = false; ta.value = t; ta.select(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => $('#rel').textContent = 'Copiado. Cole no Claude.', () => $('#rel').textContent = 'Selecione e copie o texto abaixo'); };
};

V.edital = () => {
  const NV = ['Não vi', 'Estudei', 'Domino'];
  const ds = [...new Set(D.topicos.map(t => t.d))];
  const aberto = V.edital.aberto;
  app.innerHTML = `<h1>Edital, tópico por tópico</h1><p class="mu">Toque no botão para mudar o nível. “Domino” = 80% de acerto nas questões do assunto.</p>` + ds.map(d => `
   <details class="card" data-d="${d}" ${aberto === d ? 'open' : ''}><summary>${nomeD(d)} <span class="mu" id="p-${d}">${Math.round(dominio(d) * 100)}%</span></summary>
   ${D.topicos.filter(t => t.d === d).map(t => `<div class="top"><span>${esc(t.x)}</span><button class="n${S.top[t.id] || 0}" data-id="${t.id}" data-d="${d}">${NV[S.top[t.id] || 0]}</button></div>`).join('')}</details>`).join('');
  em('button[data-id]', 'click', b => { const n = ((S.top[b.dataset.id] || 0) + 1) % 3; S.top[b.dataset.id] = n; salva(); b.className = 'n' + n; b.textContent = NV[n]; V.edital.aberto = b.dataset.d; $('#p-' + b.dataset.d).textContent = Math.round(dominio(b.dataset.d) * 100) + '%'; });
};

V.aulas = arg => {
  const i = D.aulas.findIndex(x => x.id === arg), a = D.aulas[i];
  if (!a) {
    const ds = [...new Set(D.aulas.map(x => x.d))];
    app.innerHTML = `<h1>Aulas completas</h1><p class="mu">Teoria desde o básico, exemplos e exercícios. Tente cada exercício no papel antes de abrir a solução. Siga a ordem que o seu diagnóstico indicar.</p>` +
      ds.map(d => { const l = D.aulas.filter(x => x.d === d), ok = l.filter(x => S.aula[x.id]).length; return `<div class="card"><h2>${nomeD(d)}</h2>${barra(ok / l.length)}<div class="mu">${ok}/${l.length} estudadas</div>${l.map(x => `<div class="top"><span><a href="#aulas/${x.id}">${esc(x.t)}</a></span><span class="mu" style="flex:0">${S.aula[x.id] ? '✓' : ''}</span></div>`).join('')}</div>`; }).join('');
    return;
  }
  const prox = D.aulas[i + 1];
  app.innerHTML = `<p><a href="#aulas">← Todas as aulas</a></p><article class="card"><h1>${esc(a.t)}</h1>${a.h}</article>
  <div class="row"><button id="ok" class="${S.aula[a.id] ? 'sec' : ''}">${S.aula[a.id] ? 'Estudada ✓ (desmarcar)' : 'Marcar como estudada'}</button>${daAula(a.id).length ? `<a class="btn" href="#treino/aula:${a.id}">Testar ${Math.min(5, daAula(a.id).length)} questões desta aula</a>` : ''}<a class="btn sec" href="#treino/${a.d}">Treinar a disciplina</a>${prox ? `<a class="btn sec" href="#aulas/${prox.id}">Próxima aula</a>` : ''}</div>`;
  $('#ok').onclick = () => { S.aula[a.id] = !S.aula[a.id]; salva(); $('#ok').textContent = S.aula[a.id] ? 'Estudada ✓ (desmarcar)' : 'Marcar como estudada'; $('#ok').className = S.aula[a.id] ? 'sec' : ''; };
};

V.resumos = arg => {
  const r = D.resumos.find(x => x.d === arg) || D.resumos[0];
  app.innerHTML = `<div class="row">${D.resumos.map(x => `<a class="btn ${x === r ? '' : 'sec'}" href="#resumos/${x.d}">${x.d === 'ger' ? 'Gerais' : x.d.slice(1)}</a>`).join('')}</div><article class="card">${r.h}</article><div class="row">${D.aulas.some(x => x.d === r.d) ? '<a class="btn" href="#aulas">Aulas completas</a>' : ''}<a class="btn" href="#treino/${r.d === 'ger' ? 'gerais' : r.d}">Treinar este assunto</a></div>`;
};

/* uma questão por vez, com correção imediata */
function sessao(lista, titulo, aoFim) {
  let i = 0, ac = 0;
  const passo = () => {
    if (i >= lista.length) { if (aoFim) aoFim(); app.innerHTML = `<h1>${titulo}</h1><div class="card"><div class="big">${ac}/${lista.length}</div><p>${lista.length ? Math.round(100 * ac / lista.length) + '% de acerto. O que você errou volta amanhã na revisão.' : 'Nada para revisar agora.'}</p><div class="row"><a class="btn" href="#inicio">Voltar ao roteiro de hoje</a><a class="btn sec" href="#treino">Nova sessão</a></div></div>`; return; }
    const q = lista[i], ops = embaralha(q.o);
    app.innerHTML = `<div class="mu">${titulo} · ${i + 1}/${lista.length} · ${nomeD(q.d)} · ${esc(q.t)}</div>${q.tx ? textoBase(q.tx) : ''}<div class="card"><p class="enun">${esc(q.q)}</p>${ops.map((o, j) => `<button class="op" data-j="${j}">${'ABCDE'[j]}) ${esc(o)}</button>`).join('')}<div id="fb"></div></div>`;
    em('.op', 'click', b => {
      const certo = ops[b.dataset.j] === q.o[0];
      responde(q, certo); if (certo) ac++;
      app.querySelectorAll('.op').forEach(x => { x.disabled = true; if (ops[x.dataset.j] === q.o[0]) x.classList.add('ok'); });
      if (!certo) b.classList.add('no');
      $('#fb').innerHTML = `<p><b>${certo ? 'Certo.' : 'Errado.'}</b></p>` + (certo ? `<p>${esc(q.x)}</p>${q.k ? `<details><summary>Ver comentário completo</summary>${comentario(q, ops, null)}</details>` : ''}` : comentario(q, ops, ops[b.dataset.j])) + '<p><button id="prox">Próxima</button></p>';
      $('#prox').onclick = () => { i++; passo(); window.scrollTo(0, 0); }; $('#prox').focus({preventScroll: true});
    });
  };
  passo();
}

V.treino = arg => {
  if (arg === 'diag') return sessao(D.q.filter(q => q.dg).sort((a, b) => a.dg - b.dg), 'Diagnóstico');
  if (arg && arg.startsWith('aula:')) {
    const id = arg.slice(5), a = D.aulas.find(x => x.id === id), soltas = daAula(id).filter(q => !q.tx);
    if (a) return sessao(adaptativo(soltas.length >= 5 ? soltas : daAula(id), 5), 'Checagem · ' + esc(a.t), () => { const h = diaDeHoje(); if (h.a === id) { h.chk = 1; salva(); } });
  }
  if (arg === 'revisao') return sessao(embaralha(vencidas()), 'Revisão do dia');
  const pool = (f, n = 20) => adaptativo(D.q.filter(f), n);
  if (arg === 'adaptativo') return sessao(pool(() => true), 'Treino adaptativo');
  if (arg === 'fgv') return sessao(pool(q => q.f, 30), 'Estilo FGV');
  if (arg === 'texto') { const ids = Object.keys(D.textos).filter(id => id[0] === 'e'), falta = id => D.q.filter(q => q.tx === id && !(S.q[q.id] && S.q[q.id].ult)).length; const id = embaralha(ids).sort((a, b) => falta(b) - falta(a))[0]; return sessao(D.q.filter(q => q.tx === id), 'Inglês: texto completo'); }
  if (arg && arg.startsWith('t:')) { const [, d, ...t] = arg.split(':'); const nome = decodeURIComponent(t.join(':')); return sessao(pool(q => q.d === d && q.t === nome), nomeD(d) + ' · ' + esc(nome)); }
  if (arg === 'gerais') return sessao(pool(q => ['pt', 'en', 'rlm', 'leg'].includes(q.d)), 'Gerais');
  if (D.disc.some(x => x.id === arg)) return sessao(pool(q => q.d === arg), nomeD(arg));
  const erradas = D.q.filter(q => S.q[q.id] && !S.q[q.id].ult);
  app.innerHTML = `<h1>Treino</h1><p class="mu">${D.q.length} questões. As sessões se ajustam: aparecem mais os assuntos que você erra, os que valem mais pontos e o que ainda não viu.</p>
  <div class="row"><a class="btn" href="#treino/adaptativo">Adaptativo (20)</a><a class="btn sec" href="#treino/fgv">Estilo FGV (30)</a><a class="btn sec" href="#treino/texto">Inglês: um texto</a></div><div class="row"><a class="btn" href="#treino/revisao">Revisão do dia (${vencidas().length})</a><a class="btn sec" href="#treino/diag">Diagnóstico</a><button class="sec" id="err">Só as que errei (${erradas.length})</button><button class="sec" id="mix">Misturado (30)</button></div>
  <div class="grid">${D.disc.map(x => { const r = desempenho(x.id); return `<a class="card" style="text-decoration:none;color:inherit" href="#treino/${x.id}"><b>${x.n}</b><div class="mu">${x.p} pontos · ${r.vistas}/${r.total} vistas${r.vistas ? ' · ' + Math.round(r.taxa * 100) + '%' : ''}</div>${barra(r.vistas / r.total)}</a>`; }).join('')}</div>`;
  $('#err').onclick = () => sessao(embaralha(erradas), 'Caderno de erros');
  $('#mix').onclick = () => sessao(embaralha(D.q).slice(0, 30), 'Misturado');
};

V.simulado = () => {
  app.innerHTML = `<h1>Simulado no formato da prova</h1><div class="card"><p>90 questões com a mesma distribuição do edital (30 gerais, 60 específicas), 5 horas, correção só no fim. Mínimos: 15 gerais e 30 específicas.</p><button id="go">Começar</button></div>
  ${S.sim.length ? `<div class="card"><h2>Seus simulados</h2><table><tr><th>Data</th><th>Gerais /30</th><th>Específicos /60</th></tr>${S.sim.map(s => `<tr><td>${br(s.d)}</td><td>${s.g}</td><td>${s.e}</td></tr>`).join('')}</table></div>` : ''}
  <p class="mu">Questões inéditas entram primeiro; a distribuição não se adapta, para medir você como a prova mede. Use também as provas reais na aba Provas FGV.</p>`;
  $('#go').onclick = () => {
    const novas = l => embaralha(l).sort((a, b) => (S.q[a.id] ? 1 : 0) - (S.q[b.id] ? 1 : 0));
    const qs = ['pt', 'en', 'rlm', 'leg', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'].flatMap(d => {
      const todas = D.q.filter(q => q.d === d), n = pontos(d);
      const com = novas(todas.filter(q => q.tx)), base = com.length ? todas.filter(q => q.tx === com[0].tx).slice(0, d === 'en' ? 7 : 6) : [];
      return base.concat(novas(todas.filter(q => !q.tx)).slice(0, n - base.length));
    });
    const ops = qs.map(q => embaralha(q.o)), resp = {};
    app.innerHTML = `<h1>Simulado <span class="timer" id="tm"></span></h1>` + qs.map((q, i) => `${q.tx && (!i || qs[i - 1].tx !== q.tx) ? textoBase(q.tx) : ''}<div class="card" id="c${i}"><div class="mu">${i + 1} · ${nomeD(q.d)}</div><p class="enun">${esc(q.q)}</p>${ops[i].map((o, j) => `<button class="op" data-i="${i}" data-j="${j}">${'ABCDE'[j]}) ${esc(o)}</button>`).join('')}<div class="mu" id="x${i}"></div></div>`).join('') + `<button id="fim">Entregar</button><div id="res"></div>`;
    cronometro('#tm', 5 * 3600); window.scrollTo(0, 0);
    em('.op', 'click', b => { resp[b.dataset.i] = +b.dataset.j; b.parentNode.querySelectorAll('.op').forEach(x => x.classList.toggle('sel', x === b)); });
    $('#fim').onclick = () => {
      const n = Object.keys(resp).length;
      if (n < qs.length && !confirm(`Faltam ${qs.length - n} questões. Entregar assim mesmo?`)) return;
      clearInterval(relogio); let g = 0, e = 0;
      qs.forEach((q, i) => {
        const certo = ops[i][resp[i]] === q.o[0];
        if (certo) D.disc.find(x => x.id === q.d).g === 'G' ? g++ : e++;
        if (i in resp) responde(q, certo);
        app.querySelectorAll(`[data-i="${i}"]`).forEach(x => { x.disabled = true; x.classList.remove('sel'); if (ops[i][x.dataset.j] === q.o[0]) x.classList.add('ok'); else if (+x.dataset.j === resp[i]) x.classList.add('no'); });
        const c = $('#x' + i); c.className = ''; c.innerHTML = certo ? `<p class="mu">${esc(q.x)}</p>` : comentario(q, ops[i], ops[i][resp[i]]);
      });
      S.sim.push({d: dia(), g, e}); salva(); $('#fim').remove();
      $('#res').innerHTML = `<div class="card hoje"><div class="big">${g}/30 · ${e}/60</div><p>${g >= 15 && e >= 30 ? 'Passaria dos mínimos.' : 'Abaixo de um dos mínimos.'} Role para cima para ver a correção.</p></div>`;
    };
  };
};

V.provas = arg => {
  const p = D.provas.find(x => x.id === arg);
  if (!p) {
    app.innerHTML = `<h1>Provas reais da FGV</h1><p class="mu">Abra o caderno oficial, marque as respostas aqui e o site corrige pelo gabarito definitivo. São as provas recentes mais próximas do perfil; não são do BACEN.</p>` + D.provas.map(x => `<div class="card"><b>${x.n}</b><div class="mu">${x.g.length} questões${S.prova[x.id] && S.prova[x.id].nota != null ? ` · última correção: ${S.prova[x.id].nota}` : ''}</div><div class="row"><a class="btn" href="#provas/${x.id}">Folha de respostas</a><a class="btn sec" href="${x.url}" target="_blank" rel="noopener">Caderno (PDF)</a></div></div>`).join('');
    return;
  }
  const st = S.prova[p.id] || (S.prova[p.id] = {r: {}});
  app.innerHTML = `<h1>${p.n}</h1><div class="row"><a class="btn sec" href="${p.url}" target="_blank" rel="noopener">Caderno (PDF)</a><button id="t" class="sec">Cronometrar 4h</button><span class="timer" id="tm"></span></div>
  <div class="card folha">${[...p.g].map((_, i) => `<div><b>${i + 1}</b>${[...'ABCDE'].map(l => `<button data-i="${i}" data-l="${l}" class="${st.r[i] === l ? 'sel' : ''}">${l}</button>`).join('')}</div>`).join('')}</div>
  <div class="row"><button id="cor">Corrigir</button><button id="zera" class="sec">Limpar</button></div><div id="res"></div>`;
  $('#t').onclick = () => cronometro('#tm', 4 * 3600);
  em('.folha button', 'click', b => { st.r[b.dataset.i] = b.dataset.l; delete st.nota; salva(); b.parentNode.querySelectorAll('button').forEach(x => x.className = x === b ? 'sel' : ''); });
  $('#zera').onclick = () => { if (confirm('Apagar as respostas desta prova?')) { delete S.prova[p.id]; salva(); V.provas(arg); } };
  $('#cor').onclick = () => {
    let ac = 0;
    [...p.g].forEach((g, i) => { if (g === '*' || st.r[i] === g) ac++; app.querySelectorAll(`[data-i="${i}"]`).forEach(x => x.className = x.dataset.l === g ? 'ok' : (st.r[i] === x.dataset.l ? (g === '*' ? '' : 'no') : '')); });
    st.nota = `${ac}/${p.g.length}`; salva();
    $('#res').innerHTML = `<div class="card hoje"><div class="big">${st.nota}</div><p class="mu">Anuladas contam como acerto. Em verde, o gabarito oficial.</p></div>`;
  };
};

V.cards = arg => {
  const todos = D.cards.filter(c => !arg || c.d === arg);
  const fila = embaralha(todos.filter(c => !S.card[c.id] || S.card[c.id].due <= dia())).sort((a, b) => (a.d === 'ger' ? .5 : desempenho(a.d).taxa) - (b.d === 'ger' ? .5 : desempenho(b.d).taxa));
  let i = 0;
  const passo = () => {
    const c = fila[i];
    app.innerHTML = `<h1>Flashcards</h1><div class="row"><select id="f"><option value="">Todas as disciplinas</option>${D.resumos.map(r => `<option value="${r.d}" ${r.d === arg ? 'selected' : ''}>${nomeD(r.d)}</option>`).join('')}</select><span class="mu">${fila.length - i} para hoje · ${todos.length} no total</span></div>
    ${c ? `<div class="card flash"><div><b>${esc(c.f)}</b></div><div id="v" hidden>${c.v}</div></div><div class="row" id="a"><button id="ver">Ver resposta</button></div>` : '<div class="card">Nada pendente aqui hoje.</div>'}`;
    $('#f').onchange = e => location.hash = '#cards/' + e.target.value;
    if (c) $('#ver').onclick = () => { $('#v').hidden = false; $('#a').innerHTML = '<button id="n" class="sec">Errei</button><button id="s">Lembrei</button>'; $('#n').onclick = () => { diaDeHoje().cards++; registra(S.card, c.id, false); i++; passo(); }; $('#s').onclick = () => { diaDeHoje().cards++; registra(S.card, c.id, true); i++; passo(); }; };
  };
  passo();
};

V.discursiva = arg => {
  const i = arg === undefined || arg === '' ? -1 : +arg;
  if (!(i >= 0 && i < D.temas.length)) {
    app.innerHTML = `<h1>Discursiva</h1><details class="card"><summary>Método e exemplo</summary>${D.guia}</details>` + D.temas.map((t, j) => `<div class="card"><a href="#discursiva/${j}">${j + 1}. ${esc(t)}</a>${S.dis[j] && S.dis[j].nota != null ? `<span class="mu"> · sua nota: ${S.dis[j].nota}/20</span>` : ''}</div>`).join('');
    return;
  }
  const st = S.dis[i] || (S.dis[i] = {t: '', g: [0, 0, 0, 0]});
  const G = [['Respondeu todos os itens', 6], ['Correção técnica', 8], ['Aplicação e exemplo', 3], ['Clareza e língua', 3]];
  app.innerHTML = `<h1>Tema ${i + 1}</h1><div class="card"><p>${esc(D.temas[i])}</p><p class="mu">Responda: (a) conceitos envolvidos; (b) como aplicar no Banco Central; (c) riscos, limitações e cuidados. Até 30 linhas. Na prova é à mão: escreva no papel pelo menos metade das vezes.</p></div>
  <div class="row"><button id="t" class="sec">Cronometrar 75 min</button><span class="timer" id="tm"></span><span class="mu" id="ln"></span></div><textarea id="tx">${esc(st.t)}</textarea>
  <div class="card"><h3>Autocorreção</h3>${G.map(([n, m], k) => `<div class="row"><select data-k="${k}">${Array.from({length: m + 1}, (_, v) => `<option ${st.g[k] === v ? 'selected' : ''}>${v}</option>`).join('')}</select><span>${n} (até ${m})</span></div>`).join('')}<div class="big" id="nt"></div><div class="mu">Mínimo 10 de 20 em cada questão.</div></div>`;
  const linhas = () => { const n = $('#tx').value.split('\n').reduce((a, l) => a + Math.max(1, Math.ceil(l.length / 75)), 0); $('#ln').textContent = `≈ ${$('#tx').value ? n : 0} linhas de 30`; };
  const nota = () => $('#nt').textContent = st.g.reduce((a, b) => a + b, 0) + '/20';
  linhas(); nota();
  $('#tx').oninput = e => { st.t = e.target.value; salva(); linhas(); };
  $('#t').onclick = () => cronometro('#tm', 75 * 60);
  em('select[data-k]', 'change', e => { st.g[+e.dataset.k] = +e.value; st.nota = st.g.reduce((a, b) => a + b, 0); salva(); nota(); });
};

V.cronograma = () => {
  const sem = [...new Set(D.crono.map(c => c.s))];
  const atual = (D.crono.find(c => c.d >= dia()) || D.crono[0]).s;
  const feitas = D.crono.filter(c => S.tar[c.d]).length, ate = D.crono.filter(c => c.d < dia()), atraso = ate.filter(c => !S.tar[c.d]).length;
  app.innerHTML = `<h1>Cronograma · 20h por semana</h1><div class="card">${feitas}/${D.crono.length} dias cumpridos${barra(feitas / D.crono.length)}<div class="mu">${atraso ? atraso + ' dia(s) anteriores sem marcar' : 'Em dia'}</div></div>` +
    sem.map(s => `<details class="card" ${s === atual ? 'open' : ''}><summary>${s ? 'Semana ' + s : 'Semana 0 · diagnóstico'} <span class="mu">${br(D.crono.find(c => c.s === s).d)}</span></summary>${D.crono.filter(c => c.s === s).map(c => `<label class="tar"><input type="checkbox" data-t="${c.d}" ${S.tar[c.d] ? 'checked' : ''}><span><b>${br(c.d).slice(0, 5)}</b> ${esc(c.t)} <span class="mu">(${c.h}h)</span></span></label>`).join('')}</details>`).join('');
  em('[data-t]', 'change', e => { S.tar[e.dataset.t] = e.checked; salva(); });
};

V.backup = () => {
  app.innerHTML = `<h1>Backup do progresso</h1><div class="card"><p>Seu progresso fica <b>só neste navegador</b>. Exporte um arquivo toda semana e use-o para continuar em outro aparelho.</p><div class="row"><button id="ex">Exportar</button></div><p>Importar (substitui o progresso atual):</p><input type="file" id="im" accept=".json"></div>`;
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], {type: 'application/json'})); a.download = `devora-edital-${dia()}.json`; a.click(); URL.revokeObjectURL(a.href); };
  $('#im').onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (!o.q || !o.top) throw 0; if (!confirm('Substituir o progresso atual pelo do arquivo?')) return; S = Object.assign(vazio(), o); salva(); location.hash = '#inicio'; } catch (x) { alert('Arquivo inválido.'); } };
};

const ABAS = [['inicio', 'Início'], ['edital', 'Edital'], ['aulas', 'Aulas'], ['resumos', 'Resumos'], ['treino', 'Treino'], ['simulado', 'Simulado'], ['provas', 'Provas FGV'], ['cards', 'Flashcards'], ['discursiva', 'Discursiva'], ['cronograma', 'Cronograma'], ['backup', 'Backup']];
function rota() {
  const [aba, arg, sub] = location.hash.slice(1).split('/');
  const k = V[aba] ? aba : 'inicio';
  clearInterval(relogio);
  $('#nav').innerHTML = ABAS.map(([id, n]) => `<a href="#${id}" class="${id === k ? 'on' : ''}">${n}</a>`).join('');
  V[k](arg); window.scrollTo(0, 0);
  if (k === 'aulas' && sub) { const h = [...app.querySelectorAll('article h3')].find(x => x.textContent.startsWith(sub + '. ')); if (h) h.scrollIntoView(); }
}
window.addEventListener('hashchange', rota);
/* o trecho só é montado quando a pessoa abre */
document.addEventListener('toggle', e => { const d = e.target; if (d.classList && d.classList.contains('rever') && d.open && !d.lastElementChild.innerHTML) d.lastElementChild.innerHTML = trecho(d.dataset.a, d.dataset.s); }, true);
document.addEventListener('click', e => { const b = e.target.closest('.pedir'); if (!b) return; const falha = () => prompt('Copie o texto:', b.dataset.p); navigator.clipboard ? navigator.clipboard.writeText(b.dataset.p).then(() => b.textContent = 'Copiado. Cole no Claude.', falha) : falha(); });
/* clicar de novo no link da rota atual reinicia a tela */
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); rota(); } });
rota();
})();
