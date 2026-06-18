function renderCart() {
    const cart = JSON.parse(localStorage.getItem('barney_cart')) || [];
    
    const container = document.getElementById('cart-items-list');
    const totalElement = document.getElementById('cart-total-price');
    
    if (!container || !totalElement) return;

    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">Seu carrinho está vazio.</p>';
        totalElement.textContent = '0,00';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        container.innerHTML += `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; border-bottom: 1px solid #eee;">
                <div>
                    <strong style="color: #333;">${item.name}</strong> <br>
                    <span style="color: #666;">${item.quantity}x R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                </div>
                <div style="font-weight: bold; color: #333;">
                    R$ ${itemTotal.toFixed(2).replace('.', ',')}
                </div>
            </div>
        `;
    });

    totalElement.textContent = total.toFixed(2).replace('.', ',');
}

function clearCart() {
    if (confirm("Tem certeza que deseja esvaziar o carrinho?")) {
        localStorage.removeItem('barney_cart');
        renderCart();
    }
}

document.addEventListener('DOMContentLoaded', renderCart);

function checkoutCart() {
    const cart = JSON.parse(localStorage.getItem('barney_cart')) || [];
    
    if (cart.length === 0) {
        alert("Seu carrinho está vazio! Adicione produtos antes de confirmar.");
        return;
    }

    let resumoPedido = "Pedido Confirmado com Sucesso!\n\nResumo da sua compra:\n";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        resumoPedido += `- ${item.quantity}x ${item.name}: R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    });

    resumoPedido += `\nTotal: R$ ${total.toFixed(2).replace('.', ',')}\n\nObrigado por confiar no Barney Açai!`;

    alert(resumoPedido);

    localStorage.removeItem('barney_cart');
    renderCart();
}
