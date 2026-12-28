import "../styles/printCompromisSheet.css"
import { listeners } from "./listeners/listeners";
import { insertDates } from "./printers/insertDates";
import { uiValues } from "./printers/uiValues";

window.onload = ()=>{
    // obtención de datos del dom 
    const res = uiValues();
    if(!res.status) return console.error(res.message);
    const uiElements = res.response;


    // inserta las fechas de revision y vencimiento
    insertDates(uiElements);

    listeners(uiElements);
}