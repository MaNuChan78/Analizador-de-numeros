const btnanalizar = document.getElementById('btnanalizar')
const resultado = document.getElementById('resultados')

function ValidarNumeros(numero) {
    const validos = []

    for ( i = 0; i < numero.length; i++ ) {
        const partes = numero[i].trim()
        
        if(partes === "" || isNaN(Number(partes)) || Number(partes) % 1 !== 0) {
            return false
        } else {
            validos.push(Number(partes))
        }
    }

    return validos
}

function estadisticas(numeros) {
    const numerosvalidos = numeros

    const cantidad = numerosvalidos.length
    let suma = 0
    let impares = 0
    let pares = 0
    let maximo = numerosvalidos[0]
    let minimo = numerosvalidos[0]

    for (i = 0; i < numerosvalidos.length; i++) {
        const partes = numerosvalidos[i]

        if (partes % 2 === 0) {
            suma += partes
            pares++
        } else {
            suma += partes
            impares++
        }

        if (partes > maximo) {
            maximo = partes
        } else if (partes < minimo) { 
            minimo = partes
        }
    }
    const promedio = (suma / cantidad).toFixed(2)

    return {cantidad, suma, promedio, impares, pares, maximo, minimo}

}

function OrganizarEstadisticas(Variables) {
    return resultado.innerHTML = `
    <p id = "cantidad">Cantidad: ${Variables.cantidad}</p>
    <p id = "suma">Suma: ${Variables.suma}</p>
    <p id = "promedio">Promedio: ${Variables.promedio}</p>
    <p id = "impares">Impares: ${Variables.impares}</p>
    <p id = "pares">Pares: ${Variables.pares}</p>
    <p id = "maximo">Maximo: ${Variables.maximo}</p>
    <p id = "minimo">Minimo: ${Variables.minimo}</p>`
}

function MostrarEstadisticas(numeros) {
    const numerosvalidos = ValidarNumeros(numeros)
    if (numerosvalidos) {
        OrganizarEstadisticas(estadisticas(numerosvalidos))
    } else {
        resultado.innerHTML = "Error, solo se aceptan numeros enteros"
    }

}

btnanalizar.addEventListener('click', () => {
    const numeros = document.getElementById('numeros').value.split(",")
    const inputnumeros = document.getElementById('numeros')

    resultado.innerHTML = ""

    MostrarEstadisticas(numeros)

    inputnumeros.value = ""
})
