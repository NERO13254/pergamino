const {allAnsWer , runAnswer } = require("../../db/dbRed");

const answers = {
    readCilinderData : ()=>{
        return allAnsWer(`
        SELECT cs.* ,
        (vs.obs) AS result_valve,
        (vs.omologation ) AS omologation_valve,
        (vs.serialnumber) AS serialnumber_valve,
        vs.repair


        FROM cilindersaved cs
        LEFT JOIN valvesSaved vs ON vs.id_cilindersaved=cs.id
        WHERE cs.id = '${localStorage.getItem("idCilinderSaved")}'
        `)
    },
    corroborateIfExistsTypeCilinder2 : async(insideid , omologation)=>{
        const [{type}] = await allAnsWer(`SELECT type FROM typecilinders WHERE code ='${omologation}'`);
        const cilType2 = await allAnsWer(`SELECT * FROM cilinderType2 WHERE insideid='${insideid}' `);

        return [type , cilType2];
    },
    updateCilinder2 :(id, data)=>{
        return runAnswer(`UPDATE cilinderType2 SET optionsSelected='${JSON.stringify(data)}' WHERE insideid='${id}'`);
    },
    insertCilinderType2 : (id,data)=>{
        return runAnswer(`INSERT INTO cilinderType2 (insideid,optionsSelected)VALUES('${id}','${JSON.stringify(data)}')`);
    }
}

module.exports = {answers};