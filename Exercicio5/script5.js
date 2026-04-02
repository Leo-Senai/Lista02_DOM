document.getElementById('btnBotaoDestacar').addEventListener('click', function() {
let itens = document.querySelectorAll('#lista li');

for(let i=0;i<itens.length;i++){

 itens[i].style.color = "purple";
    }
});