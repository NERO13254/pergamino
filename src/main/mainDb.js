const { runAnswer, allAnsWer } = require("../db/db")

async function mainDb(){

    try {
        
    // crea la tabla de cilindersaved en caso de que no exista
    const createTable = `
    CREATE TABLE IF NOT EXISTS "cilindersaved" (
        "id"	INTEGER,
        "workshopcode"	TEXT,
        "insideid"	INTEGER,
        "serialnumber"	TEXT,
        "brand"	TEXT,
        "datefab"	TEXT,
        "diametronominal"	INTEGER,
        "rulefab"	TEXT,
        "lastcrpc"	TEXT,
        "coeficent"	INTEGER,
        "pec"	TEXT,
        "diametro1"	INTEGER,
        "diametro2"	INTEGER,
        "diametro3"	INTEGER,
        "diametro4"	INTEGER,
        "diametro5"	INTEGER,
        "diametro6"	INTEGER,
        "diametro7"	INTEGER,
        "diametro8"	INTEGER,
        "diametro9"	INTEGER,
        "diametro10"	INTEGER,
        "fondo1"	INTEGER,
        "fondo2"	INTEGER,
        "fondo3"	INTEGER,
        "fondo4"	INTEGER,
        "fondo5"	INTEGER,
        "fondo6"	INTEGER,
        "ojiva1"	INTEGER,
        "ojiva2"	INTEGER,
        "ojiva3"	INTEGER,
        "ojiva4"	INTEGER,
        "ojiva5"	INTEGER,
        "ojiva6"	INTEGER,
        "diam1"	INTEGER,
        "diam2"	INTEGER,
        "diam3"	INTEGER,
        "diam4"	INTEGER,
        "diam5"	INTEGER,
        "diam6"	INTEGER,
        "expansiontotal"	INTEGER,
        "expansionpermanente"	INTEGER,
        "bureta"	TEXT DEFAULT 'mayor',
        "watertemperature"	INTEGER,
        "volestimado"	INTEGER,
        "volmedido"	INTEGER,
        "taraestimado"	INTEGER,
        "taramedido"	INTEGER,
        "certificatenumber"	TEXT,
        "exportado"	INTEGER DEFAULT 0,
        "observaciones"	TEXT,
        "country"	TEXT,
        "cp"	INTEGER,
        "direccion"	TEXT,
        "idtype"	TEXT DEFAULT 'DNI',
        "dni"	INTEGER,
        "domain"	TEXT,
        "nameandsurname"	TEXT,
        "paydate"	INTEGER DEFAULT 0,
        "provincia"	TEXT,
        "omologation"	TEXT,
        "status"	INTEGER DEFAULT 0,
        "material"	TEXT,
        "capacity"	INTEGER,
        "img"	TEXT,
        "chekeddate"	TEXT,
        "width"	INTEGER,
        "obs"	TEXT,
        "finished"	TEXT DEFAULT 'SI',
        "wafer"	TEXT DEFAULT 'NO',
        "brandandmodelcar"	TEXT,
        "imgValve"	INTEGER DEFAULT 0,
        "imgCilinder"	INTEGER DEFAULT 0,
        PRIMARY KEY("id" AUTOINCREMENT)
        );
    `;

    // crea la tabla de typecilinders
    const createTypeCilinders = `
    CREATE TABLE IF NOT EXISTS "typecilinders" (
        "id"	INTEGER,
        "code"	TEXT,
        "brand"	TEXT,
        "matricula"	TEXT,
        "modelo"	TEXT,
        "capacity"	TEXT,
        "rules"	TEXT,
        "thikness"	TEXT,
        "coficent"	TEXT,
        "diametter"	TEXT,
        "maxexpansion"	INTEGER,
        "totalexpansion"	INTEGER,
        "material"	TEXT,
        "dureza"	TEXT,
        "width"	INTEGER,
        "type"	NUMBER DEFAULT 1,
        "expiration"	INT,
        PRIMARY KEY("id" AUTOINCREMENT)
    );
    `;

    const valvesSaved = `
        CREATE TABLE IF NOT EXISTS "valvesSaved" (
        "id"	INTEGER,
        "omologation"	TEXT,
        "serialnumber"	TEXT,
        "brand"	TEXT,
        "operation"	TEXT,
        "obs"	TEXT,
        "result"	TEXT,
        "id_cilindersaved"	INTEGER,
        "repair"	 DEFAULT 0,
        PRIMARY KEY("id" AUTOINCREMENT),
        FOREIGN KEY("id_cilindersaved") REFERENCES "cilindersaved"("id") ON DELETE CASCADE
        );
    `;

    const createPendingCilinderPhoto = `
    CREATE TABLE IF NOT EXISTS "pendingCilindersPhoto" (
        "id"	INTEGER,
        "code"	TEXT,
        "omologation"	TEXT,
        "date"	TEXT,
        "finished"	TEXT,
        "volume"	TEXT,
        "mass"	TEXT,
        "valveBrand"	TEXT,
        "valveOmologation"	TEXT,
        "valveserialnumber"	TEXT,
        "id_cilindersaved"	TEXT,
        "imgCilinder"	INT DEFAULT 0,
        "imgValve"	INT DEFAULT 0,
        "valveStatus"	INTEGER DEFAULT 0,
        PRIMARY KEY("id" AUTOINCREMENT)
    );
    `;

    const createProducts = `
    CREATE TABLE IF NOT EXISTS "products" (
    "id" INTEGER,
    "name" TEXT,
    "stok" INTEGER,
    "value" INTEGER,
    PRIMARY KEY("id" AUTOINCREMENT)
    );
    `;

    await runAnswer(createTable);
    await runAnswer(createTypeCilinders);
    await runAnswer(valvesSaved);
    await runAnswer(createPendingCilinderPhoto);   
    await runAnswer(createProducts);

    } catch (error) {
        console.error(error);
    }
}

const answers  = {
    createProudct : async({name, stok , value})=>{
        try {
            await runAnswer(`INSERT INTO products (name, stok , value )VALUES('${name}' , '${stok}' , '${value}')`);
            return {status : true}
        } catch (error) {
            badResponse(error , "Debido a un error inesperado no se pudo guardar el producto");
        }
    },
    freeInsert : async(args)=>{
        try {
            await runAnswer(args);
            return {status : true }
        } catch (error) {
            console.error(error);
            return {status : false , message : "error"}
        }
    },
    createValve : async ({keys , values })=>{
        try {
            await runAnswer(`INSERT INTO valvesSaved (${keys.join(",")})VALUES(${values.join(",")})`);
            return {status : true }
        } catch (error) {
            console.error(error);
            return {status : false , message : "No se pudo crear la valvula"}
        }
         
    },
    createTypeCilinder : async({keys , values})=>{
        console.log(`INSERT INTO typecilinders (${keys.join(",")})VALUES(${values.join(",")})`)
        return await runAnswer(`INSERT INTO typecilinders (${keys.join(",")})VALUES(${values.join(",")})`)
    },
    createCilinder : async({data})=>{
        const keys = Object.keys(data).join(",");
        const values = Object.values(data).reduce((arr, value)=>{
            arr.push(`'${value}'`);
            return arr;
        }, []).join(",");

        try {
            await runAnswer(`INSERT INTO cilindersaved (${keys})VALUES(${values})`);
            const idCil = await allAnsWer(`SELECT id FROM cilindersaved WHERE 1 ORDER BY id DESC LIMIT 1`);
            return {status : true , response : idCil[0]["id"]}
        } catch (error) {
            console.error(error);
            return {status : false , message: "No se pudo crear el cilindro"}
        }    
    },
    createPendingCilinderPhoto : ({keys,vals})=>{
        const joinKeys = keys.join(",") , joinValues = vals.join(",");
        return runAnswer(`INSERT INTO pendingCilindersPhoto (${joinKeys})VALUES(${joinValues})`);
    },
    readAllProducts : async()=>{
        try {
            const products = await allAnsWer(`SELECT * FROM products WHERE 1 ORDER BY id DESC`);
            return succesResponse(products);
        } catch (error) {
            return badResponse(error , "No se pudieron obtener los productos");
        }
    },
    readClientForDni : async(args)=>{
        try {
            const client = await allAnsWer(`
            SELECT 
            country,
            cp,
            direccion,
            (idtype) AS typeDni,
            domain,
            provincia,
            nameandsurname,
            workshopcode 

            FROM cilindersaved WHERE dni='${args}' ORDER BY id DESC LIMIT 1
            `);            

            return succesResponse(client);
        } catch (error) {
           return badResponse(error , "No se pudieron obtener los datos del cliente");
        }

    },
    readNewCilinder : (args)=>{
        return allAnsWer(`SELECT 
        (ts.brand) AS brand ,
		(ts.brand) AS brand_view,
		(ts.capacity) AS capacity,
		(ts.capacity) AS capacity_view,
		(ts.width) AS width,
		(ts.width) AS width_view,
		(ts.diametter) AS diametronominal,
		(ts.diametter) AS diametronominal_view,
		(ts.rules) AS rulefab,
		(ts.rules) AS rulefab_view,
		coalesce(ts.thikness , 'N/E')  AS thikness,
        coalesce(ts.thikness , 'N/E')  AS thikness_view,
		(ts.coficent) AS coeficent,
		(ts.coficent) AS coeficent_view,
		(ts.maxexpansion) AS expansiontotal,
		(ts.maxexpansion) AS expansiontotal_view,
		(ts.maxexpansion) AS expansiontotal_gn_view,
		
		(ts.totalexpansion) AS expansionpermanente_gn_view,
		(ts.totalexpansion) AS expansionpermanente,
		(ts.totalexpansion) AS expansionpermanente_view,
		
		(ts.material) AS material,
		(ts.material) AS material_view  
            
        FROM typecilinders ts WHERE ts.code LIKE '%${args}%' OR ts.code LIKE '%${args.slice(0,2)}%' LIMIT 1`);
        
    },
    readOnlyTypeCilinder: async(args)=>{
        return await allAnsWer(`SELECT * FROM typecilinders WHERE code ='${args}'`)
    },
    readCilinderData : async(args)=>{

        return await allAnsWer(`
        SELECT cs.*, 
        (vs.omologation) AS omologation_valve,
        (vs.serialnumber) AS serialnumber_valve,
        vs.repair,
        (vs.result) AS result_valve

        FROM cilindersaved cs
        LEFT JOIN valvesSaved vs ON vs.id_cilindersaved=cs.id
        WHERE cs.id = '${args}'
        `)
        
    },
    readCilinderForCommitmentShet : (id)=>{
        return allAnsWer(`
        SELECT 
        cs.serialnumber , 
        cs.brand , 
        cs.datefab ,
        (cs.workshopcode) AS workshopCode,
        cs.wafer,    


        cs.nameandsurname,
        (cs.direccion) AS address,
        (cs.country) AS locality,
        (cs.provincia) AS province,
        cs.domain,
        cs.dni,
        cs.cp,
        (cs.brandandmodelcar) AS car,
        

        (vs.omologation) AS omologation_valve,
        (vs.serialnumber) AS serialnumber_valve,
        (vs.brand) AS brand_valve

        FROM cilindersaved cs
        LEFT JOIN valvesSaved vs ON vs.id_cilindersaved = cs.id
        WHERE cs.id='${id}';
        `);
    },
    readValve : async(args)=>{
        try {
            const valve  = await allAnsWer(`SELECT * FROM valvesSaved WHERE id_cilindersaved = '${args}' `);
            return {status : true , response : valve }
        } catch (error) {
            console.error(error);
            return {status : false , message : "No se pudo acceder a la informacion de la valvula"}
        }
        
    },
    readCilinders : async()=>{
        try {
            const allCilinders = await allAnsWer(`SELECT * FROM cilindersaved WHERE 1 ORDER BY id DESC`);
            return {status : true , response : allCilinders}
        } catch (error) {
            console.error(error);
            return {status : false , message : "No se pudo obtener el cilindro"}
        }
        
    },
    readOnlyCilinder : async(args)=>{
        return await allAnsWer(`
        SELECT cilindersaved.*  ,
        (vs.brand) AS valveBrand,
        (vs.omologation) AS valveModel,
        (vs.serialnumber) AS valveSerial,
        (vs.operation) AS valveOperation,
        (vs.obs) AS valveObs,
        (vs.result) AS valveResult,
        (vs.repair) AS valveRepair,
		
		(ts.brand) AS brand ,
		(ts.brand) AS brand_view,
		(ts.capacity) AS capacity,
		(ts.capacity) AS capacity_view,
		(ts.width) AS width,
		(ts.width) AS width_view,
		(ts.diametter) AS diametronominal,
		(ts.diametter) AS diametronominal_view,
		(ts.rules) AS rulefab,
		(ts.rules) AS rulefab_view,
		coalesce(ts.thikness , 'N/E')  AS thikness,
        coalesce(ts.thikness , 'N/E')  AS thikness_view,
		(ts.coficent) AS coeficent,
		(ts.coficent) AS coeficent_view,
		(ts.maxexpansion) AS expansiontotal,
		(ts.maxexpansion) AS expansiontotal_view,
		(ts.maxexpansion) AS expansiontotal_gn_view,
		
		(ts.totalexpansion) AS expansionpermanente_gn_view,
		(ts.totalexpansion) AS expansionpermanente,
		(ts.totalexpansion) AS expansionpermanente_view,
		
		(ts.material) AS material,
		(ts.material) AS material_view,
		
        CASE 
        WHEN pcp.volume IS NULL THEN cilindersaved.volmedido
        WHEN pcp.volume = '' THEN cilindersaved.volmedido
        WHEN pcp.volume = 'UNDEFINED' THEN cilindersaved.volmedido
        ELSE pcp.volume
        END AS movil_volume,

        CASE 
        WHEN pcp.mass IS NULL THEN cilindersaved.taramedido
        WHEN pcp.mass = '' THEN  cilindersaved.taramedido
        WHEN pcp.mass = 'UNDEFINED' THEN cilindersaved.taramedido
        ELSE pcp.mass
        END AS movil_mass

    
        FROM cilindersaved
        LEFT JOIN pendingCilindersPhoto pcp ON pcp.id_cilindersaved = cilindersaved.id
        LEFT JOIN valvesSaved vs ON vs.id_cilindersaved = cilindersaved.id
		LEFT JOIN typecilinders ts ON ts.code LIKE '%'|| cilindersaved.omologation || '%'
        WHERE  cilindersaved.id = '${args}'
        `);
    },
    readPendingCilinderPhoto : async()=>{
        try {
        const cilinders = await allAnsWer(`SELECT * FROM pendingCilindersPhoto WHERE 1 ORDER BY id DESC LIMIT 30`);
        return {status : true , message : null , response : cilinders}
        } catch (error) {
        return badResponse(error , "Debido a un error inesperado no se pudo acceder a los cilindros");
        }
    },
    readAllTypeCilinders: async()=>{
        return await allAnsWer(`SELECT id, code, brand, matricula,modelo FROM typecilinders WHERE 1 ORDER BY id DESC`)
    },
    readInsideid : async()=>{
        const insideidCil = await allAnsWer(`SELECT insideid FROM cilindersaved WHERE 1 ORDER BY id DESC LIMIT 1`);
        return  !insideidCil.length ? 1 : insideidCil[0]["insideid"] + 1 ;
    },
    readOnlyCilinderPendingPhoto : async({code , omologation})=>{
        try {
            const cilinder = await allAnsWer(`SELECT * FROM "pendingCilindersPhoto" WHERE code='${code}' AND omologation='${omologation}'`);
            return {status : true , response : cilinder}
        } catch (error) {
            console.error(error);
            return {status : false , message : "Debido a un error inesperado no se obtener el cilindro"}
        }

    },
    updateValve : (args)=>{
        console.log(args.strJoin);
        const {strJoin , idCilinder} = args;

        return runAnswer(`UPDATE valvesSaved SET ${strJoin.join(",")} WHERE id_cilindersaved=${idCilinder} `);
    },
    updateCilinder : ({data , idCilinder})=>{
        const joinedData = Object.keys(data).reduce((array , key)=>{
            array.push(`${key}='${data[key]}'`);
            return array
        } , []).join(",");

        return runAnswer(`UPDATE cilindersaved SET ${joinedData} WHERE id='${idCilinder}'`);
    },
    updateTypeCilinder : ({values , id})=>{
        return runAnswer(`UPDATE typecilinders SET ${values} WHERE id ='${id}'`);
    },
    updatePendingCilinderPhoto : async(keys , id)=>{
        try{
            await runAnswer(`UPDATE pendingCilindersPhoto SET ${keys.join(",")} WHERE id_cilindersaved='${id}'`);
            console.log("registro actualizado")
            return {status : true , message : "Registro actualizado con éxito"}
        }catch (error){
            return badResponse(error , "Debido a un error inesperado no se pudo actualizar el cilindro")
        }
    },
    updatePendingCilinderPhoto :async (values , id )=>{
        try{
            await runAnswer(`UPDATE pendingCilindersPhoto SET ${values.join(",")} WHERE id_cilindersaved='${id}' `); 
            console.log("registro actualizado")
            return {status : true , message : "Registro actualizado con éxito"}
        }catch (error){
            return badResponse(error , "Debido a un error inesperado no se pudo actualizar el cilindro")
        }
    },
    delteTypeCilinder : (args)=>{
        return runAnswer(`DELETE FROM typecilinders  WHERE id='${args}' `);
    }
}

// private helpers
function badResponse (error , message ){
    console.error(error);
    return {status : false , message : message}
}

function succesResponse(args){
    return {status : true , response : args?? null}
}

module.exports = { mainDb , answers }