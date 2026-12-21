import { readCilinder } from '../../back/commitmentSheet/readCilinder';
import '../styles/commitmentSheet.css';
import logoUrl from '../../../img/logo.png';

const logo = document.querySelector('.imgContent img');
if (!(logo instanceof HTMLImageElement)) {
  throw new Error('No se encontró la imagen del logo en la hoja de compromiso');
}
logo.src = logoUrl;

window.onload = async () => {
  const idCil = localStorage.getItem('idCilinderSaved');
  if (!idCil) {
    return;
  }

  await readCilinder(idCil);

  document.getElementById("printBtn").addEventListener("click" , ()=>{
    window.print();
  })
};
