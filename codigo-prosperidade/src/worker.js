// Código da Prosperidade 2027 — Cloudflare Worker.
// Fluxo: formulário -> pedido salvo (aguardando pagamento) -> Mercado Pago -> aviso (webhook)
//        -> pedido pago -> e-mail com o link da página pessoal do mapa.
import { signs, signFromDate } from '../content.js';
import { renderEmail } from '../email.js';
import { validate } from '../validate.js';
import { renderMapaPage } from './mapa-page.js';
import { criarCheckout, buscarPagamento, assinaturaValida } from './mercadopago.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
const html = (body, status = 200) => new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
const novoToken = () => crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '').slice(0, 8);

async function enviarEmail(env, pedido, origin) {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY não configurada');
  const { subject, html: corpo } = renderEmail({
    nome: pedido.nome, nascimento: pedido.nascimento, hora: pedido.hora, cidade: pedido.cidade,
    signKey: pedido.signo, link: `${origin}/mapa/${pedido.token}`,
  });
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `mapa-${pedido.id}` },
    body: JSON.stringify({ from: env.EMAIL_FROM, to: [pedido.email], subject, html: corpo }),
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(body.message || `Resend respondeu ${r.status}`);
}

// Marca como pago só uma vez (avisos repetidos do Mercado Pago não reenviam o e-mail).
async function confirmarPagamento(env, pedidoId, paymentId, origin) {
  const agora = new Date().toISOString();
  const res = await env.DB.prepare(
    "UPDATE pedidos SET status = 'pago', mp_payment_id = ?, pago_em = ? WHERE id = ? AND status != 'pago'"
  ).bind(paymentId, agora, pedidoId).run();
  if (!res.meta.changes) return false;

  const pedido = await env.DB.prepare('SELECT * FROM pedidos WHERE id = ?').bind(pedidoId).first();
  try {
    await enviarEmail(env, pedido, origin);
    await env.DB.prepare('UPDATE pedidos SET email_enviado_em = ?, email_erro = NULL WHERE id = ?').bind(new Date().toISOString(), pedidoId).run();
  } catch (e) {
    console.error('Falha no envio do e-mail', pedidoId, e.message);
    await env.DB.prepare('UPDATE pedidos SET email_erro = ? WHERE id = ?').bind(e.message.slice(0, 500), pedidoId).run();
  }
  return true;
}

async function criarPedido(request, env, origin) {
  const data = await request.json().catch(() => null);
  if (!data) return json({ erro: 'Não foi possível ler os dados enviados.' }, 400);
  const erro = validate(data);
  if (erro) return json({ erro }, 400);

  const pedido = {
    id: crypto.randomUUID(), token: novoToken(), criado_em: new Date().toISOString(),
    nome: String(data.nome).trim().slice(0, 120), email: String(data.email).trim().toLowerCase().slice(0, 200),
    nascimento: data.nascimento, hora: data.hora || null, cidade: String(data.cidade).trim().slice(0, 120),
    signo: signFromDate(data.nascimento),
  };
  await env.DB.prepare(
    'INSERT INTO pedidos (id, token, criado_em, nome, email, nascimento, hora, cidade, signo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(pedido.id, pedido.token, pedido.criado_em, pedido.nome, pedido.email, pedido.nascimento, pedido.hora, pedido.cidade, pedido.signo).run();

  // Sem credencial do Mercado Pago: só no computador (MODO_DEMO=1 no .env) o pedido
  // é considerado pago na hora. No site publicado, as vendas ficam fechadas.
  if (!env.MP_ACCESS_TOKEN) {
    if (env.MODO_DEMO !== '1') {
      await env.DB.prepare('DELETE FROM pedidos WHERE id = ?').bind(pedido.id).run();
      return json({ erro: 'As vendas abrem em breve. Volte daqui a pouco!' }, 503);
    }
    await confirmarPagamento(env, pedido.id, 'demo', origin);
    return json({ redirect: `/obrigado?t=${pedido.token}`, demo: true });
  }
  const checkoutUrl = await criarCheckout(env, { pedido, origin });
  return json({ redirect: checkoutUrl });
}

async function webhookMercadoPago(request, env, url, origin) {
  const body = await request.json().catch(() => ({}));
  const tipo = url.searchParams.get('type') || body.type;
  const paymentId = url.searchParams.get('data.id') || body?.data?.id;
  if (tipo !== 'payment' || !paymentId) return new Response('ignorado', { status: 200 });
  if (!(await assinaturaValida(env, request, String(paymentId)))) return new Response('assinatura inválida', { status: 401 });

  // Nunca confia só no aviso: confirma o status direto na API do Mercado Pago.
  const pagamento = await buscarPagamento(env, paymentId);
  if (pagamento.status === 'approved' && pagamento.external_reference) {
    await confirmarPagamento(env, pagamento.external_reference, String(paymentId), origin);
  }
  return new Response('ok', { status: 200 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = env.SITE_URL || url.origin;
    try {
      if (request.method === 'POST' && url.pathname === '/api/pedido') return await criarPedido(request, env, origin);
      if (request.method === 'POST' && url.pathname === '/api/webhook/mercadopago') return await webhookMercadoPago(request, env, url, origin);

      // "Já comprei": e-mail + data de nascimento devolvem o link do mapa pago.
      if (request.method === 'POST' && url.pathname === '/api/recuperar') {
        const data = await request.json().catch(() => ({}));
        const email = String(data.email || '').trim().toLowerCase();
        const nascimento = String(data.nascimento || '');
        if (!email || !/^\d{4}-\d{2}-\d{2}$/.test(nascimento)) return json({ erro: 'Informe o e-mail usado na compra e a sua data de nascimento.' }, 400);
        const { results } = await env.DB.prepare(
          "SELECT nome, signo, token FROM pedidos WHERE email = ? AND nascimento = ? AND status = 'pago' ORDER BY pago_em DESC LIMIT 5"
        ).bind(email, nascimento).all();
        if (!results.length) return json({ erro: 'Não encontramos uma compra com esses dados. Confira o e-mail digitado na hora da compra.' }, 404);
        return json({ mapas: results.map((p) => ({ nome: p.nome.split(/\s+/)[0], signo: signs[p.signo].nome, link: `/mapa/${p.token}` })) });
      }

      if (request.method === 'GET' && url.pathname.startsWith('/api/status/')) {
        const token = url.pathname.split('/').pop();
        let p = await env.DB.prepare('SELECT id, status, signo, email_enviado_em FROM pedidos WHERE token = ?').bind(token).first();
        if (!p) return json({ erro: 'Pedido não encontrado.' }, 404);

        // Plano B do webhook: quando a cliente volta do Mercado Pago, a URL traz o payment_id.
        // Conferimos direto na API (nunca confiamos no status que vem na URL).
        const paymentId = url.searchParams.get('payment_id');
        if (p.status !== 'pago' && paymentId && /^\d+$/.test(paymentId) && env.MP_ACCESS_TOKEN) {
          const pagamento = await buscarPagamento(env, paymentId).catch(() => null);
          if (pagamento?.status === 'approved' && pagamento.external_reference === p.id) {
            await confirmarPagamento(env, p.id, paymentId, origin);
            p = await env.DB.prepare('SELECT id, status, signo, email_enviado_em FROM pedidos WHERE token = ?').bind(token).first();
          }
        }
        return json({ status: p.status, signo: signs[p.signo].nome, emailEnviado: Boolean(p.email_enviado_em) });
      }

      if (request.method === 'GET' && url.pathname.startsWith('/mapa/')) {
        const token = url.pathname.slice('/mapa/'.length);
        const p = await env.DB.prepare('SELECT * FROM pedidos WHERE token = ?').bind(token).first();
        if (!p) return html('<h1>Mapa não encontrado</h1><p>Confira o link que chegou no seu e-mail.</p>', 404);
        if (p.status !== 'pago') return html('<h1>Pagamento em confirmação</h1><p>Assim que o pagamento for aprovado, seu mapa aparece aqui e chega no seu e-mail.</p>', 402);
        return html(renderMapaPage(p));
      }

      // Prévia sem banco, para conferir o visual: /previa?signo=leao  ou  /previa?signo=leao&email=1
      if (request.method === 'GET' && url.pathname === '/previa') {
        const signo = signs[url.searchParams.get('signo')] ? url.searchParams.get('signo') : 'leao';
        const exemplo = { nome: 'Mariana', nascimento: '1990-08-08', hora: '14:30', cidade: 'Belo Horizonte, MG', signo, token: 'exemplo' };
        if (url.searchParams.has('email')) {
          return html(renderEmail({ ...exemplo, signKey: signo, link: `${origin}/previa?signo=${signo}` }).html);
        }
        return html(renderMapaPage(exemplo));
      }

      return env.ASSETS.fetch(request);
    } catch (e) {
      console.error(e);
      return json({ erro: 'Algo deu errado do nosso lado. Tente de novo em instantes.' }, 500);
    }
  },
};
