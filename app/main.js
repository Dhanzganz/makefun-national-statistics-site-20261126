// Statistik Nusantara — router and boot.
// Hash routes only: #/ , #/penduduk, #/ekonomi, #/masyarakat, #/provinsi,
// #/tentang. A route renders its view into #page, runs its mount hook,
// marks the matching nav link, and scrolls to the top.

import { routes } from './views.js';

const page = document.getElementById('page');
const navLinks = [...document.querySelectorAll('.nav a')];

function currentPath() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1) || '/';
  return routes[path] ? path : '/';
}

function render() {
  const path = currentPath();
  const route = routes[path];
  document.title = `Statistik Nusantara — ${route.title}`;
  page.innerHTML = route.render();
  if (route.mount) route.mount();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#${path}`);
    if (href === `#${path}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
