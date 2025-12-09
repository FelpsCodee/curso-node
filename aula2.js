
const ips = ["192.168.1.108","127.0.0.1","0.0.0.0","192.178.2.019","10.0.0.6"];

console.log("----VERIFICAR IPS----\n")

for(const ip of ips){
    if(ip === "0.0.0.0"){
        console.log("ALERTA IP ACESSO NEGADO IP SUSPEITO: ",ip)
    }else{

        console.log("Acesso liberado para o IP: ", ip )
    }
    
}