let rodada = {
  times: [],
  jogoAtual: null
};

function renderHome() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <button class="primary" onclick="novaRodada()">Nova Rodada</button>
  `;
}

function novaRodada() {
  rodada = { times: [], jogoAtual: null };

  document.getElementById("app").innerHTML = `
    <h2>Criar Times</h2>
    <input id="timeNome" placeholder="Nome do time"/>
    <button onclick="addTime()">Adicionar</button>

    <div id="listaTimes"></div>

    <button class="primary" onclick="iniciarJogo()">Iniciar Jogo</button>
  `;
}

function addTime() {
  const nome = document.getElementById("timeNome").value;
  rodada.times.push({ nome, jogadores: [], gols: 0 });

  atualizarListaTimes();
}

function atualizarListaTimes() {
  const div = document.getElementById("listaTimes");

  div.innerHTML = rodada.times.map(t => `<p>${t.nome}</p>`).join("");
}

function iniciarJogo() {
  if (rodada.times.length < 2) return alert("Precisa de 2 times");

  rodada.jogoAtual = {
    timeA: rodada.times[0],
    timeB: rodada.times[1]
  };

  renderJogo();
}

function renderJogo() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>${rodada.jogoAtual.timeA.nome} ${rodada.jogoAtual.timeA.gols}
     x 
     ${rodada.jogoAtual.timeB.gols} ${rodada.jogoAtual.timeB.nome}</h2>

    <button onclick="gol('A')">Gol ${rodada.jogoAtual.timeA.nome}</button>
    <button onclick="gol('B')">Gol ${rodada.jogoAtual.timeB.nome}</button>
  `;
}

function gol(lado) {
  if (lado === 'A') rodada.jogoAtual.timeA.gols++;
  else rodada.jogoAtual.timeB.gols++;

  renderJogo();
}

renderHome();