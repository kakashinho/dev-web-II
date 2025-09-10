import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise (resposta => rl.question(pergunta,resposta))

async function transportadora() {
    const rastrio = await perguntar('Deseja rastreamento S-Sim ou N-Não?')
    const qtd = Number(await perguntar('Quantidade de peças transportadas: '))
    const regiao = Number(await perguntar('Qual região enviara suas peças  1-Sul | 2-Sudeste | 3-Centro-oeste: '))
    //Preço do litro do combustível Etanol (R$):
    const custoCombustivel = 4.19
    const distancia = Number(await perguntar('Digite a distância em km: '))

    const regioes = { 
        1: {'regiao': 'sul',           'valor': 1.00, 'desconto': 0.1 },
        2: {'regiao': 'sudeste',       'valor': 1.20, 'desconto': 0.12},
        3: {'regiao': 'centro-oeste',  'valor': 1.30, 'desconto': 0.13}
    }

    let total = 0
    let valor = 0
    let mensagem = Array()

    if (rastrio.toLowerCase() === 's' || rastrio.toLowerCase() === 'sim'){ total += 200; mensagem['rastreio'] = 'Taxa do rastreamento: 200,00'}

    if (isNaN(qtd) || isNaN(regiao) || isNaN(distancia)){ 
        console.log('Error a not number')
    }else{
        if (qtd <= 1000) {valor = qtd*regioes[regiao].valor}
        else {
            valor = 1000*regioes[regiao].valor
            valor += ((qtd-1000)
            *regioes[regiao].valor
            *(1 - regioes[regiao].desconto))
        }
        mensagem['peças'] = `Valor do frete peças: ${valor.toFixed(2)}`
        total += valor

        valor = distancia*custoCombustivel
        mensagem['combustivel'] = `Valor do frete por quilômetro: ${valor.toFixed(2)}`
        total += valor

        mensagem['total'] = `Total do frete: ${total.toFixed(2)}`
    }
    console.log(`------------------\n\n${mensagem['rastreio']}\n${mensagem['peças']}\n${mensagem['combustivel']}\n${mensagem['total']}`)
    rl.close()
}
transportadora()