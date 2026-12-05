async function readCilinderMovil(cil) {

    const values =  {code : `${cil.omologation}` , omologation :`${cil.serialnumber}` }
    const alreadyExist = await window.pergamino.readOnlyCilinderPendingPhoto(values);




    if(!alreadyExist.status){
        return {status : false , message : alreadyExist.message}
    }

    if(!alreadyExist.response.length){
        return {status : true , message : "El cilindro no existe , entonces se puede agregar"}
    }

    return{ status : false , message : "El cilindro ya se encuentra en la lista"}
}

module.exports = { readCilinderMovil }