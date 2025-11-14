// =======================
// HORA DE CODAR 2 - COMPLETO
// =======================

// ---------------------------------------------
// 1. Usuário informa dois números e mostra o maior
// ---------------------------------------------
function exercicio1() {
    let n1 = Number(prompt("Exercício 1\nDigite o primeiro número:"));
    let n2 = Number(prompt("Digite o segundo número:"));

    if (n1 > n2) {
        alert("O maior número é: " + n1);
    } else {
        alert("O maior número é: " + n2);
    }
}



// ---------------------------------------------
// 2. Dizer se o número é positivo, negativo ou zero
// ---------------------------------------------
function exercicio2() {
    let num = Number(prompt("Exercício 2\nDigite um número:"));

    if (num > 0) {
        alert("O número é positivo!");
    } else if (num < 0) {
        alert("O número é negativo!");
    } else {
        alert("O número é zero.");
    }
}



// ---------------------------------------------
// 3. Ler 3 valores e mostrar o maior
// ---------------------------------------------
function exercicio3() {
    let a = Number(prompt("Exercício 3\nDigite o primeiro valor:"));
    let b = Number(prompt("Digite o segundo valor:"));
    let c = Number(prompt("Digite o terceiro valor:"));

    let maior = Math.max(a, b, c);

    alert("O maior valor é: " + maior);
}



// ---------------------------------------------
// 4. Ler 3 valores e escrever a soma dos 2 maiores
// ---------------------------------------------
function exercicio4() {
    let a = Number(prompt("Exercício 4\nDigite o primeiro valor:"));
    let b = Number(prompt("Digite o segundo valor:"));
    let c = Number(prompt("Digite o terceiro valor:"));

    let valores = [a, b, c].sort((x, y) => y - x); // ordem decrescente

    let soma = valores[0] + valores[1];

    alert("A soma dos dois maiores é: " + soma);
}



// ---------------------------------------------
// 5. Ler 6 valores, mostrar todos e calcular a média
// ---------------------------------------------
function exercicio5() {
    let valores = [];
    let soma = 0;

    for (let i = 1; i <= 6; i++) {
        let num = Number(prompt(`Exercício 5\nDigite o ${i}º número:`));
        valores.push(num);
        soma += num;
    }

    let media = soma / 6;

    alert("Valores digitados: " + valores.join(", "));
    alert("Média aritmética: " + media);
}



// ---------------------------------------------
// 6. Ler 4 valores e mostrar o primeiro, o último e o maior
// ---------------------------------------------
function exercicio6() {
    let valores = [];

    for (let i = 1; i <= 4; i++) {
        valores.push(Number(prompt(`Exercício 6\nDigite o ${i}º valor:`)));
    }

    let primeiro = valores[0];
    let ultimo = valores[3];
    let maior = Math.max(...valores);

    alert("Primeiro valor: " + primeiro);
    alert("Último valor: " + ultimo);
    alert("Maior valor: " + maior);
}



// ---------------------------------------------
// 7. Ler 6 números, somar só os menores que 72
// ---------------------------------------------
function exercicio7() {
    let valores = [];
    let soma = 0;

    for (let i = 1; i <= 6; i++) {
        let num = Number(prompt(`Exercício 7\nDigite o ${i}º número:`));
        valores.push(num);

        if (num < 72) {
            soma += num;
        }
    }

    alert("Valores digitados: " + valores.join(", "));
    alert("Soma dos valores menores que 72: " + soma);
}



// ---------------------------------------------
// 8. Média de 4 números entre 0 e 10
// ---------------------------------------------
function exercicio8() {
    let valores = [];
    let soma = 0;

    for (let i = 1; i <= 4; i++) {
        let num = Number(prompt(`Exercício 8\nDigite o ${i}º número (entre 0 e 10):`));

        if (num <= 0 || num >= 10) {
            alert("Número inválido! Digite somente valores entre 0 e 10.");
            return;
        }

        valores.push(num);
        soma += num;
    }

    let media = soma / 4;

    if (media > 5) {
        alert("Você passou no teste! Média: " + media);
    } else {
        alert("Tente novamente. Média: " + media);
    }
}



// ---------------------------------------------
// 9. Verificar se pode votar
// ---------------------------------------------
function exercicio9() {
    let anoNasc = Number(prompt("Exercício 9\nDigite seu ano de nascimento:"));

    let idade = 2025 - anoNasc;

    if (idade >= 16) {
        alert("Você PODE votar este ano!");
    } else {
        alert("Você NÃO pode votar este ano.");
    }
}



// ---------------------------------------------
// 10. Peso ideal (homem/mulher)
// ---------------------------------------------
function exercicio10() {
    let h = Number(prompt("Exercício 10\nDigite sua altura (ex: 1.70):"));
    let genero = Number(prompt("Digite o gênero:\n1 - Feminino\n2 - Masculino"));

    let pesoIdeal;

    if (genero === 2) {
        pesoIdeal = (72.7 * h) - 58;
    } else if (genero === 1) {
        pesoIdeal = (62.1 * h) - 44.7;
    } else {
        alert("Código de gênero inválido!");
        return;
    }

    alert("Seu peso ideal é: " + pesoIdeal.toFixed(2) + " kg");
}



// ---------------------------------------------------------
// 11. Micro calculadora (1=+, 2=-, 3=/, 4=*) 
// ---------------------------------------------------------
function exercicio11() {
    let n1 = Number(prompt("Exercício 11\nDigite o primeiro número:"));
    let n2 = Number(prompt("Digite o segundo número:"));
    let op = Number(prompt("Escolha a operação:\n1 - Adição\n2 - Subtração\n3 - Divisão\n4 - Multiplicação"));

    let resultado;

    switch (op) {
        case 1:
            resultado = n1 + n2;
            break;
        case 2:
            resultado = n1 - n2;
            break;
        case 3:
            resultado = n1 / n2;
            break;
        case 4:
            resultado = n1 * n2;
            break;
        default:
            alert("Operação inválida!");
            return;
    }

    alert("Resultado: " + resultado);
}

