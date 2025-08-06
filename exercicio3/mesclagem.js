const dadosPessoais = { nome: "Lucas", idade: 30 };
const endereco = { cidade: "São Paulo", estado: "SP" };

const dados = { ...dadosPessoais, ...endereco };
console.log(dados);