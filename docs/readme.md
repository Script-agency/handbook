# Script Agency — Handbook

[![Website](https://img.shields.io/badge/Website-thescript.agency-black?style=flat-square)](https://thescript.agency)
[![GitHub](https://img.shields.io/badge/GitHub-Script--agency-181717?style=flat-square&logo=github)](https://github.com/Script-agency)
[![VK](https://img.shields.io/badge/VK-thescript__agency-0077FF?style=flat-square&logo=vk)](https://vk.ru/thescript_agency)
[![Work Format](https://img.shields.io/badge/Format-Remote--first%20%7C%20Result--driven-2ea44f?style=flat-square)](processes/development.md)

Добро пожаловать в публичную базу знаний (**Handbook**) компании **Script Agency** (ИП Кузнецов Данила Алексеевич).

Здесь собраны наши инженерные стандарты, архитектурные принципы, правила работы команд, политики безопасности, лицензии и порядок документооборота. Этот репозиторий — единый источник правды о том, как устроена разработка и сотрудничество внутри нашей экосистемы.

---

## О нас

**Script Agency** — инженерная команда и распределённая платформа разработки, построенная по принципу внутренней биржи специалистов и безофисной культуры:

- **Работа на результат, а не на часы:** у нас нет офиса, трекеров времени и обязательного графика «с 9 до 18». Есть понятный спринт, согласованный объём задач и дедлайн.
- **Инженерная дисциплина:** Clean Architecture, DDD, модульный монолит, строгий code style, обязательное ревью и 70%+ тестового покрытия на критических узлах.
- **Прозрачный рост:** единая система грейдов (`int` → `jun` → `jun+` → `mid` → `mid+` → `sen`), собственные внутренние сервисы для практики и понятный путь к коммерческим проектам.

---

## С чего начать

- **Хотите присоединиться к команде?** Заполните профиль на [resume.thescript.agency](https://resume.thescript.agency) и изучите [Процесс найма и онбординга](processes/hiring-and-onboarding.md).
- **Уже в команде и начинаете первую задачу?** Ознакомьтесь с [Кодексом поведения](code-of-conduct.md), [Правилами работы с Git](contributing.md), [Стандартами кода](engineering/code-style.md) и [Положением об использовании AI](policies/ai-usage.md).
- **Нужно отправить официальное заявление (ПД, приоритет на проект)?** Перейдите в раздел [Документооборот и шаблоны](docflow/overview.md).
- **Нашли уязвимость?** Не создавайте публичный issue — следуйте инструкции в `Политике безопасности`.

---

## Навигация по документам

### 0. Базовые документы репозитория
| Документ | Описание |
|---|---|
| [code-of-conduct.md](code-of-conduct.md) | Кодекс поведения, ценности команды и правила профессиональной коммуникации |
| [contributing.md](contributing.md) | Единый процесс работы с Git, GitFlow, Conventional Commits, Pull Request и ревью |
| [security.md](security.md) | Политика ответственного раскрытия уязвимостей и сроки реакции |

### 1. Лицензии (`licenses/`)
| Документ | Описание |
|---|---|
| [licenses/proprietary.md](licenses/proprietary.md) | Закрытая проприетарная лицензия для внутренних и клиентских коммерческих проектов |
| [licenses/proprietary-source-available.md](licenses/proprietary-sa.md) | Проприетарная лицензия в режиме source-available (только для ознакомления) |
| [licenses/mit-attribution.md](licenses/mit-attribution.md) | Публичная лицензия на базе MIT с обязательным указанием авторства Script Agency |

### 2. Инженерные стандарты (`engineering/`)
| Документ | Описание |
|---|---|
| [engineering/code-style.md](engineering/code-style.md) | Стандарты кодирования, именования, DTO, контроллеров и форматирования |
| [engineering/architecture.md](engineering/architecture.md) | Clean Architecture, DDD/CQRS, слоистый модульный монолит, микросервисы, SPA/микрофронтенды/PWA |
| [engineering/documentation.md](engineering/documentation.md) | Стандарты документирования кода (PHPDoc/TSDoc), OpenAPI/Swagger, ADR и структура README |
| [engineering/testing.md](engineering/testing.md) | Уровни тестирования, инструменты и требование 70%+ покрытия критических узлов |
| [engineering/ci-cd-and-tech-debt.md](engineering/ci-cd-and-tech-debt.md) | CI/CD на GitHub Actions, Docker-среды, требования к поддерживаемости и учёт техдолга |

### 3. Процессы и команды (`processes/`)
| Документ | Описание |
|---|---|
| [processes/development.md](processes/development.md) | Работа с Passport, Taskflow и GitHub Issues, ритм спринтов, иерархия, форматы занятости и безофисная культура |
| [processes/hiring-and-onboarding.md](processes/hiring-and-onboarding.md) | Взаимодействие с `resume`, первичные собеседования, онбординг и суть рамочных договоров |
| [processes/services-registry.md](processes/services-registry.md) | Реестр внутренних сервисов экосистемы, их назначение, статусы и ответственные |
| [processes/offboarding.md](processes/offboarding.md) | Порядок выхода из проекта, передача дел, отзыв доступов и очистка личных устройств |

### 4. Политики и безопасность (`policies/`)
| Документ | Описание |
|---|---|
| [policies/privacy-and-confidentiality.md](policies/privacy-and-confidentiality.md) | Положение о конфиденциальности (NDA) и базовые принципы обработки ПД (152-ФЗ) |
| [policies/ai-usage.md](policies/ai-usage.md) | Положение об использовании нейросетей при разработке: запрещённые данные и правила проверки |
| [policies/byod.md](policies/byod.md) | Требования безопасности при использовании личных устройств (BYOD) |
| [policies/information-security.md](policies/information-security.md) | Публичная редакция политики информационной безопасности экосистемы |

### 5. Документооборот и шаблоны (`docflow/`)
| Документ | Описание |
|---|---|
| [docflow/overview.md](docflow/overview.md) | Форматы документооборота: бумага + м.п., Email + Госключ/УНЭП, ЭДО (Контур.Диадок и др.) |
| [docflow/templates/pd-deletion-request.md](docflow/templates/pd-deletion-request.md) | Шаблон заявления об отзыве согласия и удалении персональных данных |
| [docflow/templates/pd-access-request.md](docflow/templates/pd-access-request.md) | Шаблон заявления о предоставлении сведений об обрабатываемых ПД |
| [docflow/templates/external-project-priority.md](docflow/templates/external-project-priority.md) | Шаблон заявления о приоритетном назначении на внешний коммерческий проект |

---

## Структура репозитория

```text
./docs/
├── readme.md
├── engineering/
│   ├── architecture.md
│   ├── code-style.md
│   ├── ci-cd-and-tech-debt.md
│   ├── documentation.md
│   └── testing.md
├── processes/
│   ├── development.md
│   ├── hiring-and-onboarding.md
│   ├── offboarding.md
│   └── services-registry.md
├── policies/
│   ├── ai-usage.md
│   ├── byod.md
│   ├── information-security.md
│   └── privacy-and-confidentiality.md
├── licenses/
│   ├── mit-attribution.md
│   ├── proprietary-sa.md
│   └── proprietary.md
└── docflow/
    ├── overview.md
    └── templates/
        ├── external-project-priority.md
        ├── pd-access-request.md
        └── pd-deletion-request.md
```

---

## Экосистема и сервисы

- **Сайт компании:** [thescript.agency](https://thescript.agency)
- **Единый вход (SSO / OAuth2):** [passport.thescript.agency](https://passport.thescript.agency) · [Политика ПД](https://passport.thescript.agency/policy)
- **CRM и планировщик спринтов:** [taskflow.thescript.agency](https://taskflow.thescript.agency)
- **HR-сервис и кадровый резерв:** [resume.thescript.agency](https://resume.thescript.agency)
- **GitHub-организация:** [github.com/Script-agency](https://github.com/Script-agency)
- **Сообщество VK:** [vk.ru/thescript_agency](https://vk.ru/thescript_agency)

---

## Контакты

- **Официальная почта (документооборот, запросы по ПД, безопасность, партнёрство):** `company@thescript.agency`
- **Правообладатель / Оператор:** ИП Кузнецов Данила Алексеевич (бренд «Script Agency»)

> Документация поддерживается в актуальном состоянии через Pull Request. Если вы заметили устаревшее правило или неточность — создайте issue или предложите правку по правилам из [contributing.md](contributing.md).