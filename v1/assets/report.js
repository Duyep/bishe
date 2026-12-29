/* =========================================================
   report.js — 目录高亮 / 打印
   ========================================================= */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;

  var links = [].slice.call(nav.querySelectorAll('a'));
  var secs = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });

  var last = -1;
  var ticking = false;

  function sync() {
    var y = window.scrollY + 150;
    var idx = 0;

    for (var i = 0; i < secs.length; i++) {
      if (secs[i] && secs[i].offsetTop <= y) idx = i;
    }

    // 滚到底时强制选中最后一个（避免最后一段太短选不中）
    var doc = document.documentElement;
    if (doc.scrollHeight > window.innerHeight + 120 &&
        window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
      idx = secs.length - 1;
    }

    if (idx !== last) {
      last = idx;
      links.forEach(function (l, i) { l.classList.toggle('on', i === idx); });
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { sync(); ticking = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', sync);
  sync();

  var printBtn = document.getElementById('print');
  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }
})();
