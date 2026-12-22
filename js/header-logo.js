// 스크롤을 내리면 PC 머리글의 로고만 숨기고 메뉴는 그대로 둔다.
(function () {
  var wrap = document.querySelector('.header_wrap');
  if (!wrap) return;
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    // 화면 단위로 넘어가는 페이지(fullPage)는 창 스크롤이 0이라 첫 구역인지로 판단한다.
    var first = document.querySelector('.fp-section');
    var moved = y > 10 || (first && !first.classList.contains('active'));
    wrap.classList.toggle('logo_hide', !!moved);
  }
  window.addEventListener('scroll', update, { passive: true });
  new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('load', update);
  update();
})();
