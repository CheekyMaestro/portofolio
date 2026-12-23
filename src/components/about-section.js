/**
 * About Section — lives on the home page, right under the hero.
 * Carries everything the old About page had: intro, companies, skills and
 * tech stack (shown as a "toolkit" bento).
 */
import { renderAccordion, initAccordion } from './accordion.js';
import { renderCompanies } from './companies.js';
import { skills } from '../data/skills.js';
import { techStack, techGroups } from '../data/tech-stack.js';

const GENERIC_ICONS = {
  db: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>`,
  tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>`,
};
const FALLBACK_BY_NAME = {
  SQL: 'db', 'SQL Server': 'db', 'RAG & Embeddings': 'ai', 'Prompt Eval': 'check', Hardhat: 'tool',
};

function renderIcon(tech) {
  const fallback = GENERIC_ICONS[FALLBACK_BY_NAME[tech.name] || 'code'];
  if (tech.slug) {
    // If the logo fails to load, swap in the generic icon kept beside it.
    return `<img src="https://cdn.simpleicons.org/${tech.slug}/f4f1ea" alt="" loading="lazy" width="28" height="28"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
      <span class="tool__fallback" style="display:none">${fallback}</span>`;
  }
  return fallback;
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
        <article class="toolkit__card toolkit__card--${group.id} toolkit__card--span-${group.span || 1} reveal">
          <header class="toolkit__card-head">
            <span class="toolkit__index">${String(gi + 1).padStart(2, '0')}</span>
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
        <h2 class="toolkit__title">The <em>full-stack AI</em> toolkit behind the work.</h2>
        <dl class="toolkit__stats">
          <div><dt>${techStack.length}</dt><dd>Tools in daily use</dd></div>
          <div><dt>${String(techGroups.length).padStart(2, '0')}</dt><dd>Disciplines</dd></div>
          <div><dt>Full&#8209;stack</dt><dd>AI · Data · Web</dd></div>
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
              I build <em>full-stack, data</em> and <em>AI</em> products, and turn data into decisions.
            </h2>
            <div class="about__body">
              <p>I'm <strong>Muhammad Ari Fathan Mahardika</strong>, an Informatics student at Institut Teknologi Sepuluh Nopember (ITS). I'm currently a full-stack developer intern on <strong>CoBEST</strong>, a blockchain cocoa-traceability platform built with Next.js and Go.</p>
              <p>I've built a RAG maintenance assistant that reached <strong>84.6% accuracy@3</strong> for a Chandra Asri case, data pipelines loading <strong>1.5M+ records</strong>, and an analysis that surfaced <strong>Rp9.9 trillion</strong> in idle regional funds for the Ministry of Home Affairs.</p>
              <p>Outside of code I lead teams and communities, from IEEE ITS partnerships to founding InfoMabaITS, and I took <strong>1st place</strong> at the IEEE Business Case Competition 2025.</p>
            </div>
            <dl class="about__facts">
              <div><dt>Education</dt><dd>B.Sc. Informatics, ITS · Expected 2028</dd></div>
              <div><dt>GPA</dt><dd>3.73 / 4.00</dd></div>
              <div><dt>Based in</dt><dd>Surabaya, Indonesia</dd></div>
              <div><dt>Languages</dt><dd>Indonesian · English (TOEFL ITP 504)</dd></div>
            </dl>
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
        ${renderCompanies({ label: 'In collaboration with' })}
      </div>

      <div class="container">
        <div class="about__skills" id="skills">
          <div class="about__skills-intro reveal">
            <span class="eyebrow">Skills</span>
            <p class="about__skills-title">A full-stack AI engineer, drawn to clean APIs, honest numbers and models that ship.</p>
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
