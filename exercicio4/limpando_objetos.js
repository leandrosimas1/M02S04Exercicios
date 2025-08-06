const dados = {
  nome: "João",
  idade: null,
  cidade: "São Paulo",
  email: undefined
};

for (const chave in dados) {
  if (dados[chave] === null) {
    delete dados[chave];
  }
}

console.log(dados);