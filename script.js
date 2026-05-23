let selectedPlan = "";
let selectedPrice = 0;

function selectPlan(plan, price) {
  selectedPlan = plan;
  selectedPrice = price;

  document.getElementById("modalText").innerText =
    `${plan} plan - $${price}/month`;

  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function confirmPurchase() {
  const billText =
    `You purchased ${selectedPlan} plan for $${selectedPrice}/month`;

  document.getElementById("bill").innerText = billText;

  localStorage.setItem("bill", billText);

  closeModal();
}

// Load last purchase
window.onload = () => {
  const saved = localStorage.getItem("bill");
  if (saved) {
    document.getElementById("bill").innerText = saved;
  }
};