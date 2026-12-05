const fs = require("fs");

async function pathController(data) {
    let date = String(data.date).split("/")


    let yearDestination = `C:\\pergamino\\pdfCilindros\\${date[0]}`;
    let monthDestination= yearDestination+`\\${date[1]}`;
    let dayDestination  = monthDestination+`\\${date[2]}`;
    let destinationPath = dayDestination+`\\${data.omologation}-${data.serialnumber.replace(/\//g ,"-")}`;
    
    // crea la carpeta del cilindro si no existe
    if(!fs.existsSync(destinationPath)){
        fs.mkdirSync(destinationPath , {recursive : true});
    }

    return destinationPath;
}


module.exports = {
    pathController
}