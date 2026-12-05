const { keys } = require("./keys");
const { values } = require("./values");

async function createOrUpdateValve({idCilinder , elements }) {
    
    if(elements.valveSerial.value.trim()=== "") return { status : true , message: "No se informa valvula"}; 
     
    const valve = await window.pergamino.readValve(idCilinder);

    if(!valve.status){
        return {status: false , message : valve.message}
    }

    const keysValve = keys();
    const valuesValve = values(elements , idCilinder);
    
    // si no hay valvula
    if(!valve.response.length){
        console.log("entra en la seccion de nueva valvula")
        const isCreated = await window.pergamino.createValve({keys : keysValve , values : valuesValve });
        
        if(!isCreated.status){
            return { status : false , message : isCreated.message}
        }

        return {status : true }
    }

    let strJoin = [];
    keysValve.forEach((key , i )=>{ strJoin.push(`${key}='${valuesValve[i]}'`) }); 

    const updateValve = await window.pergamino.updateValve(strJoin , idCilinder);
    
    if(!updateValve.status){
        return {status : false , message : updateValve.message}
    }
}


module.exports = { createOrUpdateValve }