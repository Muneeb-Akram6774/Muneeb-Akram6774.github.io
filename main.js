import './style.css';
import { projectsData } from './data/projects.js';
import { initMobileNav } from './components/navigation.js';
import { initProjectFilters, initProjectModals } from './components/projects.js';
import { initContactForm } from './components/contact.js';

document.querySelector('#app').innerHTML = `
  <header class="header">
    <div class="header__container">
      <a href="#" class="header__logo">Muneeb Akram</a>
      <nav class="nav">
        <a href="#services" class="nav__link">Services</a>
        <a href="#projects" class="nav__link">Projects</a>
        <a href="#process" class="nav__link">Process</a>
        <a href="#testimonials" class="nav__link">Testimonials</a>
        <a href="#contact" class="nav__link">Contact</a>
      </nav>
      <button class="nav-toggle" aria-label="Toggle navigation">
        <span class="nav-toggle__line"></span>
        <span class="nav-toggle__line"></span>
        <span class="nav-toggle__line"></span>
      </button>
    </div>
    <nav class="mobile-nav">
      <a href="#services" class="mobile-nav__link">Services</a>
      <a href="#projects" class="mobile-nav__link">Projects</a>
      <a href="#process" class="mobile-nav__link">Process</a>
      <a href="#testimonials" class="mobile-nav__link">Testimonials</a>
      <a href="#contact" class="mobile-nav__link">Contact</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <h1 class="hero__title">I build AI workflow agents & n8n automations that save time and scale ops.</h1>
        <p class="hero__subtitle">Production-ready agents: email, WhatsApp, inventory, RAG analysis — built, monitored, and iterated.</p>
        <div class="hero__cta">
          <a href="#contact" class="btn btn-primary">Book a Discovery Call</a>
          <a href="#projects" class="btn btn-ghost">View Projects</a>
        </div>
      </div>
    </section>

    <section id="services" class="section services">
      <div class="container">
        <h2 class="section__title">What I Do</h2>
        <div class="services__grid">
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            <h3 class="service-card__title">AI Agents</h3>
            <p class="service-card__description">Custom AI agents that handle email, chat, customer support, and content generation with production-grade reliability.</p>
          </div>
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            <h3 class="service-card__title">RAG Data Analysis</h3>
            <p class="service-card__description">Retrieval-augmented generation systems that analyze documents, extract insights, and answer complex queries.</p>
          </div>
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
            <h3 class="service-card__title">Inventory Automation</h3>
            <p class="service-card__description">Smart inventory systems that sync stock levels, automate reorders, and eliminate stockouts.</p>
          </div>
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
            </svg>
            <h3 class="service-card__title">WhatsApp & Email Agents</h3>
            <p class="service-card__description">Automated messaging agents that respond intelligently to customers via WhatsApp, email, and SMS.</p>
          </div>
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            <h3 class="service-card__title">End-to-end n8n Workflows</h3>
            <p class="service-card__description">Complex multi-step automations connecting APIs, databases, and services for complete business workflows.</p>
          </div>
          <div class="service-card">
            <svg class="service-card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 class="service-card__title">Retainers & Monitoring</h3>
            <p class="service-card__description">Ongoing optimization, monitoring, and enhancement of your AI workflows to ensure peak performance.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section projects">
      <div class="container">
        <h2 class="section__title">Featured Projects</h2>
        <p class="section__subtitle">Production-ready solutions delivering measurable results</p>
        <div class="projects__filters">
          <button class="filter-btn active" data-filter="all">All</button>
          <button class="filter-btn" data-filter="inventory">Inventory</button>
          <button class="filter-btn" data-filter="email">Email</button>
          <button class="filter-btn" data-filter="rag">RAG</button>
          <button class="filter-btn" data-filter="whatsapp">WhatsApp</button>
          <button class="filter-btn" data-filter="support">Support</button>
          <button class="filter-btn" data-filter="content">Content</button>
          <button class="filter-btn" data-filter="workflow">Workflow</button>
        </div>
        <div class="projects__grid" id="projects-grid"></div>
      </div>
    </section>

    <section id="process" class="section process">
      <div class="container">
        <h2 class="section__title">How I Work</h2>
        <div class="process__grid">
          <div class="process-step">
            <div class="process-step__number">1</div>
            <h3 class="process-step__title">Audit</h3>
            <p class="process-step__description">We analyze your current processes, identify bottlenecks, and map the ideal automated workflow.</p>
          </div>
          <div class="process-step">
            <div class="process-step__number">2</div>
            <h3 class="process-step__title">Build</h3>
            <p class="process-step__description">I design and implement production-ready agents and workflows, tested and optimized for your needs.</p>
          </div>
          <div class="process-step">
            <div class="process-step__number">3</div>
            <h3 class="process-step__title">Iterate</h3>
            <p class="process-step__description">Monitor performance, gather feedback, and continuously improve the system for maximum impact.</p>
          </div>
        </div>
        <div class="pricing">
          <div class="pricing__grid">
            <div class="pricing-card">
              <h3 class="pricing-card__name">Project</h3>
              <div class="pricing-card__price">Custom</div>
              <ul class="pricing-card__features">
                <li>One-time build</li>
                <li>Full documentation</li>
                <li>Training included</li>
                <li>30-day support</li>
              </ul>
              <a href="#contact" class="btn btn-ghost" style="width: 100%;">Get Quote</a>
            </div>
            <div class="pricing-card pricing-card--featured">
              <h3 class="pricing-card__name">Starter Retainer</h3>
              <div class="pricing-card__price">$2k/mo</div>
              <ul class="pricing-card__features">
                <li>10 hours per month</li>
                <li>Ongoing optimization</li>
                <li>Priority support</li>
                <li>Monthly reporting</li>
              </ul>
              <a href="#contact" class="btn btn-primary" style="width: 100%;">Book Call</a>
            </div>
            <div class="pricing-card">
              <h3 class="pricing-card__name">Growth Retainer</h3>
              <div class="pricing-card__price">$4k/mo</div>
              <ul class="pricing-card__features">
                <li>25 hours per month</li>
                <li>Full management</li>
                <li>24/7 monitoring</li>
                <li>Quarterly strategy</li>
              </ul>
              <a href="#contact" class="btn btn-ghost" style="width: 100%;">Book Call</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="testimonials" class="section testimonials">
      <div class="container">
        <h2 class="section__title">Testimonials</h2>
        <div class="testimonials__grid">
          <div class="testimonial">
            <p class="testimonial__quote">"Muneeb built an inventory automation system that saved us 12 hours per week and reduced stockouts by 45%. The ROI was immediate."</p>
            <div class="testimonial__author">Sarah Chen</div>
            <div class="testimonial__role">Operations Manager, E-commerce Co.</div>
          </div>
          <div class="testimonial">
            <p class="testimonial__quote">"The WhatsApp AI agent handles customer inquiries 24/7 with impressive accuracy. Our response time went from hours to seconds."</p>
            <div class="testimonial__author">Marcus Rodriguez</div>
            <div class="testimonial__role">Founder, SaaS Startup</div>
          </div>
          <div class="testimonial">
            <p class="testimonial__quote">"Working with Muneeb transformed how we handle email support. The AI responder is accurate, fast, and our team can focus on complex issues."</p>
            <div class="testimonial__author">Jennifer Walsh</div>
            <div class="testimonial__role">Head of Support, Tech Agency</div>
          </div>
          <div class="testimonial">
            <p class="testimonial__quote">"The RAG-based data analysis system gave us insights we never had before. Muneeb delivered exactly what we needed, on time and on budget."</p>
            <div class="testimonial__author">David Kim</div>
            <div class="testimonial__role">CTO, Analytics Platform</div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="section contact">
      <div class="container">
        <div class="contact__content">
          <h2 class="section__title">Get in Touch</h2>
          <p class="contact__email">Got a process to automate? Email me: <a href="mailto:muneeb.akram6774@gmail.com">muneeb.akram6774@gmail.com</a></p>
          <form class="form" id="contact-form">
            <div class="form__group">
              <label for="name" class="form__label">Name *</label>
              <input type="text" id="name" name="name" class="form__input" required>
            </div>
            <div class="form__group">
              <label for="company" class="form__label">Company</label>
              <input type="text" id="company" name="company" class="form__input">
            </div>
            <div class="form__group">
              <label for="email" class="form__label">Email *</label>
              <input type="email" id="email" name="email" class="form__input" required>
            </div>
            <div class="form__group">
              <label for="brief" class="form__label">Project Brief *</label>
              <textarea id="brief" name="brief" class="form__textarea" required></textarea>
            </div>
            <div class="form__group">
              <label for="budget" class="form__label">Budget Range</label>
              <select id="budget" name="budget" class="form__select">
                <option value="">Select a range</option>
                <option value="under-5k">Under $5k</option>
                <option value="5k-10k">$5k - $10k</option>
                <option value="10k-25k">$10k - $25k</option>
                <option value="25k-plus">$25k+</option>
                <option value="retainer">Retainer</option>
              </select>
            </div>
            <div class="form__error" id="form-error"></div>
            <div class="form__success" id="form-success">Thank you! I'll get back to you within 24 hours.</div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <div>
          <a href="mailto:muneeb.akram6774@gmail.com" class="footer__email">muneeb.akram6774@gmail.com</a>
          <p>&copy; ${new Date().getFullYear()} Muneeb Akram. All rights reserved.</p>
        </div>
        <div class="footer__links">
          <a href="#services" class="footer__link">Services</a>
          <a href="#projects" class="footer__link">Projects</a>
          <a href="#contact" class="footer__link">Contact</a>
        </div>
      </div>
    </div>
  </footer>

  <div class="modal" id="project-modal" role="dialog" aria-modal="true">
    <div class="modal__content">
      <button class="modal__close" aria-label="Close modal">&times;</button>
      <div class="modal__body" id="modal-body"></div>
    </div>
  </div>
`;

initMobileNav();
initProjectFilters();
initProjectModals();
initContactForm();
