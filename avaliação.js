document.getElementById('formAvaliacao').addEventListener('submit', function(event) {
    event.preventDefault();

    const nomeUsuario = document.getElementById('nome').value;

    alert(`Obrigado pela avaliação, ${nomeUsuario}! Seu feedback foi enviado.`);

    this.reset();
});