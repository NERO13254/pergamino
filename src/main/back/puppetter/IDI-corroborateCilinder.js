const puppeteer = require ("puppeteer")
const fs = require("fs");
const { pathController } = require("./pathController");


async function IDIopenSection(page,data) {

    

    const brandContent = String(data.brand).toUpperCase().trim();
    const serialContent = data.serialnumber;


    // selecciona el tipo de consulta , y espera a que se carguen los select
    await page.click("#tipo-consulta-idi");
    await page.select("#tipo-consulta-idi" , "CilindroIDI");
    
    await page.waitForSelector("#marca" , {visible : true});


    // selecciona a marca del cilindro
    await page.click("#marca");

    // filtra la marca
    const brandFilter = await page.$eval(
        "#marca",
        (select, brandContent) => {
            const options = Array.from(select.options);
            const found = options.find(option => option.textContent.trim().toUpperCase() === brandContent);
            return found ? found.value : null;
        },
        brandContent
    );

    // selecciona la marca
    await page.select("#marca" , brandFilter);
    await page.type("#nro-serie" , serialContent);

    // presiona el boton de submit 
    await page.click("#consulta-op-idi");
    await page.waitForSelector("#div-detalle-previo-idi" , {visible: true});
    
    // obtiene la ruta donde se debe guardar el pdf
    const dayDestination = await pathController(data);
    
    // crea el nombre del pdf
    let date            = new Date();
    let folderCilinder  = `${data.omologation}-${data.serialnumber.replace(/\//g ,"-")}-IDI.PDF`;
    let pathPdf         = dayDestination+`\\${folderCilinder}`;

    // guarda la pagina como PDF en la ruta establecida
    await page.pdf({ path: pathPdf , format: 'A4' });
}

module.exports = {
    IDIopenSection
}