function insertInputData(obj){
    console.log(obj);

    Object.keys(obj).forEach(key=>{
        const div = document.getElementById(key);
        if(!div) {return}

        div.value = obj[key];
    });

}

module.exports = { insertInputData }