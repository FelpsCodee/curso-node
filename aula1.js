const servidor = "Servidor Felipe";

let status = false;
let uptime = 0;

if (status === true){
    console.log("O " + servidor + " está online há: " + uptime);
}else{
    console.log("[ALERTA] O " + servidor + " CAIU!! Tentando Reinicio");
}