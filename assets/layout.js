/* Раскладка подстраниц плитками, как на главной: у каждого раздела своя роль и ширина. */
(function () {
  var path = location.pathname;
  var pg = { gorizont: 'k2', ferrolend: 'k3', 'balu-kids': 'k4', 'little-artists': 'sun',
    'order-automation': 'k3', 'telegram-bots': 'k2', 'internal-systems': 'k4' };
  for (var k in pg) if (path.indexOf('/' + k + '/') > -1) document.body.classList.add('pg-' + pg[k]);

  var main = document.querySelector('main');
  if (!main) return;
  var secs = [].slice.call(main.querySelectorAll(':scope > section.sec'));
  if (!secs.length) return;
  function ruLen(s) {
    var t = 0;
    s.querySelectorAll('[data-ru]').forEach(function (e) { if (!e.closest('[data-ru] [data-ru]')) t += e.textContent.length; });
    return t;
  }
  function add(s, c) { c.split(' ').forEach(function (x) { s.classList.add(x); }); }
  function shortList(s, max) {
    var ul = s.querySelector(':scope > ul'); if (!ul) return false;
    var li = [].slice.call(ul.children);
    return li.length >= 3 && li.length <= 6 && li.every(function (l) {
      var r = l.querySelector('[data-ru]'); return (r ? r.textContent : l.textContent).length <= max;
    });
  }
  var isService = /\/services\/[^/]+\//.test(path);

  // связанную услугу ставим сразу после стека
  var dark = secs.filter(function (s) { return s.querySelector('.tagrow') && !s.querySelector('.callout'); })[0];
  var rel = secs.filter(function (s) { var h = s.querySelector('h2'); return h && /Связанн|Related/.test(h.textContent) && s.querySelector('.card'); })[0];
  var relMany = rel && rel.querySelectorAll('.card').length > 1;
  if (dark && rel && !isService) { dark.after(rel); secs = [].slice.call(main.querySelectorAll(':scope > section.sec')); }

  var role = secs.map(function (s, i) {
    var n = ruLen(s);
    if (isService) {
      if (i === 0) return 'dark s3';
      if (i === 1) return 'checks s3';
      if (s.querySelector('.cards')) return 'rel';
      if (s.querySelector(':scope > ol')) return 'steps';
      return 'plain';
    }
    if (i === 0) return 'task s2';
    if (i === 1) return shortList(s, 80) ? 'tiles s4' : 's4';
    if (/выросло/.test(s.querySelector('h2') ? s.querySelector('h2').textContent : '')) return 'tl';
    if (s === dark) return rel && !relMany ? 'dark s4' : 'dark';
    if (s === rel) return relMany ? 'rel' : 'rel s2';
    if (!s.querySelector('h2') && s.querySelector('.callout')) return 'callonly mini';
    if (s.querySelector('.shot, .reels, strong, table')) return n > 500 ? 'lft' : 'plain';
    if (n < 330) return 'mini';
    return n > 600 ? 'lft' : 'plain';
  });
  // малые плитки: группами по ширине
  for (var i = 0; i < role.length; i++) {
    if (role[i].indexOf('mini') < 0) continue;
    var j = i; while (j < role.length && role[j].indexOf('mini') > -1) j++;
    var cnt = j - i, w = cnt === 1 ? null : cnt === 3 ? 's2' : 's3';
    if (cnt === 1) {
      var prev = role[i - 1];
      if (prev === 'plain') { role[i - 1] = 'plain s4'; w = 's2'; } else w = '';
    }
    for (var q = i; q < j; q++) role[q] += w ? ' ' + w : '';
    i = j - 1;
  }
  secs.forEach(function (s, i) { add(s, role[i]); });
})();
