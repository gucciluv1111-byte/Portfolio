// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            target.focus({ preventScroll: true });
        }
    });
});

// Toggle projects list
const toggleBtn = document.getElementById('toggle-projects');
const projectsList = document.getElementById('projects-list');
if (toggleBtn && projectsList) {
    let visible = true;
    toggleBtn.addEventListener('click', () => {
        visible = !visible;
        projectsList.style.display = visible ? 'block' : 'none';
        toggleBtn.textContent = visible ? 'Hide Projects' : 'Show Projects';
        toggleBtn.setAttribute('aria-expanded', visible);
    });
}