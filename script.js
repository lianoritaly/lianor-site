const header = document.querySelector('.masthead');
const progress = document.querySelector('.scroll-progress');
const navigation = document.querySelector('.primary-nav');
const menuButton = document.querySelector('.menu-toggle');

function closeNavigation() {
  navigation?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (window.matchMedia('(max-width: 980px)').matches) {
    navigation?.setAttribute('inert', '');
  }
}
function updateHeader() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 12);
  if (progress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? Math.min(y / scrollable, 1) * 100 : 0}%`;
  }
}
function updateMenuAccess() {
  closeNavigation();
  if (window.matchMedia('(min-width: 981px)').matches) navigation?.removeAttribute('inert');
}
updateHeader();
updateMenuAccess();
window.addEventListener('scroll', updateHeader, { passive: true });
window.matchMedia('(min-width: 981px)').addEventListener('change', updateMenuAccess);
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation?.classList.toggle('is-open', open);
  if (open) navigation?.removeAttribute('inert');
  else closeNavigation();
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
const dropdowns = document.querySelectorAll('.nav-dropdown');
dropdowns.forEach(dropdown => dropdown.addEventListener('toggle', () => {
  if (dropdown.open) dropdowns.forEach(other => {
    if (other !== dropdown) other.removeAttribute('open');
  });
}));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-dropdown')) dropdowns.forEach(item => item.removeAttribute('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeNavigation();
    dropdowns.forEach(item => item.removeAttribute('open'));
  }
});
document.querySelectorAll('.language-link').forEach(link => link.addEventListener('click', () => {
  if (window.location.hash) {
    const target = new URL(link.href);
    target.hash = window.location.hash;
    link.href = target.href;
  }
}));

const courseDisclosures = document.querySelectorAll('.cambridge-home details.course-disclosure[id]');
if (courseDisclosures.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const openCourses = new Map();

  courseDisclosures.forEach(course => {
    const summary = course.querySelector('summary');
    let animation;

    function finishTransition(open) {
      course.open = open;
      course.classList.remove('is-collapsing');
      animation?.cancel();
      animation = undefined;
      updateHeader();
    }

    summary.addEventListener('click', event => {
      event.preventDefault();
      const open = !course.open || course.classList.contains('is-collapsing');
      if (reducedMotion.matches || !course.animate) {
        finishTransition(open);
        return;
      }

      const startHeight = course.getBoundingClientRect().height;
      animation?.cancel();
      course.open = true;
      const borders = course.offsetHeight - course.clientHeight;
      const endHeight = open ? course.offsetHeight : summary.offsetHeight + borders;
      course.classList.toggle('is-collapsing', !open);
      animation = course.animate(
        [{ height: startHeight + 'px' }, { height: endHeight + 'px' }],
        { duration: 300, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'both' }
      );
      animation.onfinish = () => finishTransition(open);
    });

    openCourses.set('#' + course.id, () => finishTransition(true));
  });

  document.querySelectorAll('#exams a[href^="#"]').forEach(link => {
    const openCourse = openCourses.get(link.hash);
    if (openCourse) link.addEventListener('click', openCourse);
  });

  function openLinkedCourse() {
    openCourses.get(window.location.hash)?.();
  }

  openLinkedCourse();
  window.addEventListener('hashchange', openLinkedCourse);
}
