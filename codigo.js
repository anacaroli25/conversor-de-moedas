function converter() {
  let valor = parseFloat(document.getElementById("valor").value);
  let moeda = document.getElementById("moeda").value;
  let resultado = 0;

  if (isNaN(valor) || valor <= 0) {
    document.getElementById("resultado").innerText = "Digite um valor válido!";
    return;
  }

  switch (moeda) {
    case "USD":
      resultado = valor / 5.17;
      break;
    case "EUR":
      resultado = valor / 5.95;
      break;
    case "GBP":
      resultado = valor / 6.84;
      break;
    case "JPY":
      resultado = valor / 0.032;
      break;
    default:
      document.getElementById("resultado").innerText = "Moeda inválida!";
      return;
  }

  document.getElementById("resultado").innerText =
    `Valor convertido: ${resultado.toFixed(2)} ${moeda}`;
}