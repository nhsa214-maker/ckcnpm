(function () {
  'use strict';

  /* ==========================================================================
     1. CẤU HÌNH DÙNG CHUNG (Đồng bộ với web-khach/khach-main.js & team.html)
     ========================================================================== */
  var KEYS = {
    BOOKINGS: 'flora-bookings',
    USERS: 'flora-users',
    ADMIN: 'flora-admin',
    SESSION: 'flora-admin-session',
    ATTENDANCE: 'flora-attendance'
  };

  var DEFAULT_ADMIN = {
    username: 'admin',
    passwordPlain: '123456'
  };

  var SERVICES = [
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
  ];

  var DEFAULT_STAFF = [
    { id: 'manh', name: 'Minh Anh', role: 'staff', username: 'manh', passwordPlain: '123456' },
    { id: 'hnam', name: 'Hoàng Nam', role: 'staff', username: 'hnam', passwordPlain: '123456' },
    { id: 'klinh', name: 'Khánh Linh', role: 'staff', username: 'klinh', passwordPlain: '123456' },
    { id: 'tkiet', name: 'Tuấn Kiệt', role: 'staff', username: 'tkiet', passwordPlain: '123456' },
    { id: 'ttruc', name: 'Thanh Trúc', role: 'staff', username: 'ttruc', passwordPlain: '123456' }
  ];

  var serviceById = {};
  SERVICES.forEach(function (s) { serviceById[s.id] = s; });

  /* ==========================================================================
     2. TIỆN ÍCH CƠ BẢN (Storage, Format, Escape, Toast)
     ========================================================================== */
  var store = {
    get: function (key) {
      try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* full */ }
    },
    remove: function (key) {
      try { localStorage.removeItem(key); } catch (e) { /* blocked */ }
    }
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function money(n) {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(Number(n) || 0);
  }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  function formatDateVN(ymd) {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return ymd || '—';
    var p = ymd.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function nowHHMM() {
    var d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function diffHours(startHHMM, endHHMM) {
    if (!startHHMM || !endHHMM) return 0;
    var s = startHHMM.split(':');
    var e = endHHMM.split(':');
    var mins = (+e[0] * 60 + +e[1]) - (+s[0] * 60 + +s[1]);
    return mins > 0 ? Math.round((mins / 60) * 100) / 100 : 0;
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('admin-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'admin-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }

  /* ==========================================================================
     3. XÁC THỰC & PHÂN QUYỀN (Admin & Nhân viên)
     ========================================================================== */
  function hashText(text) {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      var data = new TextEncoder().encode(text);
      return window.crypto.subtle.digest('SHA-256', data).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
    }
    var h = 0;
    for (var i = 0; i < text.length; i++) {
      h = ((h << 5) - h) + text.charCodeAt(i);
      h |= 0;
    }
    return Promise.resolve('fb_' + Math.abs(h).toString(16));
  }

  function ensureAdminAccount() {
    var existing = store.get(KEYS.ADMIN);
    if (existing && existing.username && existing.passwordHash) {
      return Promise.resolve(existing);
    }
    return hashText(DEFAULT_ADMIN.passwordPlain).then(function (hash) {
      var account = {
        username: DEFAULT_ADMIN.username,
        passwordHash: hash,
        updatedAt: new Date().toISOString()
      };
      store.set(KEYS.ADMIN, account);
      return account;
    });
  }

  function ensureStaffAccounts() {
    var existing = store.get(KEYS.USERS);
    if (Array.isArray(existing) && existing.length && existing.every(function (u) { return u && u.passwordHash; })) {
      return Promise.resolve(existing);
    }
    return Promise.all(DEFAULT_STAFF.map(function (s) {
      return hashText(s.passwordPlain).then(function (hash) {
        return {
          id: s.id,
          name: s.name,
          role: 'staff',
          username: s.username,
          passwordHash: hash
        };
      });
    })).then(function (list) {
      store.set(KEYS.USERS, list);
      return list;
    });
  }

  function getSession() {
    var raw = sessionStorage.getItem(KEYS.SESSION) || localStorage.getItem(KEYS.SESSION);
    if (!raw) return null;
    if (raw === 'ok') {
      return { role: 'admin', id: 'admin', username: 'admin', name: 'Quản lý' };
    }
    try {
      var obj = JSON.parse(raw);
      return (obj && obj.role) ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(obj) {
    var str = JSON.stringify(obj);
    sessionStorage.setItem(KEYS.SESSION, str);
    localStorage.setItem(KEYS.SESSION, str);
  }

  function isLoggedIn() {
    return Boolean(getSession());
  }

  function requireAuth() {
    var page = document.body.getAttribute('data-page');
    if (page === 'login') return true;
    var sess = getSession();
    if (!sess) {
      window.location.replace('login.html');
      return false;
    }
    if (sess.role === 'staff' && page !== 'staff') {
      window.location.replace('staff.html');
      return false;
    }
    return true;
  }

  function login(username, password) {
    var u = username.trim().toLowerCase();
    return Promise.all([ensureAdminAccount(), ensureStaffAccounts(), hashText(password)]).then(function (results) {
      var adminAcc = results[0];
      var staffList = results[1];
      var hash = results[2];

      if (u === adminAcc.username.toLowerCase() && hash === adminAcc.passwordHash) {
        var adminSess = { role: 'admin', id: 'admin', username: adminAcc.username, name: 'Quản lý' };
        setSession(adminSess);
        return { ok: true, role: 'admin', session: adminSess };
      }

      var found = staffList.filter(function (s) {
        return s.username && s.username.toLowerCase() === u && s.passwordHash === hash;
      })[0];

      if (found) {
        var staffSess = { role: 'staff', id: found.id, username: found.username, name: found.name };
        setSession(staffSess);
        return { ok: true, role: 'staff', session: staffSess };
      }

      return { ok: false };
    });
  }

  function logout() {
    sessionStorage.removeItem(KEYS.SESSION);
    localStorage.removeItem(KEYS.SESSION);
    window.location.replace('login.html');
  }

  function changePassword(oldPass, newPass) {
    var sess = getSession();
    if (!sess) return Promise.resolve({ ok: false, message: 'Chưa đăng nhập.' });
    if (newPass.length < 6) {
      return Promise.resolve({ ok: false, message: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
    }

    if (sess.role === 'admin') {
      return ensureAdminAccount().then(function (acc) {
        return hashText(oldPass).then(function (oldHash) {
          if (oldHash !== acc.passwordHash) {
            return { ok: false, message: 'Mật khẩu hiện tại không đúng.' };
          }
          return hashText(newPass).then(function (newHash) {
            acc.passwordHash = newHash;
            acc.updatedAt = new Date().toISOString();
            store.set(KEYS.ADMIN, acc);
            return { ok: true, message: 'Đã đổi mật khẩu quản lý thành công!' };
          });
        });
      });
    }

    return ensureStaffAccounts().then(function (list) {
      var target = list.filter(function (s) { return s.id === sess.id; })[0];
      if (!target) return { ok: false, message: 'Không tìm thấy tài khoản.' };
      return hashText(oldPass).then(function (oldHash) {
        if (oldHash !== target.passwordHash) {
          return { ok: false, message: 'Mật khẩu hiện tại không đúng.' };
        }
        return hashText(newPass).then(function (newHash) {
          target.passwordHash = newHash;
          store.set(KEYS.USERS, list);
          return { ok: true, message: 'Đã đổi mật khẩu thành công!' };
        });
      });
    });
  }

  // Hỗ trợ Quên mật khẩu & OTP mô phỏng
  function findAccountByUsername(username) {
    var u = String(username || '').trim().toLowerCase();
    return Promise.all([ensureAdminAccount(), ensureStaffAccounts()]).then(function (results) {
      var adminAcc = results[0];
      var staffList = results[1];
      if (u === adminAcc.username.toLowerCase()) {
        return { role: 'admin', username: adminAcc.username, name: 'Quản lý' };
      }
      var found = staffList.filter(function (s) {
        return s.username && s.username.toLowerCase() === u;
      })[0];
      if (found) {
        return { role: 'staff', id: found.id, username: found.username, name: found.name };
      }
      return null;
    });
  }

  function resetPasswordByUsername(username, newPass) {
    var u = String(username || '').trim().toLowerCase();
    if (!newPass || newPass.length < 6) {
      return Promise.resolve({ ok: false, message: 'Mật khẩu mới phải có ít nhất 6 ký tự.' });
    }
    return Promise.all([ensureAdminAccount(), ensureStaffAccounts(), hashText(newPass)]).then(function (results) {
      var adminAcc = results[0];
      var staffList = results[1];
      var newHash = results[2];

      if (u === adminAcc.username.toLowerCase()) {
        adminAcc.passwordHash = newHash;
        adminAcc.updatedAt = new Date().toISOString();
        store.set(KEYS.ADMIN, adminAcc);
        return { ok: true, message: 'Đã đặt lại mật khẩu cho tài khoản ' + adminAcc.username + '!' };
      }

      var target = staffList.filter(function (s) {
        return s.username && s.username.toLowerCase() === u;
      })[0];

      if (!target) {
        return { ok: false, message: 'Không tìm thấy tài khoản.' };
      }
      target.passwordHash = newHash;
      store.set(KEYS.USERS, staffList);
      return { ok: true, message: 'Đã đặt lại mật khẩu cho tài khoản ' + target.username + '!' };
    });
  }

  /* ==========================================================================
     4. QUẢN LÝ NHÂN VIÊN & ĐẶT LỊCH
     ========================================================================== */
  function getStaff() {
    var raw = store.get(KEYS.USERS);
    if (Array.isArray(raw) && raw.length) {
      var list = raw.filter(function (u) { return u && u.role === 'staff' && u.name; });
      if (list.length) return list;
    }
    return DEFAULT_STAFF;
  }

  function getStaffName(id) {
    var s = getStaff().filter(function (x) { return x.id === id; })[0];
    return s ? s.name : id;
  }

  function getBookings() {
    var raw = store.get(KEYS.BOOKINGS);
    if (Array.isArray(raw)) return raw.filter(Boolean);
    return [];
  }

  function saveBookings(list) {
    store.set(KEYS.BOOKINGS, list);
  }

  function serviceNames(ids) {
    if (!Array.isArray(ids)) return '—';
    return ids.map(function (item) {
      var id = typeof item === 'string' ? item : (item && item.id);
      return (id && serviceById[id]) ? serviceById[id].name : id;
    }).join(', ');
  }

  function bookingTotal(b) {
    if (typeof b.total === 'number' && !isNaN(b.total)) return b.total;
    if (!Array.isArray(b.services)) return 0;
    return b.services.reduce(function (sum, item) {
      var id = typeof item === 'string' ? item : (item && item.id);
      return sum + (id && serviceById[id] ? serviceById[id].price : 0);
    }, 0);
  }

  function statusMeta(status) {
    if (status === 'done') return { label: 'Hoàn thành', cls: 'status-done' };
    if (status === 'doing') return { label: 'Đang làm', cls: 'status-doing' };
    if (status === 'cancelled' || status === 'canceled') return { label: 'Đã hủy', cls: 'status-cancel' };
    return { label: 'Chờ xử lý', cls: 'status-pending' };
  }

  /* ==========================================================================
     5. CHẤM CÔNG 1 CHẠM (flora-attendance)
     ========================================================================== */
  function getAttendanceAll() {
    var raw = store.get(KEYS.ATTENDANCE);
    return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
  }

  function getAttendanceForDate(ymd) {
    var all = getAttendanceAll();
    return (all[ymd] && typeof all[ymd] === 'object') ? all[ymd] : {};
  }

  function setAttendance(ymd, staffId, patch) {
    var all = getAttendanceAll();
    if (!all[ymd]) all[ymd] = {};
    var current = all[ymd][staffId] || { checkIn: '', checkOut: '' };
    all[ymd][staffId] = {
      checkIn: patch.checkIn !== undefined ? patch.checkIn : current.checkIn,
      checkOut: patch.checkOut !== undefined ? patch.checkOut : current.checkOut
    };
    store.set(KEYS.ATTENDANCE, all);
  }

  /* ==========================================================================
     6. KHỞI TẠO HEADER DÙNG CHUNG (Đăng xuất + Modal đổi mật khẩu)
     ========================================================================== */
  function bindHeaderActions() {
    var logoutBtn = document.querySelector('[data-logout]');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    var openPwBtn = document.querySelector('[data-open-password]');
    var modal = document.getElementById('password-modal');
    if (openPwBtn && modal) {
      var form = modal.querySelector('form');
      var errEl = modal.querySelector('[data-pw-error]');
      var closeBtn = modal.querySelector('[data-close-modal]');

      openPwBtn.addEventListener('click', function () {
        if (form) form.reset();
        if (errEl) errEl.textContent = '';
        modal.showModal();
      });

      if (closeBtn) closeBtn.addEventListener('click', function () { modal.close(); });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });

      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var oldPw = form.elements.oldPassword.value;
          var newPw = form.elements.newPassword.value;
          var confirmPw = form.elements.confirmPassword.value;
          if (newPw !== confirmPw) {
            errEl.textContent = 'Mật khẩu mới nhập lại không khớp.';
            return;
          }
          errEl.textContent = '';
          changePassword(oldPw, newPw).then(function (res) {
            if (!res.ok) {
              errEl.textContent = res.message;
              return;
            }
            modal.close();
            showToast(res.message);
          });
        });
      }
    }
  }

  /* ==========================================================================
     7. XUẤT API CHO TỪNG TRANG HTML
     ========================================================================== */
  window.FLORA_ADMIN = {
    KEYS: KEYS,
    esc: esc,
    money: money,
    todayKey: todayKey,
    formatDateVN: formatDateVN,
    nowHHMM: nowHHMM,
    diffHours: diffHours,
    showToast: showToast,
    ensureAdminAccount: ensureAdminAccount,
    ensureStaffAccounts: ensureStaffAccounts,
    getSession: getSession,
    isLoggedIn: isLoggedIn,
    requireAuth: requireAuth,
    login: login,
    logout: logout,
    findAccountByUsername: findAccountByUsername,
    resetPasswordByUsername: resetPasswordByUsername,
    getStaff: getStaff,
    getStaffName: getStaffName,
    getBookings: getBookings,
    saveBookings: saveBookings,
    serviceNames: serviceNames,
    bookingTotal: bookingTotal,
    statusMeta: statusMeta,
    getAttendanceAll: getAttendanceAll,
    getAttendanceForDate: getAttendanceForDate,
    setAttendance: setAttendance
  };

  document.addEventListener('DOMContentLoaded', function () {
    ensureAdminAccount();
    ensureStaffAccounts();
    if (!requireAuth()) return;
    bindHeaderActions();
  });
})();