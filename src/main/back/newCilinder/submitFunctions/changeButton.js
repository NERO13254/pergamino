async function changeButton(param , button) {
    
    if(param == "saving"){
        button.disabled= true;
        button.textContent = 'Guardando . . .';
    }else{
        button.disabled= false;
        button.textContent = 'Guardar';
    }
}

module.exports = { changeButton }