const today = new Date();

const birthday = new Date(1995, 11, 20);
let age = today.getFullYear() - birthday.getFullYear();
const monthDiff = today.getMonth() - birthday.getMonth();
if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
  age--;
}
document.getElementById('age').textContent = age + ' years old';
document.getElementById('year').textContent = today.getFullYear();

// Keep the length of the current role up to date
function formatLength(months) {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(years + ' yr');
  if (rest || !years) parts.push(rest + ' mo');
  return parts.join(' ');
}

document.querySelectorAll('.span[data-start]').forEach((span) => {
  const [year, month] = span.dataset.start.split('-').map(Number);
  const months = (today.getFullYear() - year) * 12 + today.getMonth() + 1 - month;
  span.style.setProperty('--m', months);
  span.querySelector('.span-length').textContent = formatLength(months);
});

// Mark the section currently in view in the section bar
const navLinks = new Map(
  [...document.querySelectorAll('.sections a')].map((link) => [link.hash.slice(1), link])
);
const navList = document.querySelector('.sections ul');

function setCurrent(id) {
  navLinks.forEach((link, key) => {
    if (key === id) {
      link.setAttribute('aria-current', 'true');
      const left = link.offsetLeft - navList.clientWidth / 2 + link.clientWidth / 2;
      navList.scrollTo({ left, behavior: 'smooth' });
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (records) => {
      records.forEach((record) => {
        if (record.isIntersecting) setCurrent(record.target.id);
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );
  document.querySelectorAll('main .section').forEach((section) => sectionObserver.observe(section));

  // Draw each dimension line out to its length as it enters view
  const motionOk = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (motionOk) {
    const spans = [...document.querySelectorAll('.span')].filter(
      (span) => span.getBoundingClientRect().top > window.innerHeight
    );
    spans.forEach((span) => span.classList.add('is-pending'));
    const spanObserver = new IntersectionObserver(
      (records) => {
        records.forEach((record) => {
          if (!record.isIntersecting) return;
          requestAnimationFrame(() => record.target.classList.remove('is-pending'));
          spanObserver.unobserve(record.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    spans.forEach((span) => spanObserver.observe(span));
  }
}
