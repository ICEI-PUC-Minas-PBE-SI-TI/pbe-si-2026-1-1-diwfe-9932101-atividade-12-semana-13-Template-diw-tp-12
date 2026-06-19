const API_URL = 'http://localhost:3000/paises';
const detailsContainer = document.querySelector('#detailsContainer');

function getIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

async function fetchItemById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('País não encontrado. Confira se o ID informado existe no db.json.');
  }

  return response.json();
}

function renderError(title, message) {
  detailsContainer.innerHTML = `
    <div class="empty-state details-error">
      <h1>${title}</h1>
      <p>${message}</p>
      <a class="details-button inline" href="index.html">Voltar para a Home</a>
    </div>
  `;
}

function renderDetails(item) {
  const tags = item.tags.map(tag => `<span>${tag}</span>`).join('');

  detailsContainer.innerHTML = `
    <article class="details-card">
      <div class="details-image">
        <img src="${item.imagem}" alt="Ilustração representando ${item.nome}">
      </div>
      <div class="details-content">
        <span class="badge large">${item.categoria}</span>
        <h1>${item.nome}</h1>
        <p class="details-lead">${item.descricaoCompleta}</p>

        <div class="details-grid">
          <div>
            <strong>Capital</strong>
            <span>${item.capital}</span>
          </div>
          <div>
            <strong>Moeda</strong>
            <span>${item.moeda}</span>
          </div>
          <div>
            <strong>Idioma</strong>
            <span>${item.idioma}</span>
          </div>
          <div>
            <strong>Melhor época</strong>
            <span>${item.melhorEpoca}</span>
          </div>
        </div>

        <div class="details-tags">
          <h2>Tags do destino</h2>
          <div class="tag-row big">${tags}</div>
        </div>
      </div>
    </article>
  `;
}

async function initDetails() {
  const id = getIdFromUrl();

  if (!id) {
    renderError('ID não informado', 'A URL precisa ter um parâmetro no formato detalhes.html?id=1 para carregar um país específico.');
    return;
  }

  try {
    const item = await fetchItemById(id);
    renderDetails(item);
  } catch (error) {
    renderError('Item não encontrado', error.message);
  }
}

initDetails();
