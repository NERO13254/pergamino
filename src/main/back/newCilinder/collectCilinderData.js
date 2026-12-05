async function collectCilinderData(e) {
    
    // obtiene el codigo de homologado 
    const omologation = e.target.value.trim().toUpperCase();
    const regex = new RegExp(/^[A-Z]{2}\d{2}$/);

    // evalua que el código de homologado sea valido , de lo contrario lanza una alerta y retorna.
    if(!regex.test(omologation)){
        return {status : false , message :"El código de homologado es invalido" };
    }

    // le pide a la capa de servicios que busque los datos del cilindro en db
    const cilnderData = await  window.pergamino.readNewCilinder(omologation);

    return {status : true , response : cilnderData};
}

module.exports = { collectCilinderData } 