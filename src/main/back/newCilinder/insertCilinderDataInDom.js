function insertCilinderDataInDom(obj , elements){
    
    Object.keys(obj).forEach(key =>{ 

        const node = elements?.[key] ?? elements?.[`${key}_view`];
        const value = obj[key];
        if(!node) return;

        if(key === "status"){
            node.value = obj[key];
            return;
        }

        if(node.tagName === "SELECT" ){
            
            if(value == "" || value == null){return}


            const existSelector = Array.from(valveRepair.querySelectorAll("option")).some(op=>
                op.value.toLowerCase()===value.toLowerCase()
            );
            
            if(existSelector || existSelector != undefined){
                node.value = value;
                return;
            }
            node.append( new Option(value , value , true , true) );
            return
        }
        if(node.tagName === "STRONG" || node.tagName === "SPAN" || node.tagName == "P"){
            node.textContent = value;
            return
        }
        node.value = value;
    });

    // insert dates 
    printDates(obj?.["datefab"] , elements.dateFabMonth, elements.dateFabYear )
    printDates(obj?.["lastcrpc"] , elements.crpcMonth, elements.crpcYear )


}
// private helpers
function printDates( date , inputMonth , inputYear){
    if(!date) return;
    const splitDate = date.split("/");
    inputMonth.value = String(splitDate[0]).trim();
    inputYear.value = String(splitDate[1]).trim();
}
module.exports = { insertCilinderDataInDom }