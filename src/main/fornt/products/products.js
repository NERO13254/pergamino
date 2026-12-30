import '../styles/products.css'
import { listeners } from './products/listeners';
import { domElements } from './products/printers/domElements'
import { printProducts } from './products/printers/printProducts';

window.onload = async()=>{
    const uiElements = domElements();


    printProducts( uiElements.defaultProducts);

    listeners(uiElements , defaultProducts.response);
}