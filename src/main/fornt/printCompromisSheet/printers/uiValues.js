function uiValues(){
    
    const values = [
        {value : "addRowCilinder" , selector : "id" , name : "addRowCilinder"},
        {value : "addRegulatorColumn" , selector : "id" , name : "addRegulatorColumn"},
        {value : "domain" , selector : "id" , name : "domain"},
        {value : "reportStatus" , selector : "id" , name : "statusDiv"},
        {value : ".containerAll input[type='text']" , selector : "selectorAll" , name : "getAllInputs"},
        {value : ".containerAll input[type='checkbox']",selector : "selectorAll" , name:"getAllChecks"},
        {value: ".addWaferToListController" , selector : "selector" , name :"waferContainer"},
        {value: ".inputs input" , selector : "selectorAll" , name : "pendingWaferInputs"},
        {value: "input" , selector : "selectorAll" , name : "getInputsAndCheckboxElements"},
        {value : "dniUser", selector : "id" , name : "dniUser"},
        {value : "finishDate" , selector: "id" , name : "finishDate"},
        {value : ".row2 input" , selector:"selectorAll" , name : "userInputs"},
        {value : "cp" , selector :"id" , name : "cp"},
        {value : "typeVehicle" , selector :"id" , name : "typeVehicle"},
        {value : "operationType" , selector: "id" , name : "operationType"},
        {value : "#operationType option" , selector : "selectorAll" , name : "typeOperationGeneral"},
        {value : "injection" , selector : "id" , name : "injectionOptions"},
        {value : ".regulatorInputContent" , selector:"selector" , name : "regulatorInputContent"},
        {value : "dinamicRegulators" , selector:"id" , name : "dinamicRegulators"},
        {value : ".inputsContent" , selector : "selector" , name : "regulatorContent"},
        {value : ".cilInfo" , selector: "selector" , name : "referenceCilinder"},
        {value : "dinamycCilinders" , selector: "id" , name : "dinamycCilinders"},
        {value : ".cilindersData" , selector : "selector" , name : "cilindersData"},
        {value : ".headerContent input" , selector : "selectorAll" , name : "headerInputs"},
        {value : ".carData input" , selector : "selectorAll" , name: "carDataInputs"},
        {value : "obs" , selector : "id" , name :"obs"},
        {value : "reguatorCode" , selector : "id" , name : "codeRegulator"},
        {value : "serialNumberRegulator" , selector : "id" , name: "seralRegulator"},
        {value : "typeOperationRegulator" , selector : "id" , name : "oerationRegulator"},
        {value : "workshopcode" , selector : "id", name : "workshopcode"},
        {value : "chekeddate" , selector: "id" , name : "chekeddate"},
        {value : "finishDate" , selector : "id" , name : "finishDate"},
        {value : ".inputCilDataContent" , selector : "selectorAll" , name : "allPuts"} 
    ]
    const processedElements = processData(values);
    if(!processedElements.status) return processedElements;

    const data = processedElements.response;

    const date = new Date();
    const fullDate = `'${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}'`;
    data["date"]=fullDate;
    
    return {status: true , response : data};
}

// private helpers
function processData(arrayValvues){

    const elements = {};
    let message = null;
    arrayValvues.forEach(({value , selector , name }) =>{
        if(selector === "id" && document.getElementById(value)) 
            elements[name] = document.getElementById(value);

        if(selector === "id" && !document.getElementById(value))
            message = `No hay id : ${value} en el dom`;

        if(selector === "selector") 
            elements[name] =document.querySelector(value);

        if(selector === "selectorAll")
            elements[name] =document.querySelectorAll(value);
    });

    if(message) {
        return {status : false, message : message}
    }

    return {status : true , response : elements}
}

module.exports = { uiValues }