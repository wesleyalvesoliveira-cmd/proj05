let salario = parseFloat(prompt("Digite o salário do cliente: R$ "));
let valorParcela = parseFloat(prompt("Digite o valor da parcela desejada: R$ "));

let limiteParcela = salario * 0.30;

if (valorParcela > limiteParcela) {
    console.log("Empréstimo Negado: Parcela muito alta.");
} else {
    console.log("Empréstimo Pré-aprovado!");
}