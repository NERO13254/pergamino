function processForm(e , elements) {

    if(e.key === "Enter") { 
        return {process : "enter"} 
    }
    
    const btn = e?.submitter.id;


    if(btn === "saveCilinder"){

        // collect form data and transform in object 
        const formEntries = new FormData(e.target);
        const obj = Object.fromEntries(formEntries.entries());
        obj["chekeddate"] = elements.chekeddate.textContent;
        return { process : "save" , response : obj , submitter : e};
    }

    return {process : "enter"} 
}

module.exports = { processForm }