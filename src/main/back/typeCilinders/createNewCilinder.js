async function createNewCilinder(e) {
    const formData = new FormData(e.currentTarget);
    const obj = Object.fromEntries(formData.entries());

    const values = Object.values(obj).reduce((arr , val)=>{
        arr.push(`'${val}'`);
        return arr
    } , []);
    const keys = Object.keys(obj);


    await window.pergamino.createTypeCilinder({keys,values});
}

module.exports = { createNewCilinder }