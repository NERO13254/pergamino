

function collectDomDataForDb(id , uiValues) {
    const keys = [] , values = [] , allInOne = [];

        const badElements = ["companyName" , "RRname" , "RRenrollment","scanQrDni" ,"searchCtaCte" ,''];
        const inputs = [uiValues.headerInputs,uiValues.carDataInputs,uiValues.obs];
        const allPuts = [];

        const userInputs = uiValues.userInputs

        inputs.forEach(inputsArray =>{
            const filterElements = Array.from(inputsArray).filter(input => !badElements.includes(input.id) );
            filterElements.forEach(input => allPuts.push(input));
        });


    if(id) {
        keys.push("id_cilindersaved");
        values.push(`'${id}'`);
        allInOne.push(`id_cilindersaved='${id}'`);
    }

    const valuesToPrint = {}

    allPuts.forEach(input=>{

        const inputKey = input.id
        const inputValue = input.getAttribute("type") === "checkbox" ? "X" : input.value.trim().toUpperCase();


        keys.push(inputKey);
        values.push(`'${inputValue}'`);
        allInOne.push(`${inputKey} = '${inputValue}'`);
        valuesToPrint[inputKey] = inputValue;
    });


    const allRegulators = document.querySelectorAll(".regulatorInputContent");
    const objRegulators = findRegulators(allRegulators);


    const allCilinders = document.querySelectorAll(".inputCilDataContent");
    const objectCilindersAndValves = findCilindersAndValves(allCilinders);


    const regs = `'${JSON.stringify(objRegulators)}'`;
    const cils = `'${JSON.stringify(objectCilindersAndValves)}'`;


    keys.push("regulators","cilindersAndValves");
    values.push(regs,cils);
    allInOne.push(`regulators=${regs}` , `cilindersAndValves=${cils}`);
    valuesToPrint["regulators"] = JSON.stringify(objRegulators);
    valuesToPrint["cilindersAndValves"] = JSON.stringify(objectCilindersAndValves);


    uiValues.userInputs.forEach(input => {
       valuesToPrint[input.id] = input.value;
    });

    // collect user data from db 
    const dni = uiValues.dniUser.value.trim().toUpperCase().replace(/\./g , "");


    // if not exists insert client in db 
    const idDni = null;
    if(!idDni){
        const clientsKeys= [] , clientsValues = [];
        Array.from(uiValues.userInputs).forEach(input =>{
            if(input.id === "tel") return;
            clientsKeys.push(input.id);
            clientsValues.push(`'${input.value.trim().toUpperCase()}'`);
        });

    }

    uiValues.headerInputs.forEach(input => {
        valuesToPrint[input.id] = input.value;
    });


    return {keys : keys , values : values , allInOne : allInOne , valuesToPrint : valuesToPrint}
}


function findRegulators(nodeList){
    const data = [];
    Array.from(nodeList).forEach(div =>{
        if(div.children[1].value.trim() === "") return;

        const code = div.children[1].value.trim().toUpperCase();
        const serial = div.children[2].value.trim().toUpperCase();
        const operation = div.children[3].value.trim().toUpperCase();
        
        data.push({
            code : code,
            serial: serial,
            operation : operation
        });
    })
    return data;
}

function findCilindersAndValves(nodeList){
    const arrayObj = [];
    Array.from(nodeList).forEach(div=>{
        if(div.children[0].value.trim() ==="") return ;

        const inputs = div.querySelectorAll("input");
        const obj = {}
        inputs.forEach(input =>{
            obj[input.id.slice(0,-1)] = input.value.trim().toUpperCase();
        });

        arrayObj.push(obj)
    })

    return arrayObj;
}

module.exports = { 
    collectDomDataForDb
}