let valorCarro = parseFloat(prompt("Digite o valor do carro: R$ "));

console.log("Formas de pagamento:");
console.log("1 - À vista no PIX (15% de desconto)");
console.log("2 - Cartão de Crédito (Acréscimo de 5%)");
console.log("3 - Financiamento (Acréscimo de 20%)");

let opcao = parseInt(prompt("Escolha a forma de pagamento (1, 2 ou 3): "));
let valorFinal;

if (opcao === 1) {
    valorFinal = valorCarro * 0.85;
    console.log(`Valor final a ser pago (PIX): R$ ${valorFinal.toFixed(2)}`);
    
} else if (opcao === 2) {
    valorFinal = valorCarro * 1.05;
    let parcelas = parseInt(prompt("Em quantas vezes deseja parcelar? (Máx 24x): "));
    
    if (parcelas >= 1 && parcelas <= 24) {
        let valorParcela = valorFinal / parcelas;
        console.log(`Valor final a ser pago (Cartão): R$ ${valorFinal.toFixed(2)}`);
        console.log(`Valor de cada parcela (${parcelas}x): R$ ${valorParcela.toFixed(2)}`);
    } else {
        console.log("Número de parcelas inválido.");
    }

} else if (opcao === 3) {
    valorFinal = valorCarro * 1.20;
    let parcelas = parseInt(prompt("Em quantas vezes deseja financiar? (Máx 48x): "));
    
    if (parcelas >= 1 && parcelas <= 48) {
        let valorParcela = valorFinal / parcelas;
        console.log(`Valor final a ser pago (Financiamento): R$ ${valorFinal.toFixed(2)}`);
        console.log(`Valor de cada parcela (${parcelas}x): R$ ${valorParcela.toFixed(2)}`);
    } else {
        console.log("Número de parcelas inválido.");
    }
} else {
    console.log("Opção de pagamento inválida.");
}