function normalizeData(obj) {

  // Función auxiliar para convertir a String y Mayúsculas de forma segura
  const toUpperStr = (val) => (val !== undefined && val !== null) ? String(val).toUpperCase() : null;
  const chekeddate = obj?.chekeddate.toUpperCase();

  console.log(obj);
  return {
    // información del usuari
    idtype: toUpperStr(obj?.idtype),
    dni: toUpperStr(obj?.dni),
    nameandsurname: toUpperStr(obj?.nameandsurname),
    country: toUpperStr(obj?.country),
    cp: toUpperStr(obj?.cp),
    provincia: toUpperStr(obj?.provincia),
    direccion: toUpperStr(obj?.direccion),
    domain: toUpperStr(obj?.domain),
    wafer : toUpperStr(obj?.wafer),
    workshopcode : toUpperStr(obj?.workshopcode),

    omologation: toUpperStr(obj?.omologation),
    serialnumber: toUpperStr(obj?.serialnumber),
    brandandmodelcar: toUpperStr(obj?.brandandmodelcar),
    
    // Fechas concatenadas
    datefab: obj?.dateFab && obj?.dateFabYear ? toUpperStr(`${obj.dateFab}/${obj.dateFabYear}`) : null,
    lastcrpc: obj?.lastCrpc && obj?.lastCrpcYear ? toUpperStr(`${obj.lastCrpc}/${obj.lastCrpcYear}`) : null,
    
    taramedido: toUpperStr(obj?.taramedido),
    volmedido: toUpperStr(obj?.volmedido),
    taraestimado: toUpperStr(obj?.taramedido), // Mantiene la lógica original de tu objeto
    volestimado: toUpperStr(obj?.volmedido),  // Mantiene la lógica original de tu objeto
    pec: toUpperStr(obj?.pec),
    brand: toUpperStr(obj?.brand),
    capacity: toUpperStr(obj?.capacity),
    diametronominal: toUpperStr(obj?.diametronominal),
    width: toUpperStr(obj?.width),
    rulefab: obj?.rulefab,
    coeficent: toUpperStr(obj?.coeficent),
    material: obj?.material,
    
    // Diámetros (thickness)
    diametro1: toUpperStr(obj?.thikness1),
    diametro2: toUpperStr(obj?.thikness2),
    diametro3: toUpperStr(obj?.thikness3),
    diametro4: toUpperStr(obj?.thikness4),
    diametro5: toUpperStr(obj?.thikness5),
    diametro6: toUpperStr(obj?.thikness6),
    diametro7: toUpperStr(obj?.thikness7),
    diametro8: toUpperStr(obj?.thikness8),
    diametro9: toUpperStr(obj?.thikness9),
    diametro10: toUpperStr(obj?.thikness10),
    
    // Fondos
    fondo1: toUpperStr(obj?.thikness1Fondo),
    fondo2: toUpperStr(obj?.thikness2Fondo),
    fondo3: toUpperStr(obj?.thikness3Fondo),
    fondo4: toUpperStr(obj?.thikness4Fondo),
    fondo5: toUpperStr(obj?.thikness5Fondo),
    fondo6: toUpperStr(obj?.thikness6Fondo),
    
    // Ojivas
    ojiva1: toUpperStr(obj?.thikness1Ojiva),
    ojiva2: toUpperStr(obj?.thikness2Ojiva),
    ojiva3: toUpperStr(obj?.thikness3Ojiva),
    ojiva4: toUpperStr(obj?.thikness4Ojiva),
    ojiva5: toUpperStr(obj?.thikness5Ojiva),
    ojiva6: toUpperStr(obj?.thikness6Ojiva),
    
    // Diámetros de deformación
    diam1: toUpperStr(obj?.diameter1diam),
    diam2: toUpperStr(obj?.diameter2diam),
    diam3: toUpperStr(obj?.diameter3diam),
    diam4: toUpperStr(obj?.diameter1diam90),
    diam5: toUpperStr(obj?.diameter2diam90),
    diam6: toUpperStr(obj?.diameter3diam90),
    
    expansiontotal: toUpperStr(obj?.expansiontotal_general),
    expansionpermanente: toUpperStr(obj?.expansionpermanente_general),
    bureta: toUpperStr(obj?.bureta),
    watertemperature: toUpperStr(obj?.watertemperature),
    observaciones: toUpperStr(obj?.obsTextarea),
    chekeddate : chekeddate
  };
}

module.exports = { normalizeData }