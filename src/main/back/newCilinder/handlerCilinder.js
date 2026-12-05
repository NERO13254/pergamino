const { shortAlert } = require("../../utilities/shortAlert");
const { collectCilinderData } = require("./collectCilinderData");
const { generateRandomValues } = require("./generateRandomValues");


async function handlerCilinder(e , {elements  , insertData}) {
    const newCilinder = await collectCilinderData(e);

    if(!newCilinder.status){
        shortAlert("Error al obtener los elementos" , newCilinder.message , elements.statusDiv);
        return;
    }

    // crea valores random en base a los datos recolectados
    const randomValues = generateRandomValues(newCilinder.response.thikness , newCilinder.response.diametronominal);
    insertData({...randomValues , ...newCilinder.response[0]});
}

module.exports = { handlerCilinder }