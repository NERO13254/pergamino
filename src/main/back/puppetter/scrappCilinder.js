
const { browserNavigator } = require("./browserNavigator");
const { IDIopenSection } = require("./IDI-corroborateCilinder");
const { scrappingNavigator } = require("./scrappingNavigator");


async function scrappCilinder(args) {
   
    // recolecta registro idi
    const page2 = await browserNavigator("IDI",args);
    await IDIopenSection(page2 , args);


    // obtiene los datos del cilindro
    const page1 = await browserNavigator("PEC" , args);
    const data = await scrappingNavigator(args, page1);

    return data;

}

module.exports = { scrappCilinder } 