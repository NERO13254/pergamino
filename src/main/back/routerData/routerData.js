
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { updatePendingCilinder } = require("./updatePendingCilinder");
const multer = require("multer");
const { answers } = require("../../mainDb");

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


    const uploadsDirectory = "C:/pergamino/uploads";
    const cylindersDirectory = "C:/pergamino/pdfCilindros";
    fs.mkdirSync(uploadsDirectory, { recursive: true });

    const storage = multer.diskStorage({
        destination: (_req, _file, cb) => {
            cb(null, uploadsDirectory);
        },
        filename: (_req, file, cb) => {
            const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
            cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
        }
    });

    const upload = multer({ storage });
    const cpUpload = upload.fields([
        { name: "imgCil", maxCount: 10 },
        { name: "imgValve", maxCount: 10 }
    ]);

    const handleUploadError = (req, res, next) => {
        cpUpload(req, res, (error) => {
            if (!error) {
                return next();
            }

            console.error(error);
            const status = error instanceof multer.MulterError ? 400 : 500;
            return res.status(status).json({
                ok: false,
                message: error.message
            });
        });
    };

    app.post("/noroestecil/createImg", corroborateToken, handleUploadError, async (req, res) => {
        let obj;
        try {
            obj = JSON.parse(req.body.cilinderData);
        } catch {
            return res.status(400).json({
                ok: false,
                message: "cilinderData debe contener un JSON válido"
            });
        }

        if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
            return res.status(400).json({
                ok: false,
                message: "cilinderData debe ser un objeto JSON"
            });
        }

        const dateParts = typeof obj.date === "string" ? obj.date.split("/") : [];
        const validDate = dateParts.length === 3 &&
            /^\d{4}$/.test(dateParts[0]) &&
            /^\d{2}$/.test(dateParts[1]) &&
            /^\d{2}$/.test(dateParts[2]);
        const validFolderPart = (value) =>
            typeof value === "string" && /^[A-Za-z0-9_-]+$/.test(value);
        const id = String(obj.id_cilindersaved || "");

        if (!validDate || !validFolderPart(obj.code) ||
            !validFolderPart(obj.omologation) || !/^\d+$/.test(id)) {
            return res.status(400).json({
                ok: false,
                message: "cilinderData requiere date (YYYY/MM/DD), id_cilindersaved, code y omologation válidos"
            });
        }

        const imagenesCilindro = req.files.imgCil || [];
        const imagenesValvula = req.files.imgValve || [];
        const imagenes = [...imagenesCilindro, ...imagenesValvula];

        try {
            const destination = path.join(
                cylindersDirectory,
                ...dateParts,
                `${obj.code}-${obj.omologation}`
            );
            await fs.promises.mkdir(destination, { recursive: true });

            for (const image of imagenes) {
                await fs.promises.copyFile(
                    image.path,
                    path.join(destination, path.basename(image.filename))
                );

                await fs.promises.rm(image.path);
            }

            const values = [
                `imgValve='${imagenesValvula.length}'`,
                `imgCilinder='${imagenesCilindro.length}'`
            ];
            const updateResult = await answers.updatePendingCilinderPhoto(values, id);

            if (updateResult && updateResult.status === false) {
                throw new Error(updateResult.message);
            }

            return res.json({
                ok: true,
                uploaded: imagenes.length,
                destination
            });
        } catch (error) {
            console.error("Error al procesar las imágenes:", error);
            return res.status(500).json({
                ok: false,
                message: error.message
            });
        }
    });
    return app;
}


// private helpers 
module.exports = { routerData }