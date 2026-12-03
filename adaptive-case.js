import { adaptiveCaseLayouts } from './adaptive-case-layouts.js';
import { makeInvestFutureViewer } from './investfuture-viewer.js?v=8';

const flows = ['onboarding', 'search', 'feed', 'retention', 'course-start', 'gamification'];

// Reuse the site's media and scenario viewers for both responsive compositions.
export function setupAdaptiveCase(view, openMedia) {
  const tablet = matchMedia('(max-width: 1000px)');
  const mobile = matchMedia('(max-width: 600px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let study;
  let root;
  let observer;
  let viewer;

  function update() {
    observer?.disconnect();
    viewer?.dialog.close();
    viewer?.zoom.close();
    viewer = undefined;
    root?.remove();
    view.classList.remove('case-study--adaptive-layout');
    if (!tablet.matches || !['dolci-e-fiori', 'investfuture'].includes(study?.id)) return;

    const key = (study.id === 'investfuture' ? 'invest' : 'dolci') + (mobile.matches ? 'Mobile' : 'Tablet');
    root = document.createElement('article');
    root.className = `adaptive-case adaptive-case--${study.id}`;
    root.setAttribute('aria-label', study.title);
    const template = document.createElement('template');
    template.innerHTML = adaptiveCaseLayouts[key];
    root.append(template.content.cloneNode(true));
    view.append(root);
    view.classList.add('case-study--adaptive-layout');

    const jumps = [...root.querySelectorAll('[data-jump]')];
    for (const jump of jumps) {
      jump.addEventListener('click', event => {
        event.preventDefault();
        const target = document.getElementById(jump.dataset.jump);
        target?.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        target?.querySelector('h2')?.focus({ preventScroll: true });
      });
    }
    observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).at(-1);
      if (!current) return;
      for (const link of jumps) {
        if (link.dataset.jump === current.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }, { root, rootMargin: '0px 0px -65% 0px', threshold: 0 });
    root.querySelectorAll('[id]').forEach(section => observer.observe(section));

    const slots = [...root.querySelectorAll('[data-media]')];
    const media = slots.map(slot => {
      const image = slot.querySelector('img');
      return { type: 'image', src: image.getAttribute('src'), alt: image.alt, caption: image.alt };
    });
    slots.forEach((slot, index) => slot.addEventListener('click', () => openMedia(media, index)));

    if (study.id === 'investfuture') {
      viewer = makeInvestFutureViewer();
      root.append(viewer.dialog, viewer.zoom);
      for (const button of root.querySelectorAll('[data-flow]')) {
        button.addEventListener('click', () => viewer.open(flows[Number(button.dataset.flow)], 1));
      }
    }
  }

  tablet.addEventListener('change', update);
  mobile.addEventListener('change', update);
  return nextStudy => { study = nextStudy; update(); };
}
