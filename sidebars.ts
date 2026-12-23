import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guia: [
    'index',
    {
      type: 'category',
      label: 'Guia de Desenvolvimento',
      collapsed: false,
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
