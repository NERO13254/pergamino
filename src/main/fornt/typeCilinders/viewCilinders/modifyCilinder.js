const { succesAlert } = require("../../../utilities/succesAlert");

async function modifyCilinder() {

    // recorre todos los valores del cilindro y genera la consulta
    let allPuts = Array.from(document.querySelectorAll("#inputContent input")).slice(2);
    let idVal = document.getElementById("id").value;
    let answerContent = "";

    allPuts.forEach(element=>{
        answerContent+= `${element.id}='${element.value}',`;
    });

    // cuando el cilindro se actualiza lanza una alerta de exito
    await window.pergamino.updateTypeCilinder({ values : answerContent.slice(0,-1) , id: idVal} )
    succesAlert("Exito" , "Cilindro modificado con exito" , 1 , ["cancelProcess"] , ["Aceptar"] , document.getElementById("succesAlert"))

}

module.exports = {
    modifyCilinder
}