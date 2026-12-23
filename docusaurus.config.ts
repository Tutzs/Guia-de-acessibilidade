import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// No GitHub Actions, GITHUB_REPOSITORY vale "usuario/repositorio", então a URL
// do site e o link do repositório se ajustam sozinhos ao repositório em uso.
// O valor padrão só é usado ao rodar localmente.
const [organizationName, projectName] = (
  process.env.GITHUB_REPOSITORY ?? 'Tutzs/Guia-de-acessibilidade'
).split('/');

const config: Config = {
  title: 'Guia de Acessibilidade Digital',
  tagline: 'Guia de bolso para criar experiências digitais mais acessíveis',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  url: `https://${organizationName.toLowerCase()}.github.io`,
  baseUrl: `/${projectName}/`,
  organizationName,
  projectName,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['pt'],
        indexBlog: false,
        docsRouteBasePath: '/',
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Guia de Acessibilidade Digital',
      logo: {
        alt: '',
        src: 'img/logo.svg',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'guia', label: 'Guia', position: 'left'},
        {to: '/heuristicas', label: 'Heurísticas', position: 'left'},
        {to: '/ferramentas', label: 'Ferramentas', position: 'left'},
        {
          href: `https://github.com/${organizationName}/${projectName}`,
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Guia',
          items: [
            {label: 'Introdução', to: '/introducao'},
            {label: 'Guia de Desenvolvimento', to: '/topics'},
            {label: 'Heurísticas', to: '/heuristicas'},
            {label: 'Ferramentas', to: '/ferramentas'},
          ],
        },
        {
          title: 'Projeto',
          items: [
            {label: 'GitHub', href: `https://github.com/${organizationName}/${projectName}`},
            {
              label: 'Guia original (MkDocs)',
              href: 'https://github.com/joseandre25/IHC-G02-Guia-De-Acessibilidade',
            },
          ],
        },
      ],
      copyright: 'Feito com <a href="https://docusaurus.io/pt-BR/">Docusaurus</a>',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
