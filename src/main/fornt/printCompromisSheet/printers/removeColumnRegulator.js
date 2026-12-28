function removeColumnRegulator(e){
    if(e.target.className != "removeDinamycRowRegulator") return;
    e.target.parentNode.parentNode.remove();
}

module.exports = { removeColumnRegulator }