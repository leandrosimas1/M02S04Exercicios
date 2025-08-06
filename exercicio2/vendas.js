const vendas = [
  { produto: "Notebook", valor: 2500 },
  { produto: "Monitor", valor: 1200 },
  { produto: "Teclado", valor: 250 }
];

let totalVendas = 0;

const mensagem = vendas.forEach((valor) => {
    console.log(`O produto ${venda.produto} custou R$ ${venda.valor}`);
  totalVendas += venda.valor;
});

console.log(`O total de vendas foi de R$ ${totalVendas.toFixed(2)}`);