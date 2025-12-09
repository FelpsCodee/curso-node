const usuarios = [
    { nome: "Felipe", idade: 25, ativo: true },
    { nome: "Amanda", idade: 17, ativo: false },
    { nome: "Roberto", idade: 30, ativo: true }
];

function verificarConta(conta){
    if(conta.ativo === true){
        return "Usuario: " + conta.nome + " Idade: " + conta.idade + " Situação: ativa"

    }else{
        return "Usuario: " + conta.nome + " Situação: Desativada"
    }
    
}

for(const usuario of usuarios){
    console.log(verificarConta(usuario))
}