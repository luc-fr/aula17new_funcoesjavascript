// function calcularMedia() {

//     let n1 = Number (prompt("Número 1"))
//     let n2 = Number (prompt("Número 2"))
//     let n3 = Number (prompt("Número 3"))

//     let media = (n1 + n2 + n3) / 3
//     alert(media)

// }

// calcularMedia()


// function calcularMedia(n1, n2, n3){
//     return (n1 + n2 + n3) / 3
// }

// var resultado = calcularMedia(10, 8, 12)

// console.log(resultado)


// alert("Vamos calcular sua média.")

// var n1 = Number (prompt("Nota 1"))
// var n2 = Number (prompt("Nota 2"))
// var n3 = Number (prompt("Nota 3"))

// function calcularMedia(n1, n2, n3){
//     return (n1 + n2 + n3) / 3
// }

// var resultado = calcularMedia(10, 8, 12)

// alert("Sua média " + resultado)


// function verificarIdade (){
//     var idade = Number (prompt("Idade :"))

//     if( idade < 18 && idade >= 1){
//         console.log("Menor de idade")
//     }else if ( idade >= 18 ){
//         console.log("Maior de idade")
//     }else {
//         console.log("Idade inválida")
//     }
// }

// verificarIdade()


// function verificarIdade(idade){
//     if(idade >= 18){
//         alert("MAIOR de idade")
//         return
//     }else if (idade > 0) {
//         alert("MENOR de idade")
//         return
//     }

//     alert("Valor inválido")
// }

// verificarIdade(18)


function contarAte (){
    var numero = Number (prompt("Número maior que 10 :"))

    if (numero > 10){
        for (x = 1; x <= numero; x++)
        console.log (x)
        return
    }
    
    console.log ("Número inválido.")
    
}

contarAte ()