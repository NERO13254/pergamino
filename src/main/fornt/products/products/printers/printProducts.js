function printProducts(arrayObj , div){
    
    if(!arrayObj || !arrayObj.length){ return }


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