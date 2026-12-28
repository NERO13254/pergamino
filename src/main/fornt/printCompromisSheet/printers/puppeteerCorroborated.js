async function puppeteerCorroborated(target , uiElements) {

    console.log(target);

    // complete user data 
    completeUserData(target);

    // complete cilinder and valves data 
    completeCilindersAndValvesData(target , uiElements);


    completeRegulatorData(target , uiElements);

}

// private helpers
function completeUserData(target){
        const dataPut = {
        "yearCar": "Año",
        "brandCar":"Marca",
        "modelCar":"Modelo",
        "oldOblea": "Oblea Anterior",
        "newOblea":"ObleaActual"
    }

    Object.keys(dataPut).forEach(element=>{
        if(!document.getElementById(element)) { return console.log("no existe el elemento " + element)}
        document.getElementById(element).value =target[`${dataPut[`${element}`]}`];
    });
}

function completeCilindersAndValvesData(target , uiElements){
    const htmlPuts = uiElements.allPuts;

    const cils = target.cilinders;
    const valves = target.valves;

    if(!cils || !cils.length) return;

    const date = new Date();

    cils.forEach((obj , i) =>{
        const valveObj = valves[i];

        htmlPuts[i].children[0].value = obj["Código Homologación"];
        htmlPuts[i].children[1].value = obj["Número de Serie"];

        const fab = obj["Fecha Fab."].split("/");
        htmlPuts[i].children[3].value = String(fab[0]).trim();
        htmlPuts[i].children[4].value = String(fab[1]).trim();

        if(localStorage.getItem("idCilinderSaved")){
            htmlPuts[i].children[5].value = date.getMonth()+1;
            htmlPuts[i].children[6].value = String(date.getFullYear()).slice(2);            
        }else{
            const crpc = obj["Fecha CRPC"].split("/");
            htmlPuts[i].children[5].value = crpc[0].trim();
            htmlPuts[i].children[6].value = crpc[1].trim();           
        }

        htmlPuts[i].children[7].value = "";

        const valvesDiv = htmlPuts[i].children[9];

        valvesDiv.children[0].value = valveObj["valve0"];
        valvesDiv.children[1].value = valveObj["valve1"];
    });

}

function completeRegulatorData(target , uiElements){
    const regulatorsArray = target.regulator;
    const regulatorDiv = uiElements.regulatorDiv; 
    
    regulatorsArray.forEach(obj => {
        uiElements.codeRegulator.value = obj.regulator0;
        uiElements.seralRegulator.value = obj.regulator1;
        
    });

}
module.exports = {
    puppeteerCorroborated
}