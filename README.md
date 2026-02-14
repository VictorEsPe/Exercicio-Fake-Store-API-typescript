# Exercício DevQuest — API Fake Store

Projeto de exemplo do curso DevQuest que consome a Fake Store API e exibe produtos no console.

Descrição rápida

- Este repositório contém um pequeno script TypeScript que busca produtos em `https://fakestoreapi.com/products` e imprime algumas informações no console.

Arquivos principais

- `index.ts`: código TypeScript principal. Define o tipo `Product`, busca os produtos com `fetch` e os exibe.
- `tsconfig.json`: configuração do compilador TypeScript (gera saída em `./dist`).

Como funciona o código

- `getProducts()` — faz `fetch(apiLink)` e converte a resposta com `response.json()`; tipado como `Promise<Product[]>`.
- `showProducts()` — chama `getProducts()` e itera sobre o array para imprimir `id`, `title` e `price`. Tratamento de erro é feito com `try/catch`.

Como executar

1. Instale dependências (se houver):

```bash
npm install
```

2. Compile o TypeScript usando o `tsconfig.json`:

```bash
npx tsc
```

3. Execute o JavaScript gerado:

```bash
node ./dist/index.js
```

Observações e boas práticas

- O `tsconfig.json` já inclui `lib: ["ES2017","DOM"]` para tipagens de `Promise` e `fetch`.
- É recomendado validar a estrutura do JSON recebido (runtime) antes de fazer casts para `Product[]` em aplicações reais.
- Para testes, exporte funções e adicione testes unitários.

Licença

- Exemplo de exercício do curso DevQuest — sem licença específica.
