function insertComplementaryData(obj , elements){
    console.log(obj);

    //obj.direction.value = obj.direction;
    elements.yearCar.textContent = obj["Año"];
    elements.brandCar.textContent = obj["Marca"];
    elements.modelCar.textContent = obj["Modelo"];
    elements.oldOblea.textContent = obj["ObleaActual"];

    // inserta los cilindros
    let cilindersContent = ``;
    obj.cilinders.forEach((cil , i ) => {

        const valve = obj?.valves?.[i];

        cilindersContent+=`
            <div class='complementaryCilinder'>
                <p>${cil["Código Homologación"]}</p>
                <p>${cil["Número de Serie"]}</p>
                <p>${cil["Fecha Fab."]}</p>
                <p>${cil["CRPC"]}</p>
                <p>${cil["Fecha CRPC"]}</p>
                <p>${valve?.["valve0"] ?? ""}</p>
                <p>${valve?.["valve1"] ?? ""}</p>
            </div>
        `;
    });

    // inserta los reguladores
    let regulatorsContent = '';

    obj.regulator.forEach(reg=>{
        regulatorsContent+=`
            <div class="complementaryRegulatorContent">
                <p name = 'regulatorCode' >${reg.regulator0}</p>
                <p name = 'serialNumberRegulator' >${reg.regulator1}</p>
            </div>
        `;
    });


    // agrega los elementos al DOM

    // cilindros
    elements.complementaryCilindersContent.innerHTML=cilindersContent;

    // reguladores
    elements.regulatorsContent.innerHTML=regulatorsContent;
}

module.exports = { insertComplementaryData }