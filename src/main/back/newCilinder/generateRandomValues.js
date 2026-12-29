function generateRandomValues(obj) {

    console.log(obj);

    const thiknessValue = obj.thikness;
    const diammeterValue = obj.diametronominal;

    console.log(thiknessValue);
    console.log(diammeterValue);

    const thikness = isNaN(thiknessValue) ? 6.5 : thiknessValue;
    const diametter = isNaN(diammeterValue) ? 232 : diammeterValue;

    const ojive = thikness * 1.5;

    // diametro
    const diammetersValues = printVal(8,thikness , 1.3 ,"diametro");

    // //fondo
    const underValues = printVal(6,thikness*2 , 0.9+Math.random() ,"fondo");

    // //ojiva 
    const ojiveValues = printVal(6,ojive , 1.6 ,"ojiva");

    // //diametro de fondo 
    const diammetersUnderValues = printVal(6,diametter , 1.2 ,"diam");

    // temepratura del agua
    const waterTemperature = {"watertemperature" : Math.floor(Math.random() * (27 - 21 + 1)) + 21};

    return {...diammetersValues,...underValues,...ojiveValues,...diammetersUnderValues,...waterTemperature}

}


// private helpers 
function printVal(iteration, startValue, factor, nameDiv){
    const obj = {}
    for (let i = 1; i <= iteration; i++) {

        // Mantené "entero" siempre como un número decimal
        const int = Number(startValue) + factor * Math.random();
        

        // Guardá el texto formateado en otra variable
        const formatValue = int.toFixed(1);

        // Asigná el texto al elemento
        obj[nameDiv+i] = formatValue;
    }      

    return obj;
}

module.exports = { generateRandomValues }