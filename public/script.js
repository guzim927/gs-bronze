const form = document.getElementById('agendamentoForm');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const data = document.getElementById('data').value;
  const horario = document.getElementById('horario').value;
  const servico = document.getElementById('servico').value;

  try {
    const response = await fetch('/reservar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, data, horario, servico })
    });
    const result = await response.json();

    if (result.success) {
      status.textContent = "Agendamento enviado com sucesso!";
      form.reset();
    } else {
      status.textContent = "Erro ao enviar agendamento.";
    }
  } catch (err) {
    status.textContent = "Erro ao conectar com o servidor.";
    console.error(err);
  }
});