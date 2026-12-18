const btnSaluta = document.getElementById("btn-saluta");
const messaggio = document.getElementById("messaggio");
const orario = document.getElementById("orario");

let clic = 0;

btnSaluta.addEventListener("click", () => {
  clic += 1;
  const adesso = new Date().toLocaleTimeString("it-IT");

  messaggio.textContent =
    clic === 1
      ? "Ottimo, il file script.js funziona alla perfezione!"
      : `Hai cliccato il pulsante ${clic} volte.`;

  orario.textContent = `Ultimo clic alle ${adesso}`;
});