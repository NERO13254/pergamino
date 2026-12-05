function succesAlert(title,message , ammounButtons , idButton, textContentBtn, append){
    append.innerHTML="";

    console.log(append)
    let div = document.createElement("div");
    div.className='succesAlertContent';
    div.innerHTML = `
    <strong class='titleSucces'>${title}</strong>
    <strong class='messageSucces'>${message}</strong>
    <div class='iconContent'>
        <p>✓</p>
    </div>
    `;

    for (let i = 0; i < ammounButtons; i++) {
        let btn = document.createElement("button");   
        btn.id  = idButton[i];
        btn.textContent=textContentBtn[i];
        div.append(btn);
    }
    append.append(div);

    div.addEventListener("click" , (e)=>{
        if(e.target.id=="cancelProcess"){
            append.innerHTML="";
        }
    });
}

module.exports = {
    succesAlert
}