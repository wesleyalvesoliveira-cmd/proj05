let valorPedido = parseFloat(prompt("Digite o valor do pedido: R$ "));
let brinde = false;

if (valorPedido > 50.00) {
    let fidelidade = prompt("O cliente possui Cartão Fidelidade? (S/N): ").toUpperCase();
    if (fidelidade === 'S') {
        valorPedido = valorPedido * 0.90; // Aplica 10% de desconto
    } else {
        brinde = true; // Ganha o cookie
    }
}

console.log("--- Resumo do Pedido ---");
console.log(`Valor final a pagar: R$ ${valorPedido.toFixed(2)}`);
if (brinde) {
    console.log("Parabéns! Você ganhou um Cookie de brinde!");
}