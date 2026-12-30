{
/* Tap a photo to see it larger. */
const box = document.querySelector('dialog');
document.addEventListener('click', e => {
  const b = e.target.closest('.gallery button');
  if (b) { const i = b.querySelector('img'), big = box.querySelector('img'); big.src = i.src; big.alt = i.alt; box.showModal(); }
  else if (box && box.open && !e.target.closest('dialog img')) box.close();
});
}
