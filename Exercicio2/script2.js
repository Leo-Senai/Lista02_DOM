// Todas as disciplinas    
document.getElementById('btnExibirTecnologias').addEventListener('click', function() {
   
    var todosItens = document.querySelectorAll('li');  
    var texto = [];  
    todosItens.forEach(function(item) {      
    texto.push(item.textContent);
    document.getElementById('inputTodas').value = texto.join(', ');
    });
    document.getElementById('btnContar').addEventListener('click', function() {
 let cursos = document.getElementById("lista").
    children.length;
    document.getElementById("resultado").value = cursos;
    });
});