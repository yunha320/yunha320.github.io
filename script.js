(() => {
  const controls = document.querySelectorAll('.filter');
  const input = document.querySelector('#pub-search');
  const publications = [...document.querySelectorAll('[data-role]')];
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#no-results');
  let role = 'all';
  function filterPapers() {
    const query = input.value.trim().toLowerCase();
    let shown = 0;
    publications.forEach(p => {
      const match = (role === 'all' || role === p.dataset.role) && (!query || p.textContent.toLowerCase().includes(query));
      p.hidden = !match;
      if (match) shown++;
    });
    count.textContent = shown === publications.length ? 'Showing all 7 publications' : 'Showing ' + shown + ' of 7 publications';
    empty.hidden = shown !== 0;
  }
  controls.forEach(button => button.addEventListener('click', () => {
    role = button.dataset.filter;
    controls.forEach(b => {
      const selected = b === button;
      b.classList.toggle('active', selected);
      b.setAttribute('aria-pressed', String(selected));
    });
    filterPapers();
  }));
  input.addEventListener('input', filterPapers);
  // Add profile.jpg to enable the profile photograph.
  const photo = document.querySelector('#profile-photo');
  const placeholder = document.querySelector('#photo-placeholder');
  photo.addEventListener('load', () => { photo.hidden = false; placeholder.hidden = true; });
  photo.addEventListener('error', () => { photo.hidden = true; placeholder.hidden = false; });
  // The profile source is intentionally absent until the owner supplies a photograph.
  // Uncomment the following line after adding the picture to profile.jpg.
  // photo.src = 'profile.jpg';
})();


// Honor reduced-motion preferences without exposing playback controls.
(() => {
  const video = document.querySelector('.tem-video');
  if (!video) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => { if (preference.matches) video.pause(); else video.play().catch(() => {}); };
  preference.addEventListener?.('change', update);
  video.addEventListener('loadeddata', update, { once: true });
  update();
})();
