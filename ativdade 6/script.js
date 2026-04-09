let salarioBruto = parseFloat(prompt("Digite o salário bruto mensal: R$ "));
let descontoIr = 0;

if (salarioBruto <= 2112.00) {
    descontoIr = 0.00;
} else if (salarioBruto <= 2826.65) {
    descontoIr = salarioBruto * 0.075;
} else if (salarioBruto <= 3751.05) {
    descontoIr = salarioBruto * 0.15;
} else {
    descontoIr = salarioBruto * 0.225;
}

let salarioLiquido = salarioBruto - descontoIr;

console.log(`Salário Bruto: R$ ${salarioBruto.toFixed(2)}`);
console.log(`Desconto de Imposto de Renda: R$ ${descontoIr.toFixed(2)}`);
console.log(`Salário Líquido Final: R$ ${salarioLiquido.toFixed(2)}`);