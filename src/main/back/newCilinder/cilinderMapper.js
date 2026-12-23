function cilinderMapper({parseData, pendingCil} , cilinderSerialNumber) {


    const cilFromWeb = parseData;
    const cilMovil = pendingCil;


    const indexCilinder = Array.from(cilFromWeb.cilinders).findIndex(obj=> obj["Número de Serie"] === cilinderSerialNumber);
    const cilinderData = cilFromWeb.cilinders[indexCilinder];

    const valve  = cilFromWeb?.valves?.[indexCilinder];


    const crpc = dateProcessor(cilinderData["Fecha CRPC"]);
    const fab = dateProcessor(cilinderData["Fecha Fab."]);
    


    return {
        "lastCrpc":crpc.month,
        "lastCrpcYear":crpc.year,
        "dateFab":fab.month,
        "dateFabYear":fab.year,
        "brandandmodelcar": `${cilFromWeb.Marca} ${cilFromWeb.Modelo}`,
        "domain" : cilFromWeb.Dominio,
        "wafer" : cilFromWeb.ObleaActual,
        
        "taraestimado": cilMovil?.volume ?? "",
        "volestimado" : cilMovil?.mass ?? "",
        "movil_volume" : cilMovil?.volume ?? "",
        "movil_mass" : cilMovil?.mass ?? "",


        "valveModel": valve.valve0,
        "valveSerial": valve.valve1,
        "valveResult": String(cilMovil?.valveStatus ?? 0 )
    }
}

// private helpers
function dateProcessor(str){
    const date = str.split("/");
    const month = String(date[0]?.trim()) ?? "";
    const year = String(date[1]?.trim()) ?? "";


    return {month , year}
}

module.exports = { cilinderMapper }