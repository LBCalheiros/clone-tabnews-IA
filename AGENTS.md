# Projeto

Este repositório se propõe a desenvolver e integrar uma plataforma inspirada no TabNews, utilizando inteligência artificial. A intenção é servir como base para evoluir essa plataforma; não se deve presumir que funcionalidades específicas do TabNews ou recursos de IA já estejam implementados.

# Tecnologias e convenções

- Aplicação web em Next.js e React, usando JavaScript.
- Usar o App Router do Next.js; as rotas e o layout raiz pertencem à pasta `app/`.
- O documento raiz declara o idioma `pt-BR` e importa `app/globals.css`.
- Manter os estilos globais em `app/globals.css`; evitar estilos inline para regras compartilhadas.
- Preservar uma interface simples e acessível enquanto o produto evolui.
- Manter as versões de dependências e o `package-lock.json` sincronizados.
- Não adicionar dependências ou funcionalidades além do necessário para a tarefa solicitada.
- Usar ESLint com a configuração Flat Config em `eslint.config.mjs` e as regras `core-web-vitals` do Next.js.
- Usar Prettier para formatar; manter as opções em `.prettierrc.json` e as exclusões em `.prettierignore`.
- Usar o alias `@/*` configurado em `jsconfig.json` quando facilitar imports internos.
- Organizar testes com Vitest separando testes unitários em `tests/unit/` e testes de integração/smoke em `tests/` ou `tests/integration/` (que sobem o servidor Next.js via `tests/global-setup.js`).
- Toda rota precisa de um teste E2E que acesse o banco de dados de verdade (sem mocks de banco).
- Executar `npm run format:check`, `npm run lint` e `npm test` para verificar formatação, lint e testes. Usar `npm run format` para formatar e `npm run lint:fix` somente quando a tarefa incluir correções automáticas de lint.

# Comandos disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versão de produção.
- `npm start`: inicia a versão de produção já compilada.
- `npm test`: gera a build de produção e executa toda a suíte do Vitest.
- `npm run test:unit`: executa apenas os testes unitários (sem subir o servidor).
- `npm run test:integration`: gera a build de produção e executa apenas os testes de integração/smoke.
- `npm run lint`: verifica o código com ESLint.
- `npm run lint:fix`: aplica correções automáticas do ESLint.
- `npm run format`: formata os arquivos aceitos pelo Prettier.
- `npm run format:check`: verifica se os arquivos estão formatados.
