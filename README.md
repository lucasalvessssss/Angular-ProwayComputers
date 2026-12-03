# ProwayComputers

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Funcionalidades

- Catálogo com preço, desconto e quantidade disponível.
- Busca de produtos pelo nome, sem diferenciar maiúsculas de minúsculas.
- Página de detalhes com seleção de quantidade limitada ao estoque.
- Carrinho com alteração de quantidades, remoção de itens e subtotal.
- Finalização simulada: exibe uma confirmação, limpa o carrinho e retorna ao catálogo.
- Layout responsivo para diferentes tamanhos de tela.

> Este projeto é uma demonstração de front-end: os produtos e o estoque são dados locais, e as compras não são enviadas a um servidor nem persistidas após recarregar a página.

## Tecnologias

- Angular 22
- TypeScript
- CSS
- Vitest para testes unitários

As fontes Poppins e Roboto, além dos ícones Font Awesome, são carregados de serviços externos.

## Requisitos

- Node.js e npm
- Navegador moderno

## Como executar

Clone o repositório e entre na pasta do projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd proway-computers
```

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm start
```

Abra [http://localhost:4200](http://localhost:4200). O servidor atualiza a aplicação quando os arquivos são alterados.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento. |
| `npm test` | Executa os testes unitários com Vitest. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run watch` | Recompila continuamente em modo de desenvolvimento. |

## Rotas principais

| Rota | Página |
| --- | --- |
| `/` ou `/produtos` | Catálogo de produtos |
| `/produtos/:id` | Detalhes de um produto |
| `/carrinho` | Carrinho de compras |

## Estrutura do projeto

```text
src/
├── app/
│   ├── cart/       # Carrinho e serviço de estado
│   ├── footer/     # Rodapé
│   ├── header/     # Cabeçalho, navegação e busca
│   └── products/   # Catálogo, detalhes e dados dos produtos
├── assets/         # Arquivos estáticos da aplicação
└── styles.css      # Estilos globais
public/
└── assets/         # Imagens dos produtos
```

Os dados do catálogo podem ser alterados em `src/app/products/produtos.ts`; as imagens correspondentes ficam em `public/assets/`.
