const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.page-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
    cards.forEach((card) => {
      card.hidden = target !== 'all' && card.dataset.section !== target;
    });
  });
});

const dialog = document.getElementById('pageLightbox');
const lbImg = document.getElementById('lightboxImg');
const lbTitle = document.getElementById('lightboxTitle');
const lbSection = document.getElementById('lightboxSection');
const lbCaption = document.getElementById('lightboxCaption');
const printBtn = document.getElementById('printPageBtn');

document.querySelectorAll('.card-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    lbImg.src = trigger.dataset.img;
    lbImg.alt = `${trigger.dataset.title} coloring page`;
    lbTitle.textContent = trigger.dataset.title;
    lbSection.textContent = trigger.dataset.section;
    lbCaption.textContent = trigger.dataset.caption;
    dialog.showModal();
  });
});

// Fallback light-dismiss for browsers without <dialog closedby> support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!isInside) dialog.close();
  });
}

printBtn.addEventListener('click', () => {
  const win = window.open('', '_blank', 'width=850,height=1050');
  if (!win) return;
  const imgUrl = lbImg.src;
  const title = lbTitle.textContent;
  win.document.write(`<!doctype html><html><head><title>${title}</title>
    <style>body{margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;font-family:sans-serif}
    img{max-width:92vw;max-height:88vh;object-fit:contain}@media print{p{display:none}}</style></head>
    <body><img src="${imgUrl}" alt="${title}" onload="window.print()"><p>${title}</p></body></html>`);
  win.document.close();
});
