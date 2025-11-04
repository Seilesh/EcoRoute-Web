const emissions = {
  car_small: 0.17,
  car_medium: 0.22,
  car_suv: 0.30,
  car_electric: 0.05,
  bus: 0.10,
  train: 0.04,
  bike: 0.0,
  walk: 0.0
};

function calculate() {
  const distance = parseFloat(document.getElementById("distance").value);
  const transport = document.getElementById("transport").value;

  const resultDiv = document.getElementById("result");
  const tipDiv = document.getElementById("tip");

  // Validate
  if (!distance || distance <= 0) {
    resultDiv.innerHTML = "❌ Please enter a valid distance!";
    tipDiv.innerHTML = "";
    return;
  }

  const co2 = (distance * emissions[transport]).toFixed(2);
  resultDiv.innerHTML = `Your trip emits: <strong>${co2} kg CO₂</strong>`;

  // Smart Tip
  let tip = "";
  if (transport.includes("car") && transport !== "car_electric") {
    const busCO2 = (distance * emissions.bus).toFixed(2);
    const savings = (co2 - busCO2).toFixed(2);
    tip = `Take the <strong>bus</strong> → Save <strong>${savings} kg CO₂</strong>!`;
  } else if (["car_small", "car_medium", "car_suv"].includes(transport)) {
    tip = `Try <strong>biking</strong> → Save <strong>${co2} kg CO₂</strong>!`;
  } else {
    tip = `You're already eco-friendly!`;
  }

  tipDiv.innerHTML = tip;
}