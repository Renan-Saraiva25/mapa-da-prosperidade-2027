import { intro, signs } from './content.js';
import { primeiroNome } from './src/mapa-page.js';

// Cores provisórias (trocar quando a identidade visual da cliente chegar).
const C = { bg: '#F5F2F7', card: '#FFFFFF', panel: '#F1EAF3', ink: '#2A1730', muted: '#6E5C74', line: '#E3D9E6', gold: '#9A6F22', goldSoft: '#F4EBD9', rose: '#B4566B' };
const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "'Segoe UI',Helvetica,Arial,sans-serif";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eyebrow = (t) => `<div style="font:600 11px/1.4 ${SANS};letter-spacing:2px;text-transform:uppercase;color:${C.gold}">${t}</div>`;
const p = (t) => `<p style="margin:0 0 14px;font:400 16px/1.65 ${SANS};color:${C.ink}">${t}</p>`;
const advice = (label, t) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px"><tr>
    <td style="background:${C.goldSoft};padding:18px 20px;border-radius:6px">
      ${eyebrow(label)}
      <div style="margin-top:6px;font:italic 20px/1.4 ${SERIF};color:${C.ink}">${t}</div>
    </td></tr></table>`;
const section = (inner) => `<tr><td style="padding:32px 36px;border-top:1px solid ${C.line}">${inner}</td></tr>`;
const planet = ({ glyph, label, heading, sub, body, adviceLabel, adviceText }) => section(`
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td width="56" valign="top" style="font:40px/1 ${SERIF};color:${C.gold}">${glyph}&#xFE0E;</td>
    <td valign="top">
      ${eyebrow(label)}
      <div style="font:600 26px/1.2 ${SERIF};color:${C.ink};margin-top:4px">${heading}</div>
      <div style="font:italic 18px/1.35 ${SERIF};color:${C.muted};margin:4px 0 16px">${sub}</div>
      ${body}
      ${advice(adviceLabel, adviceText)}
    </td></tr></table>`);

export function renderEmail({ nome, nascimento, hora, cidade, signKey, link }) {
  const s = signs[signKey];
  const firstRaw = primeiroNome(nome);
  const first = esc(firstRaw);
  const [y, m, d] = nascimento.split('-');
  const badge = `<div style="display:inline-block;margin-bottom:14px;padding:6px 12px;border:1px solid ${C.rose};border-radius:999px;font:600 12px/1 ${SANS};color:${C.rose}">${s.venus.periodo} · ${s.venus.area}</div>`;

  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Seu Mapa da Prosperidade 2027</title></head>
<body style="margin:0;padding:0;background:${C.bg}">
<div style="display:none;max-height:0;overflow:hidden">${first}, suas tendências de prosperidade para 2027 com Júpiter, Vênus, Marte e Mercúrio para ${s.nome}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${C.card};border-radius:10px;overflow:hidden">

  <tr><td style="padding:44px 36px 36px;text-align:center;background:${C.panel}">
    ${eyebrow('O Código da Prosperidade · 2027')}
    <div style="font:64px/1 ${SERIF};color:${C.gold};margin:20px 0 8px">${s.glifo}&#xFE0E;</div>
    <div style="font:italic 34px/1.15 ${SERIF};color:${C.ink}">Mapa da Prosperidade</div>
    <div style="font:600 34px/1.15 ${SERIF};color:${C.ink}">de ${first}</div>
    <div style="font:400 14px/1.6 ${SANS};color:${C.muted};margin-top:14px">Nascimento ${d}/${m}/${y}${hora ? ` às ${esc(hora)}` : ''}${cidade ? ` em ${esc(cidade)}` : ''}<br>${s.nome} · ${s.elemento}</div>
    ${link ? `
    <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:26px auto 4px"><tr>
      <td style="background:${C.ink};border-radius:999px"><a href="${esc(link)}" style="display:inline-block;padding:15px 28px;font:600 15px/1 ${SANS};color:#ffffff;text-decoration:none">Ver meu mapa completo</a></td>
    </tr></table>
    <div style="font:400 12px/1.6 ${SANS};color:${C.muted};margin-top:8px">Só na sua página: carta da Gláucia, plano mês a mês, as luas de 2027, perguntas para refletir e o PDF para baixar.</div>` : ''}
  </td></tr>

  ${section(`
    <div style="font:italic 21px/1.5 ${SERIF};color:${C.ink};margin-bottom:22px">${intro.abertura}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${intro.codigo.map(([n, v, t]) => `<tr><td style="padding:8px 0;border-top:1px solid ${C.line};font:600 15px/1.4 ${SANS};color:${C.ink};width:130px">${n} <span style="color:${C.gold};font-weight:400">${v}</span></td><td style="padding:8px 0;border-top:1px solid ${C.line};font:400 14px/1.5 ${SANS};color:${C.muted}">${t}</td></tr>`).join('')}
    </table>`)}

  ${section(`
    <div style="font:400 14px/1.6 ${SANS};color:${C.muted};border-left:2px solid ${C.gold};padding:2px 0 2px 14px;margin-bottom:24px">Seu signo solar é <strong style="color:${C.ink}">${s.nome}</strong>. Este mapa mostra como Júpiter, Vênus, Marte e Mercúrio, em seu movimento pelo céu de 2027, atuam para quem é de ${s.nome}. Ele não descreve a posição desses planetas no dia do seu nascimento.</div>
    ${eyebrow('O céu de 2027')}
    <div style="font:600 26px/1.2 ${SERIF};color:${C.ink};margin:6px 0 4px">${s.nome}</div>
    <div style="font:italic 18px/1.35 ${SERIF};color:${C.muted};margin-bottom:16px">${s.titulo}</div>
    ${p(intro.ceu)}
    ${p(s.jupiter.panorama)}`)}

  ${planet({ glyph: '♃', label: 'Júpiter · expansão', heading: 'Júpiter em Leão', sub: 'Primeira parte do ano',
    body: p(s.jupiter.leao) + eyebrow('Júpiter em Virgem · segunda parte do ano') + '<div style="height:8px"></div>' + p(s.jupiter.virgem),
    adviceLabel: 'Mensagem da prosperidade', adviceText: s.jupiter.mensagem })}
  ${planet({ glyph: '♀', label: 'Vênus · magnetismo', heading: `Vênus para ${s.nome}`, sub: s.venus.titulo, body: badge + p(s.venus.texto), adviceLabel: 'Conselho de Vênus', adviceText: s.venus.conselho })}
  ${planet({ glyph: '♂', label: 'Marte · ação', heading: `Marte para ${s.nome}`, sub: s.marte.titulo, body: p(s.marte.texto), adviceLabel: 'Conselho de Marte', adviceText: s.marte.conselho })}
  ${planet({ glyph: '☿', label: 'Mercúrio · comunicação', heading: `Mercúrio para ${s.nome}`, sub: s.mercurio.titulo, body: p(s.mercurio.texto), adviceLabel: 'Conselho de Mercúrio', adviceText: s.mercurio.conselho })}

  ${section(`
    ${eyebrow('A mensagem de Marte para 2027')}
    <div style="font:600 26px/1.2 ${SERIF};color:${C.ink};margin:6px 0 16px">O despertar da força interior</div>
    ${intro.marteMulher.map(p).join('')}`)}
${link ? `
  <tr><td style="padding:32px 36px;text-align:center;border-top:1px solid ${C.line};background:${C.goldSoft}">
    ${eyebrow('Continue na sua página')}
    <div style="font:italic 22px/1.4 ${SERIF};color:${C.ink};margin:10px 0 6px">Tem muito mais esperando por você</div>
    <div style="font:400 14px/1.6 ${SANS};color:${C.muted};margin-bottom:18px">Plano de prosperidade mês a mês, as luas novas e cheias de 2027, perguntas para refletir em cada planeta e textos da Gláucia sobre Vênus e as casas da prosperidade.</div>
    <table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr><td style="background:${C.ink};border-radius:999px"><a href="${esc(link)}" style="display:inline-block;padding:14px 26px;font:600 14px/1 ${SANS};color:#ffffff;text-decoration:none">Abrir meu mapa completo</a></td></tr></table>
  </td></tr>` : ''}

  <tr><td style="padding:40px 36px;text-align:center;border-top:1px solid ${C.line}">
    ${eyebrow('Sua ativação para 2027')}
    <div style="font:italic 24px/1.4 ${SERIF};color:${C.ink};margin-top:12px">${intro.ativacao}</div>
  </td></tr>

  <tr><td style="padding:28px 36px 36px;text-align:center;background:${C.panel}">
    <div style="font:600 20px/1.3 ${SERIF};color:${C.ink}">Gláucia Prado</div>
    <div style="font:400 13px/1.6 ${SANS};color:${C.muted}">Astróloga, Terapeuta Junguiana e Consteladora Familiar</div>
    <div style="font:400 12px/1.6 ${SANS};color:${C.muted};margin-top:18px">${intro.aviso}</div>
  </td></tr>

</table></td></tr></table></body></html>`;

  return { subject: `${firstRaw}, seu Mapa da Prosperidade 2027 chegou`, html };
}
