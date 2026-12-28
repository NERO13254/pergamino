import '../styles/cilinderList.css';

const { createMovilCilinder } = require("../../back/cilinderList/createMovilCilinder");
const { filterCilinder } = require("../../back/cilinderList/filterCilinder");
const { readCilinderMovil } = require("../../back/cilinderList/readCilinderMovil");
const { startSearch } = require("../../back/cilinderList/startSearch");
const { shortAlert } = require("../../utilities/shortAlert");
const { succesAlert } = require("../../utilities/succesAlert");
const { seeCilindersSaved } = require("./seeCilindersSaved");
const { toggleClassList } = require("./toggleClassList");


window.addEventListener('DOMContentLoaded', async () => {
  const alertContent = document.getElementById('alertContent');
  const cilinderListContent = document.getElementById('cilinderListContent');
  const api = window.pergamino;
  var cilinders = "";

  const refreshCilinderList = async () => {
    try {
      const result = await api.readCilinders();
      if (!result.status) {
        throw new Error(result.message);
      }

    cilinders = result.response;
    seeCilindersSaved(cilinders , document.getElementById("cilinderListContent"));
    } catch (error) {
      console.error('No se pudieron cargar los cilindros:', error);
      if (alertContent) {
        alertContent.textContent = 'No se pudieron cargar los cilindros.';
      }
    }
  }

  api.onCilinderListRefresh(refreshCilinderList);
  await refreshCilinderList();

  // Al presionar nuevo cilindro
  document.getElementById("newCil").addEventListener("click" , ()=>{
    localStorage.removeItem("idCilinderSaved");
    api.newCilinder();
  });

  // buscador 
  document.getElementById("startSearchCil").addEventListener("keyup" , (e)=>{
      const searchResultsDiv = document.getElementById("searchResults");

      const resultsOfSearch = startSearch(e.target.value , cilinders,searchResultsDiv);
      console.log(resultsOfSearch);
      if(!resultsOfSearch.length) {return}
      seeCilindersSaved( resultsOfSearch , searchResultsDiv);
  });


  // al seleccionar un elemento de la lista 
  document.getElementById("containerAllResults").addEventListener("click" , async(e)=>{
        const serialNumber = e.target.parentNode.children[1].textContent.trim().toUpperCase();


        if(e.target.tagName == "INPUT") {
          localStorage.setItem("idCilinderSaved" , e.target.id);
          toggleClassList(e.target.parentNode , "changeBG");
          return;
        }

        if(e.target.className == "upPhone"){
        
          const cil = filterCilinder(serialNumber , cilinders);
          const alreadyExist = await readCilinderMovil(cil);

          console.log(cil);

          // si el cilindro ya existe entonces retorna un error
          if(!alreadyExist.status){
            return shortAlert("Error al agregar el cilindro" , alreadyExist.message , alertContent);
          }

          const res = await createMovilCilinder(cil);
          if(res.status){
            succesAlert("Exito", res.message, 1 , ["cancelProcess"] , ["Aceptar"] , alertContent);
            return;
          }
          shortAlert("Error al subir el cilindro" , res.message , alertContent);
        }

        localStorage.setItem("idCilinderSaved" , e.target.id);
        localStorage.removeItem("idWaferSaved");
  });

  // al seleccionar con doble click un elemento de la lista
  document.getElementById("containerAllResults").addEventListener("dblclick" , async(e)=>{
    localStorage.setItem("idCilinderSaved" , e.target.id);
    window.pergamino.newCilinder();
  });


  // al seleccionar "cilindros guardados"
  document.getElementById("cilinderList").addEventListener("click" , ()=>{
    window.pergamino.openTypeCilinders();
  });

  // al seleccionar imprimir hoja de ruta 
  document.getElementById("roadMap").addEventListener("click" , ()=>{
    if(!localStorage.getItem("idCilinderSaved")){
      shortAlert("Error" , "Debe seleccionar un cilindro para imprimir" , alertContent);
      return;
    }
    window.pergamino.printRoadMap();
  });

  // al seleccionar carta de compromiso
  document.getElementById("commitmentSheet").addEventListener("click" , ()=>{
    if(!localStorage.getItem("idCilinderSaved")){
      shortAlert("Error" , "Debe seleccionar un cilindro para imprimir" , alertContent);
      return;
    }
    window.pergamino.commitmentSheet();
  });

  document.getElementById("compromisSheet").addEventListener("click" , ()=>{
    window.pergamino.compromisSheet();
  });
});
