async function printDataInDom(row) {
    
    if(!row) return;

    Object.keys(row).forEach(key =>{
        let element = document.getElementById(key);

        if (!element){return;}

        if(key == 'result_valve'){ 

            element.textContent = row[key] == 1 ? "Aprobado" : "Desaprobado";
            return;
        }

        if(key == "repair"){
           if(!row["key"]){return }

           
            element.textContent = row[key] == 0 ? "No reparada" : "Reparada";
            return;
        }
        
        element.textContent = row[key];
    });
}

module.exports = { printDataInDom }