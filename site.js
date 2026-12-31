// Reads a tire size however it is typed. Same rule for standard sizes as the shop's own search.
(() => {
  const METRIC = /^(?:P|LT|T|ST)?\s*(\d{3})\s*[/\- ]?\s*(\d{2})\s*[/\- ]?\s*(?:ZR|R|-|\/)?\s*(\d{2}(?:\.5)?)(?:\s*(?:LT|XL|RFT|RF|SL|C))?(?:\s*\d{2,3}(?:\/\d{2,3})?\s*[A-Z]{1,2})?$/;
  const form = document.getElementById("reader");
  const input = document.getElementById("size");
  const clean = document.getElementById("clean");
  const explain = document.getElementById("explain");
  if (!form || !input || !clean || !explain) return;

  const read = () => {
    const match = METRIC.exec(input.value.trim().toUpperCase().replace(/\s+/g, " "));
    const [width, side, rim] = match ? match.slice(1).map(Number) : [];
    if (!match || width < 105 || width > 445 || side < 20 || side > 95 || rim < 10 || rim > 30) {
      clean.textContent = "···/··R··";
      explain.textContent = "Not a full size yet. It needs a width, a sidewall and a wheel size, like 225 45 17.";
      return;
    }
    const tall = rim + (2 * width * side) / 100 / 25.4;
    clean.textContent = `${width}/${side}R${rim}`;
    explain.textContent = `${width} mm wide, sidewall ${side}% of the width, for a ${rim} inch wheel. About ${tall.toFixed(1)} inches tall.`;
  };

  input.addEventListener("input", read);
  form.addEventListener("submit", (event) => { event.preventDefault(); read(); });
  form.querySelectorAll(".tries button").forEach((button) => {
    button.addEventListener("click", () => { input.value = button.textContent; read(); });
  });
  read();
})();
