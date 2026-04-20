/* ============================================
   BLACKTHORNE & VALE LLP — SHARED COMPONENTS
   ============================================ */

function renderNav(activePage) {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About' },
    { href: 'practice-areas.html', label: 'Practice' },
    { href: 'attorneys.html', label: 'Attorneys' },
    { href: 'results.html', label: 'Results' },
    { href: 'insights.html', label: 'Insights' },
    { href: 'testimonials.html', label: 'Clients' },
  ];

  const links = pages.map(p => `<a href="${p.href}" class="nav-link${activePage === p.href ? ' active' : ''}">${p.label}</a>`).join('');
  const mobileLinks = pages.map(p => `<a href="${p.href}" class="nav-mobile-link">${p.label}</a>`).join('');

  return `
    <nav class="nav" id="mainNav">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <span class="nav-logo-main">Blackthorne &amp; Vale</span>
          <span class="nav-logo-sub">Attorneys at Law &nbsp;&bull;&nbsp; LLP</span>
        </a>
        <div class="nav-links">${links}<a href="contact.html" class="nav-cta">Consultation</a></div>
        <button class="nav-hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </nav>
    <div class="nav-mobile">
      ${mobileLinks}
      <a href="contact.html" class="nav-mobile-link" style="color: var(--gold); margin-top: 20px;">Request Consultation →</a>
    </div>`;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand-name">Blackthorne &amp; Vale</div>
            <div class="footer-brand-tag">Attorneys at Law &nbsp;&bull;&nbsp; LLP</div>
            <p class="footer-desc">A litigation-first firm advising institutions, executives, and closely held enterprises on their most consequential legal matters.</p>
          </div>
          <div>
            <div class="footer-heading">The Firm</div>
            <div class="footer-links">
              <a href="about.html" class="footer-link">About</a>
              <a href="attorneys.html" class="footer-link">Attorneys</a>
              <a href="results.html" class="footer-link">Case Results</a>
              <a href="insights.html" class="footer-link">Insights</a>
              <a href="testimonials.html" class="footer-link">Client Perspective</a>
              <a href="faq.html" class="footer-link">FAQ</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">Practice</div>
            <div class="footer-links">
              <a href="practice-areas.html" class="footer-link">Corporate Litigation</a>
              <a href="practice-areas.html" class="footer-link">Business Disputes</a>
              <a href="practice-areas.html" class="footer-link">Private Counsel</a>
              <a href="practice-areas.html" class="footer-link">Risk Management</a>
              <a href="practice-areas.html" class="footer-link">Contract Matters</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">Contact</div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">New York</span>
              <span class="footer-contact-value">425 Madison Avenue, 12th Floor<br>New York, NY 10017</span>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Phone</span>
              <span class="footer-contact-value">+1 (212) 830-4700</span>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Inquiries</span>
              <span class="footer-contact-value">counsel@blackthornevale.com</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span class="footer-copy">&copy; 2024 Blackthorne &amp; Vale LLP. All rights reserved.</span>
          <div class="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Attorney Advertising</a>
          </div>
        </div>
      </div>
    </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('nav-placeholder');
  const footEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.innerHTML = renderNav(window.location.pathname.split('/').pop() || 'index.html');
  if (footEl) footEl.innerHTML = renderFooter();
});
