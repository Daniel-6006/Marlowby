const form = document.querySelector("#checkout-form");
const billingFields = document.querySelector("#billing-fields");
const sameAsShipping = document.querySelector("#same-as-shipping");
const cardFields = document.querySelector("#card-fields");

sameAsShipping.addEventListener("change", () => {
  billingFields.Hidden = sameAsShipping.checked;
});

document.querySelectorAll('input[name="payment"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    cardFields.Hidden = radio.checked;
  });
});

document.querySelector("#promo-form").addEventListener("submit", (event) => {
  event.preventDefault();
});

const code = document.querySelector("#promo-code").value.trim().toUpperCase();
const subtotal = 23;
const shipping = 4.95;
const tax = 1.84;
const discount = code === "DISCOUNT10"? subtotal*0.10:0;

document.querySelector("#grand-total").textContent='$${(subtotal + shipping + tax - discount).toFixed(2)}';

form.addEventListener("submit", (event) => {
  event.preventDefault(); 
  if(!form.reportValidity())return;

  const button = document.querySelector("#place-order");
  button.disabled = true;
  button.textContent="Placing Order...";

  // demo behavior only: doesnt process real payments
  window.setTimeout(() => {
    button.disabled = false;
    button.textContent="Place Order";
    document.querySelector("#form-message").textContent="Order placed! Thank you for your purchase.";
}, 900);

});
