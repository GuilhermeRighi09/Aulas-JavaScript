const adultos = parseInt(prompt("Quantos adultos vão na festa?"))
const criancas = parseInt(prompt("Quantas crianças vão na festa?"))
const horas = parseInt(prompt("Quantas horas a festa vai durar?"))

const totalPessoas = adultos + criancas

const totalSalgadinhos = totalPessoas * 18
const pacotesSalgadinhos = totalSalgadinhos / 100
const valorSalgadinhos = pacotesSalgadinhos * 48.90

const totalDocinhos = totalPessoas * 6
const pacotesDocinhos = totalDocinhos / 20
const valorDocinhos = pacotesDocinhos * 42.90

const totalLitros = totalPessoas * 1
const garrafasRefri = totalLitros / 2
const valorRefri = garrafasRefri * 8.99

const pacotesCopos = (totalPessoas * 5) / 100
const valorCopos = pacotesCopos * 12.99


const pacotesPratos = (totalPessoas * 2) / 10
const valorPratos = pacotesPratos * 4.99


const pacotesTalheres = (totalPessoas * 2) / 10
const valorTalheres = pacotesTalheres * 7.99

const totalMesas = totalPessoas / 4
const valorMesas = totalMesas * 17.99

const periodosKaraoke = horas / 2
const valorKaraoke = periodosKaraoke * 27.99

const valorEspaco = horas * 239.99

const totalFesta = valorSalgadinhos + valorDocinhos + valorRefri + 
valorCopos + valorPratos + valorTalheres + 
valorMesas + valorKaraoke + valorEspaco

const totalParaDividir = valorMesas + valorKaraoke + valorEspaco

const valorParaCadaAdulto = totalParaDividir / adultos

alert(`
Total de Pessoas: ${totalPessoas} (${adultos} adultos e ${criancas} crianças)
O valor dos salgadinhos foi de R$${valorSalgadinhos.toFixed(2)} reais
O valor dos docinhos foi de R$${valorDocinhos.toFixed(2)} reais
O valor dos refrigerantes foi de R$${valorRefri.toFixed(2)} reais
O valor dos copos foi de R$${valorCopos.toFixed(2)} reais
O valor dos pratos foi de R$${valorPratos.toFixed(2)} reais
O valor dos talheres foi de R$${valorTalheres.toFixed(2)} reais
O valor das mesas foi de R$${valorMesas.toFixed(2)} reais
O valor dos do karaoke foi de R$${valorKaraoke.toFixed(2)} reais
O valor do espaço foi de R$${valorEspaco.toFixed(2)} reais
O valor total da festa é de  R$${totalFesta.toFixed(2)} reais
Valor a dividir R$${totalParaDividir.toFixed(2)} reais
Cada adulto paga  R$${valorParaCadaAdulto.toFixed(2)} reais
`);