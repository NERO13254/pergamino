async function printProducts(div){

    const res = await window.pergamino.readAllProducts();
    div.innerHTML='';

    if(!res.status){
        return {status : false , message : res.message}
    }

    const arrayObj = res.response;
    // si no recibe
    if(!arrayObj || !arrayObj.length){ 
        return {status : true , message : ""}
    }


    const fragment = document.createDocumentFragment();
    arrayObj.forEach(obj => {
        let div = document.createElement("div");
        div.className = 'productContent';
        div.innerHTML = `
        <strong>${String(obj.name).toUpperCase()}</strong>
        <strong>${Number(obj.stok).toLocaleString()}</strong>
        <strong>$${Number(obj.value).toLocaleString()}</strong>
        <button>Modificar</button>
        `;

        fragment.append(div);
    });


    div.append(fragment)
}

module.exports = { printProducts }