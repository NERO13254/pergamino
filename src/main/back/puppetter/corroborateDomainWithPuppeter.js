const { browserNavigator } = require("./browserNavigator");
const { collectWebDataCilinder } = require("./collectWebDataCilinder");

async function corroborateDomainWithPuppeter(args) {
    const page = await browserNavigator("PEC" , args);

    await page.waitForSelector("#tipo-consulta" , {visible : true , waitUntil: 'networkidle2'});

    await page.evaluate((optionTextContent)=>{
        const select = document.getElementById("tipo-consulta");
        const options = select.querySelectorAll("option");
        
        const optionFiltered = Array.from(options).find(option => option.textContent.trim().toLocaleLowerCase() === optionTextContent);
        if(optionFiltered){
            select.value = optionFiltered.value;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }

    } , "dominio");

    await page.waitForSelector("#dominio" , {visible : true , waitUntil : 'networkidle2'});
    await page.type("#dominio" , args.domain);

    await page.click("#consulta-op");

    // show operations 
    await page.waitForSelector("#detalle-operacion" , {visible : true  , waitUntil : "networkidle2"});

    // click last operation 
    const buttons = await page.$$("#detalle-operacion .text-primary");
    if(!buttons.length ) return [];

    const lastRegister = await buttons[buttons.length-1];
    const scrappingData = await collectWebDataCilinder(page,lastRegister , null);
    
    return scrappingData;
}

module.exports = { corroborateDomainWithPuppeter }