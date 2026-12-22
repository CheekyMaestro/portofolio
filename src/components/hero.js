/**
 * Hero Section Component — Home page hero
 * Layout inspired by the "Ember" template: grainy violet backdrop, a short
 * tagline top-left, a huge name split between sans and italic serif, and a
 * thin bar of links along the bottom. The portrait sits between the two
 * halves of the name.
 */

export function renderHero() {
  return `
    <section class="hero" id="hero">
      <div class="hero__bg" aria-hidden="true">
        <div class="hero__blob hero__blob--one"></div>
        <div class="hero__blob hero__blob--two"></div>
        <div class="hero__grain"></div>
      </div>

      <p class="hero__tagline reveal stagger-1">
        Informatics student at ITS building full-stack, data<br />
        and AI products that <em class="serif-em">turn data into decisions</em>.
      </p>

      <a href="https://arifathan-analyst.vercel.app/" target="_blank" rel="noopener noreferrer" class="hero__analyst reveal stagger-2" id="hero-cta-analyst">
        <span class="hero__analyst-dot" aria-hidden="true"></span>
        <span class="hero__analyst-text">
          <span class="hero__analyst-label">Looking for a data analyst?</span>
          <span class="hero__analyst-title">View my Analytics Portfolio</span>
        </span>
        <span class="hero__analyst-arrow" aria-hidden="true">↗</span>
      </a>

      <span class="hero__index" aria-hidden="true">(00)</span>

      <figure class="hero__portrait reveal stagger-2">
        <img
          src="/images/portait.png"
          alt="Muhammad Ari Fathan Mahardika — Full-Stack AI Engineer"
          class="hero__image"
          loading="eager"
        />
      </figure>

      <h1 class="hero__name reveal stagger-3" aria-label="Muhammad Ari Fathan Mahardika">
        <span class="hero__name-first" aria-hidden="true">Ari</span>
        <em class="hero__name-last" aria-hidden="true">Fathan<span class="hero__dot">.</span></em>
      </h1>

      <div class="hero__bar reveal stagger-4">
        <span class="hero__role"><span class="hero__arrow">→</span> Full-Stack AI Engineer</span>
        <nav class="hero__socials" aria-label="Social links">
          <a href="https://github.com/CheekyMaestro" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span>/</span>
          <a href="https://www.linkedin.com/in/muhammad-ari-fathan-mahardika-64aa691a0/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <span>/</span>
          <a href="https://www.instagram.com/arifathanm" target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <div class="hero__buttons">
          <a href="#/projects" id="hero-cta-projects">Projects</a>
          <a href="#/contact" id="hero-cta-contact">Contact</a>
        </div>
      </div>
    </section>
  `;
}
