
<!--  header  -->
key : Authorization
value : 12345

<!-- test para postman de pendingCilinders  -->
METHOD : GET
url : http://localhost:3000/noroestecil/pendingCilinders


<!-- test para postman de updateCilnder -->
METHOD : POST
url : http://localhost:3000/noroestecil/updateCilnder
body : raw JSON

{ 
    "code":"IN37",
    "omologation":"1183461",
    "volume": "55",
    "mass": "66",
    "valveBrand": "GASPETRO",
    "valveOmologation":"GP18",
    "valveserialnumber": "123456",
    "valveStatus": "1",
    "id_cilindersaved": "10557"
}

<!--  test para postman de createImg -->
METHOD : POST
ulr: http://localhost:3000/noroestecil/createImg
body : form-data

cilinderData : {"date":"2026/12/10","id_cilindersaved":"10557","code":"IN37","omologation":"1183461"}

imgCil: file
imgValve : file