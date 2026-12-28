async function insertPositionStylesInStrong(pathParam) {
    try {
        const dataContentTxt = await window.pergamino.readTextFile(pathParam);
        const getData = dataContentTxt.split("\n");

        for (let i = 0; i < getData.length; i++) {
            const element = getData[i];
            if (!element) continue;

            const onlyData = element.split(":");
            const getElement = document.getElementById(onlyData[0]);

            if (getElement) {
                getElement.style.left = `${onlyData[1].split(",")[0]}`;
                getElement.style.top = `${onlyData[1].split(",")[1]}`;
            }
        }
    } catch (error) {
        console.error(error);
    }
}

module.exports = { insertPositionStylesInStrong } 