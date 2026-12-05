

async function seeAllCilinderData(params) {
    let data = params.parentNode.children[0].textContent;
    let collectData = await window.pergamino.readOnlyTypeCilinder(data);
    let inputContent = document.getElementById("inputContent");
    inputContent.innerHTML ='';
    document.getElementById("specificDataCilinder").style.display='grid';
    let keys = Object.keys(collectData[0]);
    
    console.log(keys);

    let guide = [
        "id", "codigo de homologado", "Marca" , "matricula" ,
        "modelo", "capacidad" , "reglamentación","Espesor", 
        "Coeficiente" , "Diametro" , "Expansion permanente" , 
        "Expansion total", "material" , "dureza" , "largo",
        "Tipo De cilindro (1,2,3,4)", "Vencimiento (en años)"
    ];

    keys.forEach((element,index) => {
        let div = document.createElement("div");
        div.className = "speciicInputContent";
        div.innerHTML = `
            <label for='${element}'>${guide[index]}</label>
            <input type='text' id='${element}' value='${collectData[0][element]?collectData[0][element] : ""}'>
        `;
        inputContent.append(div);
    });
}

module.exports = {
    seeAllCilinderData
}