let valorCompra = parseFloat(prompt("Digite o valor da compra: R$ "));
let frete = 0;

if (valorCompra > 250.00) {
    frete = 0.00;
    console.log("Frete Grátis aplicado!");
} else {
    let regiao = parseInt(prompt("Regiões de entrega:\n1 - Sul\n2 - Sudeste\n3 - Outras\nEscolha a região: "));
    
    if (regiao === 1) {
        frete = 20.00;
    } else if (regiao === 2) {
        frete = 10.00;
    } else {
        frete = 30.00;
    }
}

let totalPagar = valorCompra + frete;

console.log(`Valor da Compra: R$ ${valorCompra.toFixed(2)}`);
console.log(`Valor do Frete: R$ ${frete.toFixed(2)}`);
console.log(`Total a pagar: R$ ${totalPagar.toFixed(2)}`);