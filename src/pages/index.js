import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const sections = [
  {
    number: '01',
    title: 'Инженерия',
    description: 'Архитектурные решения, стандарты кода, тестирование и CI/CD.',
    count: '05 документов',
    to: '/docs/engineering/architecture',
    tone: 'blue',
  },
  {
    number: '02',
    title: 'Процессы',
    description: 'Как устроены разработка, командная работа, найм и передача дел.',
    count: '04 документа',
    to: '/docs/processes/development',
    tone: 'mint',
  },
  {
    number: '03',
    title: 'Политики',
    description: 'Информационная безопасность, конфиденциальность, BYOD и AI.',
    count: '04 документа',
    to: '/docs/policies/information-security',
    tone: 'violet',
  },
  {
    number: '04',
    title: 'Лицензии',
    description: 'Условия использования программного обеспечения и материалов.',
    count: '03 документа',
    to: '/docs/licenses/proprietary',
    tone: 'orange',
  },
  {
    number: '05',
    title: 'Документооборот',
    description: 'Порядок обмена документами и готовые шаблоны заявлений.',
    count: '04 документа',
    to: '/docs/docflow/overview',
    tone: 'mint',
  },
];

const principles = [
  ['Результат важнее присутствия', 'Согласованный объём работ, понятные ожидания и ответственность за результат.'],
  ['Инженерная дисциплина', 'Архитектура, ревью, тестирование и документация — часть разработки, а не опция.'],
  ['Прозрачные процессы', 'Общие правила помогают распределённой команде работать как единое целое.'],
];

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="m6.993 5.628-.787-.157-1.118-.224a1.13 1.13 0 0 0-1.024.31L2.837 6.785a1.15 1.15 0 0 0-.285.474l1.02.185a6.19 6.19 0 0 1 4.985 4.985l.185 1.02c.178-.055.34-.152.474-.285l1.227-1.227c.268-.268.384-.652.31-1.024l-.224-1.118-.157-.787.567-.568 1.243-1.242A4.5 4.5 0 0 0 13.5 4.015V2.5h-1.515a4.5 4.5 0 0 0-3.182 1.318L7.561 5.061zM12 9.5l1.243-1.243A6 6 0 0 0 15 4.015V2.5A1.5 1.5 0 0 0 13.5 1h-1.515a6 6 0 0 0-4.242 1.757L6.5 4l-1.118-.224a2.63 2.63 0 0 0-2.379.72L1.777 5.724A2.65 2.65 0 0 0 1 7.598c0 .522.373.97.887 1.063l1.417.258a4.69 4.69 0 0 1 3.777 3.777l.258 1.417c.093.514.54.887 1.063.887.703 0 1.377-.28 1.875-.777l1.226-1.226a2.63 2.63 0 0 0 .72-2.38zm-8.06 2.571c-.311-.31-.76-.28-1.005-.036-.233.233-.423.658-.527 1.247a5 5 0 0 0-.05.366q.184-.019.377-.053c.596-.106 1.017-.296 1.24-.52.245-.244.275-.693-.036-1.004M5 11.011c-.873-.874-2.273-.89-3.126-.036C.777 12.07.802 14.094.837 14.712c.007.12.06.23.145.315a.5.5 0 0 0 .32.145c.622.032 2.652.046 3.734-1.035.853-.854.837-2.253-.036-3.126m6.78-5.73a.75.75 0 0 0-1.06-1.061l-1.5 1.5a.75.75 0 0 0 1.06 1.06z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

export default function Home() {
  return (
    <Layout
      title="Handbook"
      description="Инженерные стандарты, процессы и правила работы Script Agency."
    >
      <main>
        <section className={styles.hero}>
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}>
                SCRIPT AGENCY <i>/</i> HANDBOOK
              </div>
              <h1>
                Как мы <span>создаём</span>
                <br />и поддерживаем IT
              </h1>
              <p className={styles.heroText}>
                Инженерные стандарты, рабочие процессы и правила сотрудничества.
                Единая точка опоры для команды, партнёров и всех, кто хочет понять,
                как устроена наша работа.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} to="/docs">
                  Читать handbook <Arrow />
                </Link>
                <Link className={styles.textButton} to="/search">
                  Найти документ{' '}
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0m-.82 4.74a6 6 0 1 1 1.06-1.06l2.79 2.79a.75.75 0 1 1-1.06 1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
            <div className={styles.heroAside} aria-label="Handbook information">
              <div className={styles.heroOrb} aria-hidden="true">
                <div className={styles.orbRing} />
                <div className={styles.orbCore}>
                  <img
                    alt=""
                    src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTA4MCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogICAgICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNjg3Ljc5OCA2NTQuNjQyTDYzOS4xMjIgNTg4LjAxN0w1NjguNjYzIDQ5MS41ODRMNzAyLjIxNiA0OTEuNDIyTDc3Mi4wOTIgNTg3Ljg2Nkw4MjIuMjM2IDY1Ny4wNUw3MDEuNzczIDgxOC40ODlMNTczLjYxIDgxOC42NFY4MTcuOTZMNjUyLjY1NSA3MDQuOTE2TDY4Ny43OTggNjU0LjY0MloiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTM1OC42NzkgNDI2LjMwOEw0MDYuNDkgNDkxLjc1Nkw0NzYuOTM5IDU4OC4yTDMzNi42MDQgNTg4LjM1MkwyNjYuNzE3IDQ5MS45MjlMMjE2LjY3IDQyMi44NjNMMzM3LjA5IDI2MS41TDQ3Mi44MzUgMjYxLjMyOFYyNjMuMDIzTDM5Mi4xNTkgMzc4LjQxTDM1OC42NzkgNDI2LjMwOFoiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTU1OC40NDYgMzcxLjU5NkM1NTYuMjAyIDM3NC4zNjcgNTUzLjQgMzc2LjYzNCA1NTAuMjIyIDM3OC4yNTFDNTQ3LjA0NCAzNzkuODY4IDU0My41NjEgMzgwLjc5OCA1NDAgMzgwLjk4MUg0ODguODYyVjM2Mi42MjFINTQwQzU0Ni4xMzQgMzYyLjYyMSA1NDYuMTY3IDM1My4wNzQgNTQwIDM1My4xMTdDNTI4LjM5IDM1Mi4xMDIgNTA0LjEyMiAzNTYuODk3IDQ5NS42MDEgMzQ2LjMxM0M0ODIuMzM5IDMzMy45MTQgNDg5Ljg5OSAzMDkuOTM4IDUwNy42OTcgMzA3LjAwMUw1MjUuNzAxIDMyNS4wOEg1MTEuOTc0QzUwNS44NSAzMjUuMDggNTA1LjgwNyAzMzQuNjM4IDUxMS45NzQgMzM0LjU4NEg1NDQuMzc0QzU0OS4zOTUgMzM1LjI2NCA1NTQuMDY1IDMzNy41MzUgNTU3LjcwMSAzNDEuMDY0QzU1OC4xNDQgMzQxLjQ4NSA1NTguNDkgMzQxLjg2MyA1NTguNzgxIDM0Mi4xNDRDNTU5LjY4OCAzNDMuMzY5IDU2MC40ODYgMzQ0LjY2OSA1NjEuMTY4IDM0Ni4wMzJDNTYxLjgwOSAzNDcuMzIgNTYyLjM0NyAzNDguNjU2IDU2Mi43NzcgMzUwLjAyOEM1NjMuMDY5IDM1MS4xODQgNTY1LjgzNCAzNjIuMTI0IDU1OC40NDYgMzcxLjU5NlpNNTYzLjc2IDMwNS40ODlWMzIzLjg0OUg1MzQuODE2TDUxNi40NTYgMzA1LjQ4OUg1NjMuNzZaIiBmaWxsPSIjRTZFOUVFIi8+CiAgICAgICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik02MTAuMDQ5IDM1Ny43NjFINjIzLjc2NUw2MjMuNDQxIDM1OS4wNTdDNjIyLjU3IDM2Mi45MzYgNjIwLjg3NiAzNjYuNTgyIDYxOC40NzMgMzY5Ljc0OUM2MTYuMDI5IDM3Mi44MjMgNjEyLjk3OCAzNzUuMzYgNjA5LjUwOSAzNzcuMjAxQzYwOC44ODEgMzc3LjUzMiA2MDguMjMxIDM3Ny44MiA2MDcuNTY1IDM3OC4wNjVDNjA0LjIxMiAzNzkuNDgyIDYwMC42MSAzODAuMjE3IDU5Ni45NyAzODAuMjI1QzU5My40MjEgMzgwLjIzNiA1ODkuOTA1IDM3OS41NDYgNTg2LjYyNCAzNzguMTkzQzU4My4zNDMgMzc2Ljg0IDU4MC4zNjIgMzc0Ljg1MiA1NzcuODUzIDM3Mi4zNDJDNTc1LjM0MyAzNjkuODMzIDU3My4zNTUgMzY2Ljg1MiA1NzIuMDAyIDM2My41NzFDNTcwLjY0OSAzNjAuMjkgNTY5Ljk1OSAzNTYuNzc0IDU2OS45NyAzNTMuMjI1QzU2OS45ODkgMzUwLjE3NSA1NzAuNSAzNDcuMTQ4IDU3MS40ODIgMzQ0LjI2MUw1NzIuMDIyIDM0Mi42NDFMNTgzLjI1NCAzNTMuODczVjM1NC4zMDVDNTgzLjQ3OCAzNTcuNTI1IDU4NC44NTkgMzYwLjU1NSA1ODcuMTQxIDM2Mi44MzhDNTg5LjQyMyAzNjUuMTIgNTkyLjQ1NCAzNjYuNTAxIDU5NS42NzQgMzY2LjcyNUg1OTcuNjE4QzU5OS4wMjkgMzY2LjYxOSA2MDAuNDE0IDM2Ni4yOTEgNjAxLjcyMiAzNjUuNzUzQzYwMi4xNzIgMzY1LjYxOSA2MDIuNjA2IDM2NS40MzggNjAzLjAxOCAzNjUuMjEzQzYwNC4zMzggMzY0LjU0NyA2MDUuNTQyIDM2My42NzIgNjA2LjU4MiAzNjIuNjIxQzYwNy44NTEgMzYxLjM2MSA2MDguODQ3IDM1OS44NTQgNjA5LjUwOSAzNTguMTkzTDYxMC4wNDkgMzU3Ljc2MVpNNTg0LjEyOSAzNDguMTQ5TDU3NC4zMDEgMzM4LjMyMUw1NzQuODQxIDMzNy41NjVDNTc2Ljk2NSAzMzQuNTE0IDU3OS42OTUgMzMxLjkzNCA1ODIuODYyIDMyOS45ODdDNTg2LjAzIDMyOC4wNCA1ODkuNTY1IDMyNi43NjkgNTkzLjI0NiAzMjYuMjUxQzU5Ni45MjcgMzI1LjczNCA2MDAuNjc2IDMyNS45ODMgNjA0LjI1NyAzMjYuOTgyQzYwNy44MzggMzI3Ljk4MSA2MTEuMTc0IDMyOS43MDkgNjE0LjA1NiAzMzIuMDU3QzYxOC43OTYgMzM1LjgwOCA2MjIuMTExIDM0MS4wNjcgNjIzLjQ1MiAzNDYuOTYxTDYyMy43NzYgMzQ4LjI1N0g2MTAuMDZMNjA5Ljg0NCAzNDcuNjA5QzYwOS4xNzggMzQ1Ljk1MiA2MDguMTg2IDM0NC40NDcgNjA2LjkyOCAzNDMuMTgxQzYwNS4zODIgMzQxLjY0NiA2MDMuNDk2IDM0MC40OTkgNjAxLjQyMyAzMzkuODMzQzU5OS4zNSAzMzkuMTY3IDU5Ny4xNDggMzM5LjAwMSA1OTQuOTk4IDMzOS4zNDlDNTkyLjg0OSAzMzkuNjk2IDU5MC44MTIgMzQwLjU0OCA1ODkuMDU0IDM0MS44MzNDNTg3LjI5NiAzNDMuMTE5IDU4NS44NjggMzQ0LjgwMiA1ODQuODg1IDM0Ni43NDVMNTg0LjEyOSAzNDguMTQ5WiIgZmlsbD0iI0U2RTlFRSIvPgogICAgICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNjg4LjAxNCAzNzkuOTAxSDY2Ny45MjZMNjY3LjYwMiAzNzkuNTc3TDY0Ny41MTQgMzU5LjY0TDYzNC41NTQgMzQ2LjY4VjMyNy41NjRINjY5LjZDNjcwLjU4MSAzMjcuNTY1IDY3MS41NTkgMzI3LjY3NCA2NzIuNTE2IDMyNy44ODhDNjc1LjQ2NSAzMjguNDM0IDY3OC4xNzcgMzI5Ljg2NiA2ODAuMjkyIDMzMS45OTJDNjgyLjI1MyAzMzMuOTU2IDY4My42MzUgMzM2LjQyMiA2ODQuMjg4IDMzOS4xMkM2ODQuNTkxIDM0MC4yODMgNjg0LjczNiAzNDEuNDgyIDY4NC43MiAzNDIuNjg0QzY4NC43MzggMzQzLjIyNiA2ODQuNzAyIDM0My43NjkgNjg0LjYxMiAzNDQuMzA0QzY4NC40MTcgMzQ4LjQ1MiA2ODIuNjg1IDM1Mi4zOCA2NzkuNzUyIDM1NS4zMkM2NzYuODI5IDM1OC4yNjQgNjcyLjg4MyAzNTkuOTY2IDY2OC43MzYgMzYwLjA3Mkg2NjcuODcyTDY4OC4wMTQgMzc5LjkwMVpNNjM0Ljc3IDM1My4xNkw2NDcuNzMgMzY2LjEyVjM4MC40ODRINjM0Ljc3VjM1My4xNlpNNjcwLjg1MyAzNDUuODdDNjcxLjQxNiAzNDUuMDg4IDY3MS42NzcgMzQ0LjEyOSA2NzEuNTg3IDM0My4xN0M2NzEuNTY3IDM0Mi42OTQgNjcxLjQ4NyAzNDIuMjIyIDY3MS4zNSAzNDEuNzY2QzY3MS4yOTkgMzQxLjU2NSA2NzEuMjM4IDM0MS4zNjcgNjcxLjE2NiAzNDEuMTcySDY0OC40ODZMNjU0LjY0MiAzNDcuMzI4SDY2Ny4wNjJDNjY3Ljc2NyAzNDcuMzkzIDY2OC40NzggMzQ3LjI5IDY2OS4xMzcgMzQ3LjAzQzY2OS43OTUgMzQ2Ljc2OSA2NzAuMzgzIDM0Ni4zNTcgNjcwLjg1MyAzNDUuODI3VjM0NS44N1oiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTcxMS41NTggMzI3LjQxM1YzNDYuODUzTDY5OC41OTggMzMzLjg5M1YzMjcuNDEzSDcxMS41NThaTTY5OC41OTggMzM5LjcyNUw3MTEuNTU4IDM1Mi42ODVWMzc5LjY4NUg2OTguNTk4VjMzOS43MjVaIiBmaWxsPSIjRTZFOUVFIi8+CiAgICAgICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik03NjQuOTEgMzM5LjQwMUM3NjUuMjEzIDM0MC41NjQgNzY1LjM1OCAzNDEuNzYzIDc2NS4zNDIgMzQyLjk2NUM3NjUuMzc2IDM0Ni4zNzcgNzY0LjIzMiAzNDkuNjk1IDc2Mi4xMDIgMzUyLjM2MUM3NjEuNzM2IDM1Mi44MTkgNzYxLjMzOSAzNTMuMjUyIDc2MC45MTQgMzUzLjY1N0M3NTkuNTA2IDM1NS4wOTMgNzU3LjgyNiAzNTYuMjM0IDc1NS45NzEgMzU3LjAxM0M3NTQuMTE3IDM1Ny43OTIgNzUyLjEyNSAzNTguMTkzIDc1MC4xMTQgMzU4LjE5M0g3MzMuOTE0TDcyMi41MiAzNDYuNzQ1VjMyNy42MjlINzUwLjE2OEM3NTMuNTgxIDMyNy42NDggNzU2Ljg5IDMyOC44MDYgNzU5LjU3IDMzMC45MTlDNzYyLjI1IDMzMy4wMzIgNzY0LjE0OSAzMzUuOTc5IDc2NC45NjQgMzM5LjI5M0w3NjQuOTEgMzM5LjQwMVpNNzIyLjUyIDM1Mi40NjlMNzM1LjQ4IDM2NS40MjlWMzc5LjU3N0g3MjIuNTJWMzUyLjQ2OVpNNzUyLjExMiAzNDIuODU3Qzc1Mi4xMTcgMzQyLjUzIDc1Mi4wODEgMzQyLjIwMyA3NTIuMDA0IDM0MS44ODVDNzUxLjc4MiAzNDEuMTE0IDc1MS4zNzQgMzQwLjQwOSA3NTAuODE2IDMzOS44MzNDNzUwLjQwOCAzMzkuNDE3IDc0OS45MjEgMzM5LjA4OCA3NDkuMzgyIDMzOC44NjVDNzQ4Ljg0NCAzMzguNjQyIDc0OC4yNjYgMzM4LjUzMSA3NDcuNjg0IDMzOC41MzdINzM1LjQ4VjM0MC4yNjVMNzQyLjYwOCAzNDcuMzkzSDc0Ny42ODRDNzQ4LjI2NiAzNDcuMzk5IDc0OC44NDQgMzQ3LjI4OCA3NDkuMzgyIDM0Ny4wNjVDNzQ5LjkyMSAzNDYuODQyIDc1MC40MDggMzQ2LjUxMyA3NTAuODE2IDM0Ni4wOTdMNzUxLjE0IDM0NS43NzNDNzUxLjcyOSAzNDQuOTE0IDc1Mi4wNDggMzQzLjg5OCA3NTIuMDU4IDM0Mi44NTdINzUyLjExMloiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTgyOC40MTQgMzI3LjQxM1YzNDAuMzczSDgwOC43NThWMzU5LjY0TDc5NS43OTggMzQ2LjY4VjM0MC40MTZINzc2LjE0MlYzMjcuNDU2TDgyOC40MTQgMzI3LjQxM1pNNzk1Ljc5OCAzNTIuNTc3TDgwOC43NTggMzY1LjUzN1YzNzkuNjg1SDc5NS43OThWMzUyLjU3N1oiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTUxNS45MzggNDE3LjU2TDUyNS4yNDcgNDMyLjk3Mkw1MDcuMDE3IDQ2Mi45NTNINDg4LjMxMUw1MTUuOTM4IDQxNy41NlpNNTY4LjA4IDQ2My4wMzlINTQ5LjM5Nkw1NDUuNTQgNDU2LjY1Nkw1MTguOTUxIDQxMi41Nkw1MjguMjUgMzk3LjI0Nkw1NjguMDggNDYzLjAzOVoiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTYxNC41MiA0NDMuODhWNDYyLjc1OUg2MDMuMjM0VjQ1OS43NTZDNTk5LjAxNSA0NjIuMjE4IDU5NC4xMTcgNDYzLjI2IDU4OS4yNjEgNDYyLjczQzU4NC40MDYgNDYyLjE5OSA1NzkuODQ5IDQ2MC4xMjQgNTc2LjI2MSA0NTYuODA5QzU3Mi42NzMgNDUzLjQ5NSA1NzAuMjQ0IDQ0OS4xMTYgNTY5LjMzMSA0NDQuMzE3QzU2OC40MTggNDM5LjUxOSA1NjkuMDcgNDM0LjU1NCA1NzEuMTkgNDMwLjE1M0w1NzEuNzUyIDQyOS4wNzNMNTgwLjQ4OSA0MzcuODExTDU4MC4zOTIgNDM4LjI3NUM1ODAuMzIgNDM4LjgzNyA1ODAuMjkyIDQzOS40MDQgNTgwLjMwNiA0MzkuOTcxQzU4MC4zMjYgNDQzLjAxOCA1ODEuNTQ5IDQ0NS45MzMgNTgzLjcxIDQ0OC4wODJDNTg1Ljg3MSA0NTAuMjMgNTg4Ljc5MyA0NTEuNDM3IDU5MS44NCA0NTEuNDRDNTk0LjE1IDQ1MS40NjMgNTk2LjQxMiA0NTAuNzc3IDU5OC4zMiA0NDkuNDc1TDU5NC4yMDUgNDQzLjg4SDYxNC41MlpNNTgxLjk5IDQzNC4xNkw1NzMuOTEyIDQyNi4wNzFMNTc0LjQ3NCA0MjUuNDEyQzU3Ni41ODUgNDIyLjg4IDU3OS4yMjcgNDIwLjg0NCA1ODIuMjE0IDQxOS40NDhDNTg1LjIgNDE4LjA1MiA1ODguNDU3IDQxNy4zMyA1OTEuNzU0IDQxNy4zMzRDNTk2LjM4MSA0MTcuMzQ5IDYwMC44OTcgNDE4Ljc1NiA2MDQuNzE0IDQyMS4zNzNDNjA5LjQ3MSA0MjQuNjEzIDYxMi44MDEgNDI5LjU1OSA2MTQuMDEyIDQzNS4xODZMNjE0LjI5MyA0MzYuMzJINjAyLjY0TDYwMi40NTYgNDM1Ljc1OUM2MDEuOTA0IDQzNC4zOCA2MDEuMDczIDQzMy4xMyA2MDAuMDE2IDQzMi4wODdDNTk3Ljg0NSA0MjkuOTIyIDU5NC45MDUgNDI4LjcwNyA1OTEuODQgNDI4LjcwN0M1ODguNzc1IDQyOC43MDcgNTg1LjgzNSA0MjkuOTIyIDU4My42NjQgNDMyLjA4N0M1ODMuMjgxIDQzMi41MDYgNTgyLjkyIDQzMi45NDYgNTgyLjU4NCA0MzMuNDA0TDU4MS45OSA0MzQuMTZaIiBmaWxsPSIjRTZFOUVFIi8+CiAgICAgICAgICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik02MzcuNTI0IDQ0NS43NTlMNjIzLjgwOCA0MzJWNDE3LjM3N0g2NjEuNzdWNDI4LjY1Mkg2MzYuMzA0TDY0Mi4yMjIgNDM0LjU3SDY2MS44NTZWNDQ1Ljg0Nkw2MzcuNTI0IDQ0NS43NTlaTTY2MS44NTYgNDUxLjY3OFY0NjIuOTUzSDYyMy44OTRWNDM3LjIwNkw2MzUuMTggNDQ4LjQ4MVY0NTEuNzIxTDY2MS44NTYgNDUxLjY3OFoiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTcxMy4xNjcgNDE2LjE1NlY0NjIuOTUzSDcwMi41NTFMNzAyLjA3NiA0NjIuNDc4TDY4OS42NzcgNDUwLjA3OUw2ODIuNDQxIDQ0Mi44NDNMNjcxLjE2NiA0MzEuNTY4VjQxNy4zNzdINjcyLjk0OEw2NzMuMjI5IDQxNy42NThMNzAxLjg5MiA0NDYuMzIxVjQyNy40MzJMNzAyLjE3MyA0MjcuMTUxTDcxMy4xNjcgNDE2LjE1NlpNNjcxLjI1MiA0MzYuODI4TDY4Mi41NiA0NDguMTAzVjQ2Mi45NTNINjcxLjI1MlY0MzYuODI4WiIgZmlsbD0iI0U2RTlFRSIvPgogICAgICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPSJNNzU3LjIzMSA0NDMuODhINzY5LjE2NUw3NjguODg0IDQ0NC45NkM3NjguMTI4IDQ0OC4zMzQgNzY2LjY1NSA0NTEuNTA1IDc2NC41NjQgNDU0LjI1OUM3NjIuNDQyIDQ1Ni45MzUgNzU5Ljc4NiA0NTkuMTQyIDc1Ni43NjcgNDYwLjczOUM3NTYuMjI0IDQ2MS4wMjggNzU1LjY2MSA0NjEuMjc3IDc1NS4wODIgNDYxLjQ4NEM3NTIuMTY3IDQ2Mi43MTggNzQ5LjAzNSA0NjMuMzU3IDc0NS44NyA0NjMuMzYzQzc0Mi43ODIgNDYzLjM3MyA3MzkuNzIzIDQ2Mi43NzIgNzM2Ljg2OSA0NjEuNTk2QzczNC4wMTQgNDYwLjQxOSA3MzEuNDIxIDQ1OC42ODkgNzI5LjIzNyA0NTYuNTA1QzcyNy4wNTQgNDU0LjMyMiA3MjUuMzI0IDQ1MS43MjkgNzI0LjE0NyA0NDguODc0QzcyMi45NyA0NDYuMDIgNzIyLjM3IDQ0Mi45NjEgNzIyLjM4IDQzOS44NzNDNzIyLjM5MyA0MzcuMjIgNzIyLjgzOCA0MzQuNTg2IDcyMy42OTcgNDMyLjA3Nkw3MjQuMTYyIDQzMC42NjFMNzMzLjg4MiA0NDAuNDM1VjQ0MC44MTNDNzM0LjA4IDQ0My42MTIgNzM1LjI4MiA0NDYuMjQ1IDczNy4yNjYgNDQ4LjIyOUM3MzkuMjUgNDUwLjIxMyA3NDEuODgzIDQ1MS40MTQgNzQ0LjY4MiA0NTEuNjEzSDc0Ni4zNjZDNzQ3LjU5NiA0NTEuNTIgNzQ4LjgwMyA0NTEuMjMyIDc0OS45NDEgNDUwLjc2Qzc1MC4zMTcgNDUwLjY0NCA3NTAuNjc5IDQ1MC40ODggNzUxLjAyMSA0NTAuMjk1Qzc1Mi4xNzEgNDQ5LjcxOCA3NTMuMjE4IDQ0OC45NTUgNzU0LjEyMSA0NDguMDM4Qzc1NS4yMjQgNDQ2Ljk0MiA3NTYuMDg5IDQ0NS42MjkgNzU2LjY1OSA0NDQuMTgyTDc1Ny4yMzEgNDQzLjg4Wk03MzQuNjgxIDQzNS41MUw3MjYuMTI3IDQyNi45NTZMNzI2LjU5MiA0MjYuMzA4QzcyOC43NzYgNDIzLjIwMiA3MzEuNjc1IDQyMC42NjYgNzM1LjA0NiA0MTguOTE2QzczOC40MTYgNDE3LjE2NiA3NDIuMTU4IDQxNi4yNTMgNzQ1Ljk1NiA0MTYuMjU0Qzc1MS4zMzEgNDE2LjI2MiA3NTYuNTQgNDE4LjExOSA3NjAuNzA5IDQyMS41MTNDNzY0LjgzMSA0MjQuNzc2IDc2Ny43MTYgNDI5LjM0OCA3NjguODg0IDQzNC40NzNMNzY5LjE2NSA0MzUuNTUzSDc1Ny4yMzFMNzU3LjAzNyA0MzQuOTkyQzc1Ni40NjcgNDMzLjU0NyA3NTUuNjA2IDQzMi4yMzUgNzU0LjUxIDQzMS4xMzZDNzUzLjE2NyA0MjkuNzk4IDc1MS41MjcgNDI4Ljc5OCA3NDkuNzI0IDQyOC4yMTdDNzQ3LjkyIDQyNy42MzUgNzQ2LjAwNCA0MjcuNDkgNzQ0LjEzMyA0MjcuNzkzQzc0Mi4yNjMgNDI4LjA5NSA3NDAuNDkgNDI4LjgzNyA3MzguOTYyIDQyOS45NTdDNzM3LjQzMyA0MzEuMDc3IDczNi4xOTIgNDMyLjU0MyA3MzUuMzQgNDM0LjIzNkw3MzQuNjgxIDQzNS41MVoiIGZpbGw9IiNFNkU5RUUiLz4KICAgICAgICAgICAgICAgICAgICAgICAgPHBhdGggZD0iTTgzMS4zNjIgNDE3LjM3N0w4MDYuMjc0IDQ0Mi40NjVWNDUzLjZMODA0LjY3NiA0NTIuMDk5TDc5NC45NTYgNDQyLjM3OUw3NjkuODY3IDQxNy4yOTFINzg1Ljg0TDc4Ni4xMjEgNDE3LjU3MUw4MDAuNjkgNDMyLjE0MUw4MTUuNTQgNDE3LjI5MUw4MzEuMzYyIDQxNy4zNzdaTTc5NS4wOTYgNDQ3LjYxN0w4MDYuMzcxIDQ1OC44OTJWNDYyLjkzMUg3OTUuMDk2VjQ0Ny42MTdaIiBmaWxsPSIjRTZFOUVFIi8+CiAgICAgICAgICAgICAgICAgICAgPC9zdmc+"
                  />
                </div>
                <div className={styles.orbCross} />
              </div>
              <div className={styles.heroAsideBottom}>
                <span>ПРИНЦИП</span>
                <strong>Сложное IT. По-человечески. Для бизнеса.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <div>
                <h2>Карта handbook</h2>
              </div>
            </div>
            <div className={styles.cardsGrid}>
              {sections.map((section) => (
                <Link
                  className={`${styles.sectionCard} ${styles[section.tone]}`}
                  to={section.to}
                  key={section.number}
                >
                  <div className={styles.cardTop}>
                    <span>
                      {section.number} <i>/</i> 05
                    </span>
                    <Arrow />
                  </div>
                  <div className={styles.cardBody}>
                    <h3>{section.title}</h3>
                    <p>{section.description}</p>
                  </div>
                  <div className={styles.cardBottom}>
                    {section.count}
                    <span>ОТКРЫТЬ РАЗДЕЛ</span>
                  </div>
                </Link>
              ))}
              <Link className={`${styles.sectionCard} ${styles.overviewCard}`} to="/docs">
                <div className={styles.cardTop}>
                  <span>
                    00 <i>/</i> 05
                  </span>
                  <Arrow />
                </div>
                <div className={styles.cardBody}>
                  <h3>С чего начать</h3>
                  <p>Краткий обзор компании, сервисов и маршрутов по документации.</p>
                </div>
                <div className={styles.cardBottom}>
                  ОБЗОР HANDBOOK<span>НАЧАТЬ ЧТЕНИЕ</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.principlesSection}>
          <div className="container">
            <div className={styles.principlesLayout}>
              <div className={styles.principlesIntro}>
                <div className={styles.kicker}>РАБОЧАЯ ФИЛОСОФИЯ</div>
                <h2>То что позволяет создавать совместно</h2>
                <p>
                  Handbook фиксирует договорённости, которые помогают команде принимать
                  последовательные решения и не изобретать процесс заново в каждом проекте.
                </p>
              </div>
              <div className={styles.principlesList}>
                {principles.map(([title, description], index) => (
                  <div className={styles.principle} key={title}>
                    <span className={styles.principleNumber}>0{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <span className={styles.principleMark}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          d="M10 1.5A.75.75 0 0 0 10 3h1.94L6.97 7.97a.75.75 0 0 0 1.06 1.06L13 4.06V6a.75.75 0 0 0 1.5 0V2.25a.75.75 0 0 0-.75-.75zM7.5 3.25a.75.75 0 0 0-.75-.75H4.5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9.25a.75.75 0 0 0-1.5 0v2.25a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4h2.25a.75.75 0 0 0 .75-.75"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bottomCta}>
          <div className="container">
            <div className={styles.ctaPanel}>
              <div>
                <div className={styles.kicker}>ЕСТЬ ВОПРОС ИЛИ ПРЕДЛОЖЕНИЕ?</div>
                <h2>Ждём твоих предложений</h2>
                <p>
                  Нашли неточность или хотите предложить улучшение?
                  <br />
                  Напишите нам — правила должны соответствовать реальной работе.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a className={styles.primaryButton} href="mailto:company@thescript.agency">
                  Связаться с командой <Arrow />
                </a>
                <Link className={styles.textButton} to="/docs/docflow/overview">
                  Документооборот{' '}
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M10 1.5A.75.75 0 0 0 10 3h1.94L6.97 7.97a.75.75 0 0 0 1.06 1.06L13 4.06V6a.75.75 0 0 0 1.5 0V2.25a.75.75 0 0 0-.75-.75zM7.5 3.25a.75.75 0 0 0-.75-.75H4.5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9.25a.75.75 0 0 0-1.5 0v2.25a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4h2.25a.75.75 0 0 0 .75-.75"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
