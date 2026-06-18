document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    const dadosUsuario = {
        nome: nome,
        email: email,
        senha: senha
    };

    localStorage.setItem('usuarioCadastrado', JSON.stringify(dadosUsuario));

    const mensagemDiv = document.getElementById('mensagem');
    mensagemDiv.innerText = "Cadastro realizado! Redirecionando...";
    mensagemDiv.style.display = "block";

    document.getElementById('formCadastro').reset();

    setTimeout(function() {
        window.location.href = 'inicio.html'; 
    }, 2000); 
});