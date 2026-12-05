function filterCilinder(serialNumber , cilinders){
    return cilinders.find(obj => obj.serialnumber === serialNumber);
}

module.exports = { filterCilinder }