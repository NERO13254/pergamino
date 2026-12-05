function uiElements(elements){

    const objNodes = {};

    elements.forEach(({ tag, isMultiple, name }) => {
        
        const data = isMultiple 
            ? document.querySelectorAll(tag) 
            : document.querySelector(tag);

        if(!data){ return console.error(`el elemento ${tag} no se encontró en el dom`) }

        objNodes[name] = data;
    });
    return objNodes;
}

module.exports = { uiElements }