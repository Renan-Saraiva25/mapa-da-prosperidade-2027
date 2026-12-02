import { test } from 'node:test';
import assert from 'node:assert/strict';
import { signs, signFromDate } from '../content.js';
import { renderEmail } from '../email.js';
import { validate } from '../validate.js';
import { renderMapaPage, primeiroNome } from '../src/mapa-page.js';

test('primeiroNome normaliza maiúsculas', () => {
  assert.equal(primeiroNome('RENAN RAMOS'), 'Renan');
  assert.equal(primeiroNome('  ana maria'), 'Ana');
  assert.equal(primeiroNome('ÉRICA'), 'Érica');
});

test('renderMapaPage monta a página pessoal com dados e signo', () => {
  const page = renderMapaPage({ nome: 'MARIANA', nascimento: '1997-12-25', hora: '03:30', cidade: 'Piracicaba', signo: 'capricornio' });
  assert.match(page, /de Mariana/);
  assert.match(page, /25\/12\/1997 às 03:30/);
  assert.match(page, /Piracicaba/);
  assert.match(page, /data-active="9"/);
  assert.ok(page.includes(signs.capricornio.marte.conselho));
  assert.ok(page.includes('13/09 – 08/10'));
  assert.match(page, /Baixar PDF/);
  assert.match(page, /Vênus para Capricórnio/);
  assert.match(page, /A prosperidade começa dentro de você/);
  assert.match(page, /Plano de prosperidade mês a mês/);
  assert.equal((page.match(/class="micon /g) || []).length, 25);
  assert.match(page, /Sua janela de Vênus: carreira e alianças \(13\/09 – 08\/10\)/);
  assert.equal((page.match(/class="reflect"/g) || []).length, 4);
  assert.match(page, /não descreve a posição desses planetas no dia do seu nascimento/);
});

test('renderMapaPage escapa dados digitados', () => {
  const page = renderMapaPage({ nome: 'x', nascimento: '1990-08-08', cidade: '<img src=x onerror=alert(1)>', signo: 'leao' });
  assert.ok(!page.includes('<img src=x'));
});

test('renderEmail inclui o botão do mapa quando há link', () => {
  const { html } = renderEmail({ nome: 'Ana', nascimento: '1990-08-08', cidade: 'Recife', signKey: 'leao', link: 'https://site.com.br/mapa/abc' });
  assert.match(html, /href="https:\/\/site\.com\.br\/mapa\/abc"/);
  assert.match(html, /Ver meu mapa completo/);
});

test('renderEmail personaliza assunto e conteúdo com o signo', () => {
  const { subject, html } = renderEmail({ nome: 'Mariana Souza', nascimento: '1990-08-08', signKey: 'leao' });
  assert.match(subject, /^Mariana, /);
  assert.match(html, /de Mariana/);
  assert.match(html, /08\/08\/1990/);
  assert.ok(html.includes(signs.leao.venus.conselho));
  assert.ok(html.includes(signs.leao.mercurio.texto));
  assert.ok(html.includes('14/05 – 08/06'));
});

test('renderEmail escapa o nome digitado', () => {
  const { html } = renderEmail({ nome: '<script>x</script>', nascimento: '1990-08-08', signKey: 'leao' });
  assert.ok(!html.includes('<script>x'));
});

test('signFromDate acerta o signo solar, inclusive nas viradas', () => {
  const casos = { '1990-08-08': 'leao', '1990-07-23': 'leao', '1990-07-22': 'cancer', '1985-01-10': 'capricornio',
    '1985-12-25': 'capricornio', '1985-01-20': 'aquario', '2000-03-20': 'peixes', '2000-03-21': 'aries' };
  for (const [data, signo] of Object.entries(casos)) assert.equal(signFromDate(data), signo, data);
});

test('os 12 signos têm os quatro planetas completos', () => {
  assert.equal(Object.keys(signs).length, 12);
  for (const [k, s] of Object.entries(signs)) {
    for (const f of ['panorama', 'leao', 'virgem', 'mensagem']) assert.ok(s.jupiter[f], `${k}.jupiter.${f}`);
    for (const pl of ['venus', 'marte', 'mercurio']) for (const f of ['titulo', 'texto', 'conselho']) assert.ok(s[pl][f], `${k}.${pl}.${f}`);
    assert.ok(s.venus.periodo && s.venus.area, `${k}.venus calendário`);
  }
});

test('renderEmail mostra horário e cidade quando informados', () => {
  const com = renderEmail({ nome: 'Ana', nascimento: '1990-08-08', hora: '14:30', cidade: 'Recife, PE', signKey: 'leao' }).html;
  assert.match(com, /08\/08\/1990 às 14:30 em Recife, PE/);
  const sem = renderEmail({ nome: 'Ana', nascimento: '1990-08-08', cidade: 'Recife, PE', signKey: 'leao' }).html;
  assert.match(sem, /08\/08\/1990 em Recife, PE/);
});

test('validate: horário é opcional, cidade é obrigatória', () => {
  const base = { nome: 'Ana', email: 'a@b.com', nascimento: '1990-08-08' };
  assert.equal(validate({ ...base, cidade: 'Recife' }), null);
  assert.equal(validate({ ...base, hora: '06:05', cidade: 'Recife' }), null);
  assert.match(validate({ ...base, hora: '25:00', cidade: 'Recife' }), /horário/);
  assert.match(validate({ ...base, hora: '06:05' }), /cidade/);
});

test('validate recusa dados inválidos e aceita os válidos', () => {
  assert.match(validate({ nome: '', email: 'a@b.com', nascimento: '1990-08-08' }), /nome/);
  assert.match(validate({ nome: 'Ana', email: 'ana', nascimento: '1990-08-08' }), /e-mail/);
  assert.match(validate({ nome: 'Ana', email: 'a@b.com', nascimento: '08/08/1990' }), /nascimento/);
  assert.match(validate({ nome: 'Ana', email: 'a@b.com', nascimento: '1850-08-08' }), /ano/);
  assert.match(validate({ nome: 'Ana', email: 'a@b.com', nascimento: '1990-02-31', cidade: 'Recife' }), /data/);
  assert.equal(validate({ nome: 'Ana', email: 'a@b.com', nascimento: '1990-08-08', cidade: 'Recife' }), null);
});
