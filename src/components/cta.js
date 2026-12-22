/**
 * CTA Section — Reusable call-to-action, styled as the light "Contact" panel
 */

export function renderCTA(options = {}) {
  const {
    title = "Let's work <em>together</em>",
    subtitle = "Have an exciting project or want to discuss? Don't hesitate to reach out.",
    buttonText = 'Get in touch',
    buttonLink = '#/contact',
  } = options;

  return `
    <section class="cta reveal" id="cta-section">
      <div class="cta__panel">
        <div class="cta__top">
          <h2 class="cta__title">${title}</h2>
          <p class="cta__subtitle">${subtitle}</p>
        </div>
        <div class="cta__bottom">
          <ul class="cta__links">
            <li><a href="https://www.linkedin.com/in/muhammad-ari-fathan-mahardika-64aa691a0/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://github.com/CheekyMaestro" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://www.instagram.com/arifathanm" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
          <div class="cta__action">
            <p class="cta__note">Open to internships, freelance data work and <em class="serif-em">ambitious projects</em>.</p>
            <span class="cta__status"><span class="cta__status-dot"></span>Available for new work</span>
            <a href="${buttonLink}" class="btn btn--dark" id="cta-button">${buttonText} <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  `;
}
