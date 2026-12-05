const { allAnsWer } = require("../../db/db")

async function readCilindersFromDb() {
    
    try {
        // obtiene los cilindros desde db mediante allAnsWer
        const cilinders = await allAnsWer(`SELECT * FROM cilindersaved WHERE 1 ORDER BY id DESC `);
        return {status : true , response : cilinders}

    } catch (error) {
       console.error(error);
       return {status : false , message : "No se pudieron obtener los cilindros"} 
    }

    
}

module.exports = { readCilindersFromDb }