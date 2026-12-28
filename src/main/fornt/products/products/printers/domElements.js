const { uiElements } = require("../../../../utilities/uiElements");

function domElements(){
    const obj = [
        {tag : "#newProduct" , name : "newProduct"},
        {tag : "#newProductController" , name : "newProductController"},
        {tag : "#closeNewProductController" , name : "closeNewProductController"},
        {tag : "#newProductController" , name : "newProductController"},
        {tag : "#reportStatus" , name : "statusDiv"},
        {tag : "#defaultProducts" , name : "defaultProducts"},
        {tag : "#searchProduct" , name: "searcher"}
    ];

    return uiElements(obj);
}

module.exports = { domElements }