const links = document.querySelectorAll('.nav-links a');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(sec => io.observe(sec));

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    projectCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.section-heading, .about-grid, .tool-card, .work-heading, .project-card, .achievement-list article, .contact-card').forEach((item, index) => {
  item.classList.add('reveal');
  item.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
  revealObserver.observe(item);
});

document.getElementById('copyEmail').addEventListener('click', e => {
  const btn = e.currentTarget;
  navigator.clipboard.writeText('kirkdungog23@gmail.com')
    .then(() => { btn.innerHTML = 'Copied — thanks! <span>✓</span>'; })
    .catch(() => { btn.innerHTML = 'Copy failed — use the email link above <span>↗</span>'; });
});

const achievementDialog = document.getElementById('achievementProof');
const proofImage = document.getElementById('proofImage');
const proofMessage = document.getElementById('proofMessage');
document.querySelector('.proof-close').addEventListener('click', () => achievementDialog.close());
document.querySelectorAll('.achievement-trigger').forEach(button => {
  button.addEventListener('click', () => {
    const proofPath = button.dataset.proof;
    document.getElementById('proofTitle').textContent = button.dataset.title;
    proofImage.hidden = true;
    proofImage.alt = `${button.dataset.title} proof`;
    proofMessage.hidden = false;
    const proofPathLabel = document.createElement('code');
    proofPathLabel.textContent = proofPath;
    proofMessage.replaceChildren(document.createTextNode('Proof image not added yet. Add it at '), proofPathLabel, document.createTextNode('.'));
    proofImage.onload = () => { proofImage.hidden = false; proofMessage.hidden = true; };
    proofImage.onerror = () => { proofImage.hidden = true; proofMessage.hidden = false; };
    proofImage.src = proofPath;
    achievementDialog.showModal();
  });
});

document.querySelectorAll('.project-visual img').forEach(image => {
  const frame = image.closest('.project-visual');
  const showImage = () => frame.classList.add('has-image');
  image.addEventListener('load', showImage);
  if (image.complete && image.naturalWidth) showImage();
});
