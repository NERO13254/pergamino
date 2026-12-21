async function readCilinder(id) {
    console.log(id);
    const cilinder = await window.pergamino.readCilinderForCommitmentShet(id);
    
    if(!cilinder.length){return}

    const keys = Object.keys(cilinder[0]);

    console.log(cilinder[0])

    keys.forEach(key=>{
       const input = document.getElementById(key); 
       if(input){
        input.value = String(cilinder[0][key]).toUpperCase().trim();
       }
    });


}


module.exports = { readCilinder }