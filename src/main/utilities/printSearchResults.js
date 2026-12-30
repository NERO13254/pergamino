function printSearchResults({value , serachDiv , hiddenClassName , arrayObj } , {typeDiv , idDiv } ){
    if(value == ""){
        serachDiv.classList.add(hiddenClassName);
        return;
    }
    
    serachDiv.classList.add(hiddenClassName);
    const fragment = document.createDocumentFragment();

    arrayObj.forEach(obj => {
        const div = document.createElement(typeDiv);
        div.id = idDiv ?? null;

        
        Object.keys(obj).forEach(key=>{
            
        })
        
    });
}

module.exports = { printSearchResults }