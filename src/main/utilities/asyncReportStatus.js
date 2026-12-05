function asyncReportStatus(issue,title,message,btns,domContainer) {
    return new Promise((resolve) => {
        domContainer.innerHTML = '';

        const div = document.createElement("div");
        div.className = 'asyncReportStatusContainer';

        div.innerHTML = `
            <strong class="alertTitleContainer">${issue}</strong>
            <strong class="confirmMessageAlert">${title}</strong>
            <p>${message}</p>
            
            <div class="buttonCntrollerContainer" id="buttonCntrollerContainer"></div>
        `;

        const buttonContainer = div.querySelector("#buttonCntrollerContainer");
        btns.forEach((btn)=>{
            const button = document.createElement("button");
            button.textContent = btn.textContent;
            button.id = btn?.id ?? ""; 

            button.onclick = async()=>{
                const param = await btn.func();
                domContainer.innerHTML = '';
                resolve(param);
            }

            buttonContainer?.append(button);
        });


        domContainer.append(div);
    })
}

module.exports = { asyncReportStatus }