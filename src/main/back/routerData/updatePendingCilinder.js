async function updatePendingCilinder(obj) {
    const newObj = processObj(obj);
    const keys = [];


    Object.keys(newObj).forEach((key , i )=>{
        keys.push(`${key}= '${String(newObj[key]).toUpperCase()}'` );
    });

    return {keys , id : obj["id_cilindersaved"] } ;
}

// private helpers 
function processObj(obj){
    return {
        code : obj.code,
        omologation : obj.omologation,
        volume: obj.volume,
        mass: obj.mass,
        valveBrand : obj.valveBrand,
        valveOmologation : obj.valveOmologation,
        valveserialnumber:obj.valveserialnumber,
        valveStatus : obj.valveStatus
    }

}

module.exports = { updatePendingCilinder }