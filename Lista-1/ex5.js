import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise (resposta => rl.question(pergunta,resposta))

async function hoteleira() {
    const sal_minimo = Number(await perguntar('Qual o valor do salário mínimo? '))
    const codigo = Number(await perguntar('Digite o código do funcionário: '))
    const horas_mes = Number(await perguntar('Digite numero de horas trabalhadas no mês: '))
    const turno = await perguntar('Qual turno M-Matutino | V-Vespertino | N-Noturno ? ')
    const categoria = await perguntar('Atribuição G-Gerente | F-funcionário ? ')

    let percentual = 0
    switch(categoria){
        case 'G': switch (turno){
            case 'N': percentual = 0.05; break
            case 'M':
            case 'V': percentual = 0.04; break
            default:  console.log('Turno inválido')
            return
        }; break
        case 'F': switch (turno){
            case 'N': percentual = 0.03; break
            case 'M':
            case 'V': percentual = 0.02; break
            default:  console.log('Turno Inválido')
            return
        }; break
        default: console.log('Categoria inválida')
        return
    }

    //calculo da hora trabalhada:
    const valor_hora = sal_minimo * percentual 
    const sal_inicial = valor_hora * horas_mes

    let aux_alimentacao = 0
    if (sal_inicial <= 800){ aux_alimentacao = sal_inicial * 0.25}
    else if (sal_inicial <= 1200){ aux_alimentacao = sal_inicial * 0.20}
    else { aux_alimentacao = sal_inicial * 0.15}

    const sal_final = sal_inicial + aux_alimentacao
    console.log('\n--- FOLHA DE PAGAMENTO ---')
    console.log(`Código do funcionário: ${codigo}`)
    console.log(`Horas trabalhadas: ${horas_mes}`)
    console.log(`Valor da hora trabalhada: R$ ${valor_hora.toFixed(2)}`)
    console.log(`Salário inicial: R$ ${sal_inicial.toFixed(2)}`)
    console.log(`Auxílio alimentação: R$ ${aux_alimentacao.toFixed(2)}`)
    console.log(`Salário final: R$ ${sal_final.toFixed(2)}`)
    rl.close()
}
hoteleira()