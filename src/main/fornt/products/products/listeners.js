const { processForm } = require("../../../back/products/processForm");
const { shortAlert } = require("../../../utilities/shortAlert");

function listeners(elements , products){

    // al presionar + nuevo abre el controlador de productos
    elements.newProduct.addEventListener("click" , ()=>{
        elements.newProductController.classList.toggle("show");
    });

    // al presionar cancelar en el controlador de productos
    elements.closeNewProductController.addEventListener("click" , ()=>{
        elements.newProductController.classList.toggle("show");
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
    });

    // buscador
    elements.searcher.addEventListener("keyup" , (e)=>{
        searcher(e.target.value.trim().toUpperCase() , products);
    });
}

module.exports = { listeners }