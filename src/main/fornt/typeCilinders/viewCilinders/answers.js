//const { allAnsWer, runAnswer } = require("../../../../db/db");


const answers = {
    readLikeCilinders : ()=>{
        //return allAnsWer(`SELECT id, code, brand, matricula,modelo FROM typecilinders WHERE 1 ORDER BY id DESC LIMIT 30 `);
    },
    readOnlyCil : (code)=>{
        //return allAnsWer(`SELECT * FROM typecilinders WHERE code ='${code}' `);
    },
    updateCilinder : (values , id ) =>{
        //return runAnswer(`UPDATE typecilinders SET ${values} WHERE id ='${id}'`);
    },
    delteCilinder : (id) =>{
        //return runAnswer(`DELETE FROM typecilinders  WHERE id='${id}' `);
    }
}

module.exports = {
    answers
}