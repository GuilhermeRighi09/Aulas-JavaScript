const aluno = prompt("Qual o nome do aluno: ")
const nota1 = parseFloat(prompt("Qual sua 1 nota: "))
const nota2 = parseFloat(prompt("Qual sua 2 nota: "))

const media = (nota1 + nota2) / 2

alert(`A média das notas é ${nota1} + ${nota2} é ${media}`)