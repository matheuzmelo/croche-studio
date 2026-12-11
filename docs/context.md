# Contexto do projeto

CrochetCute Studio é um app React 18 + Vite (JavaScript, sem backend) para criar
receitas de crochê em uma DSL própria e visualizá-las como diagramas SVG. As
receitas ficam no `localStorage`; a exportação é feita em JSON e PDF.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Lint

Não há lint configurado no projeto (sem ESLint/Prettier nos scripts nem na raiz).

## Testes

```bash
npm test
```

Usa o test runner nativo do Node (`node --test`) sobre os arquivos `*.test.js`.
Não há dependência de framework de teste.

## Build

```bash
npm run build
npm run preview
```
