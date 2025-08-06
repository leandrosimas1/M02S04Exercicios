function filtrarLista(lista, propriedades, valores) {
    const resultado = lista.filter(obj  => 
        propriedades.every((propriedade, i) => obj[propriedade] === valores[i]));
        console.log(resultado);
        return resultado;
    }

    const lista = [
        {nome: "Maria", idade: 25, cidade: "Sao Paulo"},
        {nome: "Joao", idade: 30, cidade: "Rio de Janeiro"},
        {nome: "Pedro", idade: 35, cidade: "Sao Paulo"}
    ];

    filtrarLista(lista, ["cidade", "idade"], ["Sao Paulo", 25]);