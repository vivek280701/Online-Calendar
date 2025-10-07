document.getElementById("calcBtn").addEventListener("click", function () {
  const days = Number(document.getElementById("daysInput").value);
  const resultDiv = document.getElementById("result");

  if (isNaN(days) || days < 0) {
    resultDiv.textContent = "Please enter a valid positive number!";
    return;
  }

  // Get today's date
  const today = new Date();

  // Calculate the future date
  const futureDate = new Date(today);
  futureDate.setDate(today.getDate() + days);

  // Format day name
  const options = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
  const futureDayName = futureDate.toLocaleDateString("en-US", options);

  resultDiv.textContent = `After ${days} days, it will be ${futureDayName}.`;
});
