import { projectsData } from '../data/projects.js';

export function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.getElementById('projects-grid');

  renderProjects('all');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      renderProjects(filter);
    });
  });

  function renderProjects(filter) {
    const filteredProjects = filter === 'all'
      ? projectsData
      : projectsData.filter(p => p.category === filter);

    projectsGrid.innerHTML = filteredProjects.map(project => `
      <div class="project-card" data-project-id="${project.id}">
        <div class="project-card__image">
          ${project.title.split(' ')[0]}
        </div>
        <div class="project-card__content">
          <div class="project-card__category">${project.category}</div>
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__description">${project.description}</p>
          <div class="project-card__tech">
            ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <a href="#" class="btn btn-ghost" style="margin-top: 1rem; display: inline-block;">View Details</a>
        </div>
      </div>
    `).join('');

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = parseInt(card.dataset.projectId);
        openProjectModal(projectId);
      });
    });
  }
}

export function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const closeBtn = modal.querySelector('.modal__close');

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      modal.classList.remove('active');
    }
  });
}

function openProjectModal(projectId) {
  const project = projectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');

  modalBody.innerHTML = `
    <div class="modal__category">${project.category}</div>
    <h2 class="modal__title">${project.title}</h2>

    <div class="modal__section">
      <h3 class="modal__section-title">The Problem</h3>
      <p>${project.problem}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">The Solution</h3>
      <p>${project.solution}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Impact & Results</h3>
      <p>${project.impact}</p>
    </div>

    <div class="modal__section">
      <h3 class="modal__section-title">Technology Stack</h3>
      <div class="modal__tech">
        ${project.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
    </div>

    <div class="modal__section">
      <p style="color: var(--color-text-muted); font-style: italic;">${project.demoNote}</p>
    </div>

    <a href="#contact" class="btn btn-primary" style="width: 100%;">Get Something Similar</a>
  `;

  modal.classList.add('active');

  const firstFocusable = modal.querySelector('button, a');
  if (firstFocusable) {
    firstFocusable.focus();
  }
}
