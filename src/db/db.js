const path = require("path");
const sqlite = require("sqlite3");
const fs = require("fs");

let db = null;

// Función interna para asegurar que la base de datos se abra solo cuando app esté lista
function getDB() {

    try {
        
        if (!db) {
            const dbPath = "C:/pergamino/db.db";
            
            // si no encuentra el archivo .db entonces lo crea al igual que al directorio
            if(!fs.existsSync(dbPath)){
                fs.mkdirSync("C:/pergamino" , {recursive : true});
                
                fs.writeFileSync(dbPath,"");
            }
            
            // abre la conexión segura hacia db
            db = new sqlite.Database(dbPath, (err) => {
                if (err) console.error("Error al abrir la BD:", err.message);
            });
            
        }
        return db;
    } catch (error) {
        console.error(error);
    }
}

async function allAnsWer(answer) {
    const database = getDB(); // Obtenemos la conexión segura
    return new Promise((resolve, reject) => {
        database.all(answer, (err, row) => {
            if (err) {
                console.log(answer);
                reject(err.message);
            } else {
                resolve(row);
            }
        });
    });
}

async function runAnswer(answer) {
    const database = getDB(); // Obtenemos la conexión segura
    try {
    
        new Promise((resolve, reject) => {
            // IMPORTANTE: Cambiamos a una función tradicional 'function(err)' 
            // para que 'this.changes' funcione correctamente con sqlite3
            database.run(answer, function (err) {
                if (err) {
                    console.log(answer);
                    reject(err.message);
                } else {
                    // 'this' ahora contiene correctamente .changes y .lastID
                    resolve({ changes: this.changes, lastId: this.lastID });
                }
            });
        });

        return {status : true }
    } catch (error) {
        console.error(error);
        return {status : false , message : "No se pudo actualizar el registro debido a un error inesperado"}
    }
}

module.exports = {
    allAnsWer,
    runAnswer
};
