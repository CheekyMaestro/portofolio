/**
 * About Section — lives on the home page, right under the hero.
 * Carries everything the old About page had: intro, companies, skills and
 * tech stack (shown as a "toolkit" bento).
 */
import { renderAccordion, initAccordion } from './accordion.js';
import { renderCompanies } from './companies.js';
import { skills } from '../data/skills.js';
import { techStack, techGroups } from '../data/tech-stack.js';

const FALLBACK_ICONS = {
  SQL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>`,
  Matplotlib: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/><circle cx="7" cy="15" r="1.2"/><circle cx="11" cy="10" r="1.2"/><circle cx="14" cy="13" r="1.2"/><circle cx="19" cy="6" r="1.2"/></svg>`,
};

function renderIcon(tech) {
  if (tech.slug) {
    return `<img src="https://cdn.simpleicons.org/${tech.slug}/f4f1ea" alt="" loading="lazy" width="28" height="28" />`;
  }
  return FALLBACK_ICONS[tech.name] || FALLBACK_ICONS.SQL;
}

function renderToolkit() {
  const cards = techGroups
    .map((group, gi) => {
      const tools = techStack.filter((t) => t.group === group.id);
      const tiles = tools
        .map(
          (tech) => `
          <li class="tool" id="tech-${tech.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">
            <span class="tool__icon" aria-hidden="true">${renderIcon(tech)}</span>
            <span class="tool__name">${tech.name}</span>
            <span class="tool__desc">${tech.desc}</span>
          </li>`
        )
        .join('');

      return `
        <article class="toolkit__card toolkit__card--${group.id} reveal">
          <header class="toolkit__card-head">
            <span class="toolkit__index">0${gi + 1}</span>
            <div>
              <h3 class="toolkit__card-title">${group.title}</h3>
              <p class="toolkit__card-blurb">${group.blurb}</p>
            </div>
            <span class="toolkit__count">${String(tools.length).padStart(2, '0')} tools</span>
          </header>
          <ul class="toolkit__tools">${tiles}</ul>
        </article>`;
    })
    .join('');

  return `
    <div class="toolkit" id="tech-stack">
      <div class="toolkit__intro reveal">
        <span class="eyebrow">Tech stack</span>
        <h2 class="toolkit__title">The <em>toolkit</em> behind the work.</h2>
        <dl class="toolkit__stats">
          <div><dt>${techStack.length}</dt><dd>Tools in daily use</dd></div>
          <div><dt>${String(techGroups.length).padStart(2, '0')}</dt><dd>Disciplines</dd></div>
          <div><dt>∞</dt><dd>Still learning</dd></div>
        </dl>
      </div>
      <div class="toolkit__grid">${cards}</div>
    </div>`;
}

export function renderAboutSection() {
  return `
    <section class="about page-section" id="about">
      <div class="container">
        <div class="about__intro">
          <div class="about__text reveal-left">
            <span class="eyebrow">About</span>
            <h2 class="about__statement">
              I turn <em>raw data</em> into <em>decisions,</em> where careful analysis meets a little curiosity.
            </h2>
            <div class="about__body">
              <p>I'm <strong>Muhammad Ari Fathan Mahardika</strong>, a passionate student in the field of Data Science and Artificial Intelligence. I believe that data is the key to making better decisions and creating impactful solutions.</p>
              <p>With a passion for continuous learning and exploration, I develop expertise in Machine Learning, Deep Learning, and Data Analytics. Every project I work on is an opportunity to grow and make a real contribution.</p>
              <p>Beyond the world of data, I actively contribute to tech communities and campus organizations, and enjoy sharing knowledge with others.</p>
            </div>
          </div>
          <figure class="about__portrait reveal-right">
            <img
              src="/images/Professional Lab Assistant Portrait.png"
              alt="Ari Fathan as ITS Laboratory Assistant"
              loading="lazy"
            />
          </figure>
        </div>
      </div>

      <div class="about__companies">
        ${renderCompanies({ label: 'In good company' })}
      </div>

      <div class="container">
        <div class="about__skills" id="skills">
          <div class="about__skills-intro reveal">
            <span class="eyebrow">Skills</span>
            <p class="about__skills-title">A data &amp; AI builder, drawn to clean pipelines, honest numbers and models that ship.</p>
            <a href="#/contact" class="link-arrow">Contact me <span>✦</span></a>
            <span class="about__skills-arrow" aria-hidden="true">
              <svg viewBox="0 0 80 50" width="80" height="50"><path d="M0 15h45V0l35 25-35 25V35H0z" fill="currentColor"/></svg>
            </span>
          </div>
          <div class="about__skills-list">
            ${renderAccordion(skills)}
          </div>
        </div>

        ${renderToolkit()}
      </div>
    </section>
  `;
}

export function initAboutSection() {
  initAccordion();

  // Spotlight that follows the cursor across each toolkit card.
  document.querySelectorAll('.toolkit__card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}
