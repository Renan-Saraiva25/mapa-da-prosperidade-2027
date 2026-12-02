// Integração com o Mercado Pago (Checkout Pro): a cliente paga numa página do próprio
// Mercado Pago (Pix ou cartão) e o Mercado Pago avisa o site pelo webhook.
const API = 'https://api.mercadopago.com';

export async function criarCheckout(env, { pedido, origin }) {
  const r = await fetch(`${API}/checkout/preferences`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.MP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
      'X-Idempotency-Key': pedido.id,
    },
    body: JSON.stringify({
      items: [{ id: 'mapa-2027', title: env.PRODUTO, quantity: 1, unit_price: Number(env.PRECO), currency_id: 'BRL' }],
      payer: { name: pedido.nome, email: pedido.email },
      external_reference: pedido.id,
      notification_url: `${origin}/api/webhook/mercadopago`,
      back_urls: {
        success: `${origin}/obrigado?t=${pedido.token}`,
        pending: `${origin}/obrigado?t=${pedido.token}`,
        failure: `${origin}/?pagamento=falhou`,
      },
      // Volta automática para o site após aprovar. Em teste local (127.0.0.1) o Mercado Pago
      // costuma recusar, então lá a cliente volta pelo botão "Voltar ao site".
      ...(/^https:\/\//.test(origin) ? { auto_return: 'approved' } : {}),
      statement_descriptor: 'MAPA PROSPERIDADE',
    }),
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Mercado Pago recusou a criação do pagamento (${r.status}): ${body.message || ''}`);
  return body.init_point;
}

export async function buscarPagamento(env, paymentId) {
  const r = await fetch(`${API}/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Bearer ${env.MP_ACCESS_TOKEN}` },
  });
  if (!r.ok) throw new Error(`Não foi possível consultar o pagamento ${paymentId} (${r.status})`);
  return r.json();
}

// Confere a assinatura "x-signature" que o Mercado Pago envia em cada aviso.
// Documentação: Mercado Pago > Notificações > Webhooks > Validar origem.
export async function assinaturaValida(env, request, dataId) {
  if (!env.MP_WEBHOOK_SECRET) return true; // sem segredo configurado, a checagem fica a cargo da consulta do pagamento
  const header = request.headers.get('x-signature') || '';
  const requestId = request.headers.get('x-request-id') || '';
  const parts = Object.fromEntries(header.split(',').map((p) => p.trim().split('=')));
  if (!parts.ts || !parts.v1) return false;
  const id = /^[a-z0-9]+$/i.test(dataId) ? dataId.toLowerCase() : dataId;
  const manifest = `id:${id};request-id:${requestId};ts:${parts.ts};`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(env.MP_WEBHOOK_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(manifest));
  const hex = [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return hex === parts.v1;
}
