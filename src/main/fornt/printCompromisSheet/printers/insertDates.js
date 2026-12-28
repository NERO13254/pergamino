function insertDates(uiElements){
    const date = new Date();
    const yearMonth = `${date.getDate()}/${date.getMonth()+1}/`
    uiElements.chekeddate.value=`${yearMonth}${date.getFullYear()}`;
    uiElements.finishDate.value=`${yearMonth}${date.getFullYear()+1}`;
}

module.exports = {insertDates}