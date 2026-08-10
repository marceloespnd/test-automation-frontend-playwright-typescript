# Automação Frontend — Playwright + TypeScript

Conversão do projeto original em Java, Selenium, Cucumber e JUnit para Playwright Test com TypeScript.

## Cobertura

- Login com credenciais válidas.
- Login com credenciais inválidas.
- Cadastro completo de funcionário.
- Cadastro de funcionário com upload de foto.
- Evidências automáticas em falhas: screenshot, vídeo e trace.
- Relatórios HTML do Playwright e Allure.
- Execução por tags: `@smoke`, `@functional` e `@regression`.

## Estrutura

```text
src/
├── config/
│   └── environment.ts
├── fixtures/
│   └── auth.fixture.ts
├── models/
│   └── employee.ts
├── pages/
│   ├── base.page.ts
│   ├── employee.page.ts
│   └── login.page.ts
└── utils/
    └── data-generator.ts
tests/
├── employee.spec.ts
└── login.spec.ts
test-data/images/
└── photoEmployee.jpg
```

## Pré-requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.

## Instalação

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

## Execução

```bash
npm test
npm run test:headed
npm run test:ui
npm run test:smoke
npm run test:functional
npm run test:regression
```

## Relatório HTML

```bash
npm run report
```

## Allure

```bash
npm run allure:generate
npm run allure:open
```

## Configuração

As configurações ficam no `.env`:

```env
BASE_URL=https://opensource-demo.orangehrmlive.com
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
HEADLESS=true
```

## Melhorias aplicadas na conversão

- Remoção de esperas implícitas e waits manuais; Playwright usa auto-wait.
- Seletores priorizando roles, labels e placeholders.
- Autenticação isolada em fixture, sem interferir nos testes da tela de login.
- Dados de funcionário e username gerados dinamicamente para evitar colisões.
- Separação correta entre credenciais válidas e inválidas.
- Execução paralela e pipeline GitHub Actions.
