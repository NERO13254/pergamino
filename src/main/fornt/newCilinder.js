import { cilinderMapper } from '../back/newCilinder/cilinderMapper';
import { domElements } from '../back/newCilinder/domElements';
import { handlerCilinder } from '../back/newCilinder/handlerCilinder';
import { insertCilinderDataInDom } from '../back/newCilinder/insertCilinderDataInDom';
import { insertComplementaryData } from '../back/newCilinder/insertComplementaryData';
import { submitFunctions } from '../back/newCilinder/submitFunctions/submitFunctions';
import './views/newCilinder.css';

window.onload = async()=>{
    let idCilinder = localStorage.getItem("idCilinderSaved");

    const elements = domElements();
    const insertData = (obj)=> insertCilinderDataInDom(obj,elements);


    if(idCilinder){
        // obtiene de la capa de servicios el cilindro
        const cilinderData = await window.pergamino.readOnlyCilinder(idCilinder);
        console.log(cilinderData);

        if (cilinderData.length>0) {
            insertData(cilinderData[0]);
        }
    }


    document.getElementById("corroborateCilinderInEnargas").addEventListener("click" , async(e)=>{JSON.parse(localStorage.getItem("webCredentials"))
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("webCredentials"));
        const date = new Date();
        const newDate = `${date.getFullYear()}/${date.getMonth()+1}/${ date.getDate()}`;
        const chekeddate = document.getElementById("chekeddate").textContent;

        const dateOfRevision = chekeddate == ""? newDate : chekeddate;

        
        const args = {
            "omologation" : document.getElementById("omologation").value.trim(),
            "serialnumber": document.getElementById("serialnumber").value.trim(),
            "brand" : document.getElementById("brand_view").textContent.trim(),
            "user" : user.user,
            "password" : user.password ,
            "googlePath" : localStorage.getItem("googlePath"),
            "date" : dateOfRevision
        };

       const obj = await window.pergamino.corroborateCilinderWithPuppetter(args);
       const parseData = typeof obj === "string" ? JSON.parse(obj) : obj;


       insertComplementaryData(parseData , elements);
       const dataProcesed =  cilinderMapper({parseData , pendingCil : {} } , document.getElementById("serialnumber").value.trim());
       console.log(dataProcesed);

       insertData(dataProcesed);
    });

    document.getElementById("thinknessController").addEventListener( "click" , ()=>{
        elements.measureMentCilinder.classList.toggle("hidden");
    });

    document.getElementById("complementaryCilinderssBtn").addEventListener("click" , ()=>{
        elements.complementaryDataContent.classList.toggle("hidden");
    });

    document.getElementById("omologation").addEventListener("focusout" , async(e)=> {
        handlerCilinder(e , {elements  , insertData})
    });

    document.getElementById("sendCilinderData").addEventListener("submit" , async(e)=>{
        e.preventDefault();
        const savedCilinderId = await submitFunctions(e,{elements , idCilinder});
        if (savedCilinderId === undefined) return;

        window.pergamino.refreshCilinderList();
        localStorage.removeItem("idCilinderSaved");
        //window.close();
    });
}