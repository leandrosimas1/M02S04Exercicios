const produtos = [
    { nome: 'Notebook', estoque: 4 },
    { nome: 'Monitro', estoque: 0 },
    { nome: 'Teclado', estoque: 2 },
    { nome: 'Mouse', estoque: 0 }
]

const estoque = produtos.filter((produto) => produto.estoque > 0);

console.log(estoque);