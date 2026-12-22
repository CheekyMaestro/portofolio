/**
 * Home Page — hero, about (formerly its own page, now with companies), featured work, CTA
 */
import { renderHero } from '../components/hero.js';
import { renderAboutSection, initAboutSection } from '../components/about-section.js';
import { renderFeaturedList, initFeaturedList } from '../components/project-card.js';
import { renderCTA } from '../components/cta.js';
import { projects } from '../data/projects.js';

export function renderHomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  const html = `
    ${renderHero()}

    ${renderAboutSection()}

    <section class="home__featured page-section" id="home-featured">
      <div class="container">
        <div class="home__featured-intro reveal">
          <span class="eyebrow">Featured projects</span>
          <span class="eyebrow eyebrow--muted">Selected work</span>
        </div>
        ${renderFeaturedList(featuredProjects)}
        <div class="home__featured-more">
          <a href="#/projects" class="link-arrow reveal" id="home-view-all">View all projects <span>→</span></a>
        </div>
      </div>
    </section>

    ${renderCTA()}
  `;

  return {
    html,
    init: () => {
      initAboutSection();
      initFeaturedList(featuredProjects);
    },
  };
}
