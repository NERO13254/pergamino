function addColumnCilinder(uiValues , objData){
    // hay que crear el elemento desde 0 y contemplar si es que se le pasan los datos  , 
    // en tal caso estos de deben añadir 

    const div = document.createElement("div");
    div.className = 'cilInfo';
    div.innerHTML = `
        <div class="inputCilDataContent">
            <input type="text" name="cil0" id="omologation0" class="dataInput" value='${objData?.omologation ?? ""}'>
            <input type="text" name="cil0" id="serialnumber0" class="dataInput" value='${objData?.serialnumber ?? ""}'>


            <input type="text" name="cil0" id="capacity0" class="waferData" value='${objData?.capacity ?? ""}'>

            <input type="text" name="cil0" id="dateFabMonth0" class="dataInput" value='${objData?.dateFabMonth ?? ""}'>
            <input type="text" name="cil0" id="dateFabYear0" class="dataInput" value='${objData?.dateFabYear ?? ""}'>
            <input type="text" name="cil0" id="chekeddateMonth0" class="dataInput" value='${objData?.chekeddateMonth ?? ""}'>
            <input type="text" name="cil0" id="chekeddateYear0" class="dataInput" value='${objData?.chekeddateYear ?? ""}'>
            <input type="text" name="cil0" id="crpc0" class="dataInput" value='${objData?.crpc ?? ""}'>
            <input type="text" name="cil0" id="typeOperationCil0" class="waferData" value='${objData?.typeOperationCil ?? ""}'>

            <div class="valveContent">
                <input type="text" name="codeValve" id="codeValve0" class="waferData" value='${objData?.codeValve ?? ""}'>
                <input type="text" name="serialValve" id="serialValve0" class="waferData" value='${objData?.serialValve ?? ""}'>
                <input type="text" name="typeOperation" id="typeOperationValve0" class="waferData" value='${objData?.typeOperationValve ?? ""}'>
            </div>
        </div>
        <button class="removeRowCilinder">x</button>
    `;

    uiValues.dinamycCilinders.append(div);
}

module.exports = { addColumnCilinder }