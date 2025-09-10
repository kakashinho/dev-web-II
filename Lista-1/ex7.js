import { createInterface } from 'readline'

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const perguntar = (pergunta) =>
    new Promise (resposta => rl.question(pergunta,resposta))

async function data_formatada() {
    const data = await perguntar('Digite a data seja "dd/mm/aaaa": ')
    const mes = { 
        '01':'janeiro', '02':'fevereiro',  '03':'março',
        '04':'abril',   '05':'maio',       '06':'junho',  '07':'julho',   '08':'agosto',     '09':'setembro',
        '10':'outubro', '11':'novembro',   '12':'dezembro'
    }
    if (data.split('/').length !=3){ console.log('Erro não usou o formato dd/mm/aaaa')}
    else{
        const [dia, numeroMes, ano] = data.split('/')
        console.log(`Data formatada: ${dia} de ${mes[numeroMes]} de ${ano}`)
    }
    rl.close()
}
data_formatada()