(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Config ---------- */
  var TZ = 'Asia/Colombo';
  var OPEN_MIN = 11 * 60;   // 11:00 am
  var CLOSE_MIN = 22 * 60;  // 10:00 pm
  var SLIDE_MS = 5000;

  /* ---------- Menu data (as printed on the menu) ---------- */
  var MENU = [
    { id: 'rice-curry', img: 'food-05', alt: 'Chicken curry served over a mound of white rice in a bowl', label: 'Rice & curry', groups: [
      { title: 'Rice & curry', si: 'දහවල් කෑම',
        cols: [{ en: 'Kakulu rice', si: 'කැකුලු බත්' }, { en: 'Samba rice', si: 'සම්බා බත්' }],
        items: [
          { n: 'Vegetable', si: 'එළවලු කෑම', p: [300, 350] },
          { n: 'Egg', si: 'බිත්තර කෑම', p: [350, 400] },
          { n: 'Fish', si: 'මාලු කෑම', p: [400, 450] },
          { n: 'Chicken', si: 'කුකුළු මස් කෑම', p: [450, 500] }
        ] }
    ] },
    { id: 'fried-rice', img: 'food-03', alt: 'A plate of golden rice with fried chicken, salad and small side bowls', label: 'Fried rice', groups: [
      { title: 'Samba fried rice', cols: [{ en: 'Normal' }, { en: 'Large' }], items: [
        { n: 'Vegetable fried rice', p: [700, 900] },
        { n: 'Egg fried rice', p: [800, 1000] },
        { n: 'Chicken fried rice', p: [1000, 1300] },
        { n: 'Seafood fried rice', p: [1300, 1600] },
        { n: 'Mixed fried rice', p: [1300, 1600] }
      ] },
      { title: 'Basmati fried rice', cols: [{ en: 'Normal' }, { en: 'Large' }], items: [
        { n: 'Vegetable fried rice', p: [900, 1100] },
        { n: 'Egg fried rice', p: [1000, 1200] },
        { n: 'Chicken fried rice', p: [1300, 1500] },
        { n: 'Seafood fried rice', p: [1500, 1800] },
        { n: 'Mixed fried rice', p: [1500, 1800] }
      ] }
    ] },
    { id: 'kottu', img: 'food-09', alt: 'A foil tray of chopped kottu with chicken, peppers and onion', label: 'Kottu', groups: [
      { title: 'Kottu', cols: [{ en: 'Normal' }, { en: 'Large' }], items: [
        { n: 'Egg kottu', p: [800, 1000] },
        { n: 'Chicken kottu', p: [1000, 1300] },
        { n: 'Seafood kottu', p: [1300, 1600] },
        { n: 'Mixed kottu', p: [1300, 1600] }
      ] },
      { title: 'Cheese kottu', cols: [{ en: 'Normal' }, { en: 'Large' }], items: [
        { n: 'Cheese kottu', p: [1300, 1500] },
        { n: 'Cheese chicken', p: [1500, 1800] },
        { n: 'Cheese seafood', p: [1700, 2000] },
        { n: 'Cheese mixed', p: [1700, 2000] }
      ] }
    ] },
    { id: 'noodles-more', img: 'food-07', alt: 'A bowl of noodles in broth topped with a fried egg', label: 'Biryani & noodles', groups: [
      { title: 'Biryani', items: [
        { n: 'Biryani 1 person', p: [1250] },
        { n: 'Biryani 2 person', p: [2300] }
      ] },
      { title: 'Noodles', items: [
        { n: 'Vegetable noodles', p: [1000] },
        { n: 'Egg noodles', p: [1200] },
        { n: 'Chicken noodles', p: [1500] },
        { n: 'Seafood noodles', p: [1800] },
        { n: 'Mixed noodles', p: [1800] }
      ] },
      { title: 'Mongolian rice', items: [
        { n: 'Chicken Mongolian', p: [2000] },
        { n: 'Seafood Mongolian', p: [2250] },
        { n: 'Mixed Mongolian', p: [2500] }
      ] },
      { title: 'Nasigoreng', items: [
        { n: 'Chicken nasigoreng', p: [2000] },
        { n: 'Seafood nasigoreng', p: [2250] },
        { n: 'Mixed nasigoreng', p: [2500] }
      ] },
      { title: 'Chopsuey with rice or noodles', items: [
        { n: 'Vegetables chopsuey', p: [1800] },
        { n: 'Chicken chopsuey', p: [2250] },
        { n: 'Seafood chopsuey', p: [2700] },
        { n: 'Mix chopsuey', p: [2900] }
      ] },
      { title: 'Indonesian rice', items: [
        { n: 'Chicken Indonesian', p: [2500] },
        { n: 'Seafood Indonesian', p: [3000] },
        { n: 'Mixed Indonesian', p: [3500] }
      ] }
    ] },
    { id: 'curry-stew', img: 'food-04', alt: 'Glazed chicken and peppers around a mound of rice', label: 'Curry, stew & devilled', groups: [
      { title: 'Curry', items: [
        { n: 'Chicken curry', p: [1800] }, { n: 'Fish curry', p: [2200] },
        { n: 'Cuttlefish curry', p: [2200] }, { n: 'Pork curry', p: [2200] },
        { n: 'Prawns curry', p: [2200] }, { n: 'Octopus curry', p: [2400] },
        { n: 'Mutton curry', p: [3200] }, { n: 'Gankukula curry', p: [2200] },
        { n: 'Harbord curry', p: [1800] }, { n: 'Gizzard curry', p: [1700] }
      ] },
      { title: 'Stew', items: [
        { n: 'Chicken stew', p: [1800] }, { n: 'Fish stew', p: [2200] },
        { n: 'Pork stew', p: [2200] }, { n: 'Cuttlefish stew', p: [2200] },
        { n: 'Prawns stew', p: [2200] }, { n: 'Octopus stew', p: [2500] },
        { n: 'Mutton stew', p: [3200] }, { n: 'Gankukula stew', p: [2200] },
        { n: 'Harbod stew', p: [1800] }
      ] },
      { title: 'Devilled', items: [
        { n: 'Sausages devilled', p: [1200] }, { n: 'Chicken devilled', p: [1800] },
        { n: 'Fish devilled', p: [2200] }, { n: 'Cuttlefish devilled', p: [2200] },
        { n: 'Pork devilled', p: [2200] }, { n: 'Prawns devilled', p: [2200] },
        { n: 'Octopus devilled', p: [2400] }, { n: 'Mutton devilled', p: [3200] },
        { n: 'Gankukula devilled', p: [2200] }, { n: 'Harbord devilled', p: [1800] },
        { n: 'Kankun devilled', p: [500] }
      ] }
    ] },
    { id: 'fried-bites', img: 'food-01', alt: 'Saucy fried chicken with peppers and red onion on a plate', label: 'Fried & hot', groups: [
      { title: 'Fried', items: [
        { n: 'French fries', p: [1200] }, { n: 'Cashew nut', p: [1500] },
        { n: 'Chicken fried', p: [1800] }, { n: 'Fish fried', p: [2200] },
        { n: 'Fish fingers', p: [2200] }, { n: 'Prawn fried', p: [2200] },
        { n: 'Handalla fried', p: [1900] }, { n: 'Pork fried', p: [2200] },
        { n: 'Mutton fried', p: [3200] }, { n: 'Gankukula fried', p: [2200] }
      ] },
      { title: 'Hot battered', items: [
        { n: 'Hot battered mushrooms', p: [1200] }, { n: 'Hot battered chicken', p: [2000] },
        { n: 'Hot battered fish', p: [2400] }, { n: 'Hot battered cuttlefish', p: [2400] },
        { n: 'Hot battered prawns', p: [2400] }, { n: 'Hot battered onion', p: [1200] }
      ] },
      { title: 'Pepper', items: [
        { n: 'Pepper chicken', p: [2000] }, { n: 'Pepper fish', p: [2400] },
        { n: 'Pepper pork', p: [2400] }, { n: 'Pepper cuttlefish', p: [2400] },
        { n: 'Pepper prawns', p: [2400] }, { n: 'Pepper mutton', p: [3500] }
      ] }
    ] },
    { id: 'eggs-fruit', img: 'food-08', alt: 'A fried egg on a bed of sautéed greens and vegetables', label: 'Eggs & fruit', groups: [
      { title: 'Omelet', items: [
        { n: 'Egg bullseye', p: [120] }, { n: 'Plain omelet', p: [800] },
        { n: 'Chicken omelet', p: [1200] }, { n: 'Cheese omelet', p: [1200] },
        { n: 'Cheese chicken omelet', p: [1400] }
      ] },
      { title: 'Boiled', items: [
        { n: 'Boiled vegetable', p: [1500] }, { n: 'Boiled egg (5 egg)', p: [600] }
      ] },
      { title: 'Fruit plate', items: [
        { n: 'Papaya plate', p: [1000] }, { n: 'Watermelon plate', p: [1000] },
        { n: 'Mango plate', p: [1000] }, { n: 'Mix fruit plate', p: [2000] }
      ] }
    ] }
  ];

  /* ---------- Place photos ---------- */
  var PLACE = [
    { f: 'place-01', cap: 'Counter and dining room', alt: 'Steel counter and green seating inside the dining room, with the Spice Kitchen sign on the brick wall' },
    { f: 'place-02', cap: 'Booth seating', alt: 'Green and red booths against a yellow wall with chilli artwork' },
    { f: 'place-03', cap: 'Booth seating', alt: 'Red and green booths with wooden tables on a tiled floor' },
    { f: 'place-04', cap: 'Dining room', alt: 'Dining room with yellow walls, booths and bright ceiling lights' },
    { f: 'place-05', cap: 'Dining room', alt: 'Red sofa seating and wooden tables beside a yellow pillar' },
    { f: 'place-06', cap: 'Dining room', alt: 'Green sofa seating by the glass front of the restaurant' },
    { f: 'place-07', cap: 'The logo wall', alt: 'Three chilli panels on a yellow wall above the Spice Kitchen counter sign' },
    { f: 'place-08', cap: 'Second dining hall', alt: 'Long wooden table and teal chairs under hanging lamps' },
    { f: 'place-09', cap: 'Order counter', alt: 'Order counter with leafy vines and the Spice Kitchen sign' },
    { f: 'place-10', cap: 'Out front, after dark', alt: 'Restaurant frontage at night, lit by string lights' },
    { f: 'place-11', cap: 'Second dining hall', alt: 'Dining hall with a long wooden table and the counter in the background' },
    { f: 'place-12', cap: 'Dining room', alt: 'Green booths and a dark wooden table in the dining room' },
    { f: 'place-13', cap: 'At the counter', alt: 'A loaded plate on a wooden table in front of the yellow counter wall' }
  ];

  /* ---------- Food photos ---------- */
  var FOOD = [
    { f: 'food-01', cap: 'Saucy chicken, peppers and rice', alt: 'Plate of saucy chicken with peppers and red onion around a mound of fried rice' },
    { f: 'food-02', cap: 'Crispy fried chicken on spiced rice', alt: 'Clay bowl of spiced rice with two pieces of fried chicken, pineapple and cucumber' },
    { f: 'food-03', cap: 'Golden rice with fried chicken', alt: 'Plate of golden rice with fried chicken, salad and two small side bowls' },
    { f: 'food-04', cap: 'Glazed chicken and rice', alt: 'Glazed chicken and peppers around a mound of rice on a white plate' },
    { f: 'food-05', cap: 'Chicken curry over rice', alt: 'Bowl of orange chicken curry with a mound of white rice' },
    { f: 'food-06', cap: 'Egg, prawns and vegetables', alt: 'Oval plate of prawns and mixed vegetables topped with a fried egg' },
    { f: 'food-07', cap: 'Noodles with a fried egg', alt: 'Bowl of noodles in broth topped with a fried egg' },
    { f: 'food-08', cap: 'Greens and fried egg', alt: 'Plate of sautéed greens and meat topped with a fried egg' },
    { f: 'food-09', cap: 'Kottu to take away', alt: 'Foil takeaway tray of chopped kottu with chicken, peppers and onion' }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var fmt = function (n) { return n.toLocaleString('en-US'); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Header shadow ---------- */
  var header = $('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Open / closed badge ---------- */
  function colomboNow() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var h = 0, m = 0;
    parts.forEach(function (p) {
      if (p.type === 'hour') h = parseInt(p.value, 10) % 24;
      if (p.type === 'minute') m = parseInt(p.value, 10);
    });
    return h * 60 + m;
  }
  function clock(min) {
    var h = Math.floor(min / 60), ap = h >= 12 ? 'pm' : 'am';
    return ((h + 11) % 12 + 1) + ' ' + ap;
  }
  function updateBadge() {
    var badge = $('#open-badge'), text = $('#open-text');
    if (!badge || !text) return;
    var now;
    try { now = colomboNow(); } catch (e) { text.textContent = 'Open daily 11 am – 10 pm'; return; }
    var open = now >= OPEN_MIN && now < CLOSE_MIN;
    badge.classList.toggle('open', open);
    badge.classList.toggle('closed', !open);
    text.textContent = open ? 'Open now · until ' + clock(CLOSE_MIN) : 'Closed now · opens ' + clock(OPEN_MIN);
  }
  updateBadge();
  setInterval(updateBadge, 60000);

  /* ---------- Hero slideshow ---------- */
  var hero = $('.hero');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dots-btn'));
  var toggleBtn = $('#slide-toggle');
  var cur = 0, slideTimer = null, userPaused = reduceMotion;
  function markDot() {
    dots.forEach(function (d, i) { d.classList.remove('on'); if (i === cur) { void d.offsetWidth; d.classList.add('on'); } });
  }
  function showSlide(i) {
    slides[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    markDot();
  }
  function stopSlides() { clearInterval(slideTimer); slideTimer = null; }
  function startSlides() {
    if (userPaused || document.hidden || slides.length < 2 || slideTimer) return;
    slideTimer = setInterval(function () { showSlide(cur + 1); }, SLIDE_MS);
  }
  function syncPauseUI() {
    hero.classList.toggle('paused', userPaused);
    toggleBtn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
  }
  toggleBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    syncPauseUI();
    if (userPaused) stopSlides(); else { markDot(); startSlides(); }
  });
  dots.forEach(function (d) {
    d.addEventListener('click', function () {
      showSlide(parseInt(d.getAttribute('data-slide'), 10));
      if (slideTimer) { stopSlides(); startSlides(); }
    });
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopSlides(); else { markDot(); startSlides(); }
  });
  syncPauseUI();
  markDot();
  startSlides();

  /* ---------- Menu ---------- */
  var tabsEl = $('#menu-tabs'), panel = $('#menu-panel');
  function renderGroup(g) {
    var n = g.cols ? g.cols.length : 1;
    var html = '<section class="mgroup" aria-label="' + esc(g.title) + '"><div class="mgroup-head"><h3>' + esc(g.title) + '</h3>' +
      (g.si ? '<span class="si" lang="si">' + esc(g.si) + '</span>' : '') + '</div>';
    if (g.cols) {
      html += '<div class="mrow mcols" style="--n:' + n + '"><span style="text-align:left"></span>' +
        g.cols.map(function (c) { return '<span>' + esc(c.en) + (c.si ? '<span class="si" lang="si">' + esc(c.si) + '</span>' : '') + '</span>'; }).join('') + '</div>';
    }
    g.items.forEach(function (it) {
      html += '<div class="mrow" style="--n:' + n + '"><span class="mname">' + esc(it.n) +
        (it.si ? '<span class="si" lang="si">' + esc(it.si) + '</span>' : '') + '</span>' +
        it.p.map(function (p) { return '<span class="mprice">' + fmt(p) + '</span>'; }).join('') + '</div>';
    });
    return html + '</section>';
  }
  function selectTab(idx, focus) {
    var tabs = tabsEl.querySelectorAll('.tab');
    tabs.forEach(function (t, i) {
      var on = i === idx;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panel.innerHTML = '<figure class="mbanner"><img src="img/' + MENU[idx].img + '.jpg" width="800" height="800" alt="' + esc(MENU[idx].alt) + '" loading="lazy"></figure>' + MENU[idx].groups.map(renderGroup).join('');
    panel.setAttribute('aria-labelledby', 'tab-' + MENU[idx].id);
    if (focus) tabs[idx].focus();
  }
  MENU.forEach(function (c, i) {
    var b = document.createElement('button');
    b.className = 'tab'; b.type = 'button'; b.id = 'tab-' + c.id;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'menu-panel');
    b.textContent = c.label;
    b.addEventListener('click', function () { selectTab(i); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, to = null;
      if (k === 'ArrowRight') to = (i + 1) % MENU.length;
      else if (k === 'ArrowLeft') to = (i - 1 + MENU.length) % MENU.length;
      else if (k === 'Home') to = 0;
      else if (k === 'End') to = MENU.length - 1;
      if (to !== null) { e.preventDefault(); selectTab(to, true); }
    });
    tabsEl.appendChild(b);
  });
  selectTab(0);

  /* ---------- Place strip ---------- */
  var strip = $('#strip'), track = $('#strip-track');
  PLACE.forEach(function (p, i) {
    var li = document.createElement('li');
    li.innerHTML = '<button type="button" class="shot" data-i="' + i + '" aria-label="Open photo: ' + esc(p.cap) + '">' +
      '<img src="img/' + p.f + '.jpg" width="1000" height="750" alt="' + esc(p.alt) + '" loading="lazy" draggable="false">' +
      '<span>' + esc(p.cap) + '</span></button>';
    track.appendChild(li);
  });
  // duplicate for a seamless loop
  var originals = Array.prototype.slice.call(track.children);
  originals.forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.querySelector('button').tabIndex = -1;
    c.querySelector('img').alt = '';
    track.appendChild(c);
  });
  track.addEventListener('click', function (e) {
    var b = e.target.closest('.shot');
    if (b) openLightbox(PLACE, parseInt(b.getAttribute('data-i'), 10), b);
  });

  var pos = 0, last = 0, hold = false, touchTimer = null, lbOpen = false, SPEED = 28;
  function half() { return track.scrollWidth / 2; }
  function pauseStrip() { hold = true; }
  function resumeStrip() { hold = false; }
  strip.addEventListener('mouseenter', pauseStrip);
  strip.addEventListener('mouseleave', resumeStrip);
  strip.addEventListener('focusin', pauseStrip);
  strip.addEventListener('focusout', resumeStrip);
  strip.addEventListener('touchstart', function () { clearTimeout(touchTimer); pauseStrip(); }, { passive: true });
  strip.addEventListener('touchend', function () { clearTimeout(touchTimer); touchTimer = setTimeout(resumeStrip, 2500); }, { passive: true });
  strip.addEventListener('touchcancel', function () { touchTimer = setTimeout(resumeStrip, 2500); }, { passive: true });
  strip.addEventListener('scroll', function () {
    var h = half();
    if (!h) return;
    if (strip.scrollLeft >= h) strip.scrollLeft -= h;
    else if (strip.scrollLeft <= 0 && hold) strip.scrollLeft += h;
    pos = strip.scrollLeft;
  }, { passive: true });
  function frame(t) {
    var dt = last ? Math.min(t - last, 100) : 16;
    last = t;
    if (!reduceMotion && !hold && !lbOpen && !document.hidden) {
      pos += SPEED * dt / 1000;
      var h = half();
      if (h && pos >= h) pos -= h;
      strip.scrollLeft = pos;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Lightbox ---------- */
  var lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close viewer">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lb);
  var lbImg = $('img', lb), lbCap = $('figcaption', lb), lbIdx = 0, lbFrom = null, lbList = PLACE;
  function lbShow(i) {
    lbIdx = (i + lbList.length) % lbList.length;
    var p = lbList[lbIdx];
    lbImg.src = 'img/' + p.f + '.jpg'; lbImg.alt = p.alt; lbCap.textContent = p.cap;
  }
  function openLightbox(list, i, from) {
    lbList = list; lbFrom = from || null; lbOpen = true;
    lbShow(i); lb.classList.add('open'); document.body.style.overflow = 'hidden';
    $('.lb-close', lb).focus();
  }
  function closeLightbox() {
    lb.classList.remove('open'); lbOpen = false; document.body.style.overflow = '';
    if (lbFrom) lbFrom.focus();
  }
  $('.lb-close', lb).addEventListener('click', closeLightbox);
  $('.lb-prev', lb).addEventListener('click', function () { lbShow(lbIdx - 1); });
  $('.lb-next', lb).addEventListener('click', function () { lbShow(lbIdx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!lbOpen) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') lbShow(lbIdx - 1);
    else if (e.key === 'ArrowRight') lbShow(lbIdx + 1);
    else if (e.key === 'Tab') {
      var f = Array.prototype.slice.call(lb.querySelectorAll('button'));
      var first = f[0], lastB = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastB.focus(); }
      else if (!e.shiftKey && document.activeElement === lastB) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 45) lbShow(lbIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- Food grid ---------- */
  var foodGrid = $('#food-grid');
  FOOD.forEach(function (p, i) {
    var li = document.createElement('li');
    li.innerHTML = '<button type="button" class="ftile" data-i="' + i + '" aria-label="Open photo: ' + esc(p.cap) + '">' +
      '<img src="img/' + p.f + '.jpg" width="800" height="800" alt="' + esc(p.alt) + '" loading="lazy">' +
      '<span>' + esc(p.cap) + '</span></button>';
    foodGrid.appendChild(li);
  });
  foodGrid.addEventListener('click', function (e) {
    var b = e.target.closest('.ftile');
    if (b) openLightbox(FOOD, parseInt(b.getAttribute('data-i'), 10), b);
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.section .wrap > *, .pack');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
