import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise (resposta => rl.question(pergunta,resposta))

const Calculo = (num1, num2, operacao) => {
    let res
    switch(operacao){
        case 'soma':          res = num1 + num2;   break
        case 'subtracao':     res = num1 - num2;   break
        case 'multiplicacao': res = num1 * num2;   break
        case 'divisao':       res = num2 !== 0 ? num1 / num2: 'Error';   break
        default: res = 'Erro: operação não definida.'
        return
    }
    return res
}

async function main() {
    const num1 = Number(await perguntar('Digite o primeiro numero: '))
    const operacao = String(await perguntar('Digite a operação ex: soma | subtracao: '))
    const num2 = Number(await perguntar('Digite o segundo numero: '))
    if (isNaN(num1) || isNaN(num2)){ console.log('Error not a number') }
    else{ console.log(`Resolução: ${Calculo(num1, num2, operacao)}`)   }
    rl.close()
}
main()