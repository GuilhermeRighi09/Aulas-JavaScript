const membros = parseFloat(prompt('Quantos membros no grupo?'))
const nome1 = prompt('Qual o nome do primeiro colega?')
const nome2 = prompt('Qual o nome do segundo colega?')
const nome3 = prompt('Qual o nome do terceiro colega?')

const salgado1 = prompt('Qual é o primeiro salgado')
const salgado2 = prompt('Qual é o segundo salgado?')
const refri1 = prompt('Qual o primeiro refri?')
const refri2 = prompt('Qual o segundo refri?')

const salgadopreco1 = parseFloat(prompt('Qual é preço do primeiro salgado'))
const salgadopreco2 =parseFloat(prompt('Qual é preço do segundo salgado?'))
const refripreco1 = parseFloat(prompt('Qual é o preço do primeiro refri?'))
const refripreco2 = parseFloat(prompt('Qual é o preço do segundo refri?'))
const taxa = parseFloat(prompt('Qual a taxa de entrega? '))

const total = salgadopreco1 + salgadopreco2 + refripreco1 + refripreco2
const dividirconta = parseFloat(prompt('Vamos dividir em?'))
const final = total / 3

alert (`
   O grupo tem ${membros} membros, com o ${nome1}, o ${nome2} e o ${nome3},
   e compramos 4 itens, uma ${salgado1} e  ${salgado2}
   para beber uma ${refri1} e uma ${refri2} e deu ${total} reais
   e a taxa foi de ${taxa} reais. 
   Vamos dividir a conta sim. Em ${dividirconta} pessoas
   ficará ${final.toFixed(2)} reais por pessoa.
    `)

    











