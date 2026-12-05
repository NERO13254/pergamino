const { pathController } = require("./pathController");

async function collectWebDataCilinder(page , lastElement , cilinderInfo) {
    
    const browser = page.browser();

    // 1. Espera específicamente a que la página actual abra una nueva pestaña/ventana
    const [newTarget] = await Promise.all([
        browser.waitForTarget(target => target.opener() === page.target()),
        lastElement.click()
    ]);

    // 2. Obtiene la instancia Page de esa nueva ventana
    const newPage = await newTarget.page();
    //await newPage.bringToFront();

    // 3. Espera a que el DOM y los datos de la nueva ventana terminen de cargar
    //await newPage.waitForNavigation({ waitUntil: "networkidle2" }).catch(() => {});

    console.log("espero que la pagina cargue")
    await newPage.waitForSelector("#tablacil .tablesaw-cell-content" , {visible: true, waitUntil: "networkidle2"});



    // obtiene los datos generales
    let dataContent = await newPage.evaluate(()=>{
        
        // obtine los datos del cilindro
        let dataContent = {};
        const elements = Array.from(document.querySelectorAll("#tablacil table tbody tr"));
        
        let arrayCilContent = [];
        elements.map((data,index)=>{
            let objCil = {}
            let infoData = Array.from(data.querySelectorAll("td"));
            infoData.forEach(data=>{
                objCil[data.children[0].textContent]=data.children[1].textContent.trim();
            });
            arrayCilContent.push(objCil);
        });
        dataContent["cilinders"] = arrayCilContent;

        // obtiene todoodos los datos de la pagina
        const allData = Array.from(document.querySelectorAll(".well small"));
        
        allData.forEach(element => {
            
            let dataContainer = element.textContent.replace(/\s+/g,"").split(":");
            let name = dataContainer[0];

            // filtra los datos relevantes y los añade al array
            if(name == "ObleaActual" || name == "Código" || name=="CodigoTaller" || 
                name == "Marca" || name=="Año" || name == "Modelo" || name=="Uso" || name=='Dominio'|| name=="Marca"||name=="Dominio"
            ){
                dataContent[name]=dataContainer[1];
            }
        });

        // obtiene los datos del regulador
        let arrayRegulator = [];
        let regulatorObj = {}
        let generalData = Array.from(document.querySelectorAll("#tablareg span.tablesaw-cell-content"));
        generalData.forEach((element, index) => {
            regulatorObj["regulator"+index] = element.textContent;
        });
        arrayRegulator.push(regulatorObj);
        dataContent["regulator"] = arrayRegulator;

        // obtiene los datos de la valvula

        let valveData = Array.from(document.querySelectorAll("#tablavalcil tbody tr"));
        // obtiene todas los contenedorres de valvulas
        const valvesArray = [];
        
        valveData.forEach((element , index) => {
            let content = {};
            // selecciona las valvulas que no están en rojo
            if(element.className!="bg-tomate"){
                let txtData = Array.from(element.querySelectorAll("span"));
                
                // recorre los datos de la valvula y los inserta en "content"
                txtData.forEach((data,indexData)=>{
                    content["valve"+indexData] = data.textContent.trim();
                });
                content["typeOperationValve"]='S';
                valvesArray.push(content);
            }
            
        });
        dataContent["valves"] = valvesArray;

        return dataContent;
    })

    console.log("obtuvo la tabla de datos generales")
    
    
    // obteine la ruta donde se guarda el pdf
    let path = await pathController(cilinderInfo);

    console.log("arma el path");
    console.log(path);

    let namePdf = path+`\\${cilinderInfo.omologation}-${cilinderInfo.serialnumber.replace(/\//g ,"-")}-PEC.PDF`;

    console.log(namePdf);

    await newPage.pdf({
        path: namePdf,
        format: 'A4',
        printBackground: true
    });

    console.log("creo el documento pdf ")



    console.log("debe retornar ");
    console.log(JSON.stringify(dataContent))
    // retorna los datos en forma de string
    return JSON.stringify(dataContent);
}

module.exports = {
    collectWebDataCilinder
}