function orderBlock(name, price) {
  let qty = prompt("Enter quantity:");
  if (!qty) return;

  let total = qty * price;
  let msg = `Hello! I'd like to place an order from Mont Richcon Block Factory:%0A%0AOrder: ${name}%0AQuantity: ${qty}%0ATotal: GHS ${total}%0A%0AThank you!`;
  window.location.href = `https://wa.me/233243256913?text=${msg}`;
}

document.addEventListener('DOMContentLoaded', function() {
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    const productSelect = document.getElementById('product');
    const quantityInput = document.getElementById('quantity');
    const priceDisplay = document.getElementById('price-display');

    function updatePrice() {
      const selectedOption = productSelect.options[productSelect.selectedIndex];
      const priceText = selectedOption.text;
      const price = parseFloat(priceText.split('GHS ')[1]);
      const qty = parseInt(quantityInput.value) || 0;
      const total = price * qty;
      priceDisplay.textContent = `Total Price: GHS ${total.toFixed(2)}`;
    }

    productSelect.addEventListener('change', updatePrice);
    quantityInput.addEventListener('input', updatePrice);

    orderForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const location = document.getElementById('location').value;
      const product = productSelect.value;
      const qty = quantityInput.value;
      const delivery = document.getElementById('delivery').value;
      const payment = document.getElementById('payment').value;

      const msg = `Hello! New order from Mont Richcon Block Factory website:%0A%0AName: ${name}%0APhone: ${phone}%0ALocation: ${location}%0AProduct: ${product}%0AQuantity: ${qty}%0ADelivery: ${delivery}%0APayment: ${payment}%0A%0AThank you for your business!`;
      window.location.href = `https://wa.me/233243256913?text=${msg}`;
    });
  }
});

function estimateDelivery() {
  alert('Please contact us at 0209210019 or 0243256913 for delivery cost estimates.');
}
