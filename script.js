const form = document.querySelector("#checkout-form");
const billingFields = document.querySelector("#billing-fields");
const sameAsShipping = document.querySelector("#same-as-shipping");
const cardFields = document.querySelector("#card-fields");
const planOptions = {
  starter: { name: "Starter", price: 14.99 },
  plus: { name: "Plus", price: 29.99 },
  premium: { name: "Premium", price: 44.99 },
};
const selectedPlanLabel = document.querySelector("#selected-plan");
const grandTotal = document.querySelector("#grand-total");

function updateSubscriptionSummary() {
  const selectedPlan = document.querySelector('input[name="plan"]:checked');
  const plan = planOptions[selectedPlan.value];

  selectedPlanLabel.textContent = `${plan.name} subscription`;
  grandTotal.textContent = `$${plan.price.toFixed(2)}/month`;
}

document.querySelectorAll('input[name="plan"]').forEach((radio) => {
  radio.addEventListener("change", updateSubscriptionSummary);
});

updateSubscriptionSummary();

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
