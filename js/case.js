/* Click any case image to open it full size. Close with the × button, a click outside the image, or Esc. */
(() => {
  const lb = document.createElement('dialog');
  lb.className = 'lb';
  lb.setAttribute('aria-label', 'Image preview');
  lb.innerHTML = '<figure class="lb-frame"><img alt=""><button class="lb-close" type="button" aria-label="Close image">×</button></figure>';
  document.body.appendChild(lb);
  const big = lb.querySelector('img');
  const close = () => {
    lb.classList.add('is-closing');
    setTimeout(() => { lb.classList.remove('is-closing'); lb.close(); }, 160);
  };

  document.querySelectorAll('.case-hero img, .shot img, .booth-pics img, .polaroid img').forEach(img => {
    img.tabIndex = 0;
    const open = () => { big.src = img.src; big.alt = img.alt; lb.showModal(); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  lb.querySelector('.lb-close').addEventListener('click', e => { e.stopPropagation(); close(); });
  lb.addEventListener('click', e => { if (e.target !== big) close(); });
  lb.addEventListener('cancel', e => { e.preventDefault(); close(); });
})();
