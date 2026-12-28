function corroborateDomain(domain){
    const newDomainRegex = new RegExp(/^\w{2,2}\d{3,3}\w{2,2}$/);
    const oldDomain      = new RegExp(/^\w{3,3}\d{3,3}$/);

    if(!newDomainRegex.test(domain) && !oldDomain.test(domain)){
        return {
            status : false , 
            message : `Asegurese de haber ingresado 
            el dominio correctamente , los dominios tolerados son : ABC123 o AB123CD`
        }
    }

    return {status : true , response : domain.trim().toUpperCase()}
}

module.exports = { corroborateDomain }