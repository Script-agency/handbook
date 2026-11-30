import {themes as prismThemes} from 'prism-react-renderer';

const config = {
  title: 'Script Agency Handbook',
  tagline: 'Инженерные стандарты, процессы и правила работы',
  favicon: 'img/favicon.svg',

  url: 'https://handbook.thescript.agency',
  baseUrl: '/',
  trailingSlash: false,
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'ru',
    locales: ['ru'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          showLastUpdateTime: false,
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },
    navbar: {
      title: 'SCRIPT / HANDBOOK',
      logo: {
        alt: 'Script Agency',
        src: 'img/mark.svg',
        width: 30,
        height: 30,
      },
      items: [
        {
          to: '/docs',
          label: 'Документация',
          position: 'left',
        },
        {
          to: '/search',
          label: 'Поиск',
          position: 'left',
        },
        {
          href: 'https://github.com/Script-agency',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://thescript.agency',
          label: 'Сайт агентства',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Handbook',
          items: [
            {label: 'Обзор', to: '/docs'},
            {label: 'Инженерия', to: '/docs/engineering/architecture'},
            {label: 'Процессы', to: '/docs/processes/development'},
          ],
        },
        {
          title: 'Правила',
          items: [
            {label: 'Политики', to: '/docs/policies/information-security'},
            {label: 'Лицензии', to: '/docs/licenses/proprietary'},
            {label: 'Документооборот', to: '/docs/docflow/overview'},
          ],
        },
        {
          title: 'Script Agency',
          items: [
            {label: 'Основной сайт', href: 'https://thescript.agency'},
            {label: 'GitHub', href: 'https://github.com/Script-agency'},
            {label: 'Связаться', href: 'mailto:company@thescript.agency'},
          ],
        },
      ],
      copyright: '© Script Agency. Инженерная документация и внутренние стандарты',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
    },
  },
};

export default config;
