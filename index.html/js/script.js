/**
 * PRIME SHIELD - Motor de Verificación Criptográfica Escalar
 * Interfaz con renderizado visual inmersivo.
 */

document.getElementById('btn-calcular').addEventListener('click', validarCodigoPrimo);

function validarCodigoPrimo() {
    var inputCodigo = document.getElementById('codigo-token');
    var divResultado = document.getElementById('resultado');
    var numero = parseInt(inputCodigo.value);

    if (isNaN(numero) || numero < 1) {
        divResultado.innerHTML = `
            <div class='error-box-anim'>
                <span>⚠ ERROR CRÍTICO:</span> Por favor, ingresa un código numérico entero y positivo mayor a 0.
            </div>`;
        return;
    }

    // Casos base escalares
    if (numero === 1) {
        generarGridVisual(false, "SISTEMA VULNERABLE", "El número 1 no es primo por definición. Posee una entropía nula.", numero);
        return;
    }
    if (numero === 2 || numero === 3) {
        generarGridVisual(true, "SISTEMA SEGURO", "Primo absoluto. Excelente nivel de dispersión y protección matemática.", numero);
        return;
    }
    if (numero % 2 === 0 || numero % 3 === 0) {
        var divisor = (numero % 2 === 0) ? 2 : 3;
        generarGridVisual(false, "SISTEMA RECHAZADO", "Código predecible. Es un factor multiplicativo directo de " + divisor + ".", numero);
        return;
    }

    // Algoritmo While de primalidad pura
    var esPrimo = true;
    var factorBuscado = 0;
    var i = 5;

    while (i * i <= numero) {
        if (numero % i === 0) {
            esPrimo = false;
            factorBuscado = i;
            break; 
        }
        if (numero % (i + 2) === 0) {
            esPrimo = false;
            factorBuscado = i + 2;
            break; 
        }
        i = i + 6;
    }

    if (esPrimo) {
        generarGridVisual(true, "SISTEMA SEGURO", "Código aprobado con éxito. Carece por completo de factores de descomposición lineal.", numero);
    } else {
        generarGridVisual(false, "SISTEMA RECHAZADO", "Ataque aritmético efectivo. Se detectó que la clave es vulnerable al divisor " + factorBuscado + ".", numero);
    }
}

function generarGridVisual(valido, estadoTexto, descripcion, original) {
    var divResultado = document.getElementById('resultado');
    
    var colorClase = valido ? "card-segura" : "card-vulnerable";
    var badgeClase = valido ? "tag-seguro" : "tag-rechazado";

    var html = `
        <h3 class="resultado-titulo">> Reporte de Diagnóstico Estructural:</h3>
        <div class="fib-grid">
            
            <div class="fib-item ${colorClase}">
                <span class="fib-nivel">Análisis de Integridad</span>
                <span class="fib-valor">${estadoTexto}</span>
                <span class="fib-flor"><span class="tag ${badgeClase}">Filtro Activo</span></span>
            </div>

            <div class="fib-item card-datos">
                <span class="fib-nivel">Token Evaluado</span>
                <span class="fib-valor-num">${original}</span>
                <span class="fib-flor">Métricas: ${original.toString().length} Dígitos</span>
            </div>

        </div>
        <div class="diagnostico-final">
            <strong>Resultado Técnico:</strong> ${descripcion}
        </div>
    `;
    
    divResultado.innerHTML = html;
}