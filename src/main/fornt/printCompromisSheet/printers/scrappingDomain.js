const { corroborateDomain } = require("../../../back/printCompromisSheet/corroborateDomain");
const { puppeteerCorroborated } = require("./puppeteerCorroborated");

async function scrappingDomain(e , uiElements) {
    if(e.key!="Enter"){ return }

    let domain = e.target.value.trim().toUpperCase();
    
    // corrobora que el dominio ingresado sea valido
    const succesDomain = corroborateDomain(domain);
    if(!succesDomain.status){
        return {status : false , message : succesDomain.message}
    }
    const credentials = JSON.parse(localStorage.getItem("webCredentials"));


    const dataToWeb = { 
        domain : domain, 
        user : credentials.user,
        password : credentials.password,
        googlePath : localStorage.getItem("googlePath")
    }

    const carData = await window.pergamino.corroborateDomainWithPuppeter(dataToWeb);

    await puppeteerCorroborated(JSON.parse(carData) , uiElements);
}

module.exports = { scrappingDomain }