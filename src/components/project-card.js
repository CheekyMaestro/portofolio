/**
 * Project Card Component — Featured card for home page
 */

export function renderFeaturedCard(project) {
  const tagsHTML = project.tags
    .map((tag) => `<span class="featured-card__tag">${tag}</span>`)
    .join('');

  // Use demo link if available, fall back to deck link
  const hasDemo = project.links.demo && project.links.demo !== '#';
  const hasDeck = project.links.deck && project.links.deck !== '#';
  const primaryLink = hasDemo ? project.links.demo : hasDeck ? project.links.deck : '#';
  const linkLabel = hasDemo ? '🌐 Live Demo ↗' : hasDeck ? '📋 View Deck ↗' : '';

  return `
    <a href="${primaryLink}" target="_blank" rel="noopener noreferrer" class="featured-card reveal" id="featured-${project.id}">
      <div style="overflow:hidden;">
        <img 
          src="${project.image}" 
          alt="${project.title}" 
          class="featured-card__image"
          loading="lazy"
          onerror="this.style.background='linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary))'; this.alt='${project.title}';"
        />
      </div>
      <div class="featured-card__overlay">
        <div class="featured-card__tags">${tagsHTML}</div>
        <h3 class="featured-card__title">${project.title}</h3>
        <p class="featured-card__desc">${project.shortDescription || project.description}</p>

      </div>
    </a>
  `;
}


/**
 * Featured List — Ember-style index of projects for the home page.
 * Big project names on the left, a sticky preview on the right that swaps
 * to the hovered project's image. On small screens each row shows its own
 * thumbnail instead.
 */
function projectLink(project) {
  const hasDemo = project.links.demo && project.links.demo !== '#';
  const hasDeck = project.links.deck && project.links.deck !== '#';
  return hasDemo ? project.links.demo : hasDeck ? project.links.deck : '#/projects';
}

export function renderFeaturedList(list) {
  if (!list.length) return '';

  const rows = list
    .map((project, i) => {
      const href = projectLink(project);
      const external = href.startsWith('http');
      const name = project.title.split(' — ')[0];
      return `
      <li class="work-row reveal" data-index="${i}">
        <a href="${href}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="work-row__link" id="featured-${project.id}">
          <img class="work-row__thumb" src="${project.image}" alt="" loading="lazy" />
          <span class="work-row__name">${name}${project.collab ? ` <span class="work-row__ft">ft. ${project.collab}</span>` : ''}</span>
          <span class="work-row__meta">${project.tags[0]}</span>
        </a>
      </li>`;
    })
    .join('');

  const previews = list
    .map(
      (project, i) => `
      <img class="work-preview__img ${i === 0 ? 'is-active' : ''}" data-index="${i}" src="${project.image}" alt="${project.title}" loading="lazy" />`
    )
    .join('');

  const first = list[0];

  return `
    <div class="work">
      <ol class="work__list">${rows}</ol>
      <div class="work-preview" aria-hidden="true">
        <div class="work-preview__head">
          <span class="work-preview__tag">${first.tags[0]}</span>
          <span>Preview</span>
        </div>
        <div class="work-preview__frame">${previews}</div>
        <p class="work-preview__desc">${first.shortDescription || first.description}</p>
      </div>
    </div>
  `;
}

export function initFeaturedList(list) {
  const rows = document.querySelectorAll('.work-row');
  const imgs = document.querySelectorAll('.work-preview__img');
  const tag = document.querySelector('.work-preview__tag');
  const desc = document.querySelector('.work-preview__desc');
  if (!rows.length) return;

  const activate = (i) => {
    rows.forEach((r) => r.classList.toggle('is-active', r.dataset.index === String(i)));
    imgs.forEach((img) => img.classList.toggle('is-active', img.dataset.index === String(i)));
    const p = list[i];
    if (p && tag) tag.textContent = p.tags[0];
    if (p && desc) desc.textContent = p.shortDescription || p.description;
  };

  rows.forEach((row) => {
    row.addEventListener('mouseenter', () => activate(Number(row.dataset.index)));
    row.addEventListener('focusin', () => activate(Number(row.dataset.index)));
  });
  activate(0);
}


/**
 * Award Section — Full-width cinematic card for Awards page (no links)
 */
export function renderAwardSection(award, index) {
  const tagsHTML = award.tags
    .map((tag) => `<span class="project-section__tag">${tag}</span>`)
    .join('');

  return `
    <section class="project-section reveal-scale" id="award-${award.id}">
      ${award.image ? `<img
        src="${award.image}"
        alt="${award.title}"
        class="project-section__bg"
        data-parallax="0.15"
        loading="lazy"
        onerror="this.style.background='linear-gradient(135deg, hsl(220,18%,10%), hsl(220,16%,14%))';"
      />` : `<div class="project-section__bg project-section__bg--placeholder" aria-hidden="true"><span>${award.placeholder || ''}</span></div>`}
      <div class="project-section__overlay"></div>
      <div class="project-section__content container">
        <div class="project-section__tags">${tagsHTML}</div>
        <h2 class="project-section__title">${award.title}</h2>
        <p class="project-section__desc">${award.description}</p>
      </div>
    </section>
  `;
}

/**
 * Project Section — Full-width cinematic card for Projects page
 */
export function renderProjectSection(project, index) {
  const tagsHTML = project.tags
    .map((tag) => `<span class="project-section__tag">${tag}</span>`)
    .join('');

  const isEven = index % 2 === 0;

  return `
    <section class="project-section reveal-scale" id="project-${project.id}">
      <img 
        src="${project.image}" 
        alt="${project.title}" 
        class="project-section__bg"
        data-parallax="0.15"
        loading="lazy"
        onerror="this.style.background='linear-gradient(135deg, hsl(220,18%,10%), hsl(220,16%,14%))';"
      />
      <div class="project-section__overlay"></div>
      <div class="project-section__content container">
        <div class="project-section__tags">${tagsHTML}</div>
        <h2 class="project-section__title">${project.title}${project.collab ? ` <span class="project-section__ft">ft. ${project.collab}</span>` : ''}</h2>
        <p class="project-section__desc">${project.description}</p>
        <div class="project-section__actions">
          ${project.links.demo && project.links.demo !== '#' ? `<a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm" id="demo-${project.id}">View Demo →</a>` : ''}
          ${project.links.deck && project.links.deck !== '#' ? `<a href="${project.links.deck}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm" id="deck-${project.id}">${project.deckLabel || 'View Deck →'}</a>` : ''}
        </div>
      </div>
    </section>
  `;
}
