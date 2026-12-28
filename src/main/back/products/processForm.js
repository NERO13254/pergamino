function processForm(e){
    // procesa el formulario
    const target = new FormData(e.currentTarget);
    const obj = Object.fromEntries(target.entries());

    // corrobora que no haya campos vacíos
    const isEmpty = Object.values(obj).findIndex(val => val == "" );
    
    // eliminas puntos y comas del valor total
    const clearValue = String(obj["value"]).replace(/\D/g , "");
    obj["value"] = clearValue;

    if(isEmpty != -1){
        return {status : false , message : "Debe completar todos los campos para crear un nuevo producto"}
    }

    return {status : true , response : obj}
}

module.exports = { processForm }