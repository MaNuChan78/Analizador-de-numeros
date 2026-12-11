### Analizador de numeros

# Objetivo

El analizador de numeros tiene como objetivo analizar una serie de numeros separados por comas.
obteniendo un arreglo para despues calcular:
- Cantidad de numeros
- Suma de todos los numeros
- Promedio
- Numero de numeros pares e impares
- Numero maximo y numero minimo

# Instrucciones 

Para abrirlo es necesario hacer doble clic en el archivo index.html o en su caso, *clic derecho* y *abrir*
Introducir los numeros en el campo asignado y finalmente dar clic en el boton "Analizar"

Debajo del campo y del boton aparecera las estadisticas calculadas de los numeros ingresados, o de lo contrario mostrara un error si se detecta un numero invalido (decimales o letras)
El campo acepta cualquier numero, incluyendo el 0 y numeros negativos

# Funciones

- Campo para introducir numeros
- Boton para analizar numeros
- Campo de texto que muestra el resultado final y los errores detectados

# Pruebas

Se realizaron pruebas con los siguientes numeros:

- 5,75,85,100 : 
Cantidad: 4
Suma: 265
Promedio: 66.25
Impares: 3
Pares: 1
Maximo: 100
Minimo: 5

- 75, vacio, 85 : "Error, solo se aceptan numeros enteros"

- -52, 85 ,150 : 
Cantidad: 3
Suma: 183
Promedio: 61.00
Impares: 1
Pares: 2
Maximo: 150
Minimo: -52

# Problema

En este caso, no todo fue completamente nuevo y pude guiarme de otras actividades que ya habia realizado, pero mi mayor problema real fue como obtener los numeros que el usuario ingresara y como meterlos en un array para asi trabajar con ellos. Tuve que investigar en el foro stackoverflow para darme una idea de como funciona un arrar para despues practicar un poco con otros ejercios. 

Al final comprendi que al obtener el valor de input atravez de un getElementById y utilizar el metodo split(",") se creaba un array con los numeros ingresados.
de esta forma dividí todas las funciones para que cada una se encargara de una sola cosa: 
- ValidarNumeros: Valida que cada numero del array creado sea un numero valido y lo mete en un array nuevo para despues devolver el array limpio si no hay un error
- MostrarEstadisticas: Valida que la función ValidarNumeros se cumpla y de esta forma se muestran las estadisticas, de lo contrario se muestra un error
- OrganizarEstadisticas: renderiza cada parte del html para mostrar ordenadamente cada estadistica
- estadisticas: la función mas importante y es la calcula cada estadistica y las devuelve en forma de variables dentro de un array, de forma que pueda acceder facilmente a cada una de ellas.