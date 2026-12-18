/* Click any case image to open it full size; click again or press Esc to close. */
(() => {
  const lb = document.createElement('dialog');
  lb.className = 'lb';
  lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  const big = lb.querySelector('img');

  document.querySelectorAll('.case-hero img, .shot img, .booth-pics img').forEach(img => {
    img.addEventListener('click', () => {
      big.src = img.src;
      big.alt = img.alt;
      lb.showModal();
    });
  });
  lb.addEventListener('click', () => lb.close());
})();
