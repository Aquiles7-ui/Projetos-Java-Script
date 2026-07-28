function contar(){
    var ini = document.getElementById('txti')
    var fim = document.getElementById('txtf')
    var passo = document.getElementById('txtp')
    var resultado = document.getElementById('res')

    if(ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0){
        resultado.innerHTML = 'Imposivel contar'
        alert("Estão faltando os dados")
    }else{
        resultado.innerHTML = 'Contando...'

        var i = Number(ini.value)
        var f = Number(fim.value)
        var pas = Number(passo.value)

        if(i < f){
            for(var c = i; c <= f; c+= pas){
            resultado.innerHTML += ` ${c} ` //nesse caso, como será numerico é necessário fazer desse tipo
        }
        }else{
        for(var c = i; c >= f; c-= pas){
            resultado.innerHTML += ` ${c} `
        }
    }
        }
        

    
} 