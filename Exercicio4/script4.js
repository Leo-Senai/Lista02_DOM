document.getElementById('btnBotao1').addEventListener('click', function() {
var primeiroItem = document.getElementById("lista").children[0];
document.getElementById('inputMostrarItem1').value=primeiroItem.textContent;
});


document.getElementById('btnBotao2').addEventListener('click', function() {
var ultimoItem=document.getElementById("lista").children[3];
document.getElementById('inputMostrarItem2').value=ultimoItem.textContent;
});