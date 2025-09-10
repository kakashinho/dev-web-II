import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

//declarando função perguntar recebe (pergunta) como argumento e retorna o Promise que será resolvida com a resposta do usuário no terminal
const perguntar = (pergunta) => 
    new Promise(resposta => rl.question(pergunta, resposta))

async function calcularIMC(){
    const nome = await perguntar('Digite o nome: ')
    let altura = await perguntar('Digite a altura em cm: ')
    let peso = await perguntar('Digite o peso em kg: ')
    altura = parseFloat(altura)/100
    peso = parseFloat(peso)

    if(isNaN(altura) || isNaN(peso)){ console.log('Error not a Number') }
    else {
        const imc = peso / altura**2
        let classicacao = ''
        switch (true){
            case (imc < 16.0): classicacao = 'Baixo peso, muito grave'; break
            case (imc < 17.0): classicacao = 'Baixo peso, grave';       break
            case (imc < 18.5): classicacao = 'Baixo peso';              break
            case (imc < 25.0): classicacao = 'Peso normal';             break
            case (imc < 30.0): classicacao = 'Sobrepeso';               break
            case (imc < 35.0): classicacao = 'Obesidade grau I';        break
            case (imc < 40.0): classicacao = 'Obesidade grau II';       break
            default:           classicacao = 'Obesidade grau III'
        }
        console.log(`${nome} possui índice de massa corportal igual a ${peso.toFixed(2)}, sendo classificado como: ${classicacao}`)
    }
    rl.close()
}

calcularIMC()