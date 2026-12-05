function seeCilindersSaved(cilinders  , cilinderListContent ){

    cilinderListContent.innerHTML = "";

    let strElement = '';
    
    // limpia e inserta todos los resultados de la consulta en el HTML
    for (let i = 0; i < cilinders.length; i++) {
        
        const { id,omologation,serialnumber,insideid, imgCilinder , imgValve} = cilinders[i];



        strElement+= `
            <div class='contentInput'>
                <strong>${omologation}</strong>
                <strong>${serialnumber}</strong>
                <strong>${insideid}</strong>

                <strong>${imgCilinder}</strong>
                <strong>${imgValve}</strong>

                <button class='upPhone'></button>
                <input type='checkbox' id='${id}' class='${id}' />
            </div>
        `;

    }

    cilinderListContent.innerHTML= strElement;
}



module.exports = {
    seeCilindersSaved
}