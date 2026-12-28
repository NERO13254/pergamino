import '../styles/home.css';

window.onload = ()=>{
    document.getElementById("cilinders").addEventListener("click" , ()=>{
        window.pergamino.seeCilinders();
    });


    document.getElementById("products").addEventListener("click" , ()=>{
        window.pergamino.openProducts();
    });

}