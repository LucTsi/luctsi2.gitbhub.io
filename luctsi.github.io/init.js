const siteNavigation = [
  { href: 'index.html', label: 'Hem' },
  { href: 'meny.html', label: 'Meny' },
  { href: 'om.html', label: 'Om oss' },
  { href: 'prenumeration.html', label: 'Prenumeration' },
  { href: 'leverans.html', label: 'Leverans' },
  { href: 'faq-kontakt.html', label: 'FAQ & Kontakt' }
];

const footerText = `FreshBox Meal Prep AB · Hälsosamma matlådor i Stockholm · <a href="mailto:info@freshbox.se">info@freshbox.se</a>`;

function createSiteHeader() {
  const header = document.createElement('header');
  header.className = 'site-header';

  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.setAttribute('aria-label', 'Huvudnavigering');

  const logoLink = document.createElement('a');
  logoLink.className = 'logo';
  logoLink.href = 'index.html';
  logoLink.textContent = 'FreshBox';
  logoLink.setAttribute('aria-label', 'Gå till startsidan');

  const list = document.createElement('ul');
  list.className = 'nav-list';

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  siteNavigation.forEach(item => {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label;
    link.className = 'nav-link';
    link.setAttribute('role', 'link');

    if (item.href === currentPage) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('active');
    }

    listItem.appendChild(link);
    list.appendChild(listItem);
  });

  nav.appendChild(logoLink);
  nav.appendChild(list);
  header.appendChild(nav);

  return header;
}

function createSiteFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';

  const container = document.createElement('div');
  container.className = 'container footer-content';
  container.innerHTML = `
    <p>FreshBox Meal Prep AB · Leverans i hela Stockholm</p>
    <p>${footerText}</p>
  `;

  footer.appendChild(container);
  return footer;
}

function insertSiteShell() {
  const body = document.body;
  const main = body.querySelector('main');
  const header = createSiteHeader();
  const footer = createSiteFooter();

  if (main) {
    body.insertBefore(header, main);
    body.appendChild(footer);
  } else {
    body.prepend(header);
    body.appendChild(footer);
  }
}

window.addEventListener('DOMContentLoaded', insertSiteShell);
