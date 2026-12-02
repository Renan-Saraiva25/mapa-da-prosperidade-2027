import { intro, signs } from '../content.js';
import { carta, casas, venusMagnetismo, reflexoes, luas, orientacaoLua, plano } from '../extras.js';

const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const reflexao = (r) => `
      <div class="reflect">
        <div class="eyebrow">Para refletir</div>
        <ul>${r.perguntas.map((q) => `<li>${q}</li>`).join('')}</ul>
        <p class="practice"><strong>Prática:</strong> ${r.pratica}</p>
      </div>`;

const ORDEM = ['aries', 'touro', 'gemeos', 'cancer', 'leao', 'virgem', 'libra', 'escorpiao', 'sagitario', 'capricornio', 'aquario', 'peixes'];
const GLIFOS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const REGENTE = { aries: 'Marte', touro: 'Vênus', gemeos: 'Mercúrio', cancer: 'Lua', leao: 'Sol', virgem: 'Mercúrio', libra: 'Vênus', escorpiao: 'Marte e Plutão', sagitario: 'Júpiter', capricornio: 'Saturno', aquario: 'Saturno e Urano', peixes: 'Júpiter e Netuno' };

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vs = (g) => `${g}&#xFE0E;`; // força o símbolo em texto, não emoji

// Nome com a primeira letra maiúscula, mesmo que a pessoa digite "RENAN" ou "renan".
export function primeiroNome(nome) {
  const n = String(nome).trim().split(/\s+/)[0].toLocaleLowerCase('pt-BR');
  return n.charAt(0).toLocaleUpperCase('pt-BR') + n.slice(1);
}

// Calendário do ano: eventos gerais + a janela de Vênus de cada signo, em ordem.
function calendario(s) {
  const mesVenus = Number(s.venus.periodo.slice(3, 5));
  const itens = [
    [1, 'jan – mar', 'Marte retrógrado', 'Revisar atitudes e a forma de usar sua energia. Planejar antes de agir.'],
    [2, 'fev – mar', 'Mercúrio retrógrado', 'Rever propostas, contratos e estratégias antes de fechar acordos.'],
    [4, '01/04', 'Marte volta ao movimento direto', 'Retomar iniciativas e colocar planos em prática.'],
    [6, 'jun – jul', 'Mercúrio retrógrado', 'Revisar decisões e aperfeiçoar projetos.'],
    [7, 'julho', 'Júpiter entra em Virgem', 'A expansão se volta para organização, trabalho e resultados concretos.'],
    [10, 'outubro', 'Mercúrio retrógrado', 'Rever acordos e recursos antes de decisões importantes.'],
    [mesVenus + 0.5, s.venus.periodo, `Vênus · ${s.venus.area}`, 'Sua janela de magnetismo do ano. Apresente projetos e valorize seus talentos.', true],
  ];
  return itens.sort((a, b) => a[0] - b[0]);
}

export function renderMapaPage(pedido) {
  const key = pedido.signo;
  const s = signs[key];
  const idx = ORDEM.indexOf(key);
  const nome = esc(primeiroNome(pedido.nome));
  const [y, m, d] = pedido.nascimento.split('-');
  const nasc = `${d}/${m}/${y}${pedido.hora ? ` às ${esc(pedido.hora)}` : ''}`;

  const planeta = (g, label, titulo, sub, corpo, conselhoLabel, conselho, quando = '', refl = null) => `
  <section class="planet">
    <div class="glyph" aria-hidden="true">${vs(g)}</div>
    <div>
      <div class="eyebrow">${label}</div>
      <h2>${titulo} <small>${sub}</small></h2>
      ${quando}
      ${corpo}
      <div class="advice"><span class="eyebrow">${conselhoLabel}</span><p>${conselho}</p></div>
    </div>
    ${refl ? reflexao(refl) : ''}
  </section>`;
  const mesVenus = Number(s.venus.periodo.slice(3, 5)) - 1;

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Mapa da Prosperidade de ${nome}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;0,600;1,500;1,600&family=Manrope:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap">
<style>
:root{
  --paper:#F5F2F7; --panel:#ECE5EF; --ink:#2A1730; --muted:#6E5C74; --line:#D9CEDD;
  --gold:#9A6F22; --rose:#B4566B; --gold-soft:#E9D9B8;
  --display:"Cormorant","Cormorant Garamond",Georgia,serif;
  --body:"Manrope",system-ui,-apple-system,"Segoe UI",sans-serif;
  --mono:"DM Mono",ui-monospace,Consolas,monospace;
}
@media (prefers-color-scheme:dark){:root{
  --paper:#1A0F1F; --panel:#251829; --ink:#F1E8F2; --muted:#B5A3BA; --line:#3B2A40;
  --gold:#D8B26A; --rose:#E08A9C; --gold-soft:#3A2B22; color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.7 var(--body)}
.wrap{max-width:760px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-right)) 64px max(16px,env(safe-area-inset-left))}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-block:14px;border-bottom:1px solid var(--line);font:500 11px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.pdf{font:600 13px/1 var(--body);letter-spacing:0;text-transform:none;background:var(--ink);color:var(--paper);border:0;border-radius:999px;padding:10px 16px;cursor:pointer}
.cover{display:grid;grid-template-columns:1fr 260px;gap:32px;align-items:center;padding-block:48px 40px;border-bottom:1px solid var(--line)}
.cover>*{min-width:0}
.eyebrow{font:500 11px/1.4 var(--mono);letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
h1{font:500 italic clamp(40px,7vw,64px)/1 var(--display);margin:12px 0 16px;text-wrap:balance}
h1 span{display:block;font-style:normal;font-weight:600}
.meta{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;font-size:14px;margin:0}
.meta dt{font:400 12px/1.9 var(--mono);color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
.meta dd{margin:0;font-weight:600}
#wheel{width:100%;max-width:260px;height:auto;justify-self:center}
.lead{padding-block:40px;border-bottom:1px solid var(--line)}
.lead p{font:500 italic 24px/1.45 var(--display);margin:0}
.code{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:28px}
.code div{background:var(--paper);padding:16px 12px;text-align:center}
.code .g{font:500 28px/1 var(--display);color:var(--gold);display:block}
.code strong{display:block;font-size:13px;margin-top:8px}
.code em{font:400 12px/1.4 var(--mono);color:var(--muted);font-style:normal}
.sky{padding-block:40px;border-bottom:1px solid var(--line)}
h2{font:600 32px/1.15 var(--display);margin:6px 0 16px;text-wrap:balance}
.sky p{margin:0 0 14px;max-width:62ch}
.sky p.how{font-size:14px;color:var(--muted);border-left:2px solid var(--gold);padding:4px 0 4px 14px;margin-bottom:28px}
.phases{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}
.phase{background:var(--panel);padding:20px;border-radius:4px;min-width:0}
.phase h3{font:600 20px/1.2 var(--display);margin:4px 0 8px}
.phase p{margin:0;font-size:15px}
.planet{display:grid;grid-template-columns:72px 1fr;gap:24px;padding-block:44px;border-bottom:1px solid var(--line);break-inside:avoid}
.planet>*{min-width:0}
.glyph{font:500 64px/1 var(--display);color:var(--gold);text-align:center;padding-top:6px}
.planet h2{margin-top:4px}
.planet h2 small{display:block;font:500 italic 20px/1.3 var(--display);color:var(--muted);margin-top:6px}
.planet p{margin:0 0 14px;max-width:62ch}
.when{display:inline-flex;gap:8px;align-items:baseline;font:500 12px/1.3 var(--mono);letter-spacing:.06em;color:var(--rose);border:1px solid currentColor;padding:7px 10px;border-radius:999px;margin-bottom:16px}
.advice{margin:20px 0 0;padding:18px 20px;background:var(--gold-soft);border-radius:4px}
.advice .eyebrow{display:block;margin-bottom:6px}
.advice p{margin:0;font:500 italic 21px/1.4 var(--display);color:var(--ink)}
.cal{padding-block:44px;border-bottom:1px solid var(--line)}
.tl{list-style:none;margin:20px 0 0;padding:0}
.tl li{display:grid;grid-template-columns:130px 1fr;gap:16px;padding-block:14px;border-top:1px solid var(--line)}
.tl li>*{min-width:0}
.tl li.mine strong{color:var(--rose)}
.tl time{font:500 13px/1.6 var(--mono);color:var(--gold);font-variant-numeric:tabular-nums}
.tl strong{display:block}
.tl span{color:var(--muted);font-size:15px}
.mars{padding-block:48px;border-bottom:1px solid var(--line)}
.mars p{max-width:62ch;margin:0 0 12px}
.affirm{text-align:center;padding-block:56px 40px}
.affirm p{font:500 italic clamp(26px,4.5vw,34px)/1.35 var(--display);margin:12px auto 0;max-width:30ch;text-wrap:balance}
.sign{text-align:center;color:var(--muted);font-size:14px}
.sign strong{display:block;color:var(--ink);font:600 22px/1.3 var(--display)}
.note{margin:40px auto 0;font-size:13px;color:var(--muted);text-align:center;max-width:60ch}
.letter{padding-block:44px;border-bottom:1px solid var(--line)}
.letter p{max-width:62ch;margin:0 0 14px;font-size:17px}
.letter .from{font:italic 500 20px/1.4 var(--display);color:var(--muted);margin-top:24px}
.letter .from strong{font-style:normal;color:var(--ink)}
.toc{padding-block:28px;border-bottom:1px solid var(--line)}
.toc ol{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.toc a{display:inline-block;padding:8px 14px;border:1px solid var(--line);border-radius:999px;color:var(--ink);text-decoration:none;font-size:14px}
.toc a:hover{border-color:var(--gold);color:var(--gold)}
.reflect{margin-top:20px;padding:18px 20px;border:1px dashed var(--line);border-radius:4px}
.reflect ul{margin:10px 0 12px;padding-left:20px}
.reflect li{margin-bottom:6px}
.reflect .practice{margin:0;font-size:15px}
.sub{color:var(--muted);margin:0 0 20px;max-width:62ch}
.plan,.moons,.deep{padding-block:44px;border-bottom:1px solid var(--line)}
.months{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.month{background:var(--panel);border-radius:4px;padding:16px;min-width:0}
.month.mine{outline:1.5px solid var(--rose)}
.mname{font:500 11px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.month strong{display:block;font-size:15px;line-height:1.35;margin-bottom:6px}
.month p{margin:0;font-size:14px;color:var(--muted)}
.month .venus{margin-top:8px;color:var(--rose);font-weight:600}
.moonlist{list-style:none;margin:0;padding:0}
.moonlist li{display:grid;grid-template-columns:70px 22px 1fr;gap:14px;align-items:start;padding-block:12px;border-top:1px solid var(--line)}
.moonlist li>*{min-width:0}
.mdate{font:500 13px/1.6 var(--mono);color:var(--gold);font-variant-numeric:tabular-nums}
.micon{width:16px;height:16px;border-radius:50%;margin-top:3px;border:1.5px solid var(--gold)}
.micon.cheia{background:var(--gold)}
.moonlist strong{display:block}
.moonlist span:not(.mdate):not(.micon){color:var(--muted);font-size:15px}
.deep p{max-width:62ch;margin:0 0 14px}
.deep .h2b{margin-top:36px}
.houses{margin:16px 0 20px;display:grid;gap:10px}
.houses div{background:var(--panel);border-radius:4px;padding:14px 16px}
.houses dt{font-weight:700;margin-bottom:4px}
.houses dd{margin:0;color:var(--muted);font-size:15px}
@media (max-width:640px){.months{grid-template-columns:1fr 1fr}.moonlist li{grid-template-columns:56px 18px 1fr;gap:10px}}
@media (max-width:420px){.months{grid-template-columns:1fr}}
.planet>.reflect{grid-column:2}
@media (max-width:640px){.planet>.reflect{grid-column:1}}
/* Telas grandes: página mais larga e seções lado a lado (celular continua igual) */
@media (min-width:1000px){
  .wrap{max-width:1160px}
  .cover{grid-template-columns:1fr 340px;gap:64px}
  #wheel{max-width:340px}
  .lead p{max-width:52ch}
  .intro-grid{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:56px;align-items:start;border-bottom:1px solid var(--line)}
  .intro-grid .letter{border-bottom:0}
  .intro-grid .toc{border-bottom:0;position:sticky;top:24px;padding-top:44px}
  .toc ol{flex-direction:column;align-items:flex-start}
  .phases{gap:24px}
  .planet{grid-template-columns:72px minmax(0,1fr) minmax(0,360px);column-gap:40px}
  .planet>.reflect{grid-column:3;grid-row:1;margin-top:44px;align-self:start}
  .tl{display:grid;grid-template-columns:1fr 1fr;column-gap:48px}
  .months{grid-template-columns:repeat(4,1fr)}
  .moonlist{display:grid;grid-template-columns:1fr 1fr;column-gap:48px}
  .deep-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
  .deep .h2b{margin-top:6px}
}
@media (max-width:640px){
  .cover{grid-template-columns:1fr;padding-block:32px}
  #wheel{max-width:220px;grid-row:1}
  .code{grid-template-columns:1fr 1fr}
  .phases{grid-template-columns:1fr}
  .planet{grid-template-columns:1fr;gap:4px}
  .glyph{text-align:left;font-size:48px}
  .tl li{grid-template-columns:1fr;gap:2px}
}
@media (prefers-reduced-motion:no-preference){
  #wheel .ring{transform-origin:130px 130px;animation:turn 120s linear infinite}
  @keyframes turn{to{transform:rotate(360deg)}}
}
@media print{
  :root{--paper:#fff;--panel:#F4EFF6;--ink:#2A1730;--muted:#5E4C64;--line:#DDD2E0;--gold:#8A621C;--rose:#A0485C;--gold-soft:#F3EAD8;color-scheme:light}
  .pdf,.toc{display:none}
  .month,.moonlist li,.houses div,.reflect{break-inside:avoid}
  #wheel .ring{animation:none}
  .wrap{max-width:none}
  @page{margin:14mm}
}
</style>
</head>
<body>
<main class="wrap">
  <div class="top"><span>O Código da Prosperidade · 2027</span><button class="pdf" type="button" onclick="window.print()">Baixar PDF</button></div>

  <section class="cover">
    <div>
      <div class="eyebrow">Seu mapa pessoal</div>
      <h1>Mapa da Prosperidade <span>de ${nome}</span></h1>
      <dl class="meta">
        <dt>Nascimento</dt><dd>${nasc}</dd>
        <dt>Cidade</dt><dd>${esc(pedido.cidade)}</dd>
        <dt>Signo solar</dt><dd>${s.nome} · ${s.elemento}</dd>
        <dt>Regente</dt><dd>${REGENTE[key]}</dd>
        <dt>Ciclo</dt><dd>Janeiro a dezembro de 2027</dd>
      </dl>
    </div>
    <svg id="wheel" viewBox="0 0 260 260" role="img" aria-label="Roda zodiacal com o signo de ${s.nome} em destaque" data-active="${idx}" data-label="${s.nome.toUpperCase()}"></svg>
  </section>

  <section class="lead">
    <p>${intro.abertura}</p>
    <div class="code" aria-label="Os quatro planetas do Código da Prosperidade">
      ${intro.codigo.map(([n, v], i) => `<div><span class="g">${vs(['♃', '♀', '♂', '☿'][i])}</span><strong>${n}</strong><em>${v}</em></div>`).join('')}
    </div>
  </section>

  <div class="intro-grid">
  <section class="letter">
    <div class="eyebrow">Uma carta para você</div>
    <h2>${carta.titulo}</h2>
    ${carta.paragrafos.map((p) => `<p>${p}</p>`).join('')}
    <p class="from">Com carinho,<br><strong>Gláucia Prado</strong></p>
  </section>

  <nav class="toc" aria-label="Neste mapa">
    <div class="eyebrow">Neste mapa</div>
    <ol>
      <li><a href="#ceu">O céu de 2027</a></li><li><a href="#planetas">Vênus, Marte e Mercúrio</a></li>
      <li><a href="#calendario">Seu calendário</a></li><li><a href="#plano">Plano mês a mês</a></li>
      <li><a href="#luas">As luas de 2027</a></li><li><a href="#fundo">Para ir mais fundo</a></li>
    </ol>
  </nav>
  </div>

  <section class="sky" id="ceu">
    <p class="how">Seu signo solar é <strong>${s.nome}</strong>. Este mapa mostra como Júpiter, Vênus, Marte e Mercúrio, em seu movimento pelo céu de 2027, atuam para quem é de ${s.nome}. Ele não descreve a posição desses planetas no dia do seu nascimento.</p>
    <div class="eyebrow">O céu de 2027</div>
    <h2>${s.nome}: ${s.titulo.charAt(0).toLowerCase() + s.titulo.slice(1)}</h2>
    <p>${s.jupiter.panorama}</p>
    <div class="phases">
      <div class="phase"><div class="eyebrow">1ª parte do ano</div><h3>Júpiter em Leão</h3><p>${s.jupiter.leao}</p></div>
      <div class="phase"><div class="eyebrow">2ª parte do ano</div><h3>Júpiter em Virgem</h3><p>${s.jupiter.virgem}</p></div>
    </div>
    <div class="advice"><span class="eyebrow">Mensagem da prosperidade · Júpiter</span><p>${s.jupiter.mensagem}</p></div>
    ${reflexao(reflexoes.jupiter)}
  </section>

  <div id="planetas"></div>
  ${planeta('♀', 'Vênus · magnetismo', `Vênus para ${s.nome}`, s.venus.titulo, `<p>${s.venus.texto}</p>`, 'Conselho de Vênus', s.venus.conselho, `<div class="when"><span>Período em destaque</span> ${s.venus.periodo} · ${s.venus.area}</div>`, reflexoes.venus)}
  ${planeta('♂', 'Marte · ação', `Marte para ${s.nome}`, s.marte.titulo, `<p>${s.marte.texto}</p>`, 'Conselho de Marte', s.marte.conselho, '', reflexoes.marte)}
  ${planeta('☿', 'Mercúrio · comunicação', `Mercúrio para ${s.nome}`, s.mercurio.titulo, `<p>${s.mercurio.texto}</p>`, 'Conselho de Mercúrio', s.mercurio.conselho, '', reflexoes.mercurio)}

  <section class="cal" id="calendario">
    <div class="eyebrow">Seu calendário</div>
    <h2>As datas que pedem atenção</h2>
    <ol class="tl">
      ${calendario(s).map(([, quando, titulo, texto, meu]) => `<li${meu ? ' class="mine"' : ''}><time>${quando}</time><div><strong>${titulo}</strong><span>${texto}</span></div></li>`).join('')}
    </ol>
  </section>

  <section class="plan" id="plano">
    <div class="eyebrow">Seu ano em ação</div>
    <h2>Plano de prosperidade mês a mês</h2>
    <p class="sub">Um foco e uma ação prática para cada mês de 2027. Volte aqui no começo de cada mês.</p>
    <div class="months">
      ${plano.map(([mes, foco, acao], i) => `<div class="month${i === mesVenus ? ' mine' : ''}"><div class="mname">${mes}</div><strong>${foco}</strong><p>${acao}</p>${i === mesVenus ? `<p class="venus">♀&#xFE0E; Sua janela de Vênus: ${s.venus.area.toLowerCase()} (${s.venus.periodo})</p>` : ''}</div>`).join('')}
    </div>
  </section>

  <section class="moons" id="luas">
    <div class="eyebrow">Ritmo da Lua</div>
    <h2>As luas novas e cheias de 2027</h2>
    <p class="sub">A Lua Nova é tempo de plantar intenções; a Lua Cheia, de colher, ajustar e agradecer. Datas no horário de Brasília.</p>
    <ul class="moonlist">
      ${luas.map(([data, fase, signo]) => { const [, mm, dd] = data.split('-'); return `<li><span class="mdate">${dd} ${MESES_CURTOS[Number(mm) - 1]}</span><span class="micon ${fase}" aria-hidden="true"></span><div><strong>Lua ${fase === 'nova' ? 'Nova' : 'Cheia'} em ${signo}</strong><span>${orientacaoLua(fase, signo)}</span></div></li>`; }).join('')}
    </ul>
  </section>

  <section class="deep" id="fundo">
    <div class="eyebrow">Para ir mais fundo</div>
    <div class="deep-grid">
      <div>
        <h2>${venusMagnetismo.titulo}</h2>
        ${venusMagnetismo.paragrafos.map((p) => `<p>${p}</p>`).join('')}
      </div>
      <div>
        <h2 class="h2b">${casas.titulo}</h2>
        <p>${casas.intro}</p>
        <dl class="houses">${casas.itens.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
        <p>${casas.fecho}</p>
      </div>
    </div>
  </section>

  <section class="mars">
    <div class="eyebrow">A mensagem de Marte para 2027</div>
    <h2>O despertar da força interior</h2>
    ${intro.marteMulher.map((p) => `<p>${p}</p>`).join('')}
  </section>

  <section class="affirm">
    <div class="eyebrow">Sua ativação para 2027</div>
    <p>${intro.ativacao}</p>
  </section>

  <div class="sign"><strong>Gláucia Prado</strong>Astróloga, Terapeuta Junguiana e Consteladora Familiar</div>
  <p class="note">${intro.aviso}</p>
</main>
<script>
(function(){
  var svg=document.getElementById('wheel'),NS='http://www.w3.org/2000/svg',c=130;
  var g=${JSON.stringify(GLIFOS)},active=Number(svg.dataset.active);
  function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
  var ring=el('g',{'class':'ring'});
  el('circle',{cx:c,cy:c,r:124,fill:'none',stroke:'var(--line)'},ring);
  el('circle',{cx:c,cy:c,r:92,fill:'none',stroke:'var(--line)'},ring);
  for(var i=0;i<12;i++){
    var a0=(i*30-105)*Math.PI/180,a1=(i*30-75)*Math.PI/180,am=(i*30-90)*Math.PI/180;
    el('line',{x1:c+92*Math.cos(a0),y1:c+92*Math.sin(a0),x2:c+124*Math.cos(a0),y2:c+124*Math.sin(a0),stroke:'var(--line)'},ring);
    if(i===active){el('path',{d:'M'+(c+92*Math.cos(a0))+' '+(c+92*Math.sin(a0))+' A92 92 0 0 1 '+(c+92*Math.cos(a1))+' '+(c+92*Math.sin(a1))+' L'+(c+124*Math.cos(a1))+' '+(c+124*Math.sin(a1))+' A124 124 0 0 0 '+(c+124*Math.cos(a0))+' '+(c+124*Math.sin(a0))+'Z',fill:'var(--gold)',opacity:.9},ring);}
    var t=el('text',{x:c+108*Math.cos(am),y:c+108*Math.sin(am),'text-anchor':'middle','dominant-baseline':'central','font-size':16,fill:i===active?'var(--paper)':'var(--muted)','font-family':'Segoe UI Symbol,DejaVu Sans,sans-serif'},ring);
    t.textContent=g[i]+'\\uFE0E';
  }
  el('circle',{cx:c,cy:c,r:58,fill:'var(--panel)'});
  var s=el('text',{x:c,y:c-6,'text-anchor':'middle','font-size':44,fill:'var(--gold)','font-family':'Segoe UI Symbol,DejaVu Sans,sans-serif'});s.textContent=g[active]+'\\uFE0E';
  var l=el('text',{x:c,y:c+26,'text-anchor':'middle','font-size':11,'letter-spacing':'2',fill:'var(--muted)','font-family':'DM Mono,monospace'});l.textContent=svg.dataset.label;
})();
</script>
</body>
</html>`;
}
