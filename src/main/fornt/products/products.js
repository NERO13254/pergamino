import '../styles/products.css'
import { listeners } from './products/listeners';
import { domElements } from './products/printers/domElements'
import { printProducts } from './products/printers/printProducts';

window.onload = async()=>{
    const uiElements = domElements();

    const defaultProducts = await window.pergamino.readAllProducts();

    printProducts(defaultProducts.response , uiElements.defaultProducts);

    listeners(uiElements , defaultProducts.response);
}