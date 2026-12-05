async function corroborateForm(obj) {

    const inputsArray = [

        {value : obj?.omologation , message : "Código de Homologado"},
        {value : obj?.serialnumber , message : "Numero de serie"},
        {value : obj?.brandandmodelcar , message : "Marca y Modelo de vehiculo"},
        {value: obj?.datefab , message : "Fecha de Fabricación"},
        {value : obj?.lastcrpc , message : "Fecha del último CRPC"},
        {value: obj?.pec , message:"Código PEC"}
    ];

    for (let i = 0; i < inputsArray.length; i++) {
        const element = inputsArray[i];
    
        if(!element.value || element.value == ""){
            return { 
                status : false , 
                message : `El campo de <strong>${element.message}
                está incompleto</strong>, asegurese de completar los campos correctamente.`
            }
        }
    }

    return {status : true, message : null}
}

module.exports = { corroborateForm }