function searcher(arrayOjb , str , keyOfSearch){
    
    if (str == ""|| !arrayOjb.length) { return [] }

    const processStr = str.trim().toUpperCase();

    const filtered = arrayOjb.filter(obj => obj[`${keyOfSearch}`].trim().toUpperCase().includes(processStr));

    return filtered;
}

module.exports = {searcher}