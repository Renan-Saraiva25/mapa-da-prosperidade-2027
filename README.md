# Mapa da Prosperidade 2027

Landing page e sistema de venda de um mapa astrológico personalizado, feito para a astróloga **Gláucia Prado**.
A pessoa preenche os dados de nascimento, paga pelo Mercado Pago e recebe na hora uma página pessoal com o mapa (com versão em PDF) e um e-mail com o conteúdo completo.

🔗 **Site no ar:** [glauciapradoastrologia.com.br](https://glauciapradoastrologia.com.br) · **Mapa de exemplo:** [/previa?signo=leao](https://glauciapradoastrologia.com.br/previa?signo=leao)

| Página de vendas | Mapa pessoal (celular) |
|---|---|
| ![Página de vendas no computador](docs/landing-desktop.png) | ![Mapa pessoal no celular](docs/mapa-mobile.png) |

<details>
<summary>Mais prints</summary>

![Página de vendas no celular](docs/landing-mobile.png)
![Mapa pessoal no computador](docs/mapa-desktop.png)
![Primeiro layout gerado no Google Stitch](design/stitch-landing-v1.png)

</details>

## Como funciona

```mermaid
flowchart LR
  A[Formulário<br/>nome, e-mail, nascimento] --> B[Pedido salvo<br/>aguardando pagamento]
  B --> C[Checkout Pro<br/>Mercado Pago]
  C -->|webhook + retorno ao site| D{Pagamento<br/>aprovado?}
  D -->|sim| E[Pedido pago]
  E --> F[Página pessoal<br/>/mapa/token + PDF]
  E --> G[E-mail com o mapa<br/>via Resend]
```

1. **Formulário** com máscara de data e hora; o signo solar é calculado pela data de nascimento.
2. **Pedido** gravado no banco (D1) com um token secreto, que vira o link pessoal do mapa.
3. **Pagamento** pelo Mercado Pago Checkout Pro (cartão, boleto e Pix).
4. **Confirmação em dois caminhos:** o webhook do Mercado Pago e a volta do cliente ao site. Nos dois casos o status é conferido direto na API do Mercado Pago, e um `UPDATE … WHERE status != 'pago'` garante que o e-mail não sai em dobro.
5. **Entrega:** página pessoal montada na hora (roda zodiacal em SVG, botão de PDF via `window.print` com CSS de impressão) e e-mail HTML compatível com Gmail e Outlook.
6. **"Já comprei":** com o e-mail da compra e a data de nascimento, o cliente reabre o mapa a qualquer momento.

## O que tem no mapa

- Tendências de Júpiter, Vênus, Marte e Mercúrio em 2027 para o signo solar da pessoa
- Carta de abertura da astróloga e índice de navegação
- Perguntas de reflexão e uma prática para cada planeta
- Calendário do ano com a janela de Vênus do signo destacada
- Plano de ação mês a mês
- As 25 luas novas e cheias de 2027, calculadas com [astronomy-engine](https://github.com/cosinekitty/astronomy) (horário de Brasília)
- Textos sobre Vênus e as casas da prosperidade

## Tecnologias

| Parte | Escolha | Por quê |
|---|---|---|
| Hospedagem | **Cloudflare Workers** + Static Assets | plano gratuito com uso comercial e sem "dormir" |
| Banco de dados | **Cloudflare D1** (SQLite) | gratuito, junto do Worker |
| Pagamento | **Mercado Pago Checkout Pro** | Pix e cartão, público brasileiro |
| E-mail | **Resend** com domínio verificado (DKIM) | entrega confiável, região São Paulo |
| Design | **Google Stitch** (MCP) → HTML/CSS próprio | protótipo rápido, código final sem framework |
| Front-end | HTML, CSS e JavaScript puros | página leve e rápida no celular |
| Testes | `node:test` | 11 testes do conteúdo, do e-mail, da página e da validação |

Custo fixo do projeto: só o domínio `.com.br` (cerca de R$ 40 por ano).

## Estrutura

```
codigo-prosperidade/
├── src/
│   ├── worker.js        # rotas: pedido, webhook, status, mapa, "já comprei", prévia
│   ├── mapa-page.js     # página pessoal do mapa (HTML + CSS + roda zodiacal)
│   └── mercadopago.js   # Checkout Pro, consulta de pagamento, assinatura do webhook
├── content.js           # textos dos 12 signos e cálculo do signo solar
├── extras.js            # carta, reflexões, plano mês a mês, luas de 2027
├── email.js             # e-mail HTML com tabelas e estilos inline
├── validate.js          # validação do formulário (front e back)
├── public/              # landing page, obrigado, "já comprei", foto
├── migrations/          # esquema do banco D1
└── test/                # testes
```

## Rodar localmente

```bash
cd codigo-prosperidade
npm install
cp .env.example .env        # preencha RESEND_API_KEY e MP_ACCESS_TOKEN
npm run db:local
npm run dev                 # http://127.0.0.1:8787
npm test
```

Sem `MP_ACCESS_TOKEN` e com `MODO_DEMO=1` no `.env`, o site funciona em modo demonstração no computador (o pedido é dado como pago sem cobrança). No site publicado esse modo nunca é ativado.

## Créditos

Textos astrológicos, foto e biografia: **Gláucia Prado** — [@glauciapradoastrologia](https://www.instagram.com/glauciapradoastrologia/). O conteúdo pertence a ela e está aqui apenas para demonstrar o projeto.

Desenvolvimento: **Renan Ramos Saraiva**.
