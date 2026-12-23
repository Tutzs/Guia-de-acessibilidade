import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guia: [
    'index',
    {
      type: 'category',
      label: 'Guia de Desenvolvimento',
      collapsed: false,
      link: {
        type: 'generated-index',
        slug: '/topics',
        description: 'Listas de verificação e conceitos para tornar cada parte do seu sistema mais acessível.',
      },
      items: [
        'topics/grupo1',
        'topics/grupo2',
        'topics/grupo3',
        'topics/grupo4',
        'topics/grupo5',
      ],
    },
    'heuristicas',
    'ferramentas',
  ],
};

export default sidebars;
