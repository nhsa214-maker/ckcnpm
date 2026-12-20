(function () {
  'use strict';

  function afterRestore(fix) {
    window.addEventListener('pageshow', function (e) { if (!e.persisted) fix(); });
  }

  var FLORA = {
    salon: {
      name: 'Flora Hair',
      short: 'Flora',
      street: '123 Võ Văn Ngân',
      city: 'Thủ Đức, TP. Hồ Chí Minh',
      phone: '0909 123 456',
      phoneHref: '+84909123456',
      email: 'hello@florahair.example',
      currency: 'VND',
      locale: 'vi-VN'
    },
    hours: [
      { day: 0, label: 'Chủ nhật', open: '10:00', close: '16:00' },
      { day: 1, label: 'Thứ Hai', open: null, close: null },
      { day: 2, label: 'Thứ Ba', open: '09:00', close: '19:00' },
      { day: 3, label: 'Thứ Tư', open: '09:00', close: '19:00' },
      { day: 4, label: 'Thứ Năm', open: '09:00', close: '20:00' },
      { day: 5, label: 'Thứ Sáu', open: '09:00', close: '19:00' },
      { day: 6, label: 'Thứ Bảy', open: '08:30', close: '17:00' }
    ],
    categories: [
      { id: 'hair', label: 'Tóc' },
      { id: 'colour', label: 'Nhuộm' },
      { id: 'shampoo', label: 'Gội đầu' }
    ],
    services: [
      { id: 'signature-cut', cat: 'hair', name: 'Cắt thiết kế và sấy tạo kiểu', mins: 60, price: 350000 },
      { id: 'restyle', cat: 'hair', name: 'Tư vấn và cắt đổi kiểu tóc', mins: 75, price: 480000 },
      { id: 'blow-dry', cat: 'hair', name: 'Gội sấy tạo kiểu bồng bềnh', mins: 45, price: 220000 },
      { id: 'short-cut', cat: 'hair', name: 'Cắt tóc ngắn tỉa gọn dáng', mins: 30, price: 200000 },
      { id: 'event-styling', cat: 'hair', name: 'Tạo kiểu và búi tóc dự tiệc', mins: 90, price: 650000 },
      { id: 'balayage', cat: 'colour', name: 'Nhuộm Balayage phủ bóng', mins: 180, price: 1400000 },
      { id: 'full-colour', cat: 'colour', name: 'Nhuộm toàn bộ và phục hồi liên kết', mins: 120, price: 800000 },
      { id: 'root-touch-up', cat: 'colour', name: 'Nhuộm dặm chân phủ bạc', mins: 75, price: 500000 },
      { id: 'half-highlights', cat: 'colour', name: 'Nhuộm highlight tạo điểm sáng', mins: 120, price: 900000 },
      { id: 'gloss', cat: 'colour', name: 'Phủ bóng và cân chỉnh sắc tóc', mins: 45, price: 380000 },
      { id: 'herbal-head-spa', cat: 'shampoo', name: 'Gội đầu dưỡng sinh thảo dược', mins: 60, price: 250000 },
      { id: 'scalp-detox-wash', cat: 'shampoo', name: 'Gội thanh lọc và tẩy tế bào chết da đầu', mins: 45, price: 220000 },
      { id: 'luxury-royal-head-spa', cat: 'shampoo', name: 'Gội dưỡng sinh chuyên sâu kết hợp đá nóng', mins: 90, price: 450000 },
      { id: 'hair-mask-addon', cat: 'shampoo', name: 'Ủ hấp phục hồi tóc (dịch vụ thêm)', mins: 15, price: 120000 }
    ],
    looks: [
      { id: 'honey-balayage', cat: 'colour', title: 'Balayage màu mật ong', img: 'assets/img/looks/balayage.png', service: 'balayage' },
      { id: 'copper-gloss', cat: 'colour', title: 'Phủ bóng ánh đồng', img: 'assets/img/looks/adong.png', service: 'gloss' },
      { id: 'ash-blonde', cat: 'colour', title: 'Nhuộm vàng khói dịu nhẹ', img: 'assets/img/looks/vkhoi.png', service: 'full-colour' },
      { id: 'bob', cat: 'hair', title: 'Tóc bob Pháp kèm mái', img: 'assets/img/looks/bob.png', service: 'signature-cut' },
      { id: 'shag', cat: 'hair', title: 'Tóc shag xoăn tự nhiên', img: 'assets/img/looks/shag.png', service: 'restyle' },
      { id: 'crop', cat: 'hair', title: 'Tóc crop tỉa kết cấu', img: 'assets/img/looks/crop.png', service: 'short-cut' },
      { id: 'tiec', cat: 'hair', title: 'Tóc búi tiệc vườn', img: 'assets/img/looks/tiec.png', service: 'event-styling' },
      { id: 'txoan', cat: 'hair', title: 'Tóc sóng lơi dự tiệc', img: 'assets/img/looks/txoan.png', service: 'event-styling' },
      { id: 'herbal-head-spa', cat: 'shampoo', title: 'Gội đầu dưỡng sinh thảo dược', img: 'assets/img/looks/dsinh.png', service: 'herbal-head-spa' },
      { id: 'scalp-detox-wash', cat: 'shampoo', title: 'Gội thanh lọc và tẩy tế bào chết da đầu', img: 'assets/img/looks/dstbc.png', service: 'scalp-detox-wash' }
    ],
    lookCategories: [
      { id: 'colour', label: 'Nhuộm' },
      { id: 'hair', label: 'Tóc' },
      { id: 'shampoo', label: 'Gội đầu' }
    ]
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(window.location.search);
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var safeStorage = (function () {
    var local = null;
    try { local = window.localStorage; local.getItem('_'); } catch (e) { local = null; }
    var memory = Object.create(null);
    return {
      getItem: function (key) {
        if (key in memory) return memory[key];
        try { return local ? local.getItem(key) : null; } catch (e) { return null; }
      },
      setItem: function (key, value) {
        if (local) {
          try { local.setItem(key, String(value)); delete memory[key]; return; } catch (e) { /* full */ }
        }
        memory[key] = String(value);
      },
      removeItem: function (key) {
        delete memory[key];
        if (local) { try { local.removeItem(key); } catch (e) { /* blocked */ } }
      }
    };
  })();

  var store = {
    get: function (key) {
      try { return JSON.parse(safeStorage.getItem(key)); } catch (e) { return null; }
    },
    set: function (key, value) {
      try { safeStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    },
    remove: function (key) {
      try { safeStorage.removeItem(key); } catch (e) { /* private mode */ }
    }
  };

  // Các key đồng bộ với cổng nội bộ (noibo-main_3.js)
  var REF_SEQ_KEY = 'flora-ref-seq';
  var BOOKINGS_KEY = 'flora-bookings';
  var USERS_KEY = 'flora-users';
  var DEFAULT_STAFF_COUNT = 5;

  // Tạo mã đặt lịch dạng FL-YYMMDDXX (6 số năm-tháng-ngày + 2 số STT đặt lịch)
  function makeRef(date) {
    var d = date || new Date();
    var ymd = String(d.getFullYear()).slice(-2) +
      String(d.getMonth() + 1).padStart(2, '0') +
      String(d.getDate()).padStart(2, '0');
    var seqMap = store.get(REF_SEQ_KEY);
    if (!seqMap || typeof seqMap !== 'object' || Array.isArray(seqMap)) seqMap = {};
    var count = (typeof seqMap[ymd] === 'number' ? seqMap[ymd] : 0) + 1;
    seqMap[ymd] = count;
    store.set(REF_SEQ_KEY, seqMap);
    return 'FL-' + ymd + String(count).padStart(2, '0');
  }

  var hasOwn = function (obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var serviceById = {};
  FLORA.services.forEach(function (s) { serviceById[s.id] = s; });

  function readBookings() {
    var raw = store.get(BOOKINGS_KEY);
    if (Array.isArray(raw)) return raw.filter(Boolean);
    if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.bookings)) return raw.bookings.filter(Boolean);
      if (Array.isArray(raw.items)) return raw.items.filter(Boolean);
      if (Array.isArray(raw.data)) return raw.data.filter(Boolean);
      if (Array.isArray(raw.list)) return raw.list.filter(Boolean);
      if (raw.ref || raw.customer || raw.customerName || raw.fullName || raw.date) return [raw];
    }
    return [];
  }

  function saveBooking(record) {
    var list = readBookings();
    list.unshift(record);
    store.set(BOOKINGS_KEY, list);
  }

  function staffCapacity() {
    var raw = store.get(USERS_KEY);
    if (Array.isArray(raw) && raw.length) {
      var count = raw.filter(function (u) { return u && u.role === 'staff'; }).length;
      return Math.max(1, count);
    }
    return DEFAULT_STAFF_COUNT;
  }

  function money(n) {
    var whole = Math.round(n * 100) % 100 === 0;
    return new Intl.NumberFormat(FLORA.salon.locale, {
      style: 'currency',
      currency: FLORA.salon.currency,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2
    }).format(n);
  }

  function duration(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    if (h && mm) return h + ' giờ ' + mm + ' phút';
    return h ? h + ' giờ' : mm + ' phút';
  }

  function toMin(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }
  function hhmm(min) { var h = Math.floor(min / 60); return String(h).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); }
  function dateKey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  var DAY = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  var MONTH = ['tháng 1', 'tháng 2', 'tháng 3', 'tháng 4', 'tháng 5', 'tháng 6', 'tháng 7', 'tháng 8', 'tháng 9', 'tháng 10', 'tháng 11', 'tháng 12'];
  function longDate(d) { return DAY[d.getDay()] + ', ngày ' + d.getDate() + ' ' + MONTH[d.getMonth()]; }

  function bookingIntervalsFor(date) {
    var key = dateKey(date);
    return readBookings().reduce(function (out, b) {
      if (!b || b.status === 'cancelled' || b.status === 'canceled' || b.status === 'rejected') return out;
      if (String(b.date || '').trim() !== key) return out;
      var t = String(b.time || '').trim();
      if (!/^\d{1,2}:\d{2}$/.test(t)) return out;
      var start = toMin(t);
      var dur = Number(b.duration || b.mins) || 0;
      if (!dur && Array.isArray(b.services)) {
        dur = b.services.reduce(function (sum, item) {
          var id = typeof item === 'string' ? item : (item && item.id);
          return sum + (id && hasOwn(serviceById, id) ? serviceById[id].mins : 0);
        }, 0);
      }
      if (!dur) dur = 60;
      out.push({ start: start, end: start + dur });
      return out;
    }, []);
  }

  function peakOverlap(start, end, intervals) {
    var points = [start];
    for (var i = 0; i < intervals.length; i++) {
      var iv = intervals[i];
      if (iv.start > start && iv.start < end) points.push(iv.start);
    }
    var max = 0;
    for (var j = 0; j < points.length; j++) {
      var p = points[j];
      var active = 0;
      for (var k = 0; k < intervals.length; k++) {
        if (intervals[k].start <= p && p < intervals[k].end) active++;
      }
      if (active > max) max = active;
    }
    return max;
  }

  // Lịch trống cách nhau mỗi 30 phút theo giờ mở cửa, ngày nghỉ, số nhân viên và lịch đã đặt
  function hoursFor(date) { return FLORA.hours[date.getDay()]; }

  function slotsFor(date, serviceIds, now) {
    var h = hoursFor(date);
    if (!h.open || !serviceIds.length) return [];
    var mins = serviceIds.reduce(function (sum, id) { return sum + serviceById[id].mins; }, 0);
    var open = toMin(h.open), close = toMin(h.close);
    var isToday = dateKey(now) === dateKey(date);
    var earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : open;
    var capacity = staffCapacity();
    var intervals = bookingIntervalsFor(date);
    var out = [];
    for (var t = open; t + mins <= close; t += 30) {
      if (t >= earliest && peakOverlap(t, t + mins, intervals) < capacity) {
        out.push(t);
      }
    }
    return out;
  }

  // Thanh điều hướng & menu di động
  var header = $('#site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var menuBtn = $('#menu-toggle'), menu = $('#mobile-menu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      $('[data-icon-open]', menuBtn).classList.toggle('hidden', open);
      $('[data-icon-close]', menuBtn).classList.toggle('hidden', !open);
      if (header) header.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-is-open', open);
    };
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });
  }

  // Hiệu ứng hiển thị khi cuộn trang
  var pending = $$('.reveal');
  function show(el) { el.classList.add('is-visible'); }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    pending.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    pending.forEach(function (el, i) { el.style.transitionDelay = Math.min(i % 4, 3) * 80 + 'ms'; io.observe(el); });
    var revealQueued = false;
    window.addEventListener('scroll', function () {
      if (revealQueued) return;
      revealQueued = true;
      window.requestAnimationFrame(function () {
        revealQueued = false;
        var limit = window.innerHeight * 0.92;
        $$('.reveal:not(.is-visible)').forEach(function (el) {
          if (el.getBoundingClientRect().top < limit) { show(el); io.unobserve(el); }
        });
      });
    }, { passive: true });
  }

  // Trạng thái mở/đóng cửa & bảng giờ
  function openStatus(now) {
    var today = FLORA.hours[now.getDay()];
    var mins = now.getHours() * 60 + now.getMinutes();
    if (today.open && mins >= toMin(today.open) && mins < toMin(today.close)) {
      return { open: true, text: 'Đang mở cửa · đến ' + hhmm(toMin(today.close)) };
    }
    for (var i = 0; i < 8; i++) {
      var d = new Date(now); d.setDate(now.getDate() + i);
      var h = FLORA.hours[d.getDay()];
      if (!h.open || (i === 0 && mins >= toMin(h.open))) continue;
      var when = i === 0 ? 'hôm nay' : i === 1 ? 'ngày mai' : DAY[d.getDay()];
      return { open: false, text: 'Đã đóng cửa · mở cửa ' + when + ' lúc ' + hhmm(toMin(h.open)) };
    }
    return { open: false, text: 'Đã đóng cửa' };
  }

  function paintOpen() {
    var status = openStatus(new Date());
    $$('[data-open-now]').forEach(function (el) {
      el.classList.toggle('is-closed', !status.open);
      $('[data-open-text]', el).textContent = status.text;
    });
    var today = new Date().getDay();
    $$('.hours-table tr').forEach(function (tr) {
      var isToday = +tr.getAttribute('data-day') === today;
      tr.classList.toggle('is-today', isToday);
      if (isToday) tr.setAttribute('aria-current', 'date'); else tr.removeAttribute('aria-current');
    });
  }
  paintOpen();
  window.setInterval(paintOpen, 60000);

  // Thanh trượt so sánh trước/sau
  $$('[data-ba]').forEach(function (ba) {
    var range = $('[data-ba-range]', ba);
    if (!range) return;
    function update() {
      ba.style.setProperty('--pos', range.value + '%');
      range.setAttribute('aria-valuetext', 'Đang hiển thị ' + range.value + '% ảnh trước khi làm');
    }
    range.addEventListener('input', update);
    update();
    afterRestore(function () { range.value = range.defaultValue; update(); });
  });

  // Trang Dịch vụ
  var services = $('[data-services]');
  if (services) {
    var chips = $$('[data-filter]', services);
    chips.forEach(function (chip) {
      var cat = chip.getAttribute('data-filter');
      chip.hidden = cat !== 'all' && !FLORA.categories.some(function (c) { return c.id === cat; });
    });
    $$('a[href*="service="]', services).forEach(function (link) {
      var match = /[?&]service=([^&]+)/.exec(link.href);
      var service = match && serviceById[decodeURIComponent(match[1])];
      if (!service) return;
      var meta = link.closest('.service-meta');
      var values = meta && $$('span', meta);
      var price = values && values[1];
      if (price) price.textContent = money(service.price);
    });
    var setServiceFilter = function (cat) {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === cat)); });
      var count = 0;
      $$('[data-service-group]', services).forEach(function (g) {
        var group = g.getAttribute('data-service-group');
        var supported = FLORA.categories.some(function (c) { return c.id === group; });
        var match = supported && (cat === 'all' || group === cat);
        g.hidden = !match;
        if (match) { count += $$('li', g).length; show(g); }
      });
      var label = cat === 'all' ? '' : ' · ' + FLORA.categories.filter(function (c) { return c.id === cat; })[0].label;
      $('[data-services-count]', services).textContent = count + ' dịch vụ' + label;
    };
    chips.forEach(function (c) { c.addEventListener('click', function () { setServiceFilter(c.getAttribute('data-filter')); }); });
    var wanted = params.get('category');
    setServiceFilter(wanted && FLORA.categories.some(function (c) { return c.id === wanted; }) ? wanted : 'all');
  }

  // Trang Đội ngũ (nếu có bộ lọc)
  var teamWrap = $('[data-team]');
  if (teamWrap) {
    var teamChips = $$('[data-team-filter]', teamWrap);
    teamChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-team-filter');
        teamChips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        var n = 0;
        $$('[data-team-member]', teamWrap).forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-cats').split(' ').indexOf(cat) !== -1;
          card.hidden = !match;
          if (match) { n++; show(card); }
        });
        $('[data-team-count]', teamWrap).textContent = n + ' chuyên viên';
      });
    });
  }

  // Trang Thư viện mẫu
  var SAVED_KEY = 'flora-saved-looks';
  var lookIds = FLORA.looks.map(function (l) { return l.id; });
  function readSaved() {
    var raw = store.get(SAVED_KEY);
    var list = Array.isArray(raw) ? raw : [];
    var clean = list.filter(function (id, i) { return typeof id === 'string' && lookIds.indexOf(id) !== -1 && list.indexOf(id) === i; });
    if (raw !== null && JSON.stringify(clean) !== JSON.stringify(raw)) store.set(SAVED_KEY, clean);
    return clean;
  }

  var gallery = $('[data-gallery]');
  if (gallery) {
    var saved = readSaved();
    var galleryFilter = 'all', onlySaved = false;
    var items = $$('[data-look]', gallery);
    var dialog = $('[data-lightbox]', gallery);
    var current = 0, opener = null;

    var visibleItems = function () { return items.filter(function (li) { return !li.hidden; }); };
    var paintSaved = function () {
      $$('[data-save]', gallery).forEach(function (b) {
        var on = saved.indexOf(b.getAttribute('data-save')) !== -1;
        b.setAttribute('aria-pressed', String(on));
      });
      $('[data-saved-count]', gallery).textContent = saved.length;
    };
    var applyGallery = function () {
      items.forEach(function (li) {
        var match = (galleryFilter === 'all' || li.getAttribute('data-cat') === galleryFilter) &&
          (!onlySaved || saved.indexOf(li.getAttribute('data-look')) !== -1);
        li.hidden = !match;
        if (match) show(li);
      });
      var n = visibleItems().length;
      $('[data-gallery-count]', gallery).textContent = n + ' mẫu';
      $('[data-gallery-empty]', gallery).classList.toggle('hidden', !(onlySaved && n === 0));
    };

    $$('[data-look-filter]', gallery).forEach(function (chip, i, all) {
      chip.addEventListener('click', function () {
        galleryFilter = chip.getAttribute('data-look-filter');
        all.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        applyGallery();
      });
    });
    $('[data-saved-toggle]', gallery).addEventListener('click', function (e) {
      onlySaved = !onlySaved;
      e.currentTarget.setAttribute('aria-pressed', String(onlySaved));
      applyGallery();
    });
    $$('[data-save]', gallery).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-save');
        saved = saved.indexOf(id) === -1 ? saved.concat(id) : saved.filter(function (x) { return x !== id; });
        store.set(SAVED_KEY, saved);
        paintSaved();
        if (onlySaved) applyGallery();
      });
    });
    window.addEventListener('storage', function (e) {
      if (e.key === SAVED_KEY) { saved = readSaved(); paintSaved(); applyGallery(); }
    });

    var showLook = function (i) {
      var list = visibleItems();
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var card = list[current];
      var lookId = card.getAttribute('data-look');
      var look = FLORA.looks.filter(function (l) { return l.id === lookId; })[0];
      var cardImg = $('img', card);
      var img = $('[data-lightbox-img]', dialog);
      img.src = (cardImg && cardImg.getAttribute('src')) || (look && look.img) || '';
      img.alt = look ? look.title : '';
      $('[data-lightbox-title]', dialog).textContent = look ? look.title : '';
      var catObj = look && FLORA.lookCategories.filter(function (c) { return c.id === look.cat; })[0];
      $('[data-lightbox-cat]', dialog).textContent = catObj ? catObj.label : '';
      $('[data-lightbox-index]', dialog).textContent = current + 1;
      $('[data-lightbox-total]', dialog).textContent = list.length;
      var book = $('[data-lightbox-book]', dialog);
      var cardLink = $('a[href*="book.html"]', card);
      book.href = (cardLink && cardLink.getAttribute('href')) || (look && look.service ? 'book.html?service=' + encodeURIComponent(look.service) : 'book.html');
      book.textContent = 'Đặt lịch';
    };

    $$('[data-look-open]', gallery).forEach(function (btn) {
      btn.addEventListener('click', function () {
        opener = btn;
        showLook(visibleItems().indexOf(btn.closest('[data-look]')));
        dialog.showModal();
      });
    });
    $('[data-lightbox-prev]', dialog).addEventListener('click', function () { showLook(current - 1); });
    $('[data-lightbox-next]', dialog).addEventListener('click', function () { showLook(current + 1); });
    $('[data-lightbox-close]', dialog).addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showLook(current - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showLook(current + 1); }
    });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });

    paintSaved();
    applyGallery();
  }

  // Trang Đặt lịch (4 bước: 1 Dịch vụ -> 3 Ngày & giờ -> 4 Thông tin -> 5 Xác nhận)
  var DETAILS_KEY = 'flora-details';
  function readDetails() {
    var raw = store.get(DETAILS_KEY);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { if (raw !== null) store.remove(DETAILS_KEY); return null; }
    var ok = function (v, max) { return typeof v === 'string' && v.length <= max ? v : ''; };
    var details = { name: ok(raw.name, 80), email: ok(raw.email, 120), phone: ok(raw.phone, 30) };
    if (details.email && !EMAIL.test(details.email)) details.email = '';
    if (!details.name && !details.email && !details.phone) { store.remove(DETAILS_KEY); return null; }
    return details;
  }

  var booking = $('[data-booking]');
  if (booking) {
    var form = $('#booking-form', booking);
    var state = { step: 1, date: null, slot: null };
    var stepEls = $$('[data-step]', form);
    var back = $('[data-back]', form), next = $('[data-next]', form);
    var selected = function () { return $$('input[name="services"]:checked', form).map(function (i) { return i.value; }); };
    var totalMins = function () { return selected().reduce(function (s, id) { return s + serviceById[id].mins; }, 0); };

    $$('input[name="services"]', form).forEach(function (input) {
      var item = input.closest('li');
      var service = serviceById[input.value];
      if (!service) { item.hidden = true; return; }
      var price = $('.option-body .flex > .text-sm', item);
      if (price) price.textContent = money(service.price);
    });
    $$('fieldset', form).forEach(function (fieldset) {
      var inputs = $$('input[name="services"]', fieldset);
      if (inputs.length) fieldset.hidden = !inputs.some(function (input) { return hasOwn(serviceById, input.value); });
    });

    var setError = function (name, msg) {
      var el = $('[data-error="' + name + '"]', form);
      if (el) el.textContent = msg || '';
      var input = form.elements[name];
      if (input && input.setAttribute) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    };

    var preService = params.get('service');
    if (preService && hasOwn(serviceById, preService)) {
      var preInput = form.querySelector('input[value="' + CSS.escape(preService) + '"]');
      if (preInput) {
        preInput.checked = true;
        var targetCard = preInput.closest('li') || preInput;
        window.requestAnimationFrame(function () {
          var headerH = header ? header.offsetHeight : 72;
          var y = targetCard.getBoundingClientRect().top + window.scrollY - headerH - 24;
          window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
          preInput.focus({ preventScroll: true });
        });
      }
    }

    var remembered = readDetails();
    if (remembered) {
      form.elements.name.value = remembered.name;
      form.elements.email.value = remembered.email;
      form.elements.phone.value = remembered.phone;
      form.elements.remember.checked = true;
    }

    var paintSummary = function () {
      var ids = selected();
      var list = $('[data-summary-items]', booking);
      list.innerHTML = ids.length ? ids.map(function (id) {
        var s = serviceById[id];
        return '<li class="flex justify-between gap-4"><span>' + esc(s.name) + '</span><span>' + money(s.price) + '</span></li>';
      }).join('') : '<li class="text-mute">Chưa chọn dịch vụ nào.</li>';
      $('[data-summary-when]', booking).textContent = state.date && state.slot !== null ? longDate(state.date) + ', ' + hhmm(state.slot) : 'Chưa chọn';
      $('[data-summary-duration]', booking).textContent = duration(totalMins());
      var total = ids.reduce(function (sum, id) { return sum + serviceById[id].price; }, 0);
      $('[data-summary-total]', booking).textContent = money(total);
    };

    var renderDates = function () {
      var ids = selected(), now = new Date();
      var list = $('[data-date-list]', form);
      var html = '', firstOpen = null;
      for (var i = 0; i < 21; i++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        var available = slotsFor(d, ids, now).length > 0;
        if (available && !firstOpen) firstOpen = d;
        var selectedDay = state.date && dateKey(state.date) === dateKey(d);
        html += '<button type="button" class="date-btn" data-date="' + dateKey(d) + '" aria-pressed="' + Boolean(selectedDay) + '"' + (available ? '' : ' disabled') +
          ' aria-label="' + longDate(d) + (available ? '' : ', không còn lịch trống') + '"><span class="text-xs uppercase tracking-[0.14em]">' + DAY[d.getDay()] +
          '</span><span class="font-display text-xl">' + d.getDate() + '</span><span class="text-xs">' + MONTH[d.getMonth()] + '</span></button>';
      }
      list.innerHTML = html;
      var currentBtn = state.date ? $('[data-date="' + dateKey(state.date) + '"]', list) : null;
      if (!state.date || !currentBtn || currentBtn.disabled) { state.date = firstOpen; state.slot = null; }
      $$('[data-date]', list).forEach(function (b) {
        b.setAttribute('aria-pressed', String(Boolean(state.date) && b.getAttribute('data-date') === dateKey(state.date)));
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-date').split('-');
          state.date = new Date(+p[0], +p[1] - 1, +p[2]); state.slot = null;
          renderDates(); paintSummary();
        });
      });
      renderSlots();
    };

    var renderSlots = function () {
      var box = $('[data-slot-list]', form);
      var empty = $('[data-slot-empty]', form);
      if (!state.date) { box.innerHTML = ''; empty.hidden = false; return; }
      var slots = slotsFor(state.date, selected(), new Date());
      if (state.slot !== null && slots.indexOf(state.slot) === -1) {
        state.slot = null;
        paintSummary();
      }
      $('[data-slot-heading]', form).textContent = 'Giờ còn trống ngày ' + longDate(state.date);
      empty.hidden = slots.length > 0;
      box.innerHTML = slots.map(function (t) {
        return '<button type="button" class="slot" data-slot="' + t + '" aria-pressed="' + (state.slot === t) + '">' + hhmm(t) + '</button>';
      }).join('');
      $$('[data-slot]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          state.slot = +b.getAttribute('data-slot');
          $$('[data-slot]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          setError('slot', '');
          paintSummary();
        });
      });
    };

    var renderReview = function () {
      var ids = selected();
      var rows = [
        ['Dịch vụ', ids.map(function (id) { return serviceById[id].name; }).join(', '), 1],
        ['Thời gian', longDate(state.date) + ' lúc ' + hhmm(state.slot) + ' (' + duration(totalMins()) + ')', 3],
        ['Thông tin của bạn', form.elements.name.value.trim() + ', ' + form.elements.email.value.trim() + ', ' + form.elements.phone.value.trim(), 4]
      ];
      $('[data-review]', form).innerHTML = rows.map(function (r) {
        return '<div class="grid gap-1 py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-4"><dt class="text-sm text-mute">' + r[0] + '</dt><dd class="min-w-0 break-words">' +
          esc(r[1]) +
          '</dd><dd><button type="button" class="text-link text-sm" data-goto="' + r[2] + '">Thay đổi<span class="sr-only"> ' + r[0].toLowerCase() + '</span></button></dd></div>';
      }).join('');
      $$('[data-goto]', form).forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-goto')); }); });
    };

    var go = function (n) {
      if (n === 2) n = state.step < 2 ? 3 : 1;
      state.step = n;
      stepEls.forEach(function (s) { s.hidden = +s.getAttribute('data-step') !== n; });
      $$('[data-step-indicator]', booking).forEach(function (li) {
        var i = +li.getAttribute('data-step-indicator');
        if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        li.classList.toggle('is-done', i < n);
      });
      back.hidden = n === 1;
      next.textContent = n === 5 ? 'Xác nhận đặt lịch' : 'Tiếp tục';
      if (n === 3) renderDates();
      if (n === 5) renderReview();
      var title = $('#step-' + n + '-title', form);
      var top = booking.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (title) title.focus({ preventScroll: true });
    };

    var validate = function (n) {
      if (n === 1) {
        var none = selected().length === 0;
        setError('services', none ? 'Vui lòng chọn ít nhất một dịch vụ để tiếp tục.' : '');
        return !none;
      }
      if (n === 3) {
        if (state.slot === null) { setError('slot', 'Vui lòng chọn giờ hẹn để tiếp tục.'); return false; }
        return true;
      }
      if (n === 4) {
        var f = form.elements, ok = true, first = null;
        var check = function (name, msg) { setError(name, msg); if (msg) { ok = false; first = first || f[name]; } };
        var name = f.name.value.trim(), email = f.email.value.trim(), phone = f.phone.value.replace(/[\s()+-]/g, '');
        check('name', name.length < 2 ? 'Vui lòng nhập họ tên đầy đủ.' : '');
        check('email', !email ? 'Vui lòng nhập địa chỉ email.' : !EMAIL.test(email) ? 'Vui lòng nhập email hợp lệ, ví dụ ten@vidu.com.' : '');
        check('phone', !phone ? 'Vui lòng nhập số điện thoại.' : !/^\d{10,15}$/.test(phone) ? 'Vui lòng nhập số điện thoại hợp lệ gồm 10 đến 15 chữ số.' : '');
        check('policy', f.policy.checked ? '' : 'Vui lòng đồng ý với chính sách hủy lịch.');
        if (first) first.focus();
        return ok;
      }
      return true;
    };

    var confirm = function () {
      var f = form.elements;
      var ids = selected();
      if (!state.date || state.slot === null || slotsFor(state.date, ids, new Date()).indexOf(state.slot) === -1) {
        state.slot = null;
        go(3);
        setError('slot', 'Khung giờ này vừa kín lịch hoặc đã qua giờ nhận đặt. Vui lòng chọn giờ khác.');
        paintSummary();
        return;
      }
      var name = f.name.value.trim();
      var email = f.email.value.trim();
      var phone = f.phone.value.trim();
      if (f.remember && f.remember.checked) store.set(DETAILS_KEY, { name: name, email: email, phone: phone });
      else store.remove(DETAILS_KEY);

      var mins = ids.reduce(function (sum, id) { return sum + serviceById[id].mins; }, 0);
      var total = ids.reduce(function (sum, id) { return sum + serviceById[id].price; }, 0);
      var ref = makeRef(state.date);
      var notes = f.notes && typeof f.notes.value === 'string' ? f.notes.value.trim() : '';
      var firstVisit = Boolean(f.firstVisit && f.firstVisit.checked);

      saveBooking({
        ref: ref,
        customer: name,
        phone: phone,
        email: email,
        services: ids,
        date: dateKey(state.date),
        time: hhmm(state.slot),
        duration: mins,
        total: total,
        status: 'pending',
        notes: notes,
        firstVisit: firstVisit,
        createdAt: new Date().toISOString(),
        doneById: '',
        doneByName: '',
        doneAt: ''
      });

      var done = $('[data-booking-done]', booking);
      $('[data-done-name]', done).textContent = name.split(/\s+/).pop();
      $('[data-done-summary]', done).textContent = ids.map(function (id) { return serviceById[id].name; }).join(', ') + ' vào ' + longDate(state.date) + ' lúc ' + hhmm(state.slot) + '.';
      $('[data-done-ref]', done).textContent = ref;
      $('[data-done-email]', done).textContent = email;
      $('.steps', booking).hidden = true;
      $('[data-booking-main]', booking).hidden = true;
      done.hidden = false;
      done.focus();
    };

    window.addEventListener('storage', function (e) {
      if (e.key === null || e.key === BOOKINGS_KEY || e.key === USERS_KEY) {
        if (state.step === 3) {
          renderDates();
          paintSummary();
        }
      }
    });

    form.addEventListener('change', function (e) {
      if (e.target.name === 'services') { setError('services', ''); state.slot = null; state.date = null; paintSummary(); }
    });
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) setError(e.target.name, ''); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(state.step)) {
        if (state.step === 1) $('input[name="services"]', form).focus();
        return;
      }
      if (state.step === 5) confirm(); else go(state.step + 1);
    });
    back.addEventListener('click', function () { go(state.step - 1); });
    $('[data-restart]', booking).addEventListener('click', function () {
      form.reset();
      if (remembered || store.get(DETAILS_KEY)) {
        var d = readDetails();
        if (d) { form.elements.name.value = d.name; form.elements.email.value = d.email; form.elements.phone.value = d.phone; form.elements.remember.checked = true; }
      }
      state = { step: 1, date: null, slot: null };
      $('.steps', booking).hidden = false;
      $('[data-booking-main]', booking).hidden = false;
      $('[data-booking-done]', booking).hidden = true;
      paintSummary();
      go(1);
    });
    paintSummary();
    afterRestore(paintSummary);
  }

  // Đăng ký bản tin ở chân trang
  $$('[data-newsletter]').forEach(function (nf) {
    nf.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = nf.elements.email, err = $('[data-error="email"]', nf), v = input.value.trim();
      var msg = !v ? 'Vui lòng nhập email.' : !EMAIL.test(v) ? 'Vui lòng nhập email hợp lệ, ví dụ ten@vidu.com.' : '';
      err.textContent = msg;
      if (msg) { input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      input.removeAttribute('aria-invalid');
      nf.reset();
      $('[data-newsletter-success]', nf).hidden = false;
    });
  });
})();

/* ---------- Về đầu trang ---------- */
(function () {
  'use strict';
  if (document.querySelector('.back-to-top')) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Về đầu trang');
  btn.title = 'Về đầu trang';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  document.body.appendChild(btn);

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var AVOID = '[data-toast], #toast, .toast, [data-back-to-top-avoid]';
  var queued = false;

  function isShown(el) {
    var cs = window.getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05;
  }

  function lift() {
    var offset = 0, vw = window.innerWidth, vh = window.innerHeight;
    Array.prototype.forEach.call(document.querySelectorAll(AVOID), function (el) {
      if (!isShown(el)) return;
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (r.bottom > vh - 140 && r.right > vw - 96 && r.top < vh) offset = Math.max(offset, vh - r.top + 4);
    });
    btn.style.setProperty('--btt-lift', offset + 'px');
  }

  var inlineLinks = Array.prototype.filter.call(document.querySelectorAll('a'), function (a) {
    return /back to top|về đầu trang/i.test(a.textContent);
  });
  function inlineLinkInView() {
    return inlineLinks.some(function (a) {
      var r = a.getBoundingClientRect();
      return r.width > 0 && r.top < window.innerHeight && r.bottom > 0;
    });
  }

  function coversHideZone() {
    var b = btn.getBoundingClientRect();
    return Array.prototype.some.call(document.querySelectorAll('[data-back-to-top-hide]'), function (el) {
      var pos = window.getComputedStyle(el).position;
      if (pos !== 'sticky' && pos !== 'fixed') return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top;
    });
  }

  function update() {
    queued = false;
    btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9 && !inlineLinkInView() && !coversHideZone());
    lift();
  }
  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  document.addEventListener('transitionrun', function (e) { if (e.target !== btn) schedule(); }, true);
  document.addEventListener('transitionend', function (e) { if (e.target !== btn) schedule(); }, true);
  update();

  function focusTop() {
    var target = document.getElementById('main') || document.querySelector('main');
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.classList.add('back-to-top-target');
    target.focus({ preventScroll: true });
  }

  btn.addEventListener('click', function () {
    if (reduceMotion.matches) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      focusTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      window.removeEventListener('scrollend', finish);
      focusTop();
    }
    if ('onscrollend' in window) window.addEventListener('scrollend', finish);
    window.setTimeout(finish, 1500);
  });
})();

/* ---------- Năm bản quyền chân trang ---------- */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();