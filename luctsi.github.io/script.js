function createMenuModal() {
  const modal = document.createElement('div');
  modal.className = 'menu-modal';
  modal.innerHTML = `
    <div class="menu-modal__backdrop" data-close="true"></div>
    <div class="menu-modal__panel">
      <button class="menu-modal__close" type="button">×</button>
      <div class="menu-modal__image-container"></div>
      <div class="menu-modal__content"></div>
    </div>
  `;
  document.body.appendChild(modal);
  return modal;
}

function fillModal(modal, menuItem) {
  const title = menuItem.dataset.title || '';
  const description = menuItem.dataset.description || '';
  const ingredients = menuItem.dataset.ingredients || '';
  const nutrition = menuItem.dataset.nutrition || '';
  const imageSrc = menuItem.dataset.image || '';

  modal.querySelector('.menu-modal__image-container').innerHTML =
    `<img src="${imageSrc}" alt="Bild på ${title}" class="menu-modal__image">`;

  modal.querySelector('.menu-modal__content').innerHTML = `
    <h2>${title}</h2>
    <p>${description}</p>
    <div class="menu-modal__section">
      <h3>Ingredienser</h3>
      <p>${ingredients}</p>
    </div>
    <div class="menu-modal__section">
      <h3>Näringsinnehåll</h3>
      <p>${nutrition}</p>
    </div>
  `;
}

function initMenuInteractions() {
  const modal = createMenuModal();
  const closeButton = modal.querySelector('.menu-modal__close');
  const buttons = document.querySelectorAll('.menu-details-button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const menuItem = button.closest('.menu-item');
      if (!menuItem) return;
      fillModal(modal, menuItem);
      modal.classList.add('menu-modal--visible');
    });
  });

  closeButton.addEventListener('click', () => {
    modal.classList.remove('menu-modal--visible');
  });

  modal.addEventListener('click', event => {
    if (event.target.dataset.close === 'true') {
      modal.classList.remove('menu-modal--visible');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      modal.classList.remove('menu-modal--visible');
    }
  });
}

function initFAQInteractions() {
  const buttons = document.querySelectorAll('.faq-item__button');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const panelId = button.getAttribute('aria-controls');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(panelId);
      if (!panel) return;
      button.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });
}

function initGenericButtons() {
  document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', () => {
      alert('Bra val! Du kan fortsätta till menyn för att se alla rätter.');
    });
  });
}

function initSubscriptionForm() {
  const form = document.getElementById('subscription-form');
  if (!form) return;

  const message = document.createElement('p');
  message.className = 'form-message';
  form.appendChild(message);

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    message.textContent = 'Tack! Din prenumerationsförfrågan har skickats. Vi återkopplar inom 24 timmar.';
    form.reset();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initMenuInteractions();
  initGenericButtons();
  initSubscriptionForm();
  initFAQInteractions();
});
