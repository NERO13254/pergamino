 
async  function saveUbication (pathParam) {

    // obtiene todos los elementos del DOOM con sus ubicaciones
    let getAllElements = document.querySelectorAll(".pMove");

    const doomData = [];
    getAllElements.forEach(element => {
        let createObj = `${element.id}:${window.getComputedStyle(element).getPropertyValue("left")},${window.getComputedStyle(element).getPropertyValue("top")}`;
        doomData.push(createObj);
    });

    try {
        await window.pergamino.saveUbication(pathParam, doomData);
        console.log("txt actualizado");
    } catch (error) {
        alert("algo salió mal");
        console.log(error);
    }
}

module.exports = {
    saveUbication
}