-- Um pedido por compra. O token é o código secreto do link pessoal do mapa.
CREATE TABLE pedidos (
  id               TEXT PRIMARY KEY,
  token            TEXT NOT NULL UNIQUE,
  criado_em        TEXT NOT NULL,
  nome             TEXT NOT NULL,
  email            TEXT NOT NULL,
  nascimento       TEXT NOT NULL,          -- AAAA-MM-DD
  hora             TEXT,                   -- HH:MM, opcional
  cidade           TEXT NOT NULL,
  signo            TEXT NOT NULL,
  status           TEXT NOT NULL DEFAULT 'aguardando_pagamento', -- aguardando_pagamento | pago
  mp_payment_id    TEXT,
  pago_em          TEXT,
  email_enviado_em TEXT,
  email_erro       TEXT
);

CREATE INDEX pedidos_email ON pedidos (email);
CREATE INDEX pedidos_status ON pedidos (status);
