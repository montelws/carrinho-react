# ShopReact – Carrinho de Compras

Aplicação interativa de uma loja virtual desenvolvida com React, Vite e Tailwind CSS.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS

## Funcionalidades

- Contador interativo utilizando useState.
- Listagem de produtos.
- Adição de produtos ao carrinho.
- Remoção de produtos.
- Cálculo automático do valor total.
- Feedback visual ao adicionar produtos.
- Formulário de checkout com validação.
- Mensagens de erro e sucesso.

## Conceitos aplicados

- Gerenciamento de estado com useState.
- Manipulação de eventos.
- Renderização dinâmica com map().
- Remoção de elementos com filter().
- Cálculo de valores com reduce().
- Imutabilidade do estado.
- Spread operator.

## Reflexão: Imutabilidade e Spread Operator

Não devemos modificar o estado diretamente porque o React precisa identificar as mudanças para atualizar a interface corretamente.

Quando utilizamos métodos como `carrinho.push(item)`, estamos modificando diretamente o array original, o que pode impedir que o React identifique a alteração corretamente.

O spread operator (`...`) permite criar um novo array contendo os elementos anteriores e o novo item, preservando a imutabilidade do estado.

Exemplo:

```javascript
setCart([...cart, product]);
```

Dessa forma, o React recebe uma nova referência do array e consegue identificar a atualização, realizando uma nova renderização do componente.

## Como executar o projeto

```bash
npm install
npm run dev
```

## Desenvolvedor

Matheus – Estudante de Engenharia de Computação.