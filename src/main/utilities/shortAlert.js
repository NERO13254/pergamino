const { reportStatus } = require("./reportStatus");


function shortAlert(title , message,statusDiv){
    reportStatus("Error" , title , message , 1 ,["Aceptar"] , ["canelProcess"] , statusDiv);
}

module.exports = { shortAlert }