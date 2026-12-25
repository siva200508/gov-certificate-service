const services = [
  "Birth Certificate",
  "Income Certificate",
  "Caste Certificate",
  "Residence Certificate",
  "Death Certificate",
  "Marriage Certificate"
];

const box = document.getElementById("services");

services.forEach(function(service) {
  const card = document.createElement("div");
  card.innerHTML = "<h3>" + service + "</h3>" +
    "<button onclick=\"openForm('" + service + "')\">Request Service</button>";
  box.appendChild(card);
});

function openForm(service) {
  document.getElementById("formBox").style.display = "block";
  document.getElementById("service").value = service;
  document.getElementById("formTitle").innerText = service;
  window.scrollTo(0, document.body.scrollHeight);
}

document.getElementById("requestForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    service: document.getElementById("service").value,
    message: document.getElementById("message").value
  };
  const res = await fetch("/api/requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await res.json();
  document.getElementById("result").innerText = result.message;
});