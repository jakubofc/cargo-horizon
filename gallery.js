'use strict';
(() => {
  const dialog = document.querySelector('#gallery-dialog');
  const links = Array.from(document.querySelectorAll('[data-gallery-item]'));
  if (!dialog || typeof dialog.showModal !== 'function' || !links.length) return;
  const image = dialog.querySelector('#gallery-image');
  const title = dialog.querySelector('#gallery-title');
  const counter = dialog.querySelector('#gallery-counter');
  const caption = dialog.querySelector('#gallery-caption');
  const full = dialog.querySelector('#gallery-full');
  const closeButton = dialog.querySelector('.gallery-close');
  let active = 0, trigger = null;
  function show(index) {
    active = (index + links.length) % links.length;
    const link = links[active];
    const card = link.closest('.screen-card');
    const original = link.querySelector('img');
    image.src = link.href;
    image.alt = original.alt;
    title.textContent = card.querySelector('h3').textContent;
    caption.textContent = card.querySelector('p').textContent;
    counter.textContent = (active + 1) + ' / ' + links.length;
    full.href = link.href;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    trigger = link;
    show(index);
    if (!dialog.open) dialog.showModal();
    closeButton.focus();
  }));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.querySelector('.gallery-prev').addEventListener('click', () => show(active - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => show(active + 1));
  dialog.addEventListener('keydown', event => {
    if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if(trigger) trigger.focus({preventScroll:true}); });
})();
