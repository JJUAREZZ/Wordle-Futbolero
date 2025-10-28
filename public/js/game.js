document.getElementById("guess-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const guess = e.target.guess.value;

  const res = await fetch("/guess", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guess })
  });

  const data = await res.json();
  const resultDiv = document.getElementById("result");

  if (data.error) {
    resultDiv.textContent = data.error;
    return;
  }

  let html = "<div class='row'>";
  data.result.forEach((r) => {
    let color = "";
    if (r.status === "correct") color = "green";
    else if (r.status === "present") color = "yellow";
    else color = "gray";
    html += `<span style='background:${color};padding:5px;margin:2px;'>${r.letter}</span>`;
  });
  html += "</div>";

  resultDiv.innerHTML += html + "<br>";

  if (data.isWin) {
    resultDiv.innerHTML += "<h3>¡Ganaste!</h3>";
  } else if (data.isGameOver) {
    resultDiv.innerHTML += "<h3>Perdiste 😢</h3>";
  }
});
