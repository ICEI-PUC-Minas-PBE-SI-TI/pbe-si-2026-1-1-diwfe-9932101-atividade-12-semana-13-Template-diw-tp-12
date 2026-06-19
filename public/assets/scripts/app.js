const API_URL = 'http://localhost:3000/paises';
const cardsContainer = document.querySelector('#cardsContainer');
const statusMessage = document.querySelector('#statusMessage');

async function fetchItems() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Não foi possível carregar os países. Verifique se o JSON Server está rodando.');
  }

  return response.json();
}

function createCard(item) {
  const card = document.createElement('article');
  card.className = 'country-card';

  const tagsPreview = item.tags.slice(0, 2).map(tag => `<span>${tag}</span>`).join('');
  const destaque = item.destaque ? '<span class="badge featured">Destaque</span>' : '';

  card.innerHTML = `
    <div class="card-image-wrap">
      <img src="${item.imagem}" alt="Ilustração representando ${item.nome}" loading="lazy">
      <div class="card-badges">
        <span class="badge">${item.categoria}</span>
        ${destaque}
      </div>
    </div>
    <div class="card-content">
      <h3>${item.nome}</h3>
      <p>${item.descricaoCurta}</p>
      <div class="card-meta">
        <span><strong>Capital:</strong> ${item.capital}</span>
        <span><strong>Moeda:</strong> ${item.moeda}</span>
      </div>
      <div class="tag-row">${tagsPreview}</div>
      <a class="details-button" href="detalhes.html?id=${item.id}">Ver detalhes</a>
    </div>
  `;

  return card;
}

function renderCards(items) {
  cardsContainer.innerHTML = '';

  if (!items.length) {
    statusMessage.textContent = 'Nenhum país encontrado no momento.';
    return;
  }

  items.forEach(item => {
    cardsContainer.appendChild(createCard(item));
  });

  statusMessage.textContent = `${items.length} países carregados pela API`;
}

async function init() {
  try {
    const items = await fetchItems();
    renderCards(items);
  } catch (error) {
    cardsContainer.innerHTML = `
      <div class="empty-state">
        <h3>Erro ao carregar os cards</h3>
        <p>${error.message}</p>
        <p>Execute <code>npm start</code> e acesse novamente a página.</p>
      </div>
    `;
    statusMessage.textContent = 'Erro na conexão com a API';
  }
}

init();
