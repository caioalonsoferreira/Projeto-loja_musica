const executar = (dados) => {
    console.log("calculadora", dados)

    switch (dados.operacao) {
        case 'SUM':
            return Number(dados.valor1) + Number(dados.valor2)

        case 'SUB':
            return Number(dados.valor1) - Number(dados.valor2)

        case 'MUL':
            return Number(dados.valor1) * Number(dados.valor2)

        case 'DIV':
            if (dados.valor1 == '0' || dados.valor2 == '0') {
                dados.valor1 = null
                dados.valor2 = null
                dados.operacao = null
                return 0;
            } else {
                return Number(dados.valor1) / Number(dados.valor2)
            }
    }
}

module.exports = {executar}