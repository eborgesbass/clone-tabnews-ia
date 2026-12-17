# AGENTS.md

## Visão geral

`clone-tabnews-ia` é um clone do [TabNews](https://tabnews.com.br) implementado para o [curso.dev](https://curso.dev), desenvolvido com o auxílio de agentes de IA.

## Stack

- Next.js (App Router)
- React
- TypeScript

## Scripts disponíveis (`package.json`)

- `npm run dev` — ambiente de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — servidor de produção
- `npm run lint` — análise de código com ESLint
- `npm run format` — formatação de arquivos com Prettier

## Regras de testes

- Toda rota precisa de um teste E2E que acessa o servidor e o banco de dados de verdade (sem mocks).

## Observação de segurança

O arquivo `opencode.json` contém uma API key em texto puro. Não commitar esse arquivo em repositório público nem expor a chave; prefira variáveis de ambiente e rotacione a chave caso ela tenha sido exposta.
