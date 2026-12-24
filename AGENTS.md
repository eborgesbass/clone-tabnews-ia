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

## Fluxo de trabalho (GitHub Flow)

- Sempre parta da branch `main` atualizada (`git checkout main && git pull`) antes de criar uma nova branch de trabalho.
- Crie uma branch descritiva a partir da `main`, faça as alterações e abra um Pull Request.
- Após o merge do PR, apague a branch local e a remota (`git branch -d <branch>` e `git push origin --delete <branch>`).

## Observação de segurança

O arquivo `opencode.json` contém uma API key em texto puro. Não commitar esse arquivo em repositório público nem expor a chave; prefira variáveis de ambiente e rotacione a chave caso ela tenha sido exposta.
