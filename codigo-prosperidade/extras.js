// Conteúdo extra do mapa (página pessoal e PDF).
// - carta, casas e venusMagnetismo: textos da Gláucia (enviados por ela), condensados e em linguagem neutra.
// - reflexoes, luas e plano: escritos a partir do material dela. PRECISAM DA REVISÃO DA GLÁUCIA.

// Carta de abertura — do texto "A prosperidade começa dentro de você" (para o ano de 2027).
export const carta = {
  titulo: 'A prosperidade começa dentro de você',
  paragrafos: [
    'E se 2027 fosse o ano em que você finalmente reconhece o seu valor e tem coragem de transformar seus talentos em prosperidade?',
    'Quantas vezes você já sentiu que trabalha muito, se dedica aos outros, assume inúmeras responsabilidades, mas, quando chega a hora de realizar os próprios sonhos, parece que alguma coisa impede o seu crescimento?',
    'Talvez você tenha aprendido que prosperar exige sacrifícios, que ganhar dinheiro é difícil ou que cuidar de todos é mais importante do que cuidar de si. Mas será que precisa ser assim?',
    'Prosperidade é a capacidade de reconhecer o próprio valor, receber aquilo que se merece, desenvolver talentos e construir uma vida com mais liberdade, segurança e realização.',
    'Este mapa não foi criado para dizer que os planetas decidirão o seu destino, mas para lembrar que você pode participar conscientemente da construção da sua própria história. Os astros simbolizam caminhos e possibilidades. Mas é você quem escolhe os passos que deseja dar.',
    'Que 2027 seja um ano em que você reconheça seus talentos, valorize sua história e encontre coragem para transformar seus sonhos em realizações. Porque prosperar não é apenas conquistar mais: é também se permitir viver com mais liberdade, dignidade, prazer e consciência do próprio valor.',
  ],
};

// "Como a astrologia lê a prosperidade" — do texto "Ativando as energias da PROSPERIDADE na astrologia".
export const casas = {
  titulo: 'Como a astrologia lê a prosperidade',
  intro: 'No mapa astral, o signo solar é o seu caminho de vida; o ascendente mostra como sua personalidade se apresenta ao mundo. Além dos planetas, a astrologia observa as casas que falam de dinheiro, trabalho e propósito.',
  itens: [
    ['2ª casa · valores e recursos', 'Regida por Touro, retrata os seus valores: o dinheiro, o valor que você dá às coisas e ao próprio corpo. É o melhor meio de entender a capacidade de ganhar o próprio dinheiro.'],
    ['6ª casa · trabalho e rotina', 'Fala do sucesso com o dinheiro que vem do emprego, do trabalho do dia a dia e de outras fontes de renda. Mostra as habilidades que podem ser colocadas em prática, a organização e a rotina.'],
    ['10ª casa · propósito e carreira', 'A casa da missão de vida, do chamado. Reflete as metas, a responsabilidade e o compromisso, e como são os retornos financeiros na realização da sua vocação.'],
    ['Ascendente', 'Dá a força vital. Mostra as tarefas que temos de aprender e enfrentar e os impulsos necessários para evoluir. Quando se relaciona com a 2ª, a 6ª ou a 10ª casa, favorece a prosperidade.'],
    ['Trânsitos', 'São os movimentos atuais dos planetas em relação ao seu mapa. Os de Júpiter trazem expansão e crescimento; os de Saturno, disciplina e foco. Podem indicar momentos oportunos para investimentos ou avanços na carreira.'],
  ],
  fecho: 'Prosperidade não é apenas financeira. A Lua, que fala das emoções, e Netuno, ligado à espiritualidade, ajudam a entender as necessidades emocionais e espirituais que trazem uma sensação de realização e riqueza interior.',
};

// "Vênus, o planeta do magnetismo pessoal" — do texto "O PLANETA DO MAGNETISMO PESSOAL".
export const venusMagnetismo = {
  titulo: 'Vênus, o planeta do magnetismo pessoal',
  paragrafos: [
    'Vênus é representada na mitologia pela deusa Afrodite. É o planeta dos desejos e da paixão: mostra no mapa aquilo que nos atrai e nos torna atraentes.',
    'Vênus rege a 2ª casa, a casa da vida financeira e da prosperidade, e os signos de Touro e Libra. Em Touro, fala da segurança do corpo, das posses e das finanças; em Libra, dos relacionamentos, das sociedades e das parcerias.',
    'Quando está ativada, Vênus traz prosperidade, amor-próprio, autoestima, autovalorização, beleza, espontaneidade, receptividade, inspiração e alegria. Revela os seus valores pessoais e o que é importante para você em termos materiais e emocionais.',
    'Os planetas indicadores de riqueza na astrologia são Vênus e Júpiter. A posição de Vênus no mapa influencia a riqueza que se pode alcançar, de acordo com o magnetismo que cada pessoa envia ao mundo.',
  ],
};

// Perguntas para refletir e uma prática por planeta.
export const reflexoes = {
  jupiter: {
    perguntas: ['Em que área da minha vida eu quero crescer em 2027?', 'Que talento eu escondo por medo de não ser bom o suficiente?', 'Onde estou esperando permissão para expandir?'],
    pratica: 'Escreva três conquistas que você deseja para 2027 e, ao lado de cada uma, o primeiro passo que pode dar ainda este mês.',
  },
  venus: {
    perguntas: ['Quanto vale, de verdade, aquilo que eu ofereço?', 'O que eu aceito hoje que não corresponde ao que mereço?', 'Que prazeres simples eu tenho adiado?'],
    pratica: 'Faça uma lista dos seus talentos e, para cada um, uma situação em que ele já fez diferença na vida de alguém. Releia em voz alta.',
  },
  marte: {
    perguntas: ['Que decisão eu venho adiando?', 'Onde preciso colocar limites para proteger a minha energia?', 'Que ação, por menor que seja, me aproxima do que eu quero?'],
    pratica: 'Escolha uma ação de coragem para esta semana: um pedido, uma proposta, um "não". Anote a data e faça.',
  },
  mercurio: {
    perguntas: ['Como eu falo sobre o meu trabalho e o meu valor?', 'Que conversa importante eu estou evitando?', 'Que conhecimento meu poderia ajudar outras pessoas?'],
    pratica: 'Escreva em três frases o que você faz e por que isso tem valor. Use esse texto na próxima vez que se apresentar.',
  },
};

// Luas novas e cheias de 2027 (calculadas com astronomy-engine, horário de Brasília).
export const luas = [
  ['2027-01-07', 'nova', 'Capricórnio'], ['2027-01-22', 'cheia', 'Leão'], ['2027-02-06', 'nova', 'Aquário'], ['2027-02-20', 'cheia', 'Virgem'],
  ['2027-03-08', 'nova', 'Peixes'], ['2027-03-22', 'cheia', 'Libra'], ['2027-04-06', 'nova', 'Áries'], ['2027-04-20', 'cheia', 'Escorpião'],
  ['2027-05-06', 'nova', 'Touro'], ['2027-05-20', 'cheia', 'Escorpião'], ['2027-06-04', 'nova', 'Gêmeos'], ['2027-06-18', 'cheia', 'Sagitário'],
  ['2027-07-04', 'nova', 'Câncer'], ['2027-07-18', 'cheia', 'Capricórnio'], ['2027-08-02', 'nova', 'Leão'], ['2027-08-17', 'cheia', 'Aquário'],
  ['2027-08-31', 'nova', 'Virgem'], ['2027-09-15', 'cheia', 'Peixes'], ['2027-09-29', 'nova', 'Libra'], ['2027-10-15', 'cheia', 'Áries'],
  ['2027-10-29', 'nova', 'Escorpião'], ['2027-11-14', 'cheia', 'Touro'], ['2027-11-28', 'nova', 'Sagitário'], ['2027-12-13', 'cheia', 'Gêmeos'],
  ['2027-12-27', 'nova', 'Capricórnio'],
];

// Tema de prosperidade de cada signo, usado nas orientações das luas.
export const temaSigno = {
  'Áries': 'iniciativa e novos começos', 'Touro': 'dinheiro, valor e segurança material', 'Gêmeos': 'comunicação, ideias e contatos',
  'Câncer': 'segurança emocional, casa e família', 'Leão': 'brilho próprio, criatividade e reconhecimento', 'Virgem': 'organização, rotina e aperfeiçoamento',
  'Libra': 'parcerias, acordos e equilíbrio', 'Escorpião': 'transformação e recursos compartilhados', 'Sagitário': 'expansão, estudos e novos horizontes',
  'Capricórnio': 'metas, estrutura e carreira', 'Aquário': 'redes, inovação e projetos coletivos', 'Peixes': 'intuição, sensibilidade e merecimento',
};

export const orientacaoLua = (fase, signo) => fase === 'nova'
  ? `Momento de plantar intenções ligadas a ${temaSigno[signo]}. Escreva um desejo concreto e o primeiro passo para ele.`
  : `Momento de colher e ajustar o que envolve ${temaSigno[signo]}. Reconheça o que já conquistou e solte o que pesa.`;

// Plano de ação mês a mês (geral). O mês da janela de Vênus de cada signo ganha um destaque na página.
export const plano = [
  ['Janeiro', 'Marte retrógrado: revise antes de agir', 'Liste os projetos parados e escolha um para retomar com estratégia, não com pressa.'],
  ['Fevereiro', 'Mercúrio retrógrado: reveja propostas', 'Releia contratos, preços e combinados. Ajuste o que ficou desequilibrado.'],
  ['Março', 'Organize a sua base financeira', 'Faça um raio-x do dinheiro: quanto entra, quanto sai, quanto vale o seu trabalho.'],
  ['Abril', 'Marte direto: hora de agir', 'Coloque em prática o projeto que você revisou no começo do ano.'],
  ['Maio', 'Júpiter em Leão: mostre seus talentos', 'Dê visibilidade a algo que você faz bem: publique, apresente, ofereça.'],
  ['Junho', 'Mercúrio retrógrado: refine a comunicação', 'Revise como você apresenta o seu trabalho e retome contatos antigos.'],
  ['Julho', 'Júpiter entra em Virgem: crie método', 'Monte uma rotina simples para o que gera resultado e corte o que dispersa.'],
  ['Agosto', 'Aperfeiçoe o que você oferece', 'Melhore um serviço, um produto ou uma habilidade. Pequenos ajustes valorizam muito.'],
  ['Setembro', 'Valorize o seu preço', 'Reveja quanto cobra e crie uma nova fonte de renda a partir de um talento.'],
  ['Outubro', 'Mercúrio retrógrado: revise acordos', 'Antes de assinar ou investir, confira os detalhes duas vezes.'],
  ['Novembro', 'Consolide os resultados', 'Registre o que funcionou no ano e o que você aprendeu.'],
  ['Dezembro', 'Planeje 2028 com gratidão', 'Agradeça as conquistas, escolha três metas para o próximo ano e celebre.'],
];
