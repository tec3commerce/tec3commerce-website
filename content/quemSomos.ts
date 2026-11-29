// Conteúdo da página Quem somos.

export const vals = {
  wa: 'https://wa.me/5547988136038?text=Quero%20saber%20mais%20sobre%20a%20Tec3',
  badges: ['Desde 2019', 'São Paulo e Blumenau', 'Projetos em todo o Brasil'],
  team: [
    { src: '/assets/time-expo-ecomm.jpg', alt: 'Time Tec3 na Expo Ecomm 2026', caption: 'Expo Ecomm 2026' },
    { src: '/assets/time-2.jpg', alt: 'Time Tec3 em evento de e-commerce' },
    { src: '/assets/time-3.jpg', alt: 'Time Tec3 na Expo Ecomm' },
  ] as { src: string; alt: string; caption?: string }[],
  methods: [
    {
      tag: 'Implantação',
      tone: 'violet',
      title: 'Metodologia de implantação',
      steps: [
        {
          t: 'Planejamento inicial',
          items: [
            'Reunião de briefing para entendimento das necessidades e objetivos.',
            'Criação do cronograma detalhado.',
          ],
        },
        { t: 'Desenvolvimento do layout', items: ['Apresentação de wireframes e protótipos para aprovação.'] },
        {
          t: 'Implantação front-end e back-end',
          items: ['Desenvolvimento da loja conforme escopo definido.', 'Testes de usabilidade e performance.'],
        },
        {
          t: 'Entrega e treinamento',
          items: ['Treinamento da equipe do cliente para utilização da plataforma.', 'Suporte técnico inicial.'],
        },
        {
          t: 'Pós-implantação',
          items: ['Manutenção corretiva e evolutiva por 30 dias.', 'Opção de contrato de suporte contínuo.'],
        },
      ],
    },
    {
      tag: 'Serviços recorrentes',
      tone: 'lime',
      title: 'Metodologia de serviços recorrentes',
      steps: [
        {
          t: 'Planejamento inicial',
          items: [
            'Reunião de briefing para entendimento das necessidades e objetivos.',
            'Criação do cronograma detalhado.',
          ],
        },
        {
          t: 'Desenvolvimento e execução das tarefas',
          items: ['Apresentação de wireframes e protótipos para aprovação.'],
        },
        { t: 'Reuniões', items: ['Encontros semanais ou quinzenais, conforme estipulado no kick-off.'] },
        {
          t: 'Comunicação',
          items: ['Grupo de WhatsApp para um atendimento mais humanizado e com mais agilidade.'],
        },
        {
          t: 'Apresentação de resultados e planejamentos',
          items: [
            'Encontros de até 1h30 reservados para falarmos de estratégias e apresentarmos resultados com todo o time.',
          ],
        },
      ],
    },
  ] as { tag: string; tone: 'violet' | 'lime'; title: string; steps: { t: string; items: string[] }[] }[],
};
