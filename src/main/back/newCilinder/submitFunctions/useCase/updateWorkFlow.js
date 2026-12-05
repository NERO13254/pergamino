async function updateWorkFlow({data , idCilinder}) {
    const updateCil = await window.pergamino.updateCilinder({data , idCilinder});

    if(!updateCil.status){
        return {status : false , message : updateCil.message , response : null}
    }

    return {status : true , message : null , response : idCilinder}
}

module.exports = { updateWorkFlow }