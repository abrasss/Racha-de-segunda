let rodada = JSON.parse(localStorage.getItem("rodada")) || null;

function salvar() {
  localStorage.setItem("rodada", JSON.stringify(rodada));
}

function home() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <button class="primary" onclick="novaRodada()">Rodada do Dia</button>
  `;
}

function novaRodada() {
  rodada = {
    times: [],
    jogoAtual: null,
    historico: []
  };

  renderCriarTimes();
}

function renderCriarTimes() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>Criar Times</h2>
    <input id="timeNome" placeholder="Nome do time"/>
    <button onclick="addTime()">Adicionar</button>

    <div id="listaTimes"></div>

    <button class="primary" onclick="definirJogadores()">Definir jogadores</button>
  `;

  atualizarListaTimes();
}

function addTime() {
  const nome = document.getElementById("timeNome").value;
  rodada.times.push({ nome, jogadores: [], gols: 0 });
  salvar();
  atualizarListaTimes();
}

function atualizarListaTimes() {
  const div = document.getElementById("listaTimes");

  div.innerHTML = rodada.times.map(t => `<p>${t.nome}</p>`).join("");
}

function definirJogadores() {
  const app = document.getElementById("app");

  let html = "<h2>Adicionar jogadores</h2>";

  rodada.times.forEach((t, i) => {
    html += `
      <div class="card">
        <h3>${t.nome}</h3>
        <input id="jogador${i}" placeholder="Nome jogador"/>
        <button onclick="addJogador(${i})">+</button>
        <div>${t.jogadores.join(", ")}</div>
      </div>
    `;
  });

  html += `<button class="primary" onclick="iniciarJogo()">Iniciar jogo</button>`;

  app.innerHTML = html;
}

function addJogador(index) {
  const input = document.getElementById(`jogador${index}`);
  rodada.times[index].jogadores.push(input.value);
  input.value = "";
  salvar();
  definirJogadores();
}

function iniciarJogo() {
  rodada.jogoAtual = {
    timeA: rodada.times[0],
    timeB: rodada.times[1],
    placarA: 0,
    placarB: 0,
    eventos: []
  };

  salvar();
  renderJogo();
}

function renderJogo() {
  const j = rodada.jogoAtual;
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>${j.timeA.nome} ${j.placarA} x ${j.placarB} ${j.timeB.nome}</h2>

    <button onclick="gol('${j.timeA.nome}')">⚽ ${j.timeA.nome}</button>
    <button onclick="gol('${j.timeB.nome}')">⚽ ${j.timeB.nome}</button>

    <h3>Histórico</h3>
    ${j.eventos.map(e => `<p>⚽ ${e.autor} ${e.assistencia ? `🎯 ${e.assistencia}` : ""}</p>`).join("")}
  `;
}

function gol(timeNome) {
  const time = rodada.times.find(t => t.nome === timeNome);

  const lista = time.jogadores.map(j => 
    `<button onclick="assistencia('${timeNome}', '${j}')">${j}</button>`
  ).join("");

  document.getElementById("app").innerHTML = `
    <h2>Quem marcou?</h2>
    ${lista}
  `;
}

function assistencia(timeNome, autor) {
  const time = rodada.times.find(t => t.nome === timeNome);

  const lista = time.jogadores
    .filter(j => j !== autor)
    .map(j => `<button onclick="confirmarGol('${timeNome}', '${autor}', '${j}')">${j}</button>`)
    .join("");

  document.getElementById("app").innerHTML = `
    <h2>⚽ ${autor} marcou</h2>
    <h3>Assistência?</h3>
    <button onclick="confirmarGol('${timeNome}', '${autor}', null)">Não houve</button>
    ${lista}
  `;
}

function confirmarGol(timeNome, autor, assistencia) {
  const j = rodada.jogoAtual;

  if (j.timeA.nome === timeNome) j.placarA++;
  else j.placarB++;

  j.eventos.push({ autor, assistencia });

  salvar();
  renderJogo();
}

home();