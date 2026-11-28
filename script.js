// Keep the longer news archive available without overwhelming the page.
const timeline = document.querySelector('.timeline');
if (timeline && timeline.children.length > 4) {
  timeline.classList.add('collapsible');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'timeline-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  timeline.id = 'news-archive';
  toggle.setAttribute('aria-controls', timeline.id);
  toggle.textContent = 'Show earlier updates (' + (timeline.children.length - 4) + ' more) ↓';
  toggle.addEventListener('click', () => {
    const expanded = timeline.classList.toggle('expanded');
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show fewer updates ↑' : 'Show earlier updates (' + (timeline.children.length - 4) + ' more) ↓';
  });
  timeline.after(toggle);
}
// Mark the section currently in view in the navigation.
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.topbar nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.hash === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}
