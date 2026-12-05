async function createMovilCilinder(cil ) {

    const keys = ['"code"', '"omologation"' , '"date"' , '"id_cilindersaved"' , '"finished"', '"volume"', '"mass"',
        '"valveBrand"','"valveOmologation"','"valveserialnumber"'
    ];
    const values = [`'${cil.omologation}'`, `'${cil.serialnumber}'`, `'${cil.chekeddate}'`, `'${cil.id}'`, `'0'`, `'0'`, `'0'`, `'0'`, `'0'`, `'0'`];


    const isCreated = await window.pergamino.createPendingCilinderPhoto({keys,values});
    if(!isCreated.status){
        return {status : false , message : isCreated.message}
    }

    return {status : true , message : "El cilindro se agregó a la lista del movil con éxito"}
}

module.exports = { createMovilCilinder }