document.getElementById('formularioPrimo').addEventListener('submit', function(event) {
    // Evita que el formulario recargue la página web al pulsar el botón
    event.preventDefault();

    const input = document.getElementById('numeroInput');
    const num = parseInt(input.value);
    const contenedor = document.getElementById('resultadoContenedor');

    // Algoritmo de detección basado en el residuo de la división
    let esPrimo = true;
    let divisor = 2;
    let primerDivisor = 0; 

    // El bucle 'while' evalúa las divisiones consecutivas
    while (divisor * divisor <= num) {
        // El operador % obtiene el resto. Si da 0, significa que es divisible exactamente
        if (num % divisor === 0) {
            esPrimo = false;
            primerDivisor = divisor; 
            break; 
        }
        divisor++; 
    }

    // Muestra del contenedor en la interfaz de usuario
    contenedor.classList.remove('hidden');

    if (esPrimo) {
        contenedor.className = "mt-6 p-4 rounded-xl text-center font-bold text-lg bg-emerald-50 text-emerald-800 border-emerald-200 block";
        // El texto explica que el número solo se divide de forma exacta por 1 y por sí mismo
        contenedor.innerHTML = `El número ${num} es primo.<br><span class="text-sm font-normal text-emerald-700">Es divisible sólamente por 1 y por él mismo.</span>`;
    } else {
        contenedor.className = "mt-6 p-4 rounded-xl text-center font-bold text-lg bg-rose-50 text-rose-800 border-rose-200 block";
        // El texto demuestra matemáticamente qué división dio resto 0
        contenedor.innerHTML = `El número ${num} no es primo.<br><span class="text-sm font-normal text-rose-700">Es divisible por ${primerDivisor} (el resto de ${num} % ${primerDivisor} es 0).</span>`;
    }
});

