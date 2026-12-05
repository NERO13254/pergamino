const puppeteer = require('puppeteer');

const { page1 , page2} = require('./browserController');



async function browserNavigator(url , args) {
    const page = url=='PEC' ? await page1(args) : await page2(args);

    let urlContent = url=='PEC'
        ? "https://www.enargas.gov.ar/secciones/gas-natural-comprimido/sic-gnc/consultas/pec/consultas-operaciones-pec.php"
        : "https://www.enargas.gov.ar/secciones/gas-natural-comprimido/sic-gnc/consultas/idi/consultas-idi.php";

    // intenta abrir la página de consultas de operaciones PEC
    await page.goto(urlContent);


    // Corrobora la Url actual
    const currentUrl = page.url();
    const isNotLoggedIn = await page.evaluate(() => {return document.querySelector(".alert")}); 

    // Si fue redirigido al login se loguea
    if(currentUrl.includes("/sic.php")){
        await login(urlContent , page , args);
    }else if(isNotLoggedIn){
        await login(urlContent , page , args);
    }

    // retorna la pagina en la seccion "operaciones pec"
    return page;


}


// si no está logueado, inicia sesión
async function login(urlContent , page , args) {

    console.log("entró en el login");

    // obtiene las credenciaes de db
    //const data  = args.user;
    //console.log(data);
    
    // Rellenar el login
    await page.type("#usuario", args.user);
    await page.type("#password-sic", args.password);

    await page.click("#btn-sic");
    await page.waitForNavigation();

    await page.goto(urlContent);
}

module.exports = {
    browserNavigator
}