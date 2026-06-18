document.addEventListener('DOMContentLoaded', () => {
    let totalItensCarrinho = 0;
    const contador = document.getElementById('contador-carrinho');
    const botoesComprar = document.querySelectorAll('.btn-comprar');

    let cart = JSON.parse(localStorage.getItem('barney_cart')) || [];
    totalItensCarrinho = cart.reduce((total, item) => total + item.quantity, 0);
    if(contador) contador.textContent = totalItensCarrinho;

    botoesComprar.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            const nomeProduto = evento.target.getAttribute('data-nome');
            const precoProduto = parseFloat(evento.target.getAttribute('data-preco'));

            let currentCart = JSON.parse(localStorage.getItem('barney_cart')) || [];

            const itemExistente = currentCart.find(item => item.name === nomeProduto);

            if (itemExistente) {
                itemExistente.quantity += 1;
            } else {
                currentCart.push({
                    name: nomeProduto,
                    price: precoProduto,
                    quantity: 1
                });
            }

            localStorage.setItem('barney_cart', JSON.stringify(currentCart));

            totalItensCarrinho++;
            if(contador) contador.textContent = totalItensCarrinho;

            alert(`Excelente escolha!\n"${nomeProduto}" (R$ ${precoProduto.toFixed(2).replace('.', ',')}) foi adicionado ao seu pedido.`);
        });
    });
});