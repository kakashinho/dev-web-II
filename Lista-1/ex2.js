import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise(resposta => rl.question(pergunta, resposta))

async function faixaEtaria() {
    const idade = await perguntar('Digite sua idade: ') 
    if( isNaN(idade)){ console.log('Error not a number')}
    else{
        let mensagem = ''
        switch(true){
            case (idade < 15): mensagem = 'Criança';    break
            case (idade < 30): mensagem = 'Jovem';      break
            case (idade < 60): mensagem = 'Adulto';     break
            default:           mensagem = 'Idoso';
        }
    console.log(`Sua faixa etária é ${mensagem}`) 
    }
    rl.close()  
}
faixaEtaria()