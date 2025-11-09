document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form-number').addEventListener('submit', function(evento) {
        evento.preventDefault();
        let numeroMaximo = document.getElementById('numero-maximo').value;
        numeroMaximo = parseInt(numeroMaximo);

        let numeroSorteado = Math.random() * numeroMaximo;
        numeroSorteado = Math.floor(numeroSorteado + 1);
        
        document.getElementById('numero-sorteado').innerText = numeroSorteado;
        document.querySelector('.resultado').style.display = 'block';
    })
});