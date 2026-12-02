# Código da Prosperidade 2027

Formulário → pagamento (Mercado Pago) → página pessoal do mapa + e-mail (Resend).
Roda no Cloudflare (Worker + banco D1), sem mensalidade.

## Rodar no computador

```bash
npm install
npm run db:local     # cria o banco local (só na primeira vez)
npm run dev          # abre em http://127.0.0.1:8787
npm test             # testes
```

As chaves ficam no arquivo `.env` (nunca vai para o Git):

| Nome | Para quê | Obrigatório |
|---|---|---|
| `RESEND_API_KEY` | enviar o e-mail | sim |
| `MP_ACCESS_TOKEN` | criar o pagamento no Mercado Pago | sem ele, o site fica em **modo demonstração** (considera pago na hora) |
| `MP_WEBHOOK_SECRET` | conferir que o aviso veio mesmo do Mercado Pago | recomendado |
| `SITE_URL` | endereço público, ex.: `https://mapaprosperidade.com.br` | na publicação |

Preço, nome do produto e remetente ficam em `wrangler.jsonc` (`vars`).

## Rotas

- `/` formulário · `/obrigado?t=…` espera o pagamento · `/mapa/<token>` página pessoal (com botão de PDF)
- `/previa?signo=leao` mapa de exemplo · `/previa?signo=leao&email=1` e-mail de exemplo
- `POST /api/pedido` · `POST /api/webhook/mercadopago` · `GET /api/status/<token>`

## Publicar (quando o domínio estiver comprado)

1. `npx wrangler login` (conta Cloudflare da cliente)
2. `npx wrangler d1 create codigo-prosperidade` e copiar o `database_id` para o `wrangler.jsonc`
3. `npm run db:remoto`
4. `npx wrangler secret put RESEND_API_KEY` (e os outros segredos)
5. `npm run deploy` e ligar o domínio no painel da Cloudflare
6. No Resend: verificar o domínio e trocar `EMAIL_FROM` para um endereço dele
7. No Mercado Pago: cadastrar o webhook `https://SEU-DOMINIO/api/webhook/mercadopago` (evento: Pagamentos)
