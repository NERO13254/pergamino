function startSearch(string , cilinders , searchResults) {
    
    const toggleClass = "showSearchResults";
    const str = string.trim().toLowerCase();
    

    if(str===""){
        searchResults.classList.add(toggleClass);
        return [];
    }

    searchResults.classList.remove(toggleClass);

    const resultsOfSearchArray = [];
    cilinders.forEach(obj=>{
        const serialNumber = obj["serialnumber"].toLowerCase().trim();

        if(serialNumber.includes(str)){
            resultsOfSearchArray.push(obj);
        }
    });

    return resultsOfSearchArray
}

module.exports = {
    startSearch
}