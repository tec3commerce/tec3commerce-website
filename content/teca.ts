// Conteúdo da página teca (extraído do site original).

export const vals = {
  wa: 'https://wa.me/5547988136038?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto%20com%20a%20Teca.',
  words: [
    'Brand',
    'Eventos',
    'Lives',
    'O detalhe é a marca',
    'Presença',
    'Ao vivo',
    'Brand',
    'Eventos',
    'Lives',
    'O detalhe é a marca',
    'Presença',
    'Ao vivo',
  ],
  // Eventos · Carol Vaz Home, em formato de stories. `bars`: estado de cada barrinha de progresso.
  videos: [
    {
      src: '/assets/evento-1.mp4',
      poster: '/assets/evento-1.jpg',
      label: 'Organização da mesa de doces',
      kicker: 'Stories · 1 de 3',
      bars: ['run', 'empty', 'empty'],
      delay: 0,
    },
    {
      src: '/assets/evento-2.mp4',
      poster: '/assets/evento-2.jpg',
      label: 'Tudo personalizado',
      kicker: 'Stories · 2 de 3',
      bars: ['full', 'run', 'empty'],
      delay: 120,
    },
    {
      src: '/assets/evento-3.mp4',
      poster: '/assets/evento-3.jpg',
      label: 'Organização e disposição dos produtos',
      kicker: 'Stories · 3 de 3',
      bars: ['full', 'full', 'run'],
      delay: 240,
    },
  ] as {
    src: string;
    poster: string;
    label: string;
    kicker: string;
    bars: ('full' | 'run' | 'empty')[];
    delay: number;
  }[],
  // Lives · PurisVitta. Chat, contador e card do produto são ilustrativos (fixos), não dados reais.
  lives: [
    {
      src: '/assets/live-purisvitta-1.mp4',
      poster: '/assets/live-purisvitta-1.jpg',
      viewers: '1.284',
      chat: [
        ['ana.r', 'que panela linda'],
        ['ju.cozinha', 'serve no fogão de indução?'],
        ['carol', 'quero o link!!'],
        ['bia.s', 'cozinha sem óleo mesmo?'],
        ['mari', 'comprei o jogo completo'],
      ],
      delay: 0,
    },
    {
      src: '/assets/live-purisvitta-2.mp4',
      poster: '/assets/live-purisvitta-2.jpg',
      viewers: '962',
      chat: [
        ['lu.casa', 'que mesa bonita'],
        ['re.m', 'vem com tampa?'],
        ['paula', 'já quero a minha'],
        ['dani', 'qual o tamanho dessa?'],
        ['fer', 'frete grátis hoje?'],
      ],
      delay: 120,
    },
    {
      src: '/assets/live-proposta.mp4',
      poster: '/assets/live-proposta.jpg',
      viewers: '2.071',
      chat: [
        ['gabi', 'os legumes ficaram lindos'],
        ['tati.s', 'cozinha no vapor?'],
        ['marcos', 'quantas peças tem o jogo?'],
        ['nina', 'link por favor'],
        ['clau', 'acabei de comprar'],
      ],
      delay: 240,
    },
  ] as { src: string; poster: string; viewers: string; chat: [string, string][]; delay: number }[],
  fronts: [
    {
      n: 'I.',
      t: 'Brand',
      d: 'Identidade, posicionamento e presença nas redes para marcas que querem ser reconhecidas antes de serem explicadas.',
      items: ['Identidade visual', 'Posicionamento', 'Conteúdo e redes sociais'],
    },
    {
      n: 'II.',
      t: 'Eventos',
      d: 'Lançamentos, coquetéis e experiências de marca pensados do convite ao último detalhe da mesa.',
      items: ['Lançamentos de marca', 'Coquetéis e recepções', 'Experiências sob medida'],
    },
    {
      n: 'III.',
      t: 'Lives',
      d: 'Transmissões ao vivo com roteiro, apresentação e operação, com o mesmo cuidado de um evento.',
      items: ['Roteiro e conceito', 'Apresentação', 'Operação ao vivo'],
    },
  ],
  steps: [
    {
      n: '01',
      t: 'Escuta',
      d: 'Entendemos a marca, o público e o momento.',
    },
    {
      n: '02',
      t: 'Conceito',
      d: 'Uma ideia central que guia cada escolha.',
    },
    {
      n: '03',
      t: 'Produção',
      d: 'Fornecedores, roteiro e detalhes, sob uma só coordenação.',
    },
    {
      n: '04',
      t: 'Palco',
      d: 'O dia, a transmissão, o lançamento. E o que fica depois.',
    },
  ],
};
