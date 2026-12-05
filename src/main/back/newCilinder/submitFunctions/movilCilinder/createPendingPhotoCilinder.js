const { arrayKeys } = require("./arrayKeys");
const { arrayValues } = require("./arrayValues");


async function createPendingPhotoCilinder({data , elements}, newCilinderId) {

    // crea el cilindro pendiente en db
    const keys = arrayKeys();
    const vals = arrayValues({data ,elements , newCilinderId});
    const res = await window.pergamino.createPendingCilinderPhoto({keys , vals} );
    
    return res;
}
module.exports = { createPendingPhotoCilinder } 