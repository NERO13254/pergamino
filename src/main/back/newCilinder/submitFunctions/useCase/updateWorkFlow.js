async function updateWorkFlow({data , idCilinder}) {
    const updateCil = await window.pergamino.updateCilinder({data , idCilinder});

    const valveData = {
        "brand" : document.getElementById("valveBrand").value.trim(),
        "omologation": document.getElementById("valveModel").value.trim(),
        "serialnumber": document.getElementById("valveSerial").value.trim(),
        "obs": document.getElementById("valveObs").value,
        "repair": document.getElementById("valveRepair").value,
        "result" : document.getElementById("valveResult").value,
        "operation": document.getElementById("valveOperation").value
    }

    const str = Object.keys(valveData).reduce((arr , key)=>{
        arr.push(`${key}='${valveData[key]}'`);
        return arr;
    }, []);

    console.log(str);

    const updateValve = await window.pergamino.updateValve({strJoin : str , idCilinder : idCilinder});


    if(!updateCil.status){
        return {status : false , message : updateCil.message , response : null}
    }

    return {status : true , message : null , response : idCilinder}
}

module.exports = { updateWorkFlow }