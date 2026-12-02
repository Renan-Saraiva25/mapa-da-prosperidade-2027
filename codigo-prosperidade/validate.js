export function validate({ nome, email, nascimento, hora, cidade } = {}) {
  const erro = validateBase({ nome, email, nascimento });
  if (erro) return erro;
  if (hora && !/^([01]\d|2[0-3]):[0-5]\d$/.test(String(hora))) return 'Confira o horário de nascimento.';
  if (!cidade || String(cidade).trim().length < 2) return 'Informe a cidade onde você nasceu.';
  return null;
}

function validateBase({ nome, email, nascimento }) {
  if (!nome || String(nome).trim().length < 2) return 'Informe seu nome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) return 'Informe um e-mail válido.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(nascimento || ''))) return 'Informe sua data de nascimento.';
  const y = Number(nascimento.slice(0, 4));
  if (y < 1900 || y > new Date().getFullYear()) return 'Confira o ano de nascimento.';
  const [, mo, d] = nascimento.split('-').map(Number);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return 'Confira a data de nascimento.';
  return null;
}
