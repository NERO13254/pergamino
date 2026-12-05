function values(elements , idCilinder){
    return  [
        transformVal(elements.valveBrand),
        transformVal(elements.valveModel),
        transformVal(elements.valveSerial),
        transformVal(elements.valveObs),
        transformVal(elements.valveRepair),
        transformVal(elements.valveResult),
        transformVal(elements.valveOperation),
        `'${idCilinder}'`
    ]
}

// private helpers 
function transformVal(div){
    return `'${div.value.trim().toUpperCase()}'`;
}

module.exports = { values }