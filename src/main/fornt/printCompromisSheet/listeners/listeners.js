const { shortAlert } = require("../../../utilities/shortAlert");
const { collectDomDataForDb } = require("../collectors/collectDataFromDb");
const { addColumnCilinder } = require("../printers/addColumnCilinder");
const { addColumnRegulator } = require("../printers/addColumnRegulator");
const { insertInputData } = require("../printers/insertInputData");
const { removeColumnCilinders } = require("../printers/removeColumnCilinders");
const { removeColumnRegulator } = require("../printers/removeColumnRegulator");
const { scrappingDomain } = require("../printers/scrappingDomain");

function listeners(uiElements){
    
    // al presionar enter en el dni
    uiElements.dniUser.addEventListener("keyup" , async(e)=>{
        if(e.key != "Enter"){return }
        const value = e.target.value.trim().toUpperCase();
        
        const userData = await window.pergamino.searchClient(value);
        
        // evalua que haya sido una buena respuesta
        if(!userData.status){
            return shortAlert("Error Inesperado" , userData.message , uiElements.statusDiv)
        }
        
        // inserta los datos del cliente en el HTML
        insertInputData(userData.response?.[0] ?? {} );
    });


    // press enter in domain
    uiElements.domain.addEventListener("keyup" , async(e)=>{
        if(e.key != "Enter"){ return }
        await scrappingDomain(e , uiElements)
    });

    // press click on "+" in Regulator
    uiElements.addRegulatorColumn.addEventListener("click" , ()=>addColumnRegulator(uiElements))
    
    // press click on "x" in Regulator
    uiElements.regulatorContent.addEventListener("click" , (e)=>{
        removeColumnRegulator(e);
    });

    // press click on "+" in Cilinders
    uiElements.addRowCilinder.addEventListener("click" , ()=>addColumnCilinder(uiElements))

    // press "x" on cilinders 
    uiElements.cilindersData.addEventListener("click" , (e)=>{
        removeColumnCilinders(e);
    });


    
    // press print 
    document.getElementById("printButton").addEventListener("click" , ()=>{
        const storageName = "tempCilData";
        const dataToPrint = collectDomDataForDb( null , uiElements);

        localStorage.setItem(storageName , JSON.stringify(dataToPrint.valuesToPrint))
        window.pergamino.printWafer(dataToPrint.valuesToPrint);
    })
}

module.exports = {listeners}