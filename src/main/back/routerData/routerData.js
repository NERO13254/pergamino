
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { updatePendingCilinder } = require("./updatePendingCilinder");
const multer = require("multer");
const { answers } = require("../../mainDb");
//const { postgresQuery } = require("../../db/posgreSQL/db");

async function routerData() {



    const app = express();
    // Configuración estricta y abierta para soportar preflight de aplicaciones móviles
    app.use(cors({
        origin: '*', // Permite que tu app de Capacitor se conecte desde cualquier lado
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: [
            'Content-Type', 
            'Authorization', 
            'authorization', 
            'ngrok-skip-browser-warning' // Crucial para que Ngrok no rebote la petición
        ],
        credentials: true
    }));

    // Middleware intermedio para asegurar que toda petición OPTIONS responda exitosamente con los headers
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, authorization, ngrok-skip-browser-warning');
        
        if (req.method === 'OPTIONS') {
            return res.sendStatus(204);
        }
        next();
    });


    app.use(express.json());

    function corroborateToken(req , res , next){
        const postAuth = req.headers["authorization"];
        const auth = '12345';

        if(postAuth === auth){
            next();
        }else{
            res.status(401).json({status : false , message : "Error de conexión"});
        }
    }

    app.get("/noroestecil/pendingCilinders" , corroborateToken , async(req , res)=>{
        try {
            const pendingCilinders = await answers.readPendingCilinderPhoto();
            res.json(pendingCilinders);
        } catch (error) {
            console.error(error);
            res.status(500).json({status : false , message : "Error al leer los registros"})
        }        
    });

    app.post("/noroestecil/updateCilnder" , corroborateToken , async(req , res)=>{
        res.json({
            status:true , 
            message : "datos enviados"
        })
        
        try {
            const obj = req.body;
            const {keys , id } = await updatePendingCilinder(obj);
            await answers.updatePendingCilinderPhoto(keys , id );
        } catch (error) {
            console.error(error);
        }
    });

    const storage = multer.diskStorage({
        destination : (req , file , cb)=>{
            cb(null , "C:/noro/uploads/")
        },
        filename : (req , file , cb)=>{
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
            cb(null, file.fieldname + '-' + uniqueSuffix + ".jpg");
        }
    })

    const upload = multer({ storage : storage });
    const cpUpload = upload.fields([
        { name: 'imgCil', maxCount: 10 },
        { name: 'imgValve', maxCount: 10 }
    ]);
    app.post("/noroestecil/createImg", corroborateToken, cpUpload , async(req, res) => {

        res.json({
            ok: true,
            file: req.file
        });

        const obj = JSON.parse(req.body.cilinderData);
        const folderDate = obj.date;

        const imagenesCilindro = req.files['imgCil'] || [];
        const imagenesValvula = req.files['imgValve'] || [];

        const values = [`imgValve='${imagenesValvula.length}'`, `imgCilinder='${imagenesCilindro.length}'` ];
        const id = obj["id_cilindersaved"];

        await answers.updatePendingCilinderPhoto( values , id );
        
        const folderContent = fs.readdirSync("C:/noro/uploads/", {encoding:"utf-8" , recursive:true});
        
        folderContent.forEach(imgName =>{
            const folder = "\\\\sandra\\Compartida\\db\\pdfCilindros\\"+folderDate+"/"+`${obj.code}-${obj.omologation}`;
            const route = folder+"/"+imgName;



            if(!fs.existsSync(folder)){ fs.mkdirSync(folder , {recursive:true}) }

            fs.copyFileSync(`C:/noro/uploads/${imgName}` , route);

            fs.rmSync(`C:/noro/uploads/${imgName}`);
        });

        console.log("imagenes copiadas a sus directorios correspondientes");
    });
    return app;
}


// private helpers 
module.exports = { routerData }