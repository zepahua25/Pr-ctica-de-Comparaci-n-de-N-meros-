
function imprimirResultado(mensaje, limpiar = false) {
    const resultado = document.getElementById('resultado');
    if (limpiar) {
        resultado.innerHTML = '';
    }
    const p = document.createElement('p');
    p.textContent = mensaje;
    resultado.appendChild(p);
}

function ordenar() {
    imprimirResultado('', true);

    const getNum1 = prompt("Introduce el primer número:");
    const getNum2 = prompt("Introduce el segundo número:");
    const getNum3 = prompt("Introduce el tercer número:");

    const num1 = Number(getNum1);
    const num2 = Number(getNum2);
    const num3 = Number(getNum3);

    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        imprimirResultado("Error: Por favor, introduce tres números válidos. Inténtalo de nuevo.");
        return;
    }

    const numeros = [num1, num2, num3];

    if (num1 === num2 && num2 === num3) {
        imprimirResultado(`Los tres números introducidos son iguales: ${num1}.`);
        imprimirResultado("No hay orden que mostrar, todos son el mismo valor.");
        return;
    }

    const numerosAscendente = [...numeros].sort((a, b) => a - b);
    const numerosDescendente = [...numeros].sort((a, b) => b - a);
    const menor = numerosAscendente[0];
    const centro = numerosAscendente[1];
    const mayor = numerosAscendente[2];

    imprimirResultado("Análisis de Números");
    imprimirResultado(`Mayor: ${mayor}, Centro: ${centro}, Menor: ${menor}`);
    imprimirResultado(`Ordenados de Mayor a Menor (Descendente): ${numerosDescendente.join(', ')}`);
    imprimirResultado(`Ordenados de Menor a Mayor (Ascendente): ${numerosAscendente.join(', ')}`);
}