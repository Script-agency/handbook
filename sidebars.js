const sidebars = {
  handbookSidebar: [
    'readme',
    'code-of-conduct',
    'contributing',
    'security',
    {
      type: 'category',
      label: 'Инженерия',
      collapsed: false,
      items: [
        'engineering/architecture',
        'engineering/code-style',
        'engineering/testing',
        'engineering/documentation',
        'engineering/ci-cd-and-tech-debt',
      ],
    },
    {
      type: 'category',
      label: 'Процессы',
      collapsed: false,
      items: [
        'processes/development',
        'processes/methodology-waterfall-scrum',
        'processes/internship',
        'processes/hiring-and-onboarding',
        'processes/services-registry',
        'processes/offboarding',
      ],
    },
    {
      type: 'category',
      label: 'Политики и безопасность',
      collapsed: true,
      items: [
        'policies/privacy-and-confidentiality',
        'policies/information-security',
        'policies/byod',
        'policies/ai-usage',
      ],
    },
    {
      type: 'category',
      label: 'Лицензии',
      collapsed: true,
      items: [
        'licenses/proprietary',
        'licenses/proprietary-sa',
        'licenses/mit-attribution',
      ],
    },
    {
      type: 'category',
      label: 'Документооборот',
      collapsed: true,
      items: [
        'docflow/overview',
        {
          type: 'category',
          label: 'Шаблоны заявлений',
          collapsed: true,
          items: [
            'docflow/templates/pd-access-request',
            'docflow/templates/pd-deletion-request',
            'docflow/templates/external-project-priority',
            'docflow/templates/inclusion-co-authorship',
            'docflow/templates/refusal-co-authorship',
          ],
        },
      ],
    },
  ],
};

export default sidebars;
