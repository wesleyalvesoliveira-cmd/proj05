let idade = parseInt(prompt("Digite a sua idade: "));
let estudante = prompt("Você é estudante? (S/N): ").toUpperCase();
let valorIngresso;

// No JS, "OU" é representado por ||
if (idade < 12 || idade > 60 || estudante === 'S') {
    valorIngresso = 20.00;
} else {
    valorIngresso = 40.00;
}

console.log(`O valor final do seu ingresso é: R$ ${valorIngresso.toFixed(2)}`);