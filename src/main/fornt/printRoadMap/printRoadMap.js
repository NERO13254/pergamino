import '../views/printRoadMap.css';
const { printDataInDom } = require("./printRoadMap/printDataInDom");


window.onload = async()=>{

    
    const [row] = await window.pergamino.readCilinderData(localStorage.getItem("idCilinderSaved"));
    
    // print cilinder data in html 
    printDataInDom(row);

    printRoadMap.addEventListener("click", async()=>{
        window.print();

        //window.close();
    });
}