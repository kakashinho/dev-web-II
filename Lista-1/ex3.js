import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise (resposta => rl.question(pergunta,resposta))

async function mediaFinal(){
    const atividade = await perguntar('Digite a nota da atividade prática em laboratório: ')
    const prova = await perguntar('Digite a nota da prova do semestre: ')
    const trabalho = await perguntar('Digite a nota do trabalho teórico: ')
    if (isNaN(atividade) || isNaN(prova) || isNaN(trabalho)){console.log('Error not a number')}
    else{
        const mediaP = (2*atividade + 5*prova + 3*trabalho)/10
        let classificacao = ''
        switch (true){
            case (mediaP > 9): classificacao = 'A'; break
            case (mediaP > 8): classificacao = 'B'; break
            case (mediaP > 7): classificacao = 'C'; break
            case (mediaP > 6): classificacao = 'D'; break
            case (mediaP > 5): classificacao = 'E'; break
            default:           classificacao = 'F'
        }
        console.log(`Você tirou: ${classificacao}, sua média ponderada: ${mediaP}`)
    }
    rl.close()
}
mediaFinal()