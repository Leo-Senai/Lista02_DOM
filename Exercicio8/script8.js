document.getElementById("btnCriar").addEventListener("click", function() {

    let cursoDigitado = document.getElementById("resultado").value;
    let novoItem = document.createElement("li");
    novoItem.textContent = cursoDigitado;
    document.getElementById("lista").appendChild(novoItem);

});