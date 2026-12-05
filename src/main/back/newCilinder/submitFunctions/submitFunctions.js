
const {shortAlert} = require("../../../utilities/shortAlert");
const { createOrUpdateValve } = require("./valve/createOrUpdateValve");
const { changeButton } = require("./changeButton");

const { updateWorkFlow } = require("./useCase/updateWorkFlow");
const { createWorkFlow } = require("./useCase/createWorkFlow");
const { normalizeData } = require("./normalizeData");
const { processForm } = require("./processForm");
const { corroborateForm } = require("./corroborateForm");


async function submitFunctions(e , {elements , idCilinder}) {
    
    // procesa el formulario
    const form = processForm(e, elements);
    const process = form.process;
    
    if(process == "Enter") {return}

    // normaliza los datos del formulario 
    const data = normalizeData(form.response);
    
    // corrobora que los valores contengan información sino lanza alerta de error
    const completeInfo = await corroborateForm(data);

    if(!completeInfo.status){
        shortAlert("Error al procesar el cilindro" , completeInfo.message , elements.statusDiv );
        return;
    }

    // deshabilita el boton de guardar y cambia su textContent a "Guardando  . . "
    changeButton("saving" , form.submitter.submitter);


    // crea o actualiza el cilindro
    const cil = idCilinder ? 
    await updateWorkFlow({data , idCilinder}) : 
    await createWorkFlow({ data , elements });

    console.log(cil);

    if(!cil.status){
        return shortAlert("Error al crear el cilindro" , createCil.message , elements.satusDiv);
    }
    
    // create or update valve 
    await createOrUpdateValve({ idCilinder: cil["response"] , elements});

    return cil["response"];

}

module.exports = { submitFunctions }