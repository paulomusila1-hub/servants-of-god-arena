// Highlights the menu link for the section on screen
(() => {
    const links = [...document.querySelectorAll('#navLinks a[href^="#"]:not(.btn-nav)')];
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.filter(e => e.isIntersecting).forEach(e => {
            links.forEach(a => {
                const current = a.getAttribute('href') === `#${e.target.id}`;
                a.classList.toggle('current', current);
                if (current) a.setAttribute('aria-current', 'true');
                else a.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
})();