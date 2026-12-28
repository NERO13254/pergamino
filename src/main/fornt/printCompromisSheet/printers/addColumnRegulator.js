function addColumnRegulator(uiValues , dataRegulator){

    if(dataRegulator){

        uiValues.codeRegulator.value = dataRegulator[0]["code"];
        uiValues.seralRegulator.value = dataRegulator[0]["serial"];
        uiValues.oerationRegulator.value = `${ dataRegulator[0].operation}`;

        (dataRegulator).slice(1).forEach(obj => {
            printData(
                uiValues.dinamicRegulators,
                obj.code,
                obj.serial,
                obj.operation
            )
        });
    }else{
        printData(uiValues.dinamicRegulators)
    }
}

// private helpers
function printData(append , code , serial , operation ){

    const divController =document.createElement("div");
    divController.className = "regulatorInputContent";
    divController.innerHTML = `
        <div class = 'dinamycRegulatorContent'>
            <strong>Reg.</strong>
            <button class='removeDinamycRowRegulator'>x</button>
        </div>
        <input type="text" name="code_A" id="reguatorCode" class="waferData" value ='${code ?? ''}'>
        <input type="text" name="serial_A" id="serialNumberRegulator" class="waferData" value='${serial ?? ''}'>
        <input type="text" name="typeOperation" id="typeOperationRegulator" class="waferData" value='${operation ?? ''}'>
    `;       
    append.append(divController); 
}

module.exports = { addColumnRegulator }