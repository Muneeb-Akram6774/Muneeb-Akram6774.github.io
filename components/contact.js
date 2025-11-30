export function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');
  const errorMessage = document.getElementById('form-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const company = formData.get('company');
    const email = formData.get('email');
    const brief = formData.get('brief');
    const budget = formData.get('budget');

    if (!name || !email || !brief) {
      errorMessage.textContent = 'Please fill in all required fields.';
      errorMessage.classList.add('active');
      successMessage.classList.remove('active');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMessage.textContent = 'Please enter a valid email address.';
      errorMessage.classList.add('active');
      successMessage.classList.remove('active');
      return;
    }

    const mailtoBody = `
Name: ${name}
Company: ${company || 'Not provided'}
Email: ${email}
Budget Range: ${budget || 'Not specified'}

Project Brief:
${brief}
    `.trim();

    const mailtoLink = `mailto:muneeb.akram6774@gmail.com?subject=New Project Inquiry from ${name}&body=${encodeURIComponent(mailtoBody)}`;

    window.location.href = mailtoLink;

    errorMessage.classList.remove('active');
    successMessage.classList.add('active');

    form.reset();

    setTimeout(() => {
      successMessage.classList.remove('active');
    }, 5000);
  });
}
