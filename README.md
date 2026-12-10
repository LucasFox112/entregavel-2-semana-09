# Entregável 2 - Semana 09

## Sobre o projeto

Este projeto foi feito com React, Vite e Tailwind CSS. A ideia é criar componentes que podem ser usados em diferentes partes da página.

## Componentes

- **Button:** botão com estilos diferentes usando a propriedade `variant` (`primary`, `danger` e `secondary`).
- **Badge:** etiqueta pequena com variações de cor.
- **Input:** campo de texto que recebe propriedades como `label`, `placeholder` e `type`.
- **Alert:** aviso com três tipos: `success`, `error` e `warning`.
- **Card:** cartão reaproveitado da atividade anterior e estilizado com classes do Tailwind.

## Como executar

1. Instale o Node.js.
2. Abra esta pasta no VS Code.
3. Abra o terminal dentro da pasta do projeto.
4. Execute `npm install`.
5. Execute `npm run dev`.
6. Abra no navegador o endereço que aparecer no terminal.

## Vantagens do Tailwind CSS

- Ajuda a estilizar os elementos diretamente no JSX.
- Tem classes prontas para cores, espaços, tamanhos e alinhamento.
- Facilita manter um padrão visual entre os componentes.

## Desvantagens do Tailwind CSS

- No começo, é necessário aprender o nome das classes.
- As linhas de `className` podem ficar grandes.
- É preciso configurar o Tailwind no projeto antes de usar.

## Configuração

O arquivo `tailwind.config.js` aponta para `index.html` e para os arquivos dentro da pasta `src`, para que o Tailwind encontre as classes utilizadas.
