document.getElementById("calculateBtn").addEventListener("click", function() {
  const distance = parseFloat(document.getElementById("distance").value);
  const consumption = parseFloat(document.getElementById("consumption").value);
  const speed = parseFloat(document.getElementById("speed").value);

  if (isNaN(distance) || isNaN(consumption) || isNaN(speed) || speed <= 0) {
    alert("Please enter valid numbers!");
    return;
  }

  const hours = distance / speed;
  const fuelNeeded = hours * consumption;

  document.getElementById("result").innerText = fuelNeeded.toFixed(2);
});
