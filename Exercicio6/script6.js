document.getElementById("btnBotaoExcluir").addEventListener("click", function(){

    let lista = document.getElementById("lista");

    lista.removeChild(lista.lastElementChild);

});