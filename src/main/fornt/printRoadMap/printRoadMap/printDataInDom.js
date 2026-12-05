async function printDataInDom(row) {
    
    Object.keys(row).forEach(key =>{
        let element = document.getElementById(key);

        if (!element){return;}

        if(key == 'status'){ 
            element.textContent = row[key] == 0 ? "Aprobado" : "Desaprobado";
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