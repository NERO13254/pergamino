const { glossary } = require("./glossary");

async function printDataInDom(obj , append ) {

    const fragment = document.createDocumentFragment();


    const {cilindersAndValves , regulators , ...dataObj} = obj;


    // insert cilinders and valves in fragment 
    JSON.parse(cilindersAndValves)?.forEach((obj , i)=>{
        fragmentCreator(obj,fragment,i);
    });

    // insert regulators in fragment 
    JSON.parse(regulators)?.forEach((obj , i )=>{
        fragmentCreator(obj,fragment,i);
    });


    // insert values in fragment
    fragmentCreator(dataObj , fragment, "");

    append.append(fragment);
}

// private helpers
function strongCreator(idStrong , strongValue , strongReference){
    let strong = document.createElement("strong");
    strong.id = idStrong;
    strong.className = "pMove";
    strong.innerHTML = `
    ${strongValue.toUpperCase()}
    <div class='referenceContent' id='${idStrong}Reference'>
        <p>${strongReference}</p>
    </div>
    `
    return strong;
}

function fragmentCreator(obj , fragment , i){
    Object.keys(obj).forEach(key =>{
        let letterInclude = Object.keys(glossary).filter(data=> key.includes(data));
        const strong = strongCreator(key+i , obj[key], `${glossary[letterInclude[0]]} ${i}`);
        fragment.append(strong);
    });
}

module.exports = {printDataInDom}