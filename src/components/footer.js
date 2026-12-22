/**
 * Footer Component — link row plus the big signature name
 */

export function renderFooter() {
  const container = document.getElementById('footer-root');
  if (!container) return;

  const year = new Date().getFullYear();

  container.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer__inner">
          <div class="footer__meta">
            <a href="mailto:arifathan@gmail.com" id="footer-email">arifathan@gmail.com</a>
            <span>© ${year} Ari Fathan</span>
          </div>
          <div class="footer__socials">
            <a href="https://github.com/CheekyMaestro" target="_blank" rel="noopener noreferrer" class="footer__social" id="footer-github">GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-ari-fathan-mahardika-64aa691a0/" target="_blank" rel="noopener noreferrer" class="footer__social" id="footer-linkedin">LinkedIn</a>
            <a href="https://www.instagram.com/arifathanm" target="_blank" rel="noopener noreferrer" class="footer__social" id="footer-instagram">Instagram</a>
          </div>
          <nav class="footer__nav" aria-label="Footer">
            <a href="#/about">About</a>
            <a href="#/projects">Work</a>
            <a href="#/contact">Contact</a>
          </nav>
        </div>
        <p class="footer__signature" aria-hidden="true">Ari <em>Fathan</em><span>.</span></p>
        <p class="footer__copy">Made with data, curiosity and a lot of coffee.</p>
      </div>
    </footer>
  `;
}
