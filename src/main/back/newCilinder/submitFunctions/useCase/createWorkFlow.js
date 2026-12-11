const { createPendingPhotoCilinder } = require("../movilCilinder/createPendingPhotoCilinder");

async function createWorkFlow({ data , elements }) {

    const date = new Date();
    const dateNow = `${date.getFullYear()}/${date.getMonth()+1}/${date.getDate()}`;

    // obtiene el codigo de interno
    const insideidCilinder = await window.pergamino.getInsideid();
    data["insideid"]  = insideidCilinder;
    data["chekeddate"] = dateNow;

    // crea el nuevo cilindro , en caso de error retorna el aviso
    const isCreatedNewCil = await window.pergamino.createCilinder({data});
    if(!isCreatedNewCil.status){
        return {status : false , message : isCreatedNewCil.message}
    }
    const newCilinderId = isCreatedNewCil.response


    // create photo cilinder
    const pendingPhotoCil = await createPendingPhotoCilinder({data , elements}, newCilinderId);

    if(!pendingPhotoCil.status){
        return {status : false , message : pendingPhotoCil.message}
    }

    return {status : true , message : null , response : newCilinderId}
}

module.exports = { createWorkFlow }