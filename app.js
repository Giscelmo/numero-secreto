alert('Boas vindas ao nosso site!')
/*let dia = prompt('Qual o dia da semana? ')
console.log(dia)
if (dia === 'sabado' || dia === 'domingo') {
    alert('Bom final de semana')
} else {
    alert('Boa semana!')
}*/

/*let numero = prompt('Digite um número: ')
console.log(numero)
if (numero <= 0) {
    alert('Número negativo!')
} else {
    alert('Número posítivo!')
}*/

/*let pontos = prompt('Qual foi a pontuação? ')
console.log(pontos)
if (pontos >= 100) {
    alert('Parabéns, você venceu!')
} else {
    alert('Tente novamente para ganhar!')
}*/

/*let saldoConta = prompt('Digite seu saldo: ')
console.log(saldoConta)
alert(`O seu saldo é R$ ${saldoConta}`) */

/*let nome = prompt('Digite seu nome: ');
console.log(nome);
alert(`Seja bem vindo ${nome}!`);/
   

/*let nome = prompt('Qual nome do usuario? ');
console.log(nome)
let idade= prompt('Digite sua idade: ');
let numeroDeVendas = 50;
let salDisponivel = 1000;
let mensagemDeErro = 'Erro, preencha todos os campos';
let incompleto = alert(mensagemDeErro)

if (idade >= 18) {
    alert('Pode tirar a habilitação!')
} else {
    alert('Não tem idade suficiente para tirar habilitação!')
}
*/


/*let qtdNumeros = prompt('Digite a quantidade de números para o cálculo da média:');
let soma = 0;
let contador = qtdNumeros;

while(contador > soma){
    let numero = parseInt(prompt('Digite o numero:'));
    soma++;
}

let media = soma / numero;

console.log(media);*/

/*let numero = 10
while (numero > 0) {
    console.log(numero)
    numero--        
}*/

/*let num = parseInt(prompt('Digite um número: '))
while( num >= 0) {
    console.log(num)
    num--;    
}*/

/*let num = parseInt(prompt('Digite um número: '))
cont = 0
while (cont <= num) {
    console.log(cont)
    cont++;    
}*/


/*let palavraPessoa = "1";

let quantidade = palavraPessoa > 1 ?'Pessoas' : 'Pessoa'
console.log(quantidade)*/


/*let quantidadePessoas = "4";
let palavraPessoa = quantidadePessoas == 1 ? 'Pessoa' : 'Pessoas'
console.log(`Há ${quantidadePessoas} ${palavraPessoa} na sala.`)*/

/*console.log('Bem vindo!')
let linguagem = prompt('Qual a linguagem de programação que você mais gosta? ')
console.log(linguagem)*/

/*let num1 = 5
let num2 = 8
let soma = num1 + num2
console.log(`A soma de ${num1} e ${num2} é igual à ${soma}`)*/

/*let idade = parseInt(prompt('Digite sua idade: '))
if (idade >= 18) {
    console.log('Maior de idade')
} else {
    console.log('Menor de idade')
}*/

/*let numero = parseInt(prompt('Digite um número: '))
if (numero == 0) {
    console.log('Zero')
} else{
    if(numero < 0) {
        console.log('Negativo')
    } else {
        console.log('Positivo')
    }
}*/

/*let cont = 1
while (cont <= 10) {
    console.log(cont);
    cont++
}*/

/*let nota = 6
let situacao = nota >= 7 ? 'Aprovado' : 'Reprovado';
console.log(`Sua nota é ${nota} você foi ${situacao}`);*/

/*let random = Math.random();
console.log(random)*/

/*let random = parseInt(Math.random() *10) +1
console.log(random)*/

/*let random = parseInt(Math.random() *1000) +1
console.log(random)*/

let ultNum = 10
let numSecreto = parseInt(Math.random() * ultNum +1);
console.log(numSecreto)
let chute;
let tentativas = 1

while(chute != numSecreto) {
    chute = prompt(`Escolha outro número entre 1 e ${ultNum}`);
    if (chute == numSecreto) {
        break;
    } else {
        if (chute < numSecreto) {
            alert(`O número secreto é maior que ${chute}`);
        } else {
            alert(`O núemro secreto é menor que ${chute}`);
        }
        tentativas++;
    }
}

let somaTentativas = tentativas > 1 ? 'Tentativas' : 'Tentativa';
alert(`Parabéns o número secreto é ${chute} você acertou em ${tentativas} ${somaTentativas}`)