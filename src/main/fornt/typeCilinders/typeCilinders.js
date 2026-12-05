import { createNewCilinder } from '../../back/typeCilinders/createNewCilinder';
import '../views/typeCilinders.css';

const { startSearchCilinder } = require("./viewCilinders/startSearchCilinder");
const { searchCilinder } = require("./viewCilinders/searchCilinder");
const { seeAllCilinderData } = require("./viewCilinders/seeAllCilinderData");
const { modifyCilinder } = require("./viewCilinders/modifyCilinder");
const { removeCilinder } = require("./viewCilinders/removeCilinder");
const typeCilindersContent= document.getElementById("typeCilindersContent");
const chargeNweClilinder = document.getElementById("chargeNweClilinder");


// variable que contiene el div del cilindro seleccinado
var cilnderSelected = "";

window.onload = async()=>{

    // imprime los cilindros en el HTML
    await startSearchCilinder();

    // busca el cilindro especificado
    document.getElementById("searchCilinder").addEventListener("keyup" , async(e)=>{
        if(e.target.value.length>=3){
            searchCilinder(e.target);
        }else{
            document.getElementById("resultsOfSearch").style.display='none'
        }
    })  

    // al seleccionar algun cilindro de la lista despliega todos los datos de este
    document.getElementById("typeCilindersContent").addEventListener("click" , (e)=>{
        if(e.target.getAttribute("type")=="checkbox"){
            // despliega el div para modificar el cilindro y asigna el cilindro seleccionado a la variable global
            seeAllCilinderData(e.target);
            cilnderSelected = e.target.parentNode;
        }
    });

    // al cancelar la modificacion del cilindro 
    document.getElementById("cancelModification").addEventListener("click" , ()=>{
        document.getElementById("specificDataCilinder").style.display='none';
    })

    // al presionar guardar en el cilindro a modificar
    document.getElementById("saveModified").addEventListener("click" , async()=>{
        await modifyCilinder();
        await startSearchCilinder();
        document.getElementById("specificDataCilinder").style.display='none';
    });

    // al presionar Eliminar en el cilndro a modificar
    document.getElementById("removeCilinder").addEventListener("click" , async()=>{
        await removeCilinder();
        await startSearchCilinder();
        document.getElementById("specificDataCilinder").style.display='none';
    });

    // logica del boton agregar nuevo cilindro
    chargeNweClilinder.addEventListener("click" ,()=>{
        document.getElementById("newCilinder").style.display='grid';
    });
    document.getElementById("cancelNewCilinder").addEventListener("click" , ()=>{
        document.getElementById("newCilinder").style.display='none';
    })

    document.getElementById("newCilinder").addEventListener("submit" , async(e)=>{
        e.preventDefault();
        console.log("creando")
        await createNewCilinder(e);
        await startSearchCilinder();
        document.getElementById("newCilinder").style.display='none';
    });
    
}