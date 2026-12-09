# clone-tabnews-IA

Desenvolvimento e integração de uma plataforma inspirada no TabNews, conduzida com inteligência artificial no contexto do [curso.dev/IA](https://curso.dev).

## Pré-requisitos

- Node.js 24+
- npm

## Como executar localmente

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Comandos disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia o servidor de produção já compilado.
- `npm test`: gera a build de produção e executa toda a suíte do Vitest.
- `npm run test:unit`: executa apenas testes unitários (`tests/unit/`), sem subir o servidor.
- `npm run test:integration`: gera a build de produção e executa testes de integração/smoke (`tests/` e `tests/integration/`).
- `npm run lint`: verifica o código com ESLint.
- `npm run lint:fix`: aplica correções automáticas do ESLint.
- `npm run format`: formata os arquivos suportados pelo Prettier.
- `npm run format:check`: verifica se os arquivos estão formatados.

## Estrutura atual

- `app/`: rotas, layout raiz e estilos globais do Next.js (App Router).
- `tests/`: configuração de servidor para testes (`global-setup.js`) e testes automatizados com Vitest.
- `.github/workflows/`: verificações automáticas de qualidade (Prettier, ESLint e Vitest) em pull requests.
- `AGENTS.md`: convenções e instruções do projeto para desenvolvimento assistido por IA.
