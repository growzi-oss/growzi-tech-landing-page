
/* Growzi Tech town-check form.
   Google Apps Script + Google Sheet + Email integration
*/

var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxjw6eReaBILmiGsW9L4_AeVSKgRueRF59SlL35VNEc8SFi4YRlsM3PC5XHxuAeYLBPwA/exec';
var THANK_YOU_URL = 'roofing-roofing-thank-you.html';
(function () {
  var modal = document.getElementById('check-town');
  if (!modal) return;

  var form = modal.querySelector('form');
  var data = { spend: '', budget: '', split: '', date: null, time: null };
  var history = [];
  var order = { name: 1, spend: 2, budget: 3, split: 3, contact: 4, time: 5 };
  var current = 'name';

  var PLANS = {
    standard: {
      name: 'Local Roofing Brand System',
      fee: 300,
      half: 150,
      adlabel: 'Ad spend, paid directly to Facebook from your own account',
      adamount: '£20–£30/day',
      feelabel: 'Growzi Tech management'
    },
    growth: {
      name: 'Growth',
      fee: 500,
      half: 250,
      adlabel: 'Ad spend on Facebook (£20–£30/day) and Google, paid from your own accounts',
      adamount: 'Agreed on your call',
      feelabel: 'Growzi Tech management, Facebook + Google, up to 2 towns'
    }
  };

  var plan = PLANS.standard;

  function setPlan(key) {
    plan = PLANS[key] || PLANS.standard;
    var map = {
      'data-plan-name': plan.name,
      'data-plan-fee': plan.fee,
      'data-plan-half': plan.half,
      'data-plan-adlabel': plan.adlabel,
      'data-plan-adamount': plan.adamount,
      'data-plan-feelabel': plan.feelabel
    };

    Object.keys(map).forEach(function (attr) {
      modal.querySelectorAll('[' + attr + ']').forEach(function (el) {
        el.textContent = map[attr];
      });
    });
  }

  // ---------- open / close ----------
  function open(e) {
    if (e) e.preventDefault();
    setPlan(e && e.currentTarget && e.currentTarget.getAttribute('data-plan'));
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    show('name', true);

    var f = modal.querySelector('input[name=name]');
    if (f) f.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-form]').forEach(function (a) {
    a.addEventListener('click', open);
  });

  modal.querySelectorAll('[data-close-form]').forEach(function (b) {
    b.addEventListener('click', close);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  // ---------- steps ----------
  function show(step, reset) {
    if (reset) history = [];
    else if (current !== step) history.push(current);

    current = step;

    modal.querySelectorAll('[data-step]').forEach(function (s) {
      s.hidden = s.getAttribute('data-step') !== step;
    });

    modal.querySelector('[data-step-num]').textContent = order[step];
    modal.querySelector('[data-progress]').style.width = (order[step] * 20) + '%';
    modal.querySelector('[data-back]').hidden = history.length === 0;

    if (step === 'contact') contactCopy();
    if (step === 'time') buildCalendar();

    modal.querySelector('.gzm-dialog').scrollTop = 0;
  }

  modal.querySelector('[data-back]').addEventListener('click', function () {
    var prev = history.pop();
    if (!prev) return;
    current = prev;
    show(prev, false);
    history.pop();
  });

  // ---------- validation ----------
  function val(name) {
    return (form.elements[name].value || '').trim();
  }

  function ukMobile(v) {
    return /^(\+447|07)\d{9}$/.test(v.replace(/[\s()-]/g, ''));
  }

  function check(name, ok) {
    form.elements[name].closest('.gzm-field').classList.toggle('is-invalid', !ok);
    return ok;
  }

  ['name', 'company', 'mobile', 'whatsapp'].forEach(function (n) {
    form.elements[n].addEventListener('input', function () {
      form.elements[n].closest('.gzm-field').classList.remove('is-invalid');
    });
  });

  modal.querySelector('[data-next="spend"]').addEventListener('click', function () {
    var a = check('name', val('name').length >= 2);
    var b = check('company', val('company').length >= 2);
    if (a && b) show('spend');
  });

  modal.querySelector('[data-next="time"]').addEventListener('click', function () {
    var a = check('mobile', ukMobile(val('mobile')));
    var b = check('whatsapp', ukMobile(val('whatsapp')));
    if (a && b) show('time');
  });

  // ---------- one-tap options ----------
  modal.querySelectorAll('.gzm-opts').forEach(function (group) {
    group.querySelectorAll('.gzm-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        group.querySelectorAll('.gzm-opt').forEach(function (b) {
          b.classList.remove('is-selected');
        });

        btn.classList.add('is-selected');
        data[group.getAttribute('data-field')] = btn.getAttribute('data-value');

        if (group.getAttribute('data-field') === 'budget' && data.budget === 'Yes') {
          data.split = '';
        }

        show(btn.getAttribute('data-goto') || group.getAttribute('data-goto'));
      });
    });
  });

  function contactCopy() {
    var first = val('name').split(/\s+/)[0] || 'there';
    var later = data.split === 'No';

    modal.querySelector('[data-contact-title]').textContent = later
      ? 'No pressure, ' + first + '. Let’s still have a quick chat.'
      : 'How can we reach you, ' + first + '?';

    modal.querySelector('[data-contact-why]').textContent = later
      ? 'Leave your details and book a short call. Our team will look at your area and what you spend on leads now, so we can give you an honest view of what would work for you, whenever you’re ready.'
      : 'We’ll call you at your booked time and confirm everything on WhatsApp, so nothing gets missed.';
  }

  // ---------- calendar (UK time) ----------
  var MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  var DAYS = [
    'Monday', 'Tuesday', 'Wednesday',
    'Thursday', 'Friday', 'Saturday', 'Sunday'
  ];

  var GROUPS = [
    ['Morning', ['09:00', '10:00', '11:00']],
    ['Afternoon', ['12:00', '13:00', '14:00', '15:00']],
    ['Evening', ['16:00', '17:00', '18:00']]
  ];

  var NOTICE_MIN = 60;

  function ukNow() {
    var p = {};

    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23'
    }).formatToParts(new Date()).forEach(function (x) {
      p[x.type] = x.value;
    });

    return {
      y: +p.year,
      m: +p.month,
      d: +p.day,
      min: (+p.hour) * 60 + (+p.minute)
    };
  }

  function mins(t) {
    return (+t.slice(0, 2)) * 60 + (+t.slice(3));
  }

  function ampm(t) {
    var h = +t.slice(0, 2);
    return ((h + 11) % 12 + 1) + ':' + t.slice(3) + (h < 12 ? 'am' : 'pm');
  }

  var cal = { y: 0, m: 0, firstDow: 0 };

  function buildCalendar() {
    var now = ukNow();
    cal.y = now.y;
    cal.m = now.m;

    var daysIn = new Date(Date.UTC(now.y, now.m, 0)).getUTCDate();

    cal.firstDow = (new Date(Date.UTC(now.y, now.m - 1, 1)).getUTCDay() + 6) % 7;

    modal.querySelector('[data-month-label]').textContent =
      MONTHS[now.m - 1] + ' ' + now.y;

    var grid = modal.querySelector('[data-calendar]');

    grid.innerHTML = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      .map(function (d) {
        return '<span>' + d + '</span>';
      }).join('') + new Array(cal.firstDow + 1).join('<span></span>');

    var lastSlot = mins('18:00');

    for (var n = 1; n <= daysIn; n++) {
      var sunday = (cal.firstDow + n - 1) % 7 === 6;
      var off = n < now.d || sunday ||
        (n === now.d && now.min + NOTICE_MIN > lastSlot);

      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gzm-day';
      b.textContent = n;
      b.disabled = off;

      if (data.date === n) b.classList.add('is-selected');

      (function (day, btn) {
        btn.addEventListener('click', function () {
          data.date = day;
          data.time = null;

          grid.querySelectorAll('.gzm-day').forEach(function (x) {
            x.classList.remove('is-selected');
          });

          btn.classList.add('is-selected');
          buildSlots();
        });
      })(n, b);

      grid.appendChild(b);
    }

    buildSlots();
  }

  function buildSlots() {
    var box = modal.querySelector('[data-slots]');
    var hint = modal.querySelector('[data-slot-hint]');
    var confirm = modal.querySelector('[data-confirm]');
    var now = ukNow();

    box.hidden = data.date === null;
    hint.hidden = data.date !== null;
    box.innerHTML = '';

    GROUPS.forEach(function (g) {
      var row = document.createElement('div');
      row.className = 'gzm-slotrow';
      row.innerHTML = '<b>' + g[0] + '</b><div></div>';

      g[1].forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'gzm-slot';
        b.textContent = ampm(t);

        b.disabled = data.date === now.d && cal.m === now.m &&
          mins(t) < now.min + NOTICE_MIN;

        if (data.time === t) b.classList.add('is-selected');

        b.addEventListener('click', function () {
          data.time = t;
          buildSlots();
        });

        row.lastChild.appendChild(b);
      });

      box.appendChild(row);
    });

    var ready = data.date !== null && data.time !== null;
    confirm.disabled = !ready;
    confirm.textContent = ready
      ? 'Confirm my call'
      : 'Select a date and time to continue';
  }

  // ---------- submission ----------
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (data.date === null || data.time === null) return;

    var wd = DAYS[(cal.firstDow + data.date - 1) % 7];

    var lead = {
      name: val('name'),
      company: val('company'),
      mobile: val('mobile'),
      whatsapp: val('whatsapp'),
      website: val('website'),
      plan: plan.name,
      monthly_fee: plan.fee,
      lead_spend: data.spend,
      budget_ok: data.budget,
      split_payment: data.split || 'n/a',
      call_date: cal.y + '-' + String(cal.m).padStart(2, '0') + '-' +
        String(data.date).padStart(2, '0'),
      call_time_uk: data.time,
      when: wd + ' ' + data.date + ' ' + MONTHS[cal.m - 1] + ' at ' + ampm(data.time),
      submitted_at: new Date().toISOString(),
      page: location.href
    };

    try {
      localStorage.setItem('gzBooking', JSON.stringify(lead));
    } catch (err) {}

    var btn = modal.querySelector('[data-confirm]');
    btn.disabled = true;
    btn.textContent = 'Booking…';

    var go = function () {
      location.href = THANK_YOU_URL;
    };

    // Endpoint guard
    if (!FORM_ENDPOINT || FORM_ENDPOINT === 'PASTE_YOUR_WEB_APP_URL_HERE') {
      console.error('Growzi Tech form: endpoint not configured.', lead);
      btn.disabled = false;
      btn.textContent = 'Confirm my call';
      alert('Booking submission is not connected yet. Please try again shortly.');
      return;
    }

    // Send to Apps Script (URL-encoded payload)
    fetch(FORM_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
      },
      body: 'payload=' + encodeURIComponent(JSON.stringify(lead))
    }).then(function () {
      go();
    }).catch(function (err) {
      console.error('Lead submission error:', err);
      btn.disabled = false;
      btn.textContent = 'Confirm my call';
      alert('We could not submit your booking. Please try again.');
    });
  });
})();
