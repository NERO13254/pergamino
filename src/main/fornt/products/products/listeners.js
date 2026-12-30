const { processForm } = require("../../../back/products/processForm");
const { printSearchResults } = require("../../../utilities/printSearchResults");
const { searcher } = require("../../../utilities/searcher");
const { shortAlert } = require("../../../utilities/shortAlert");
const { printProducts } = require("./printers/printProducts");

function listeners(elements , products){

    // al presionar + nuevo abre el controlador de productos
    elements.newProduct.addEventListener("click" , ()=>{
        elements.newProductController.classList.toggle("show");
    });

    // al presionar cancelar en el controlador de productos
    elements.closeNewProductController.addEventListener("click" , ()=>{
        elements.newProductController.classList.toggle("show");
    });

    // al presionar el botón modificar de algún prodcuto despliega el controlador para modificar prodcuto
    elements.productList.addEventListener("click" , (e)=>{
        if(e.target.textContent != 'Modificar' && e.target.tagName != 'BUTTON'){ return }

        const nameProduct = e.target.parentNode.children[0].textContent.trim().toUpperCase();
        const product = searcher(products, nameProduct , "name");
    });

    // al presionar cancelar en el controlador para modificar productos
    elements.closeModifyProductController.addEventListener("click" , ()=>{
        elements.modifyProduct.classList.toggle("show");
    });

    // al enviar el formulario (presionar guardar en nuevo producto)
    elements.newProductController.addEventListener("submit" , async(e)=>{
        e.preventDefault();
        // procesa los datos del form
        const productStatus = processForm(e);
        if(!productStatus.status){
            return shortAlert("Error al guardar" , productStatus.message , elements.statusDiv);
        }

        // inserta los datos en db
        const isCreated = await window.pergamino.createProudct(productStatus.response);
        if(!isCreated.status){
            shortAlert("Error al crear el registro" , isCreated.message , elements.statusDiv);
        }

        elements.newProductController.classList.toggle("show");
        printProducts(elements.defaultProducts);
    });

    // buscador
    elements.searcher.addEventListener("keyup" , (e)=>{


        const value = e.target.value.trim().toUpperCase();
        const filteredValues = searcher(value , products , "name");
        printSearchResults({value , serachDiv:elements.searcher , hiddenClassName:"show" , arrayObj : filteredValues});



        
        
        //elements.searcher
    });
}

module.exports = { listeners }