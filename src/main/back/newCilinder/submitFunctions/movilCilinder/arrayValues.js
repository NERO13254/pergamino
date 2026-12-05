function arrayValues({data ,elements , newCilinderId}){
    const date = new Date();
    const fullDate = `${date.getFullYear()}/${date.getMonth()+1}/${date.getDate()}`;

return [
  `'${data["omologation"]}'`,
  `'${data["serialnumber"]}'`,
  `'${fullDate}'`,
  `'0'`,
  `'${newCilinderId}'`,
  `'${elements["movil_mass"].value}'`,
  `'${elements["movil_volume"].value}'`,
  `'${elements["valveBrand"].value}'`,
  `'${elements["valveModel"].value}'`,
  `'${elements["valveSerial"].value}'`,
  `'${Number(elements["valveResult"].value)}'`
];
}

module.exports = { arrayValues }