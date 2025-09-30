function calcularResultado() {
  let pontuacao = 0;

  const respostasCorretas = {
    q1: "A", // Rio Amazonas
    q2: "A", // Onça-pintada
    q3: "B"  // Floresta Tropical
  };

  for (let pergunta in respostasCorretas) {
    const selecionada = document.querySelector(`input[name="${pergunta}"]:checked`);
    if (selecionada && selecionada.value === respostasCorretas[pergunta]) {
      pontuacao++;
    }
  }

  let mensagem = "";
  if (pontuacao === 3) {
    mensagem = "Excelente!";
  } else if (pontuacao === 2) {
    mensagem = "Muito bom!";
  } else {
    mensagem = "Continue estudando!";
  }

  document.getElementById("resultado").innerHTML = 
    `<p>Você acertou ${pontuacao} de 3 perguntas. <strong>${mensagem}</strong></p>`;
}
