
/*Scroll function*/ 
(function () {
  const container = document.querySelector('.h-scroll-container');
  if (!container) return;

  function updateBodyHeight() {
    // how far the container can move horizontally
    const scrollableWidth = container.scrollWidth - window.innerWidth;
    // make body tall enough so vertical scroll range maps to full horizontal travel
    document.body.style.height = (window.innerHeight + scrollableWidth) + 'px';
  }

  function onScroll() {
    // how far the container can move
    const scrollableWidth = container.scrollWidth - window.innerWidth;
    const maxScrollY = document.body.scrollHeight - window.innerHeight;
    const scrollY = window.scrollY;
    // percentage of vertical scroll (0 to 1)
    const pct = maxScrollY > 0 ? scrollY / maxScrollY : 0;
    // translate left proportionally (negative: moves container left)
    const translateX = -pct * scrollableWidth;
    container.style.transform = `translateX(${translateX}px)`;
  }

  // sync sizes and position
  window.addEventListener('resize', () => {
    updateBodyHeight();
    onScroll();
  });

  window.addEventListener('scroll', onScroll);

  // initial layout
  updateBodyHeight();
  onScroll();
})();
