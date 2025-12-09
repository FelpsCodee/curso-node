let user = "felipolas"
let pass = 1234

function validarLogin(user, pass){
    if(user === "felipe" && pass === "123"){

        return "Acesso Concedido";

    }else{
        return "Acesso Negado";
    }
}



console.log(validarLogin(user, pass))


