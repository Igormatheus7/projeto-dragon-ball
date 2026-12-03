const form = document.getElementById('form-busca');
const campoNome = document.getElementById('nome');
const mensagemStatus = document.getElementById('status');
const resultado = document.getElementById('resultado');

function criarCard(personagem) {
  const card = document.createElement('article');
  card.className = 'card';

  const imagem = document.createElement('img');
  imagem.src = personagem.image;
  imagem.alt = personagem.name;

  const nome = document.createElement('h2');
  nome.textContent = personagem.name;

  const raca = document.createElement('p');
  raca.textContent = `Raça: ${personagem.race}`;

  const ki = document.createElement('p');
  ki.textContent = `Ki: ${personagem.ki}`;

  card.append(imagem, nome, raca, ki);
  resultado.appendChild(card);
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const termo = campoNome.value.trim();
  resultado.replaceChildren();

  if (!termo) {
    mensagemStatus.textContent = 'Digite um nome.';
    return;
  }

  const params = new URLSearchParams({ name: termo });
  const url = `https://dragonball-api.com/api/characters?${params.toString()}`;
  mensagemStatus.textContent = 'Buscando personagens...';

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    const dados = await resposta.json();
    const personagens = Array.isArray(dados) ? dados : (dados.items ?? []);

    if (personagens.length === 0) {
      mensagemStatus.textContent = 'Nenhum personagem encontrado.';
      return;
    }

    personagens.forEach(criarCard);
    mensagemStatus.textContent = `${personagens.length} resultado(s).`;
  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = 'Não foi possível realizar a consulta.';
  }
});