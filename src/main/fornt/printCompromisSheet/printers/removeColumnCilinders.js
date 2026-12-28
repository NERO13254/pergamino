function removeColumnCilinders(e){
    if(e.target.className != "removeRowCilinder") return; 

    e.target.parentNode.remove();
}

module.exports = { removeColumnCilinders }