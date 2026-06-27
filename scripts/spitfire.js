document.querySelectorAll('.milestone-header').forEach(header => {
  header.addEventListener('click', () => {
    const milestone = header.parentElement;
    const body  = milestone.querySelector('.milestone-body');
    const arrow = header.querySelector('.milestone-arrow');
    const isOpen = milestone.classList.contains('open');

    if (isOpen) {
      milestone.classList.remove('open');
      body.style.maxHeight = '0';
      arrow.style.transform = 'rotate(0deg)';
    } else {
      milestone.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
      arrow.style.transform = 'rotate(180deg)';
    }
  });
});
