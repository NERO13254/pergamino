import "../styles/printWafer.css";

const { printDataInDom } = require("./printers/printDataInDom");
const { insertPositionStylesInStrong } = require("./printers/insertPositionStylesInStrong");
const { saveUbication } = require("./printers/saveUbication");


const saveChanges           = document.getElementById("saveChanges");
const printSheet            = document.getElementById("printSheet");


window.onload = async()=>{

    let pathContent = "C:\\pergamino\\ubicaciones.txt";
    const elementContainerDom = document.getElementById("elementsContainer");
    const args = JSON.parse(localStorage.getItem("tempCilData"));

    // insert elements strong in DOM
    await printDataInDom(args , elementContainerDom);

    // insert strong positions in HTML
    await insertPositionStylesInStrong(pathContent);
   

    // actuaiza las ubicaciones del txt
    saveChanges.addEventListener("click" , ()=>{
        saveUbication(pathContent);
    });

    let ofsetX , ofsetY ;
    let isDragging          = false;
    let elementContainer    = "";
    let X                   = "";
    let Y                   = "";
    
    // al hacer click en un elemento del contenedor principal se captura la posición del cursor y la del div
    document.getElementById("elementsContainer").addEventListener("mousedown" , (e)=>{
        if(e.target.className == "pMove"){
            isDragging = true;
            ofsetX= e.clientX - e.target.getBoundingClientRect().left - window.scrollX;
            ofsetY = e.clientY - e.target.getBoundingClientRect().top - window.scrollY;

            elementContainer = e.target;
        }
    });

    document.addEventListener("mousemove" , (e)=>{
        if(isDragging){
            X = e.clientX -ofsetX;
            Y = e.clientY -ofsetY;

            elementContainer.style.left = `${X}px`;
            elementContainer.style.top = `${Y}px`;
        }
    });

    document.addEventListener("mouseup" , async()=>{
        isDragging = false;
        elementContainer = "";
        X = "";
        Y = "";
    });

    printSheet.addEventListener("click" , ()=>{
        window.print();
        window.close();
    });
}